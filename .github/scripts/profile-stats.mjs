// Node 22+. GH_TOKEN is needed to include the GitHub contribution calendar.
import { calendar } from './contributions.mjs';
import { render, activity, variants } from './profile-charts.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const owner = 'Arunrajdamera';
const repository = owner + '/' + owner;
const branch = 'profile-stats';
const api = 'https://api.github.com';

async function request(path, method = 'GET', body, allowMissing = false) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'profile-stats' };
  if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;
  if (body) headers['Content-Type'] = 'application/json';
  const res = await fetch(api + path, {
    headers, method, redirect: 'error', signal: AbortSignal.timeout(20000),
    body: body && JSON.stringify(body)
  });
  if (allowMissing && res.status === 404) return null;
  if (!res.ok) throw new Error(method + ' ' + path + ' returned ' + res.status);
  return res.json();
}

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Incomplete GitHub data');
  return value;
}

export async function collect(get = request) {
  const repos = new Map();
  for (let page = 1; ; page++) {
    const rows = await get('/users/' + owner + '/repos?type=owner&sort=full_name&per_page=100&page=' + page);
    if (!Array.isArray(rows)) throw new Error('Missing repository list');
    for (const r of rows) {
      if (r.private !== false || r.visibility !== 'public' || r.fork !== false) continue;
      if (r.owner.login.toLowerCase() === owner.toLowerCase()) repos.set(r.name, r);
    }
    if (rows.length < 100) break;
  }
  if (!repos.size) throw new Error('No public repositories returned');
  const totals = new Map();
  for (const name of repos.keys()) {
    // This profile contains illustrations and the renderer itself, not a portfolio project.
    if (name.toLowerCase() === owner.toLowerCase()) continue;
    const languages = await get('/repos/' + owner + '/' + encodeURIComponent(name) + '/languages');
    for (const [lang, bytes] of Object.entries(languages)) {
      if (count(bytes)) totals.set(lang, (totals.get(lang) || 0) + bytes);
    }
  }
  if (!totals.size) throw new Error('Language data unavailable, preserving last good charts');
  async function search(type, extra = '') {
    const q = encodeURIComponent('author:' + owner + ' is:public' + extra);
    const result = await get('/search/' + type + '?q=' + q + '&per_page=1');
    if (result.incomplete_results !== false) throw new Error('Incomplete ' + type + ' search');
    return count(result.total_count);
  }
  return {
    repos: repos.size, commits: await search('commits'),
    merged: await search('issues', ' is:pr is:merged'),
    languages: [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  };
}

// Publish only changed graphics to a separate branch. Do not update main or the snake output.
async function publish(files) {
  if (process.env.GITHUB_REPOSITORY !== repository || process.env.GITHUB_REF !== 'refs/heads/main') {
    throw new Error('Publish from the profile’s main workflow only');
  }
  const git = (path, ...args) => request('/repos/' + repository + '/git/' + path, ...args);
  const current = await git('ref/heads/' + branch, 'GET', undefined, true);
  const parent = current?.object.sha;
  const base = parent ? (await git('commits/' + parent)).tree.sha : undefined;
  const tree = Object.entries(files).map(([path, content]) => ({path, content, mode:'100644', type:'blob'}));
  const next = await git('trees','POST',{base_tree:base,tree});
  if (base === next.sha) return console.log('Stats unchanged');
  const commit = await git('commits','POST',{
    message:'Refresh GitHub stats, streaks and contribution charts', tree:next.sha, parents:parent?[parent]:[]
  });
  if (parent) await git('refs/heads/' + branch, 'PATCH', {sha:commit.sha,force:false});
  else await git('refs','POST',{ref:'refs/heads/'+branch,sha:commit.sha});
  console.log('Published ' + commit.sha);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const stats = await collect();
  console.log(JSON.stringify(stats));
  const files = variants('stats', render, stats);
  let failed = false;
  if (process.env.GH_TOKEN || process.argv.includes('--publish')) {
    try {
      const days = await calendar(owner, request);
      Object.assign(files, variants('activity', activity, days));
    } catch (error) {
      // The existing tree preserves the activity cards if GitHub is temporarily unavailable.
      console.error('Calendar unavailable:', error.message);
      failed = true;
    }
  }
  if (process.argv.includes('--publish')) {
    await publish(files);
    if (failed) process.exitCode = 1;
  } else {
    await mkdir(branch, { recursive:true });
    for (const [name, content] of Object.entries(files)) await writeFile(branch + '/' + name, content);
  }
}

// Node 22+. GH_TOKEN is needed to include the GitHub contribution calendar.
import { calendar, activity } from './contributions.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const owner = 'Arunrajdamera';
const repository = owner + '/' + owner;
const branch = 'profile-stats';
const api = 'https://api.github.com';
const colors = ['#40e4df', '#559bff', '#ab8bff', '#ff9979', '#93a8c7'];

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

const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const num = n => n.toLocaleString('en-US');
function label(x, y, text, size, fill = '#eef6ff', weight = 400, align = 'start') {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${align}" fill="${fill}">${escape(text)}</text>`;
}
function icon(x, y, path, color, scale = 1) {
  return `<path d="${path}" transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const icons = [
  'M5 2h14v20H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM2 19a3 3 0 0 1 3-3h14M7 6v6',
  'M1 12h5m12 0h5M6 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0',
  'M5 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6Zm0 14a3 3 0 1 0 0 6 3 3 0 1 0 0-6Zm14 0a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM5 8v8m14 0v-4c0-5-4-7-11-7',
  'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18'
];
function panel(x, y, title, glyph, content) {
  return `<g transform="translate(${x} ${y})">
  <rect x="1" y="1" width="518" height="300" rx="18" fill="url(#bg)" stroke="#22435e" stroke-width="2"/>
  <path d="M1 63H519" stroke="#25445e"/>
  ${icon(26, 19, glyph, colors[0], 1.08)}
  ${label(66, 41, title, 24, '#e6f6ff', 700)}
  <circle cx="457" cy="32" r="5" fill="#9882ff"/><circle cx="476" cy="32" r="5" fill="#569bfc"/><circle cx="495" cy="32" r="5" fill="#42dedd"/>
  ${content}</g>`;
}

export function render(stats, narrow = false) {
  const { repos, commits, merged, languages } = stats;
  const values = [[repos,'Public repos'],[commits,'Public commits'],[merged,'Merged PRs'],[languages.length,'Languages']];
  let metrics = '<path d="M260 86v193M26 182h468" stroke="#25425d" stroke-width="1.3"/>';
  for (const [i,[value,title]] of values.entries()) {
    const x = i%2 ? 292 : 32;
    const y = i<2 ? 124 : 236;
    metrics += icon(x, y-28, icons[i], colors[i], 1.3);
    metrics += label(x+49, y+3, num(value), num(value).length>6 ? 29 : 40, '#f7fcff', 700);
    metrics += label(x, y+34, title, 20, '#b6cce3');
  }
  const sum = rows => rows.reduce((total, pair) => total + pair[1], 0);
  const total = sum(languages);
  const rows = languages.length > 5 ? [...languages.slice(0,4), ['Other',sum(languages.slice(4))]] : languages;
  const shares = rows.map(([name, size]) => [name, size/total]);
  const pct = share => share < 0.0005 ? '<0.1%' : (share*100).toFixed(1)+'%';
  const radius = 77, circle = 2*Math.PI*radius;
  let ring = '<circle cx="122" cy="181" r="77" stroke="#162e45" stroke-width="19" fill="none"/>';
  let start = 0;
  for (const [i, [name, share]] of shares.entries()) {
    const span = circle*share, gap = shares.length === 1 ? 0 : Math.min(4, span*0.12);
    const y = 189-(shares.length-1)*19+i*38;
    ring += `<circle cx="122" cy="181" r="77" fill="none" stroke="${colors[i]}" stroke-width="19" transform="rotate(-90 122 181)" stroke-dasharray="${(span-gap).toFixed(3)} ${circle.toFixed(3)}" stroke-dashoffset="-${(start+gap/2).toFixed(3)}"/>`;
    ring += `<circle cx="241" cy="${y-7}" r="6" fill="${colors[i]}"/>`;
    ring += label(258, y, name.length>14 ? name.slice(0,13)+'…' : name, name.length>11 ? 17 : 20, '#dfeeff');
    ring += label(494, y, pct(share), 20, colors[i], 700, 'end');
    start += span;
  }
  ring += icon(98,157,icons[3],'#bbd5ee',2);
  const description = [...values.map(([v,k])=>k+' '+v),...shares.map(([k,v])=>k+' '+pct(v))].join(', ');
  const w = narrow ? 520 : 1060, h = narrow ? 624 : 302;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title details" font-family="Arial,Helvetica,sans-serif">
<title id="title">GitHub stats and most used languages</title>
<desc id="details">${escape(description)}</desc>
<defs><linearGradient id="bg" x2="1" y2=".4"><stop stop-color="#071327"/><stop offset="1" stop-color="#0c2238"/></linearGradient></defs>
${panel(0,0,'GitHub stats','M2 20V4m0 16h20M7 15v-4m6 4V5m6 10V8',metrics)}
${panel(narrow?0:540,narrow?322:0,'Most used languages',icons[3],ring)}
</svg>\n`;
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
  const files = { 'stats.svg':render(stats), 'stats-mobile.svg':render(stats,true) };
  let failed = false;
  if (process.env.GH_TOKEN || process.argv.includes('--publish')) {
    try {
      const days = await calendar(owner, request);
      files['activity.svg'] = activity(days);
      files['activity-mobile.svg'] = activity(days, true);
    } catch (error) {
      // The existing tree preserves both activity cards if GitHub is temporarily unavailable.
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

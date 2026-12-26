import test from 'node:test';
import assert from 'node:assert/strict';
import { calendar, summarize } from './contributions.mjs';
import { collect } from './profile-stats.mjs';
import { activity, render, variants } from './profile-charts.mjs';

const day = 86400000;
const series = nums => nums.map((n,i)=>({n,date:new Date(Date.UTC(2023,11,29)+day*i).toISOString().slice(0,10)}));

test('a run crosses a year and an unfinished day does not count as a gap',()=>{
  const stats=summarize(series([0,2,1,5,0]));
  assert.equal(stats.total,8);
  assert.deepEqual(stats.current,{start:'2023-12-30',end:'2024-01-01',days:3});
  assert.deepEqual(stats.best,stats.current);
});
test('a completed gap resets the streak while retaining the record',()=>{
  const stats=summarize(series([3,1,7,0,0,1]));
  assert.equal(stats.current.days,1);
  assert.equal(stats.best.days,3);
  assert.equal(summarize(series([2,0,0])).current.days,0);
});
test('calendar reads leap days exactly once, ignoring overlapping calendar weeks', async()=>{
  const end=new Date('2025-01-02T12:00:00Z');
  const dates=series(Array(371).fill(1)).map(({date})=>({date,contributionCount:1}));
  const mock=async path=>path==='/graphql'
    ? {data:{user:{contributionsCollection:{contributionCalendar:{weeks:[{contributionDays:dates}]}}}}}
    : {created_at:'2023-12-29T11:00:00Z'};
  const days=await calendar('example',mock,end);
  assert.equal(days.length,371);
  assert.equal(days.filter(d=>d.date==='2024-02-29').length,1);
  assert.equal(summarize(days).best.days,371);
  dates.splice(5,1);
  await assert.rejects(calendar('example',mock,end),/Incomplete/);
});
test('both layouts handle empty activity, one day and 30-day boundaries',()=>{
  for (const mobile of [true,false]) {
    for (const a of [[0],[1],Array(31).fill(0)]) {
      const svg=activity(series(a),mobile);
      assert.doesNotMatch(svg,/NaN|Infinity|undefined/);
      assert.match(svg,/No active streak|1 day/);
    }
    const svg=activity(series([50,...Array(29).fill(0),7]),mobile);
    assert.match(svg,/7 contributions over 30 days/);
    assert.match(svg,/Peak of 7/);
  }
});

test('stats count public originals only and exclude the profile from language bytes',async()=>{
  const owner={login:'Arunrajdamera'};
  const repo={owner,name:'one',visibility:'public',fork:false,private:false};
  const mock=async path=>{
    if(path.startsWith('/users/'))return [repo,{...repo,name:owner.login},
      {...repo,name:'hidden',private:true},{...repo,name:'fork',fork:true},
      {...repo,name:'org',owner:{login:'organization'}},{...repo,name:'two'}];
    if(path.endsWith('/one/languages'))return {Python:70,'C++':19};
    if(path.endsWith('/two/languages'))return {Python:10,HTML:1};
    if(path.startsWith('/search/')){
      assert.match(path,/is%3Apublic/);
      return {incomplete_results:false,total_count:5};
    }
    throw Error('Unexpected request');
  };
  const stats=await collect(mock);
  assert.deepEqual(stats,{repos:3,commits:5,merged:5,languages:[['Python',80],['C++',19],['HTML',1]]});
  await assert.rejects(collect(p=>p.startsWith('/search/')?{incomplete_results:true}:mock(p)),/Incomplete/);
  await assert.rejects(collect(p=>p.endsWith('/languages')?{}:mock(p)),/Language data/);
  assert.match(render(stats),/80.0%/);
});

test('charts share data on both layouts and keep motion optional',()=>{
  const stats={repos:6,commits:72,merged:1,languages:[['A&B',7500],['C++',2200],['D',250],['E',48],['F',1],['G',1]]};
  const history=series([80,...Array(27).fill(0),3,1,3]);
  for(const mobile of [false,true]){
    const metrics=render(stats,mobile), graph=activity(history,mobile);
    assert.match(metrics,/A&amp;B 75.0%/);
    assert.match(metrics,/Other &lt;0.1%/);
    assert.match(graph,/7 contributions over 30 days/);
    assert.match(graph,/3 active days/);
    assert.match(graph,/Peak 3 · 26 Jan/);
    assert.equal((graph.match(/<g><title>/g)||[]).length,30);
    assert.doesNotMatch(activity(series(Array(30).fill(0)),mobile),/class="signal"/);
    for(const svg of [metrics,graph]){
      assert.match(svg,/@media \(prefers-reduced-motion: no-preference\)/);
      assert.doesNotMatch(svg,/NaN|Infinity|undefined|<script|href=/);
    }
  }
});

test('reduced motion assets retain all data and dimensions without keyframes',()=>{
  for(const [name,draw,data] of [
    ['stats',render,{repos:1,commits:7,merged:0,languages:[['Python',2]]}],
    ['activity',activity,series([0,9,1,0,10])]
  ]){
    const files=variants(name,draw,data);
    assert.equal(Object.keys(files).length,4);
    for(const suffix of ['.svg','-mobile.svg']){
      const still=files[name+'-still'+suffix];
      assert.doesNotMatch(still,/animation|keyframes|<animate|<style>/);
      const body=svg=>svg.match(/<svg[^>]+>|<desc.*?<\/desc>|<text .*?<\/text>/g);
      assert.deepEqual(body(still),body(files[name+suffix]));
    }
  }
});

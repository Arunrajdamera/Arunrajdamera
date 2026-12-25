import test from 'node:test';
import assert from 'node:assert/strict';
import { calendar, summarize, activity } from './contributions.mjs';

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

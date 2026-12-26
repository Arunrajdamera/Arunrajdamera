// Only aggregate counts and dates from GitHub's contribution calendar are requested.
const DAY = 86400000;
const iso = time => new Date(time).toISOString().slice(0, 10);
const midnight = date => Date.parse(date + 'T00:00:00Z');
export const short = date => new Date(midnight(date)).toLocaleDateString('en-GB', {day:'numeric',month:'short',timeZone:'UTC'});
const year = date => date.slice(0,4);
export const range = s => {
  if (!s.days) return 'No active streak';
  const a = year(s.start), b = year(s.end);
  if (s.start === s.end) return short(s.end)+' '+b;
  return short(s.start)+(a===b?'':' '+a)+' – '+short(s.end)+' '+b;
};

export async function calendar(user, request, now = new Date()) {
  const joined = (await request('/users/'+user)).created_at.slice(0,10);
  const first = midnight(joined), last = midnight(iso(now));
  if (!Number.isFinite(first) || first > last) throw Error('Invalid account creation date');
  const query = `query Calendar($user:String!, $from:DateTime!, $to:DateTime!) {
    user(login:$user) {
      contributionsCollection(from:$from,to:$to) {
        contributionCalendar { weeks { contributionDays { date contributionCount } } }
      }
    }
  }`;
  const counts = new Map();
  // GitHub limits a collection to a year. Cap at 365 days, even in leap years.
  for (let start = first; start <= last; start += 365*DAY) {
    const stop = Math.min(start + 365*DAY - 1000, now.getTime());
    const variables = {user,from:new Date(start).toISOString(),to:new Date(stop).toISOString()};
    const result = await request('/graphql','POST',{query,variables});
    if (result.errors?.length) throw Error(result.errors[0].message);
    const weeks = result.data.user.contributionsCollection.contributionCalendar.weeks;
    for (const week of weeks) {
      for (const {date,contributionCount} of week.contributionDays) {
        if (date < iso(start) || date > iso(stop)) continue;
        if (!Number.isSafeInteger(contributionCount) || contributionCount < 0) throw Error('Invalid daily count');
        counts.set(date,contributionCount);
      }
    }
  }
  const days = [];
  for (let time=first; time<=last; time+=DAY) {
    const date=iso(time);
    if (!counts.has(date)) throw Error('Incomplete GitHub contribution calendar on '+date);
    days.push({date,n:counts.get(date)});
  }
  return days;
}

export function summarize(days) {
  let current={days:0}, best={days:0}, total=0;
  for (let i=0;i<days.length;i++) {
    const {date,n}=days[i];
    total+=n;
    if (n>0) {
      current={days:current.days+1,start:current.start||date,end:date};
      if (current.days>best.days) best=current;
    } else if (i < days.length-1) {
      // An unfinished UTC day does not break a streak ending yesterday.
      current={days:0};
    }
  }
  return {current,best,total};
}

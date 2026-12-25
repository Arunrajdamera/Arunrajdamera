// Only aggregate counts and dates from GitHub's contribution calendar are requested.
const DAY = 86400000;
const iso = time => new Date(time).toISOString().slice(0, 10);
const midnight = date => Date.parse(date + 'T00:00:00Z');
const short = date => new Date(midnight(date)).toLocaleDateString('en-GB', {day:'numeric',month:'short',timeZone:'UTC'});
const year = date => date.slice(0,4);
const range = s => {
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

const ink='#eaf5ff', muted='#acc6e3', mint='#48eee1', lilac='#bc9bff', blue='#61acff';
function text(x,y,v,size,fill=ink,weight=400,align='start'){
  return `<text x="${x}" y="${y}" text-anchor="${align}" fill="${fill}" font-size="${size}" font-weight="${weight}">${v}</text>`;
}
const path=(d,stroke,width=1,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const dot=(x,y,r,fill,opacity=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;

export function activity(days, mobile=false) {
  const {total,current,best}=summarize(days);
  const w=mobile?540:1060, h=mobile?636:518;
  const panelEnd=mobile?302:212, top=panelEnd+91, bottom=h-49;
  const left=mobile?49:59, right=w-34;
  const series=days.slice(-30), sum=series.reduce((a,d)=>a+d.n,0);
  const max=Math.max(...series.map(d=>d.n)), peak=series.findIndex(d=>d.n===max);
  const step=Math.max(1,Math.ceil(max/4)), cap=step*4;
  const px=i=>+(left+(right-left)*i/Math.max(1,series.length-1)).toFixed(2);
  const py=n=>+(bottom-(bottom-top)*n/cap).toFixed(2);
  const amount=n=>n.toLocaleString('en-US');
  const duration=n=>n+' day'+(n===1?'':'s');
  const title='GitHub contribution streaks and daily activity';
  const desc=`${amount(total)} contributions since ${days[0].date}. Current streak ${duration(current.days)}. Longest streak ${duration(best.days)}. ${sum} contributions over ${series.length} days.` +
    (max?' Peak of '+max+' on '+series[peak].date+'.':'');
  let panel=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc" font-family="Arial,Helvetica,sans-serif">
<title id="title">${title}</title><desc id="desc">${desc}</desc>
<defs>
  <linearGradient id="bg" x2=".95" y2=".35"><stop stop-color="#071328"/><stop offset="1" stop-color="#0b2037"/></linearGradient>
  <linearGradient id="wire"><stop stop-color="#9c78ff"/><stop offset=".55" stop-color="#46adff"/><stop offset="1" stop-color="#45f5de"/></linearGradient>
  <linearGradient id="area" x2="0" y2="1"><stop stop-color="#30dfec" stop-opacity=".38"/><stop offset="1" stop-color="#3a85ff" stop-opacity=".03"/></linearGradient>
  <radialGradient id="halo"><stop stop-color="#4d88ff" stop-opacity=".21"/><stop offset="1" stop-color="#4d88ff" stop-opacity="0"/></radialGradient>
</defs>
<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="18" fill="url(#bg)" stroke="#24465f" stroke-width="2"/>
<ellipse cx="${w/2}" cy="102" rx="175" ry="99" fill="url(#halo)"/>`;
  panel+=path('M25 29h7l5-12 7 23 5-11h8',mint,2.8);
  panel+=text(71,38,'Contribution streaks',24,ink,700);
  panel+=dot(w-72,30,5,lilac)+dot(w-52,30,5,blue)+dot(w-32,30,5,mint);
  panel+=path('M1 59H'+(w-1)+'M1 '+panelEnd+'H'+(w-1),'#274259',1.4);
  if(mobile) panel+=path('M25 177H515M270 191v91','#284760');
  else panel+=path('M344 82v105M716 82v105','#284760');
  function metric(x,y,val,name,detail,color){
    return text(x,y,val,mobile?36:40,color,700,'middle')+
      text(x,y+32,name,mobile?20:21,ink,700,'middle')+
      text(x,y+59,detail,mobile?17:18,muted,400,'middle');
  }
  panel+=metric(mobile?135:173,mobile?224:124,amount(total),'Contributions','Since '+short(days[0].date)+' '+year(days[0].date),blue);
  panel+=metric(mobile?405:887,mobile?224:124,duration(best.days),'Longest streak',range(best),lilac);
  const cx=w/2, cy=mobile?104:121;
  panel+=metric(cx,cy,duration(current.days),'Current streak',range(current),mint);
  for(const sign of [-1,1]){
    const x=cx+sign*113;
    panel+=path(`M${x} ${cy-10}h${sign*28}l${sign*8} -8h${sign*20}`,'#4386a8',1.6);
    panel+=dot(x,cy-10,4,mint);
  }
  panel+=text(25,panelEnd+40,'Daily contributions',mobile?22:24,ink,700);
  panel+=text(w-25,panelEnd+39,amount(sum)+' in '+series.length+' days',mobile?19:21,mint,700,'end');
  for(let n=0;n<=cap;n+=step){
    const y=py(n);
    panel+=text(left-15,y+6,n,17,muted,400,'end')+path(`M${left} ${y}H${right}`,'#2b4560',1,n?'stroke-dasharray="3 6"':'');
  }
  const ticks=Math.min(series.length,mobile?4:7);
  for(let j=0;j<ticks;j++){
    const i=Math.round(j*(series.length-1)/Math.max(1,ticks-1));
    panel+=text(px(i),h-17,short(series[i].date),17,muted,400,i===0?'start':i===series.length-1?'end':'middle');
  }
  const line=series.map((d,i)=>(i?'L':'M')+px(i)+' '+py(d.n)).join(' ');
  panel+=`<path d="${line}V${bottom}H${left}Z" fill="url(#area)"/>`;
  panel+=path(line,'url(#wire)',9,'opacity=".13"')+path(line,'url(#wire)',3.2);
  for(const [i,d] of series.entries()){
    const x=px(i),y=py(d.n);
    panel+=`<g><title>${d.date} · ${d.n}</title>`+dot(x,y,d.n?4:2.5,d.n?mint:'#98bafd')+'</g>';
  }
  if(max>0) {
    const x=px(peak),y=py(max);
    panel+=dot(x,y,12,mint,.16)+dot(x,y,6,mint)+dot(x,y,2.6,'#06182f');
    panel+=text(x,y-19,max+' · '+short(series[peak].date),17,mint,700,x>right-56?'end':x<left+56?'start':'middle');
  }
  return panel+'</svg>\n';
}

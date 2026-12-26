// Dependency-free SVG for the profile. Every value and mark is visible without CSS.
import { summarize, short, range } from './contributions.mjs';

const ink = '#edf7ff', muted = '#b2cbe3', border = '#244866';
const mint = '#56efdd', blue = '#68b4ff', violet = '#bf9aff', sky = '#65dfff';
const palette = [mint, blue, violet, '#ffab82', '#9cb3cf'];
const number = n => n.toLocaleString('en-US');
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const icon = {
  terminal:'M3 5l7 7-7 7m11 0h8',
  repo:'M4 18V5a3 3 0 0 1 3-3h13v20H7a3 3 0 1 1 0-6h13M8 6v5',
  commit:'M1 12h5m12 0h5M6 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0',
  merge:'M5 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6Zm0 14a3 3 0 1 0 0 6 3 3 0 1 0 0-6Zm14 0a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM5 8v8m14 0v-4c0-5-4-7-11-7',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  layers:'M1 7l11-5 11 5-11 5zM1 12l11 5 11-5M1 17l11 5 11-5',
  pulse:'M1 12h5l3-9 6 18 3-9h5',
  blocks:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17.5 14v7M14 17.5h7',
  flame:'M12 1c1 5-5 6-3 11-2-1-3-3-3-5-5 6-3 15 6 15 8 0 11-9 5-15 0 2-1 3-2 4 1-5-1-8-3-10ZM9 21c-2-3 1-5 3-7 2 2 5 5 3 7',
  cup:'M6 3h12v5c0 9-12 9-12 0zM6 5H2c0 6 2 7 5 7m11-7h4c0 6-2 7-5 7m-5 3v4m-4 2h8'
};

const txt = (x,y,s,size=21,color=ink,weight=400,align='start',extra='') =>
  `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-size="${size}" font-weight="${weight}"${extra}>${escape(s)}</text>`;
const path = (d,c,sw=1,extra='') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}"${extra}/>`;
const dot = (x,y,r,c,a=1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const ring = (r,c,w,extra='') => `<circle r="${r}" stroke="${c}" stroke-width="${w}" fill="none"${extra}/>`;
const box = (x,y,w,h,r,fill,stroke=border,sw=1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const group = (x,y,s,extra='') => `<g transform="translate(${x} ${y})"${extra}>${s}</g>\n`;
const glyph = (name,x,y,color,size=26,sw=1.85) =>
  path(icon[name],color,sw,` transform="translate(${x-size/2} ${y-size/2}) scale(${size/24})"`);
const frame = (w,h) => box(1,1,w-2,h-2,17,'url(#panel)',border,2);
const dots = w => dot(w-72,31,5.4,violet)+dot(w-52,31,5.4,blue)+dot(w-32,31,5.4,mint);

function svg(w,h,title,description,body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title details" font-family="Arial,Helvetica,sans-serif" stroke-linecap="round" stroke-linejoin="round">
<title id="title">${escape(title)}</title>
<desc id="details">${escape(description)}</desc>
<defs>
  <linearGradient id="panel" x2="1" y2=".6"><stop stop-color="#071326"/><stop offset="1" stop-color="#0c223b"/></linearGradient>
  <linearGradient id="trace"><stop stop-color="#b38cff"/><stop offset=".48" stop-color="#54a9ff"/><stop offset="1" stop-color="#4affdb"/></linearGradient>
  <linearGradient id="area" x2="0" y2="1"><stop stop-color="#35e6db" stop-opacity=".38"/><stop offset="1" stop-color="#317aff" stop-opacity=".035"/></linearGradient>
  <radialGradient id="halo"><stop stop-color="#27b9fa" stop-opacity=".24"/><stop offset="1" stop-color="#27a8fa" stop-opacity="0"/></radialGradient>
  <pattern id="mesh" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#80bdff" opacity=".14"/></pattern>
</defs>
<style>
@media (prefers-reduced-motion: no-preference) {
  .arrive { animation: settle .7s ease-out backwards }
  .packet { animation: travel 5s ease-in-out infinite }
  .dial { animation: spin 26s linear infinite }
  .pulse { animation: breathe 3.6s ease-in-out infinite }
  .draw { animation: draw 1.8s ease-out }
  .signal { animation: scan 9s linear infinite }
}
@keyframes settle { from { opacity: .55; transform: translateY(6px) } }
@keyframes travel { 0% { stroke-dashoffset: 20 } 48%,100% { stroke-dashoffset: -104 } }
@keyframes spin { to { transform: rotate(360deg) } }
@keyframes breathe { 0%,100% { opacity: .4; transform: scale(.91) } 50% { opacity: 1; transform: scale(1.05) } }
@keyframes draw { from { stroke-dashoffset: 1000 } to { stroke-dashoffset: 0 } }
@keyframes scan { from { stroke-dashoffset: 95 } to { stroke-dashoffset: -1130 } }
</style>
${body}</svg>\n`;
}

function titleBar(name,title) {
  return frame(520,336) + path('M2 62H518',border,1.4) +
    glyph(name,37,31,mint,29,2.1) + txt(66,40,title,25,ink,700) + dots(520);
}

function statTiles(rows) {
  let s=titleBar('terminal','GitHub stats');
  rows.forEach(([value,name,symbol,color],i) => {
    const d='M144 24h24l10-10h36M177 31h10l7-7h20';
    const v=number(value);
    let tile=box(0,0,235,113,12,'#0a1b30','#23435f',1.3);
    tile+=path(d,color,1.3,' opacity=".28"')+dot(144,24,2.7,color,.8)+dot(177,31,2,color,.7);
    tile+=path(d,color,1.8,` class="packet" pathLength="100" stroke-dasharray="14 125" stroke-dashoffset="20" style="animation-delay:-${i*.81}s"`);
    tile+=dot(36,43,21,color,.11)+glyph(symbol,36,43,color,26);
    tile+='<g class="arrive" style="animation-delay:'+i*.09+'s">'+
      txt(72,58,v,Math.min(43,238/v.length),ink,700)+txt(20,94,name,21,muted,600)+'</g>';
    s+=group(18+i%2*249,79+Math.floor(i/2)*126,tile);
  });
  return s;
}

function languagePanel(shares,percent) {
  let s=titleBar('code','Most used languages');
  const radius=77, perimeter=2*Math.PI*radius;
  let wheel=dot(0,0,104,'url(#halo)')+
    ring(96,'#315475',4,' stroke-linecap="butt" stroke-dasharray="1.6 8.45"')+
    ring(radius,'#152f48',18);
  let offset=0;
  for (const [i,[name,share]] of shares.entries()) {
    const length=perimeter*share, gap=shares.length===1?0:Math.min(4,length*.13);
    const dash=(length-gap).toFixed(4), start=(offset+gap/2).toFixed(4);
    wheel+=ring(radius,palette[i],18,` transform="rotate(-90)" stroke-linecap="butt" stroke-dasharray="${dash} ${perimeter}" stroke-dashoffset="-${start}"`);
    offset+=length;
    const y=207-(shares.length-1)*21+i*42;
    const label=name.length>15?name.slice(0,14)+'…':name;
    const maxWidth=percent(share).length>5?144:154;
    const width=label.length>12?' textLength="'+maxWidth+'" lengthAdjust="spacingAndGlyphs"':'';
    s+=dot(241,y-7,6.3,palette[i])+
      txt(258,y,label,label.length>10?18:21,ink,500,'start',width)+
      txt(496,y,percent(share),21,palette[i],700,'end');
  }
  wheel+='<g class="dial">'+ring(96,sky,2.5,' stroke-dasharray="24 277.6"')+dot(96,0,4,sky)+dot(-96,0,4,sky)+'</g>';
  wheel+=glyph('code',0,0,mint,52,1.65);
  return s+group(118,199,wheel);
}

export function render(stats,mobile=false) {
  const {repos,commits,merged,languages}=stats;
  const rows=[[repos,'Public repos','repo',mint],[commits,'Public commits','commit',blue],
    [merged,'Merged PRs','merge',violet],[languages.length,'Languages','layers',sky]];
  const sum=items=>items.reduce((acc,[,bytes])=>acc+bytes,0);
  const sizes=languages.length>5?[...languages.slice(0,4),['Other',sum(languages.slice(4))]]:languages;
  const total=sum(languages);
  if (!total) throw Error('Missing language bytes');
  const shares=sizes.map(([name,bytes])=>[name,bytes/total]);
  const percent=n=>n<.0005?'<0.1%':(n*100).toFixed(1)+'%';
  const description=[...rows.map(([v,k])=>k+' '+v),...shares.map(([k,v])=>k+' '+percent(v))].join(', ');
  return svg(mobile?520:1060,mobile?692:336,'GitHub stats and most used languages',description,
    statTiles(rows)+group(mobile?0:540,mobile?356:0,languagePanel(shares,percent)));
}

const plural = (n,unit) => number(n)+' '+unit+(n===1?'':'s');
const duration = n => plural(n,'day');

function streaks(days,summary,mobile) {
  const {total,current,best}=summary;
  const metrics=[
    ['Contributions',number(total),'Since '+short(days[0].date)+' '+days[0].date.slice(0,4),'blocks',blue],
    ['Current streak',duration(current.days),range(current),'flame',mint],
    ['Longest streak',duration(best.days),range(best),'cup',violet]
  ];
  return metrics.map(([label,value,detail,mark,color],i)=>{
    const focus=i===1, compact=mobile&&!focus;
    const w=mobile?(focus?540:261):(focus?360:332);
    const h=mobile?(focus?142:159):168;
    const x=mobile?(i===2?279:0):[0,350,728][i], y=mobile&&!focus?159:0;
    let s=frame(w,h);
    s+=box(w-110,7,102,h-14,11,'url(#mesh)','none');
    if (focus) s+=box(1,1,w-2,h-2,17,'none','#268889',1.8);
    const cx=mobile&&focus?77:compact?40:50;
    const cy=mobile&&focus?71:compact?45:68;
    const r=mobile&&focus?44:compact?24:30;
    let badge=dot(0,0,r*1.55,'url(#halo)')+dot(0,0,r,color,.08)+ring(r,color,1.6,' opacity=".52"');
    if(focus) badge+='<g class="pulse">'+ring(r+5,color,2,' stroke-dasharray="10 10" opacity=".74"')+'</g>';
    badge+=glyph(mark,0,0,color,r*1.16,1.85);
    s+=group(cx,cy,badge);
    const left=mobile&&focus?149:compact?80:100;
    const top=mobile&&focus?38:compact?53:48;
    s+=txt(left,top,label,compact?20:22,ink,600);
    const space=compact?w-25:w-left-10;
    s+='<g class="arrive">'+txt(compact?w/2:left,compact?105:top+51,value,
      Math.min(42,space/(value.length*.57)),color,700,compact?'middle':'start')+'</g>';
    const fit=detail.length>22&&compact?' textLength="232" lengthAdjust="spacingAndGlyphs"':'';
    if (!mobile) s+=path('M22 119H'+(w-22),border,1.2);
    s+=txt(mobile&&focus?left:w/2,compact?139:mobile?121:149,detail,compact?18:20,muted,400,mobile&&focus?'start':'middle',fit);
    return group(x,y,s);
  }).join('');
}

function graph(series,mobile) {
  const w=mobile?540:1060,h=mobile?385:361;
  const capDay=Math.max(...series.map(d=>d.n)), peak=series.find(d=>d.n===capDay);
  const sum=series.reduce((n,d)=>n+d.n,0), active=series.filter(d=>d.n>0).length;
  const step=Math.max(1, Math.ceil(capDay/4)), cap=step*4;
  const left=Math.max(48, 26+String(cap).length*12), right=w-29, top=88,bottom=h-108;
  const px=i=>series.length===1?right:+(left+(right-left)*i/(series.length-1)).toFixed(2);
  const py=n=>+(bottom-(bottom-top)*n/cap).toFixed(2);
  let s=frame(w,h)+glyph('pulse',37,31,mint,30,2.1)+txt(66,40,'Daily contributions',25,ink,700);
  s+=txt(w-26,39,series.length===1?'Today':'Last '+duration(series.length),21,sky,600,'end');
  s+=path('M2 62H'+(w-2)+'M2 '+(h-62)+'H'+(w-2),border,1.3);
  for(let n=0;n<=cap;n+=step){
    const y=py(n);
    s+=txt(left-14,y+6,number(n),18,muted,400,'end')+
      path('M'+left+' '+y+'H'+right,'#304c67',1,n?' stroke-dasharray="3 6"':'');
  }
  const ticks=Math.min(series.length,mobile?4:7);
  for(let j=0;j<ticks;j++){
    const i=Math.round(j*(series.length-1)/Math.max(1,ticks-1)),x=px(i);
    s+=path('M'+x+' '+top+'V'+bottom,'#24405c',1,' opacity=".55"');
    s+=txt(x,bottom+30,short(series[i].date),18,muted,400,i===series.length-1?'end':i===0?'start':'middle');
  }
  const line=series.map(({n},i)=>(i?'L':'M')+px(i)+' '+py(n)).join(' ');
  if (series.length>1) {
    // Keep a visible baseline, including when every day in the window is zero.
    const stroke=capDay?'url(#trace)':blue;
    s+=`<path d="${line}V${bottom}H${left}Z" fill="url(#area)"/>`;
    s+=path(line,stroke,9,' opacity=".16"')+path(line,stroke,3.6,' class="draw" pathLength="1000" stroke-dasharray="1000 1000"');
    if(capDay) s+=path(line,'#d6fffc',3.8,' class="signal" pathLength="1000" stroke-dasharray="64 1200" stroke-dashoffset="95" opacity=".82"');
  }
  series.forEach(({date,n},i)=>{
    const x=px(i),y=py(n);
    s+='<g><title>'+date+' · '+n+'</title>';
    if (capDay&&series[i]===peak) {
      s+=group(x,y,'<g class="pulse">'+dot(0,0,15,mint,.17)+ring(11,mint,1.3)+'</g>');
    }
    s+=dot(x,y,n?5.4:2.7,n?mint:'#96bdf6')+(n?dot(x,y,2.5,'#092138'):'')+'</g>';
  });
  const footer=[plural(sum,'contribution'),plural(active,'active day'),capDay?'Peak '+number(capDay)+' · '+short(peak.date):'No peak'];
  const cols=mobile?[.2,.515,.815]:[1/6,.5,5/6];
  for(const [i,label] of footer.entries()){
    const color=[mint,blue,violet][i];
    const width=mobile?[194,140,180][i]:319;
    const size=mobile?19:22;
    const fit=label.length*size*.5>width?' textLength="'+width+'" lengthAdjust="spacingAndGlyphs"':'';
    s+=txt(w*cols[i],h-23,label,size,color,600,'middle',fit);
    if(i<2) {
      const x=mobile?[202,354][i]:w*(i+1)/3;
      s+=path('M'+x+' '+(h-43)+'v24','#315475',1.5);
    }
  }
  return s;
}

export function activity(days,mobile=false) {
  if (!days.length) throw Error('Empty calendar');
  const summary=summarize(days),{total,current,best}=summary;
  const series=days.slice(-30),sum=series.reduce((n,d)=>n+d.n,0);
  const peak=series.reduce((a,b)=>a.n>=b.n?a:b);
  const desc=number(total)+' contributions since '+days[0].date+'. Current streak '+duration(current.days)+
    '. Longest streak '+duration(best.days)+'. '+sum+' contributions over '+duration(series.length)+'.'+
    (peak.n?' Peak of '+peak.n+' on '+peak.date+'.':'');
  return svg(mobile?540:1060,mobile?721:547,'GitHub contribution streaks and daily activity',desc,
    streaks(days,summary,mobile)+group(0,mobile?336:186,graph(series,mobile)));
}

// Some browsers ignore a viewer's motion preference inside an SVG loaded as an image.
// The README uses <picture> to choose a script-free, animation-free copy explicitly.
export function variants(name,draw,data) {
  const out={};
  for(const mobile of [false,true]) {
    const card=draw(data,mobile), suffix=mobile?'-mobile.svg':'.svg';
    out[name+suffix]=card;
    out[name+'-still'+suffix]=card.replace(/<style>[\s\S]*?<\/style>/,'')
      .replace(/ style="animation-delay:[^"]+"/g,'');
  }
  return out;
}

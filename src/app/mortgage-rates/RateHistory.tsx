import styles from './rates.module.css';
type Sample = [string,number,number];
// Freddie Mac PMMS observations from FRED, MORTGAGE30US and MORTGAGE15US.
const history:Sample[]=[["2026-09-17",6.95,6.26],["2026-09-24",7.03,6.42],["2026-10-01",7.28,6.60],["2026-10-08",7.40,6.73],["2026-10-15",7.40,6.71],["2026-10-22",7.32,6.68],["2026-10-29",7.24,6.60],["2026-11-05",7.18,6.57],["2026-11-12",7.11,6.45],["2026-11-19",7.28,6.66],["2026-11-25",7.21,6.54],["2026-12-03",7.21,6.50],["2026-12-10",7.23,6.51]];
const day=(x:string)=>Date.parse(x+'T00:00:00Z');
const formatter=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
const fmt=(d:string)=>formatter.format(day(d));
export default function RateHistory({date,thirty,fifteen}:{date:string;thirty:number;fifteen:number}){
 const last=history[history.length-1][0];
 const list:Sample[]=date===last?[...history.slice(0,-1),[date,thirty,fifteen]]:day(date)>day(last)&&day(date)-day(last)<=9*86400000?[...history.slice(1),[date,thirty,fifteen]]:history;
 const [a]=list,b=list[list.length-1];const nums=list.flatMap(s=>[s[1],s[2]]);
 const lo=Math.floor(Math.min(...nums)*2)/2,hi=Math.ceil(Math.max(...nums)*2)/2;
 const x=(d:string)=>39+(day(d)-day(a[0]))/(day(b[0])-day(a[0]))*303;
 const y=(v:number)=>129-(v-lo)/(hi-lo||1)*112;
 const lines=Array.from({length:Math.round((hi-lo)*2)+1},(_,i)=>lo+i*.5);
 return <figure className={styles.chart}>
 <div className={styles.legend}><span>30-year fixed</span><span>15-year fixed</span></div>
 <svg viewBox="0 0 360 155" role="img" aria-labelledby="rate-chart-title rate-chart-desc">
 <title id="rate-chart-title">Freddie Mac weekly mortgage rate trend</title><desc id="rate-chart-desc">Both fixed-rate series from {fmt(a[0])} to {fmt(b[0])}. Exact release dates and rates are in the table below.</desc>
 {lines.map(v=><g key={v}><line x1="39" x2="342" y1={y(v)} y2={y(v)} stroke="#d2e1e5"/><text x="2" y={y(v)+4} fill="#40576a" fontSize="10">{v.toFixed(1)}%</text></g>)}
 {[1,2].map(k=><g key={k}><polyline fill="none" stroke={k===1?'#08736b':'#2450ac'} strokeWidth="2.6" strokeDasharray={k===2?'5 4':undefined} strokeLinejoin="round" points={list.map(s=>x(s[0])+','+y(s[k as 1|2])).join(' ')}/><circle cx={x(b[0])} cy={y(b[k as 1|2])} r="3.6" fill={k===1?'#08736b':'#2450ac'}/></g>)}
 {[a,list[6],b].map((s,i)=><text key={s[0]} x={x(s[0])} y="150" textAnchor={i===0?'start':i===2?'end':'middle'} fill="#40576a" fontSize="10">{fmt(s[0])}</text>)}
 </svg>
 <figcaption className={styles.caption}>{list.length} weekly observations through <time dateTime={b[0]}>{b[0]}</time>. Source: Freddie Mac via <a href="https://fred.stlouisfed.org/series/MORTGAGE30US">FRED 30-year</a> and <a href="https://fred.stlouisfed.org/series/MORTGAGE15US">15-year</a>.</figcaption>
 <details className={styles.disclosure}><summary>See exact weekly rates</summary><table><thead><tr><th scope="col">Release</th><th scope="col">30-year</th><th scope="col">15-year</th></tr></thead><tbody>{[...list].reverse().map(s=><tr key={s[0]}><th scope="row"><time dateTime={s[0]}>{fmt(s[0])}</time></th><td>{s[1].toFixed(2)}%</td><td>{s[2].toFixed(2)}%</td></tr>)}</tbody></table></details>
 </figure>
}

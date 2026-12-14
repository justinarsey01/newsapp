import './globals.css';import ThemeToggle from './ThemeToggle';import AdSlot from './AdSlot';import CatNav from './CatNav';import PublicOnly from './PublicOnly';import StatePicker from './StatePicker';import BreakingTicker from './BreakingTicker';import Subscribe from './Subscribe';import PwaRegister from './PwaRegister';import InstallBanner from './InstallBanner';import OfflineSync from './OfflineSync';import PushButton from './PushButton';import {supabase} from '../lib/supabase';
export const metadata={title:{default:'The Daily',template:'%s | The Daily'},description:'Latest news',icons:{apple:'/icon-192.png'}};
export const viewport={themeColor:'#0a7a3d'};
export const revalidate=300;
const Co=[['about','About us'],['contact','Contact us'],['advertise','Advertise with us'],['privacy','Privacy policy'],['terms','Terms of service']];
export default async function L({children}){
 const {data:cats}=await supabase.from('categories').select('name,slug').order('name').limit(12);const c=cats||[];const {data:so}=await supabase.from('app_settings').select('value').eq('key','social').maybeSingle();const soc=Object.entries(so?.value||{}).filter(([k,v])=>v);
 return <html lang="en"><head><link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL}/></head><body><PwaRegister/><InstallBanner/><OfflineSync/>
 <PublicOnly><BreakingTicker/></PublicOnly>
 <PublicOnly><header className="top"><a href="/" className="logo">The<span>Daily</span></a><CatNav cats={c}/>
  <div className="tools"><a className="subbtn" href="/send-news">Send news</a><a className="subbtn" href="#subscribe">Subscribe</a><PushButton/><ThemeToggle/><a className="circle" href="/search" aria-label="Search">⌕</a></div></header></PublicOnly>
 <PublicOnly><AdSlot name="ad_header"/></PublicOnly>{children}<PublicOnly><Subscribe/></PublicOnly>
 <PublicOnly><footer className="foot"><div className="fgrid">
  <div><a href="/" className="logo">The<span>Daily</span></a><p>Breaking news, politics, business, sports and entertainment, reported clearly and updated all day.</p></div>
  <div><h4>Sections</h4>{c.map(x=><a key={x.slug} href={`/category/${x.slug}`}>{x.name}</a>)}</div>
  <div><h4>Company</h4><a href="/send-news">Send us news</a><a href="/report">Report traffic or weather</a>{Co.map(([s,t])=><a key={s} href={`/p/${s}`}>{t}</a>)}</div></div>
  <div className="fsend"><a className="sendbtn" href="/send-news">Send us news</a></div>
  <div className="fsoc">{soc.map(([k,v])=><a key={k} href={/^https?:/i.test(v)?v:'https://'+v} target="_blank" rel="noopener noreferrer">{k}</a>)}</div>
  <div className="fbar"><StatePicker/><span>© {new Date().getFullYear()} The Daily. All rights reserved.</span><a href="/admin">Admin</a></div></footer></PublicOnly>
 </body></html>}

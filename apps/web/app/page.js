import {supabase} from '../lib/supabase';import Card,{Row} from './Card';import AdSlot from './AdSlot';import MyState from './MyState';
export const revalidate=60;
export default async function Home(){
 const {data}=await supabase.from('articles').select('title,slug,excerpt,cover_image_url,is_breaking,is_sponsored,published_at,categories(name,slug)')
  .eq('status','published').lte('published_at',new Date().toISOString()).order('published_at',{ascending:false}).limit(150);
 const all=data||[];const spons=all.filter(a=>a.is_sponsored).slice(0,4);const l=all.filter(a=>!a.is_sponsored);
 if(!l.length)return <main><p className="mut">No stories yet. Publish one from the admin.</p></main>;
 const head=[...l.filter(a=>a.is_breaking),...l.filter(a=>!a.is_breaking)].slice(0,3);
 const latest=l.filter(a=>!head.includes(a)).slice(0,6);
 const by={};l.forEach(a=>{const c=a.categories;if(c)(by[c.slug]=by[c.slug]||{...c,items:[]}).items.push(a)});
 return <main><h3 className="sec"><span>HEADLINES</span></h3>
  <div className="hero"><div className="left">{head.slice(1).map(a=><Card key={a.slug} a={a}/>)}</div><Card a={head[0]} big/><aside><AdSlot name="ad_sidebar"/></aside></div>
  <MyState/>
  {latest.length>0&&<section className="csec"><h3 className="sec"><span>LATEST NEWS</span></h3><div className="rows">{latest.map(a=><Row key={a.slug} a={a}/>)}</div></section>}
  {spons.length>0&&<section className="csec promo"><h3 className="sec"><span>PROMOTED</span></h3><p className="mut" style={{textAlign:'center'}}>Paid and partner content, clearly separated from newsroom reporting.</p><div className="rows">{spons.map(a=><Row key={a.slug} a={a}/>)}</div></section>}{Object.values(by).map((c,i)=><div key={c.slug}><section className="csec cat"><h3 className="sec"><a href={`/category/${c.slug}`}><span>{c.name.toUpperCase()}</span></a></h3>
   <div className="csplit"><Card a={c.items[0]} big/><div className="rows two">{c.items.slice(1,9).map(a=><Row key={a.slug} a={a}/>)}</div></div>
   <div style={{textAlign:'center'}}><a className="morebtn" href={`/category/${c.slug}`}>More {c.name} →</a></div></section>
   {i%2===0&&<AdSlot name="ad_inline"/>}</div>)}</main>}

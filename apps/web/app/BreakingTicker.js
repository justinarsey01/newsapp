import {supabase} from '../lib/supabase';
export default async function BreakingTicker(){
 const {data}=await supabase.from('articles').select('title,slug').eq('status','published').eq('is_breaking',true).lte('published_at',new Date().toISOString()).order('published_at',{ascending:false}).limit(5);
 if(!data?.length)return null;
 const items=data.map(a=><a key={a.slug} href={`/article/${a.slug}`}>{a.title}</a>);
 return <div className="ticker" aria-label="Breaking news"><b>BREAKING</b><div className="tkwrap"><div className="tktrack">{items}{items}</div></div></div>}

import {supabase} from '../lib/supabase';import AdClient from './AdClient';
const MAP={ad_header:'header',ad_sidebar:'sidebar',ad_inline:'inline',ad_article:'article'};
export default async function AdSlot({name,className=''}){
 const {data}=await supabase.from('app_settings').select('value').eq('key',name).maybeSingle();const v=data?.value;
 const fb=/^https:\/\//i.test(v?.image||'')?{image:v.image,link:/^https?:\/\//i.test(v.link||'')?v.link:''}:null;
 return <AdClient placement={MAP[name]||'inline'} fallback={fb} className={className}/>}

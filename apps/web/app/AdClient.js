'use client';
import {useEffect,useRef,useState} from 'react';import {sbBrowser} from '../lib/auth';
export default function AdClient({placement,fallback,className=''}){
 const [ad,setAd]=useState(null),box=useRef(null),counted=useRef(false);
 useEffect(()=>{let live=true,st='';try{st=localStorage.getItem('state')||''}catch(e){}
  sbBrowser().rpc('get_ad',{p_state:st==='all'?'':st,p_placement:placement}).then(r=>{const d=Array.isArray(r.data)?r.data[0]:r.data;if(live&&d&&/^https:\/\//i.test(d.image_url||''))setAd(d)});
  return()=>{live=false}},[placement]);
 useEffect(()=>{if(!ad||!box.current||typeof IntersectionObserver==='undefined')return;
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!counted.current){counted.current=true;sbBrowser().rpc('ad_event',{p_id:ad.id,p_kind:'view'});io.disconnect()}},{threshold:.5});
  io.observe(box.current);return()=>io.disconnect()},[ad]);
 const show=ad?{image:ad.image_url,link:/^https?:\/\//i.test(ad.link_url||'')?ad.link_url:''}:fallback;
 if(!show)return null;
 return <div ref={box} className={'ad '+className}><small>ADVERTISEMENT</small>
  <a href={show.link||'#'} rel="sponsored noopener noreferrer" target="_blank" onClick={()=>{if(ad)sbBrowser().rpc('ad_event',{p_id:ad.id,p_kind:'click'})}}><img src={show.image} alt="Advertisement"/></a></div>}

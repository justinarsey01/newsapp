'use client';
import {useEffect,useState} from 'react';import {sbBrowser} from '../lib/auth';import {STATES} from '../lib/states';import {Row} from './Card';
export default function MyState(){
 const [slug,setSlug]=useState(''),[items,setItems]=useState([]);
 useEffect(()=>{const read=()=>{try{setSlug(localStorage.getItem('state')||'')}catch(e){}};read();window.addEventListener('statechange',read);return()=>window.removeEventListener('statechange',read)},[]);
 useEffect(()=>{if(!slug||slug==='all'){setItems([]);return}
  sbBrowser().from('articles').select('id,title,slug,cover_image_url,published_at,categories(name)').eq('status','published').contains('states',[slug]).order('published_at',{ascending:false}).limit(6).then(r=>setItems(r.data||[]))},[slug]);
 const name=(STATES.find(s=>s.slug===slug)||{}).name;
 if(!items.length||!name)return null;
 return <section className="csec"><h3 className="sec"><span>NEWS FOR {name.toUpperCase()}</span></h3><div className="rows">{items.map(a=><Row key={a.slug} a={a}/>)}</div></section>}

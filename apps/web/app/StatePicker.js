'use client';
import {useEffect,useState} from 'react';import {STATES} from '../lib/states';
const read=()=>{try{return localStorage.getItem('state')||''}catch(e){return ''}};
export default function StatePicker(){
 const [st,setSt]=useState(''),[open,setOpen]=useState(false),[q,setQ]=useState('');
 useEffect(()=>{const s=read();setSt(s);let asked='';try{asked=localStorage.getItem('stateAsked')||''}catch(e){}
  if(!s&&!asked){const t=setTimeout(()=>setOpen(true),1200);return()=>clearTimeout(t)}},[]);
 const close=()=>{try{localStorage.setItem('stateAsked','1')}catch(e){}setOpen(false)};
 const pick=slug=>{try{localStorage.setItem('state',slug);localStorage.setItem('stateAsked','1')}catch(e){}
  document.cookie='state='+slug+'; path=/; max-age=31536000; samesite=lax';setSt(slug);setOpen(false);window.dispatchEvent(new Event('statechange'))};
 const cur=STATES.find(s=>s.slug===st),list=STATES.filter(s=>s.name.toLowerCase().includes(q.toLowerCase()));
 return <>
  <button className="stchip" onClick={()=>setOpen(true)} aria-label="Choose your state"><span aria-hidden="true">📍</span><b>{cur?cur.name:st==='all'?'All Nigeria':'Choose state'}</b></button>
  {open&&<div className="stmodal" role="dialog" aria-modal="true" aria-label="Choose your state" onClick={e=>{if(e.target===e.currentTarget)close()}}>
   <div className="stbox"><h2>Choose your state</h2><p className="mut">We show news and offers near you. You can change this any time.</p>
    <input placeholder="Search states" value={q} onChange={e=>setQ(e.target.value)} autoFocus/>
    <div className="stgrid">{list.map(s=><button key={s.slug} className={'stopt'+(s.slug===st?' on':'')} onClick={()=>pick(s.slug)}>{s.name}</button>)}</div>
    <div className="stfoot"><button onClick={()=>pick('all')}>Skip, show all Nigeria</button><button onClick={close}>Close</button></div></div></div>}</>}

'use client';
import {useEffect,useState} from 'react';import {sbBrowser} from '../../lib/auth';import {STATES} from '../../lib/states';
const KINDS=[['traffic','🚗 Heavy traffic'],['accident','💥 Accident'],['flood','🌊 Flooding'],['roadwork','🚧 Road works'],['closure','⛔ Road closed'],['police','👮 Checkpoint'],['weather','🌦️ Weather']];
export default function ReportForm(){
 const sb=sbBrowser(),[user,setUser]=useState(undefined),[f,setF]=useState({kind:'traffic',state:'',city:'',place:'',details:'',contact:''}),[msg,setMsg]=useState(''),[done,setDone]=useState(false),[busy,setBusy]=useState(false);
 useEffect(()=>{let s='';try{s=localStorage.getItem('state')||''}catch(e){}setF(x=>({...x,state:s==='all'?'':s}));
  sb.auth.getUser().then(r=>setUser(r.data.user||null));const {data}=sb.auth.onAuthStateChange((_e,s2)=>setUser(s2?.user||null));return()=>data.subscription.unsubscribe()},[]);
 const set=k=>e=>setF({...f,[k]:e.target.value});
 const send=async()=>{setMsg('');if(f.place.trim().length<3)return setMsg('Tell us the road or area (at least 3 characters).');setBusy(true);
  const {error}=await sb.from('field_reports').insert({kind:f.kind,state:f.state||null,city:f.city.trim()||null,place:f.place.trim(),details:f.details.trim()||null,contact:f.contact.trim()||null});
  setBusy(false);if(error)return setMsg(error.message);setDone(true);setF({...f,city:'',place:'',details:'',contact:''})};
 if(user===undefined)return <p className="mut">Loading…</p>;
 if(!user)return <div className="card"><p>Please sign in with Google to send a report.</p><button className="gbtn" onClick={()=>sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href}})}>Sign in with Google</button></div>;
 if(done)return <div className="card"><h3>Thank you!</h3><p>Your report was sent to our team. We check reports before posting them.</p><button onClick={()=>setDone(false)}>Send another</button></div>;
 return <div className="card"><p className="mut">Signed in as {user.user_metadata?.full_name||user.email}. <button onClick={()=>sb.auth.signOut()}>Sign out</button></p>
  <label>What are you reporting?<select value={f.kind} onChange={set('kind')}>{KINDS.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
  <label>State<select value={f.state} onChange={set('state')}><option value="">Not sure</option>{STATES.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
  <input placeholder="Town or city (optional)" maxLength={60} value={f.city} onChange={set('city')}/>
  <input placeholder="Road or area, e.g. Third Mainland Bridge" maxLength={120} value={f.place} onChange={set('place')}/>
  <textarea rows={4} placeholder="What is happening? For traffic, say which direction. For weather, say what you see." maxLength={500} value={f.details} onChange={set('details')}/>
  <input placeholder="Phone or email (optional)" maxLength={120} value={f.contact} onChange={set('contact')}/>
  <button className="p" disabled={busy} onClick={send}>{busy?'Sending…':'Send report'}</button> <span className="mut">{msg}</span></div>}

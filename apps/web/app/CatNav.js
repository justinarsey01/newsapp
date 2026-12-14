'use client';
import {useEffect,useRef} from 'react';import {usePathname} from 'next/navigation';
export default function CatNav({cats}){
 const ref=useRef(),path=usePathname();
 const all=[{name:'LATEST',href:'/'},{name:'WEATHER',href:'/weather'},{name:'TRAFFIC',href:'/traffic'},...cats.map(c=>({name:c.name.toUpperCase(),href:`/category/${c.slug}`}))];
 const act=all.find(x=>x.href===path),rest=all.filter(x=>x!==act);
 useEffect(()=>{const el=ref.current;if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  el.scrollLeft=0;let paused=false,t,raf,pos=0;
  const pause=()=>{paused=true;clearTimeout(t)},resume=()=>{clearTimeout(t);t=setTimeout(()=>{pos=el.scrollLeft;paused=false},2500)};
  const step=()=>{if(!paused){pos+=0.35;if(pos>=el.scrollWidth/4)pos=0;el.scrollLeft=pos}raf=requestAnimationFrame(step)};
  const on=['pointerdown','touchstart','wheel','mouseenter','focusin'],off=['pointerup','touchend','mouseleave','focusout'];
  on.forEach(e=>el.addEventListener(e,pause,{passive:true}));off.forEach(e=>el.addEventListener(e,resume,{passive:true}));
  raf=requestAnimationFrame(step);
  return()=>{cancelAnimationFrame(raf);clearTimeout(t);on.forEach(e=>el.removeEventListener(e,pause));off.forEach(e=>el.removeEventListener(e,resume))}},[path]);
 const link=(x,i,pinned)=><a key={x.href} href={x.href} tabIndex={i?-1:undefined} className={'cl'+(pinned?' on pin':'')} aria-current={pinned?'page':undefined}>{x.name}</a>;
 return <div className="catwrap">{act&&link(act,0,true)}<nav className="links" ref={ref} aria-label="Categories"><div className="track">{[0,1,2,3].map(i=><span className="grp" key={i} aria-hidden={i?'true':undefined}>{rest.map(x=>link(x,i,false))}</span>)}</div></nav></div>}

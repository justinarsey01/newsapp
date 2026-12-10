'use client';
import {useEffect,useState} from 'react';
export default function ReadProgress(){const [p,setP]=useState(0);
 useEffect(()=>{const f=()=>{const h=document.documentElement,t=h.scrollHeight-h.clientHeight;setP(t>0?Math.min(100,h.scrollTop/t*100):0)};f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
 return <div className="rprog" style={{width:p+'%'}} aria-hidden="true"/>}

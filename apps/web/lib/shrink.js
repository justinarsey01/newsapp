const BRAND='The Daily';
export const prefs={frame:true};
try{if(typeof localStorage!=='undefined'&&localStorage.frameOff)prefs.frame=false}catch(e){}
export async function shrink(f,max=1600){
 if(!f.type.startsWith('image/')||f.type==='image/gif'||f.type==='image/svg+xml')return f;
 try{const b=await createImageBitmap(f),s=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');
  c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/webp',0.82));
  return blob&&blob.size<f.size?new File([blob],f.name.replace(/\.[^.]+$/,'')+'.webp',{type:'image/webp'}):f}catch(_){return f}}
// Draws the green and dark-gold brand frame into the picture itself, so a downloaded copy keeps it
export async function framed(f,max=1600){
 const base=await shrink(f,max);
 if(!base.type.startsWith('image/')||base.type==='image/gif'||base.type==='image/svg+xml')return base;
 try{const bm=await createImageBitmap(base),w=bm.width,h=bm.height,m=Math.min(w,h),t=Math.max(8,Math.round(m*0.03));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(bm,0,0,w,h);
  x.strokeStyle='#0a7a3d';x.lineWidth=t*2;x.strokeRect(0,0,w,h);
  x.strokeStyle='#b8860b';x.lineWidth=Math.max(2,Math.round(t*0.22));x.strokeRect(t,t,w-2*t,h-2*t);
  const r=t*3.4;x.fillStyle='#b8860b';
  x.beginPath();x.moveTo(0,0);x.lineTo(r,0);x.arc(0,0,r,0,Math.PI/2);x.closePath();x.fill();
  x.beginPath();x.moveTo(w,h);x.lineTo(w-r,h);x.arc(w,h,r,Math.PI,Math.PI*1.5);x.closePath();x.fill();
  const fs=Math.max(14,Math.round(m*0.04));x.font='700 '+fs+'px system-ui,Arial,sans-serif';x.textBaseline='middle';
  const tw=x.measureText(BRAND).width,pad=Math.round(fs*0.6),bw=tw+pad*2,bh=fs+pad,bx=t+Math.round(fs*0.5),by=h-t-Math.round(fs*0.5)-bh;
  x.fillStyle='rgba(6,77,39,0.92)';x.beginPath();if(x.roundRect)x.roundRect(bx,by,bw,bh,bh/2);else x.rect(bx,by,bw,bh);x.fill();
  x.fillStyle='#e6c35c';x.fillText(BRAND,bx+pad,by+bh/2+1);
  const blob=await new Promise(res=>c.toBlob(res,'image/webp',0.88));
  return blob?new File([blob],base.name.replace(/\.[^.]+$/,'')+'.webp',{type:'image/webp'}):base}catch(e){return base}}

/* The map: a modelled relief picture, crisp coasts on top, flowing rivers, places and routes of light.
   MapV(el,{ids,route,tap,pad}) returns {go,route,set,kill}. Drag, pinch, wheel and double tap all work. */
const MapV=(()=>{
 const K=.89,X0=22,X1=62,Y0=9,Y1=44,TAU=Math.PI*2;let img=null,PS=null;
 const load=()=>img??=(()=>{const i=new Image;i.src='s/map.jpg';return i;})();
 const path=(a,shut)=>{const p=new Path2D;for(let i=0;i<a.length;i+=2)i?p.lineTo(a[i],-a[i+1]):p.moveTo(a[0],-a[1]);if(shut)p.closePath();return p;};
 const paths=()=>PS??={sea:GEO.sea.map(a=>path(a,1)),isl:[...GEO.isl,...GEO.lak].map(a=>path(a,1)),riv:GEO.riv.map(a=>path(a))};
 const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),css=(c,o=1)=>`rgba(${c},${o})`;
 /* a gentle arc between two places */
 const arc=(a,b,bend=.16,n=40)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],c=[mx-dy*bend,my+dx*bend],P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([(1-t)**2*a[0]+2*(1-t)*t*c[0]+t*t*b[0],(1-t)**2*a[1]+2*(1-t)*t*c[1]+t*t*b[1]]);}return P;};
 const star=(c,x,y,r)=>{c.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,q=i%2?r*.58:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();};
 return(el,o)=>{const cv=el.querySelector('canvas'),A=o.A||[189,245,201],B=o.B||[20,110,66],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;load();paths();
  let cam=null,to=null,ids=o.ids||[],cur=o.cur||null,rt=[],rt0=0,W=0,H=0,D=1,raf=0,dead=0,hit=[],drag=0,vis=true;const pad=o.pad||{t:0,b:0};
  const size=()=>{D=Math.min(2.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;const w=Math.round(W*D),h=Math.round(H*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}};size();
  const minS=()=>Math.max(W/((X1-X0)*K),H/(Y1-Y0)*.62),maxS=()=>420,free=()=>H-pad.t-pad.b;
  const clampC=c=>{c.s=cl(c.s,minS(),maxS());const hw=W/2/(K*c.s),up=(H/2)/c.s;c.x=cl(c.x,Math.min(X0+hw,42),Math.max(X1-hw,42));c.y=cl(c.y,Math.min(Y0+up*.7,26),Math.max(Y1-up*.7,27));return c;};
  /* fit a list of points into the free part of the canvas */
  const fit=(P,min=2.6)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=Math.max(min,(x1-x0)*1.45+.6),h=Math.max(min,(y1-y0)*1.5+.6),s=Math.min(W/(w*K),free()/h);const c={x:(x0+x1)/2,y:(y0+y1)/2,s};c.y+=(pad.t-pad.b)/2/c.s;return clampC(c);};
  const pt=id=>[PL[id][1],PL[id][2]];
  const X=l=>(l-cam.x)*K*cam.s+W/2,Y=l=>(cam.y-l)*cam.s+H/2;
  const kick=()=>{if(!raf&&!dead)raf=requestAnimationFrame(draw);};
  const t0=performance.now();let last=0;
  function draw(now){raf=0;if(dead||!cv.isConnected){dead=1;return;}if(document.hidden||!vis){setTimeout(kick,400);return;}
   const dt=Math.min(.05,(now-last)/1000||.016);last=now;const t=calm?2:(now-t0)/1000;size();if(!W||!H){setTimeout(kick,200);return;}
   if(!cam){cam=to?{...to}:fit(ids.map(pt),8);to=to||{...cam};}
   if(!drag){const k=calm?1:1-Math.exp(-dt*3.1);cam.x+=(to.x-cam.x)*k;cam.y+=(to.y-cam.y)*k;cam.s*=Math.pow(to.s/cam.s,k);}
   const c=cv.getContext('2d');c.setTransform(D,0,0,D,0,0);c.fillStyle='#060504';c.fillRect(0,0,W,H);c.lineCap=c.lineJoin='round';
   if(img.complete&&img.naturalWidth){c.imageSmoothingQuality='high';c.drawImage(img,X(X0),Y(Y1),(X1-X0)*K*cam.s,(Y1-Y0)*cam.s);}else if(!img.onload)img.onload=kick;
   /* very close, the relief has nothing more to show, so it steps back */
   {const k=cl((cam.s-90)/260,0,1);if(k>0){c.fillStyle=`rgba(8,7,5,${k*.72})`;c.fillRect(0,0,W,H);}}
   /* coasts and rivers, in degrees */
   const vec=(ps,w,col,dash,off)=>{c.save();c.setTransform(D*K*cam.s,0,0,D*cam.s,D*(W/2-cam.x*K*cam.s),D*(H/2+cam.y*cam.s));c.lineWidth=w/cam.s;c.strokeStyle=col;if(dash){c.setLineDash(dash.map(v=>v/cam.s));c.lineDashOffset=off/cam.s;}ps.forEach(p=>c.stroke(p));c.restore();};
   const z=cl((cam.s-14)/40,0,1);vec(PS.sea,1.1,css(A,.16+.3*z));vec(PS.isl,1,css(A,.14+.28*z));vec(PS.riv,2.4,css(B,.55));vec(PS.riv,1.2,css(A,.5),[2,11],-t*13);
   /* the vignette keeps the words readable */
   const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.72)');g.addColorStop(.2,'rgba(0,0,0,0)');g.addColorStop(.74,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.9)');c.fillStyle=g;c.fillRect(0,0,W,H);
   /* routes */
   const T=calm?99:(now-rt0)/1000;let acc=0;rt.forEach((P,i)=>{const L=P.map(p=>[X(p[0]),Y(p[1])]),len=.9,f=cl((T-acc)/len,0,1);acc+=len*.92;if(f<=0)return;const n=Math.max(1,Math.floor((L.length-1)*f)),old=o.trail&&i<rt.length-1;
    c.beginPath();L.slice(0,n+1).forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=css(A,old?.10:.22);c.lineWidth=old?4:7;c.stroke();c.strokeStyle=css(A,old?.42:.95);c.lineWidth=old?1.2:1.9;c.stroke();
    for(let k=4;k<=n;k+=6){c.fillStyle=css(mix(A,[255,255,255],.5),old?.5:.95);c.beginPath();c.arc(L[k][0],L[k][1],old?1.3:2,0,7);c.fill();}
    if(f>=1&&!old&&!calm){const u=(t*.32+i*.37)%1*(L.length-1),k=Math.floor(u),q=u-k,p=L[k],r=L[Math.min(L.length-1,k+1)],x=p[0]+(r[0]-p[0])*q,y=p[1]+(r[1]-p[1])*q,gg=c.createRadialGradient(x,y,0,x,y,15);gg.addColorStop(0,'rgba(255,255,255,.95)');gg.addColorStop(.25,css(A,.7));gg.addColorStop(1,css(A,0));c.fillStyle=gg;c.fillRect(x-15,y-15,30,30);}});
   /* places */
   hit=[];const box=[];const S=[...new Set(ids)].map(id=>({id,p:PL[id],on:id===cur})).sort((a,b)=>b.on-a.on);
   S.forEach(({id,p,on})=>{const x=X(p[1]),y=Y(p[2]);if(x<-30||y<-30||x>W+30||y>H+30)return;hit.push([x,y,id]);const r=on?7:4.6;
    if(on){const q=calm?.5:(t*.6)%1;c.strokeStyle=css(A,(1-q)*.8);c.lineWidth=1.6;c.beginPath();c.arc(x,y,8+q*26,0,7);c.stroke();}
    const gg=c.createRadialGradient(x,y,0,x,y,on?26:15);gg.addColorStop(0,css(A,on?.75:.5));gg.addColorStop(1,css(A,0));c.fillStyle=gg;c.fillRect(x-26,y-26,52,52);
    if(p[3]==='t'){c.fillStyle='#120f0a';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.setLineDash([2.6,2.4]);c.strokeStyle=css(A);c.lineWidth=1.5;c.stroke();c.setLineDash([]);}
    else{star(c,x,y,r*1.25);c.fillStyle=p[3]==='q'?'#fdfcfa':css(A);c.fill();}});
   c.textAlign='left';c.font='600 13px Poppins,sans-serif';c.textBaseline='middle';
   S.forEach(({id,p,on})=>{const x=X(p[1]),y=Y(p[2]);if(x<-10||y<4||x>W+10||y>H-4)return;const s=p[0],w=c.measureText(s).width,C=[[x+12,y],[x-12-w,y],[x-w/2,y-18],[x-w/2,y+18]];for(const[a,b]of C){const R=[a-3,b-10,a+w+3,b+10];if(!on&&(R[0]<4||R[2]>W-4||box.some(q=>q[0]<R[2]&&q[2]>R[0]&&q[1]<R[3]&&q[3]>R[1])||S.some(o=>o.id!==id&&X(o.p[1])>R[0]-4&&X(o.p[1])<R[2]+4&&Y(o.p[2])>R[1]&&Y(o.p[2])<R[3])))continue;let aa=on?cl(a,6,W-w-6):a;box.push([aa-3,b-10,aa+w+3,b+10]);c.strokeStyle='rgba(7,6,5,.88)';c.lineWidth=4;c.strokeText(s,aa,b);c.fillStyle=on?'#fff':css(mix(A,[255,255,255],.45),.95);c.fillText(s,aa,b);break;}});
   /* a scale bar: one degree of latitude is about 111 km */
   if(!o.still){const km=W*.24/cam.s*111,n=[1,2,5,10,20,50,100,200,500,1000].filter(v=>v<=km).pop()||1,w=n/111*cam.s,x=W-16-w,y=pad.t-14;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y-4);c.lineTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y-4);c.stroke();c.font='500 13px Poppins,sans-serif';c.textAlign='right';c.fillStyle='rgba(255,255,255,.8)';c.fillText(n+' km',W-16,y-13);c.textAlign='left';}
   o.frame?.(c,W,H,t);
   if(!calm||Math.abs(cam.s-to.s)>.01||T<acc+1)kick();}
  /* touch */
  const pts=new Map;let p0=null,moved=0,tap=0;const mid=()=>{const v=[...pts.values()];return v.length>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2,Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1])]:[v[0][0],v[0][1],0];};
  const zoom=(f,x,y)=>{const lx=(x-W/2)/(K*cam.s)+cam.x,ly=cam.y-(y-H/2)/cam.s;const s=cl(cam.s*f,minS(),maxS());const n={s,x:lx-(x-W/2)/(K*s),y:ly+(y-H/2)/s};return clampC(n);};
  const loc=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
  if(o.still!==1){cv.style.touchAction='none';
  cv.addEventListener('pointerdown',e=>{if(!cam)return;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,loc(e));p0=mid();if(pts.size===1)moved=0;drag=1;});
  cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,loc(e));const m=mid();if(p0[2]&&m[2]){cam=zoom(m[2]/p0[2],m[0],m[1]);moved=99;}cam.x-=(m[0]-p0[0])/(K*cam.s);cam.y+=(m[1]-p0[1])/cam.s;moved+=Math.hypot(m[0]-p0[0],m[1]-p0[1]);clampC(cam);to={...cam};p0=m;kick();});
  const up=e=>{if(!pts.has(e.pointerId))return;const q=loc(e);pts.delete(e.pointerId);if(pts.size){p0=mid();return;}drag=0;if(e.type==='pointerup'&&moved<9){const h=hit.map(h=>[Math.hypot(h[0]-q[0],h[1]-q[1]),h[2]]).sort((a,b)=>a[0]-b[0])[0];if(h&&h[0]<30){o.tap?.(h[1]);tap=0;}else{const n=performance.now();if(n-tap<330){to=zoom(2,q[0],q[1]);tap=0;}else tap=n;}}kick();};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('wheel',e=>{e.preventDefault();to=cam=zoom(Math.exp(-e.deltaY*.0016),...loc(e));to={...cam};kick();},{passive:false});}
  const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick();});io.observe(cv);const ro=new ResizeObserver(()=>{size();if(o.refit)to=o.refit(api);kick();});ro.observe(cv);kick();
  const api={go(P,min){size();to=fit(P.map(p=>typeof p==='string'?pt(p):p),min);kick();},set(i,c){ids=i;cur=c||null;kick();},cur(c){cur=c;kick();},
   route(list,skip=0){rt=[];for(let i=1;i<list.length;i++){const a=pt(list[i-1]),b=pt(list[i]);if(a[0]!==b[0]||a[1]!==b[1])rt.push(arc(a,b,i%2?.16:.12));}rt0=performance.now()-Math.min(skip,rt.length)*828;kick();},
   zoom(f){to=zoom(f,W/2,H/2);kick();},kill(){dead=1;io.disconnect();ro.disconnect();},pt};return api;};
})();

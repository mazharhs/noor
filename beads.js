/* The string of beads: 33 beads, a long head bead and a tassel, hung as a ring in space.
   Every count slides one bead over the gap at the front. The beads are pictures of real shaded spheres in 16 turns. */
const Beads=(()=>{
 const TAU=Math.PI*2,N=33,HEAD=2.4,SL=N+HEAD,PX=132,FR=16;let sheet=null;const load=()=>sheet??=(()=>{const i=new Image;i.src='s/beads_sheet.webp';return i;})();
 const MAT=[['Jade','#e2c382','#664b1e'],['Amber','#fad081','#7a4305'],['Onyx','#ecdcbd','#1c1710'],['Olive wood','#e2b679','#5a3413']];
 const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=cl(x);return x*x*(3-2*x);};
 /* a small wooden click, made on the spot */
 let ax=null;const click=(v=1,end)=>{try{ax??=new(window.AudioContext||window.webkitAudioContext);ax.resume?.();const t=ax.currentTime;for(const[f,q,g,d]of end?[[1180,9,.5,.05],[2360,7,.25,.04],[784,30,.22,.5]]:[[1500+Math.random()*260,8,.42,.035],[3100,6,.2,.02]]){const n=ax.createBufferSource(),b=ax.createBuffer(1,2205,44100),a=b.getChannelData(0);for(let i=0;i<2205;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/160);n.buffer=b;const F=ax.createBiquadFilter();F.type='bandpass';F.frequency.value=f;F.Q.value=q;const G=ax.createGain();G.gain.setValueAtTime(g*v*2.4,t);G.gain.exponentialRampToValueAtTime(.0004,t+d*4);n.connect(F).connect(G).connect(ax.destination);n.start(t);}}catch(e){}};
 return{MAT,N,click,load,start(cv,o){load();const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let tgt=o.n||0,pos=tgt,vel=0,wave=[],mat=o.mat||0,dead=0,last=0,D=1,pull=0;
  /* how far the ring has turned for a count: the head takes its own room after every 33 */
  const slot=c=>{const f=Math.floor(c),u=c-f,s=x=>x+Math.floor(x/N)*HEAD;return s(f)+(s(f+1)-s(f))*u;};
  const draw=now=>{if(dead||!cv.isConnected)return;if(!calm)requestAnimationFrame(draw);if(document.hidden)return;const dt=Math.min(.034,(now-last)/1000||.016);last=now;D=Math.min(2.5,devicePixelRatio||1);const W=cv.clientWidth,H=cv.clientHeight,w=Math.round(W*D),h=Math.round(H*D);if(!w)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
   if(calm){pos=tgt;}else{const a=(tgt+pull-pos)*210-vel*21;vel+=a*dt;pos+=vel*dt;}
   const t=now/1000,c=cv.getContext('2d');c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const M=MAT[mat],cx=W/2,cy=H*.44,RX=Math.min(W*.44,H*.52),RY=Math.min(RX*.80,H*.365),R0=Math.min(RX*.112,20);
   const g=c.createRadialGradient(cx,cy,8,cx,cy,RX*1.15);g.addColorStop(0,o.B(.62));g.addColorStop(.6,o.B(.24));g.addColorStop(1,o.B(0));c.fillStyle=g;c.fillRect(0,0,W,H);
   const turn=slot(Math.max(0,pos)),fr=turn-Math.floor(turn),gap=.115;
   wave=wave.filter(q=>now-q<1500);
   const at=(a)=>{/* a in turns, 0 = front bottom, positive to the right and up the back */const th=a*TAU,z=Math.cos(th),s=.80+.20*z;let y=cy+z*RY,x=cx+Math.sin(th)*RX*(.94+.06*z);for(const q of wave){const u=(now-q)/1000,d=Math.abs(a>.5?1-a:a<-.5?1+a:a);y-=Math.sin(cl((u*1.9-d)/.16)*Math.PI)*5.5*(1-u/1.5);}y+=Math.sin(t*.7+th)*1.3;return[x,y,s,z];};
   const G2=gap*.5,place=k=>{/* where slot k sits: beads keep even spacing on both sides, one bead at a time crosses the gap */let u=(k-turn)%SL;if(u<0)u+=SL;if(u>SL/2)u-=SL;const m=Math.abs(u);return m<.5?-G2+2*G2*ease(u+.5):Math.sign(u)*(G2+(m-.5)/(SL/2-.5)*(.5-G2));};
   const L=[];for(let i=0;i<N;i++)L.push({i,a:place(i+.5)});L.push({i:-1,a:place(N+HEAD/2)});L.forEach(b=>{[b.x,b.y,b.s,b.z]=at(b.a);});L.sort((p,q)=>p.z-q.z);
   /* the thread */
   c.lineCap='round';for(const back of[1,0]){c.beginPath();let on=0;for(let i=0;i<=120;i++){const a=i/120-.5,q=at(a);if((q[3]<0)!==!!back){on=0;continue;}on?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);on=1;}c.strokeStyle=back?'rgba(147,120,73,.35)':'rgba(209,178,115,.8)';c.lineWidth=back?1:1.6;c.stroke();}
   const im=sheet.complete&&sheet.naturalWidth;
   for(const b of L){const{x,y,s,z}=b,lit=.5+.5*ease((z+1.3)/1.9),r=R0*(.60+.40*(z+1)/2)*(s/.9+.0);
    if(b.i<0){/* head bead and tassel */const ang=Math.sin(t*1.1)*.05-vel*.035,LL=r*2.1;c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=.35+.65*lit;
     const G=c.createLinearGradient(-r,0,r,0);G.addColorStop(0,'#5d3f0d');G.addColorStop(.3,'#fae9ba');G.addColorStop(.5,'#d4a95c');G.addColorStop(1,'#493314');
     const T=c.createLinearGradient(-r*1.1,0,r*1.1,0);T.addColorStop(0,M[2]);T.addColorStop(.35,M[1]);T.addColorStop(1,M[2]);for(let q=-7;q<=7;q++){c.strokeStyle=T;c.lineWidth=r*.17;c.beginPath();c.moveTo(q*r*.05,LL*1.12);c.bezierCurveTo(q*r*.09,LL*1.5,q*r*.15,LL*2.0,q*r*.15+Math.sin(t*1.4+q*.5)*1.4,LL*2.5+Math.abs(q)*-.5);c.stroke();}
     c.fillStyle=G;c.beginPath();c.roundRect(-r*.30,LL*.98,r*.6,r*.42,r*.12);c.fill();
     const J=c.createLinearGradient(-r*.8,0,r*.8,0);J.addColorStop(0,M[2]);J.addColorStop(.32,M[1]);J.addColorStop(.42,'#fff');J.addColorStop(.52,M[1]);J.addColorStop(1,M[2]);c.fillStyle=J;c.beginPath();c.moveTo(0,-r*.55);c.bezierCurveTo(r*.72,-r*.2,r*.62,LL*.75,r*.26,LL);c.lineTo(-r*.26,LL);c.bezierCurveTo(-r*.62,LL*.75,-r*.72,-r*.2,0,-r*.55);c.fill();c.fillStyle=G;c.beginPath();c.arc(0,-r*.45,r*.36,0,7);c.fill();c.restore();continue;}
    /* soft shadow under, then the bead */
    if(z>-.2){c.fillStyle=`rgba(0,0,0,${.42*lit})`;c.beginPath();c.ellipse(x+r*.25,y+r*.55,r*1.02,r*.75,0,0,7);c.fill();}
    if(im){const f=((Math.floor((b.a*46+b.i*5+(z>.9?pos*3:pos*1.1))%FR)+FR)%FR);c.globalAlpha=1;c.drawImage(sheet,f*PX,mat*PX,PX,PX,x-r*1.06,y-r*1.06,r*2.12,r*2.12);if(lit<.97){c.fillStyle=`rgba(7,6,5,${(1-lit)*1.05})`;c.beginPath();c.arc(x,y,r*1.01,0,7);c.fill();}}
    else{c.fillStyle=M[1];c.beginPath();c.arc(x,y,r,0,7);c.fill();}}
   /* a light that lands on the bead just counted */
   if(!calm&&wave.length){const u=(now-wave[wave.length-1])/520;if(u<1){const q=at(-gap*.52);const G=c.createRadialGradient(q[0],q[1],0,q[0],q[1],R0*(1.6+u*3.2));G.addColorStop(0,o.A(.75*(1-u)));G.addColorStop(1,o.A(0));c.globalCompositeOperation='lighter';c.fillStyle=G;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';}}};
  requestAnimationFrame(draw);if(sheet.complete&&calm);else sheet.addEventListener('load',()=>calm&&requestAnimationFrame(draw));
  return{add(){tgt++;wave.push(performance.now());if(wave.length>4)wave.shift();if(calm)requestAnimationFrame(draw);},set(n){tgt=n;if(Math.abs(pos-n)>3){pos=n;vel=0;}if(calm)requestAnimationFrame(draw);},mat(m){mat=m;if(calm)requestAnimationFrame(draw);},pull(v){pull=v;},kill(){dead=1;}};}};
})();

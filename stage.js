/* The living picture: a rendered scene with its depth, light and water masks, drawn in WebGL so it drifts, ripples and glows. Carried over from Itihas V4.2.8. */
/* box of each window inside its picture (left, top, right, bottom) and how far down the subject steps out of the frame */
const WB=/*WB*/{"kaaba": [0.031, 0.164, 0.969, 0.878, 0.86], "medina": [0.047, 0.055, 0.953, 0.862, 0.8], "cave": [0.058, 0.08, 0.942, 0.82], "mushaf": [0.034, 0.061, 0.966, 0.778, 0.8], "lantern": [0.069, 0.03, 0.931, 0.753], "hall": [0.047, 0.055, 0.953, 0.87], "sea": [0.102, 0.03, 0.898, 0.887], "five": [0.034, 0.125, 0.966, 0.845, 0.8], "moon": [0.022, 0.103, 0.978, 0.83, 0.8], "beads": [0.058, 0.072, 0.942, 0.862, 0.76], "garden": [0.058, 0.072, 0.942, 0.862], "ark": [0.047, 0.08, 0.953, 0.803], "well": [0.036, 0.147, 0.964, 0.853]}/*end*/;
const FIRE=/*FIRE*/{}/*end*/,SOFT={};
const Stage=(()=>{
 const cv=document.getElementById('stage'),fb=document.getElementById('flat');let gl,pr,U={},ok=true;const tex={},want=new Set;
 let wa=0,waT=0,wg=1,wgT=1,wo=0,woT=0,drag=0,box=null,A=null,B=null,mix=1,t0=performance.now(),hs=0,hsT=0,look=0,lookT=0,tx=0,ty=0,gx=0,gy=0,dim=1,dimT=1,raf=0,dir=1,pan=.5,panT=.5,last=0,F=null,fa=0,fx=.5,fy=.5,P=null,cb=null,fk=1.1,glow=[1,.7,.4];
 const calm=matchMedia('(prefers-reduced-motion:reduce)');
 const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const FS=`precision highp float;uniform sampler2D A,Ad,B,Bd,Am,Bm;uniform vec4 va,vb;uniform vec3 wn;uniform vec2 sf,so,fA,fB;uniform float px1;uniform vec2 R;uniform float m,t,hs,dim,dir,pan,look;uniform vec2 tl;uniform vec4 v;uniform vec3 g;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 vec2 U0,Q0;
 vec3 pic(sampler2D I,sampler2D D,vec2 px,vec4 v,float z,vec2 f,out float dep){
  float s=v.w*z;vec2 u=vec2((px.x-R.x*.5)/(3.*s)+v.x,(px.y-v.z)/(4.*s)+v.y);
  vec2 q=u;for(int i=0;i<4;i++){float d=texture2D(D,q).r;q=u+tl*(d-.35)*(.034+.03*wn.x);}U0=u;Q0=q;float fg=0.;if(f.x>0.){vec2 w=q-f;float ev=exp(-dot(w/vec2(.085,.10),w/vec2(.085,.10))),up=smoothstep(.075,-.05,w.y);q.x+=(n(vec2(q.y*19.+t*2.1,t*.5))-.5)*.040*ev*up;q.y+=(n(vec2(q.x*26.,q.y*13.+t*2.7))-.5)*.026*ev*up;fg=(n(vec2(t*1.5,4.))*.7+n(vec2(t*3.9,9.))*.3-.5)*exp(-dot(w,w)*9.);}
  vec3 k=texture2D(D,q).rgb;dep=k.r;
  if(k.g>.35){float w=(q.y*q.y)*.006*k.g;q+=vec2(sin(q.y*190.-t*1.5+n(q*22.)*5.)*w,cos(q.x*70.+q.y*120.+t*1.1)*w*.5);}
  vec3 c=texture2D(I,q).rgb*(1.+.42*fg);float lum=dot(c,vec3(.3,.6,.1));
  c+=c*k.b*(.30*n(vec2(t*5.,1.))-.08);c*=1.+.05*k.b*sin(t*9.);return c;}
 // a window: x = distance to its frame, y = distance to the subject that steps out of it, z = how solid the subject is. In device pixels.
 vec3 win(sampler2D M,vec2 u,vec2 q,float S,float f,float so){vec2 a=clamp(u,vec2(.004),vec2(.996)),b=clamp(q,vec2(.004),vec2(.996));float o=max(max(-u.x,u.x-1.),max(-u.y,u.y-1.));
  float F=(texture2D(M,vec2(a.x*.5,a.y)).r*255.-128.)*.5*S/150.,G=(texture2D(M,vec2(.5+b.x*.5,b.y)).r*255.-128.)*.125*S/150.;if(o>0.){F=min(F,-o*3.*S);G=-20.*px1;}
  if(so>.5)G=o>0.?0.:texture2D(M,vec2(.5+b.x*.5,b.y)).r;
  return vec3(F,G,smoothstep(.0,.085,q.x)*smoothstep(1.,.915,q.x)*(f>1.?1.:1.-smoothstep(f,f+.19,q.y)));}
 void main(){vec2 px=vec2(gl_FragCoord.x-wn.y,R.y-gl_FragCoord.y);float da,db;
  float z=1.;vec3 a=pic(A,Ad,px,va,z+m*.10,fA,da),b=a,wa=vec3(0.),wb=wa;if(wn.x>0.)wb=wa=win(Am,U0,Q0,va.w,sf.x,so.x);if(m>0.){b=pic(B,Bd,px,vb,z+(1.-m)*.14,fB,db);if(wn.x>0.)wb=win(Bm,U0,Q0,vb.w,sf.y,so.y);}
  float e=n(px/R.x*7.)*.45+n(px/R.x*23.)*.2+(dir>0.?px.x:R.x-px.x)/R.x*.25+da*.25;float k=smoothstep(e-.08,e+.08,m*1.45-.12);
  vec3 c=mix(a,b,k);c+=g*exp(-pow((m*1.45-.12-e)*13.,2.))*.5*step(.001,m)*step(m,.999);
  float al=1.,ln=0.;if(wn.x>0.){float me=smoothstep(.12,.88,m),wob=sin(px.x*.018/px1+t*2.)*sin(px.y*.021/px1-t*1.7)*16.*px1*me*(1.-me)*4.,F=mix(wa.x,wb.x,me)+wob,ex=(1.-wn.x)*R.y*1.1-(1.-wn.z)*R.x*.6;F+=ex;
   float sa=(so.x>.5?wa.y:smoothstep(-.6,.9,wa.y/px1+.2))*wa.z,sb=(so.y>.5?wb.y:smoothstep(-.6,.9,wb.y/px1+.2))*wb.z,S=mix(sa,sb,k)*wn.z,f=smoothstep(-.7,.7,F/px1);al=max(f,S);
   float w=min(1.,wn.x*1.3);ln=(1.-smoothstep(.5,1.6,abs(F/px1)))*.95+(1.-smoothstep(.2,1.,abs(F/px1+8.)))*.4;float gl=F<0.?exp(F/(20.*px1))*.32:exp(-F/(12.*px1))*.16;ln*=(1.-S)*w;
   vec2 od=max(-U0,U0-1.);c=c*(al+(1.-al)*.2*exp(min(F,0.)/(38.*px1))*w*(1.-smoothstep(-.05,0.,max(od.x,od.y))))+g*(gl*(1.-S)*w+ln);}
  // drifting motes
  for(int i=0;i<3;i++){float f=float(i);float sc=R.x/(5.+f*3.);vec2 q=px/sc+vec2(t*(.05+.02*f)+tl.x*(2.-f)*.4,t*(.10+.03*f));vec2 id=floor(q);vec2 o=fract(q)-.5;float r=h(id+f*17.);o+=.32*vec2(sin(r*40.+t*.4),cos(r*70.+t*.3));float d=length(o);c+=g*smoothstep(.045,.0,d)*step(.72,r)*(.25+.25*sin(t+r*30.));}
  float y=px.y;float fade=1.-smoothstep(hs*.52,hs*.985,y);fade=fade*fade*(3.-2.*fade);fade=mix(fade,1.-.55*smoothstep(R.y*.72,R.y,y),look);fade=mix(fade,1.,wn.x);
  c*=fade;c*=mix(.42+.58*smoothstep(0.,R.x*.34,y),1.,max(look*.7,wn.x));c*=dim;c+=(h(gl_FragCoord.xy+fract(t))-.5)/255.;
  gl_FragColor=vec4(max(c,vec3(.0235,.0196,.0157)),1.);}`;
 function init(){gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw 0;
  const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
  pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
  for(const k of['A','Ad','B','Bd','R','m','t','hs','dim','dir','pan','look','tl','g','va','vb','wn','sf','so','fA','fB','px1','Am','Bm'])U[k]=gl.getUniformLocation(pr,k);['A','Ad','B','Bd','Am','Bm'].forEach((k,i)=>gl.uniform1i(U[k],i));}
 const up=im=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t;};
 const get=async u=>{try{const r=await fetch(u);if(!r.ok)throw 0;return await createImageBitmap(await r.blob());}catch(e){const i=new Image;i.src=u;await i.decode();return i;}};
 function load(s){return tex[s]??=(async()=>{const[i,d,m]=await Promise.all([get('s/'+s+'.jpg'),get('s/'+s+'_d.jpg'),get('s/'+s+'_m.jpg')]);return{i:up(i),d:up(d),m:up(m),s};})().catch(e=>{delete tex[s];throw e;});}
 try{init();}catch(e){ok=false;console.warn('flat pictures',e);}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;cancelAnimationFrame(raf);raf=0;flat(cur);});
 let cur=null,seq=0;
 function flat(s){cv.hidden=true;fb.hidden=false;fb.src='s/'+s+'.jpg';}
 async function show(s,d=1,quick){cur=s;const n=++seq;if(!ok)return flat(s);let T;try{T=await load(s);}catch(e){ok=false;return flat(s);}if(n!==seq)return;
  if(!A||quick||calm.matches){A=B=T;mix=1;}else{if(mix<1&&mix>.5)A=B;else if(mix<1){}else A=B;B=T;mix=0;dir=d;}run();}
 function fit(){const r=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h;}return r;}
 function frame(now){raf=0;if(!ok||!A)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const r=fit(),H=cv.height;
  look+=(lookT-look)*Math.min(1,dt*5);const goal=hsT*(1-look)+H/r*look;hs=hs?hs+(goal-hs)*Math.min(1,dt*8):goal;dim+=(dimT-dim)*Math.min(1,dt*6);pan+=(panT-pan)*Math.min(1,dt*7);
  if(mix<1){mix=Math.min(1,mix+dt/1.15);if(mix===1)A=B;}
  const t=(now-t0)/1000%4000;gx+=((calm.matches?0:Math.sin(t*.33)*.55)+tx-gx)*Math.min(1,dt*4);gy+=((calm.matches?0:Math.cos(t*.27)*.3)+ty-gy)*Math.min(1,dt*4);tx*=1-dt*1.2*(1-look);ty*=1-dt*1.2;
  gl.viewport(0,0,cv.width,H);[A.i,A.d,B.i,B.d,A.m,B.m].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);});
  if(F){if(fa<.02){fx=F[0];fy=F[1];}else{fx+=(F[0]-fx)*Math.min(1,dt*6);fy+=(F[1]-fy)*Math.min(1,dt*6);}}fa+=((F?1:0)-fa)*Math.min(1,dt*(F?4.2:5.5));if(!F&&fa<.002)fa=0;
  {const z=1.07+.015*Math.sin((calm.matches?0:t)*.12),W=cv.width,S=Math.max(W/3,hs*r/4)*z*(1+fa*fk),p=.5+(pan-.5)*look,hw=Math.min(.5,W/(6*S)),ay=hs*r*.522*(1-fa)+H*.38*fa;let cx=.5+(p-.5)*Math.max(0,1-W/(3*S)),cy=.5;cx+=(fx-cx)*fa;cy+=(fy-cy)*fa;cx=Math.max(hw,Math.min(1-hw,cx));if(fa)cy=Math.max(Math.min(cy,.5),Math.min(1-(H*.86-ay)/(4*S),Math.max(ay/(4*S),cy)));P={cx,cy,ay:ay/r,s:S/r,w:W/r,ox:gx*.034*.15,oy:gy*.034*.15};wa+=(waT-wa)*Math.min(1,dt*(waT?6.5:4.2));if(Math.abs(waT-wa)<.003)wa=waT;wg+=(wgT-wg)*Math.min(1,dt*3.4);wo+=(woT-wo)*Math.min(1,dt*(drag?30:9));const e=wa*wa*(3-2*wa);
   for(const[u,T]of[[U.va,A],[U.vb,B]]){if(!wa||!box){gl.uniform4f(u,cx,cy,ay,S);continue;}const b=WB[T.s],q=Math.min(box.w*r/(3*(b[2]-b[0])),box.h*r/(4*(b[3]-b[1])))*(1+.008*Math.sin(t*.5)),M=(a,b)=>a+(b-a)*e;gl.uniform4f(u,M(cx,(b[0]+b[2])/2),M(cy,(b[1]+b[3])/2),M(ay,(box.y+box.h/2)*r),Math.exp(M(Math.log(S),Math.log(q))));}
   gl.uniform3f(U.wn,e,wo*r,Math.min(1,wg));gl.uniform2f(U.sf,WB[A.s][4]||2,WB[B.s][4]||2);gl.uniform1f(U.px1,r);gl.uniform2f(U.so,SOFT[A.s]||0,SOFT[B.s]||0);gl.uniform2f(U.fA,...(FIRE[A.s]||[-1,0]));gl.uniform2f(U.fB,...(FIRE[B.s]||[-1,0]));}
  const e=mix<1?mix*mix*(3-2*mix):0;gl.uniform2f(U.R,cv.width,H);gl.uniform1f(U.m,e);gl.uniform1f(U.t,calm.matches?0:t);gl.uniform1f(U.hs,hs*r);gl.uniform1f(U.dim,dim);gl.uniform1f(U.dir,dir);gl.uniform1f(U.pan,.5+(pan-.5)*look);gl.uniform1f(U.look,look);gl.uniform2f(U.tl,gx,gy);gl.uniform3f(U.g,...glow);gl.drawArrays(gl.TRIANGLES,0,3);cb?.();
  if(!document.hidden&&live&&(!calm.matches||mix<1||Math.abs(hs-goal)>.5||Math.abs(lookT-look)>.01||Math.abs(dimT-dim)>.01||Math.abs(panT-pan)>.002||Math.abs((F?1:0)-fa)>.004||wa!==waT||Math.abs(wgT-wg)>.005||Math.abs(woT-wo)>.3||F&&Math.abs(F[0]-fx)+Math.abs(F[1]-fy)>.002))raf=requestAnimationFrame(frame);}
 let live=true;const run=()=>{if(!raf&&ok&&A)raf=requestAnimationFrame(frame);};document.addEventListener('visibilitychange',run);addEventListener('resize',run);
 return{show,get ok(){return ok;},/* the home window: a box to fit it in, or nothing to let the picture fill the screen */
  win(b,o={}){if(b)box=b;if(o.grow)wg=0;waT=b&&!o.open?1:0;if(o.now)wa=waT;run();},shift(x,d){drag=d;woT=x;run();},on(f){cb=f;run();},focus(p,k=1.1){F=p;fk=k;run();},at(x,y){if(!ok){const b=fb.getBoundingClientRect(),a=fb.parentNode.getBoundingClientRect(),q=Math.max(b.width/3,b.height/4);return[b.left-a.left+b.width/2+(x-.5)*3*q,b.top-a.top+b.height/2+(y-.5)*4*q];}return P&&[(x-P.ox-P.cx)*3*P.s+P.w/2,(y-P.oy-P.cy)*4*P.s+P.ay];},load:s=>ok&&load(s).catch(()=>{}),height(h){hsT=h;run();},look(v){lookT=v?1:0;panT=.5;run();},tilt(x,y){tx=Math.max(-2.2,Math.min(2.2,tx+x));ty=Math.max(-1.5,Math.min(1.5,ty+y));panT=Math.max(0,Math.min(1,panT-x*.28));run();},dim(v){dimT=v;run();},live(v){live=v;cv.style.visibility=v?'':'hidden';run();},glow(c){glow=c;}};
})();

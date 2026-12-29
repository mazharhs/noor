/* Quiet nature sounds, one loop per picture, made in code. No music. Nothing loads until the person taps the button. */
const SND={cave:'Wind outside the cave, a slow drip',medina:'Early morning air, far doves',mushaf:'Soft rain at the window',lantern:'Night insects and a small flame',hall:'A fountain in a stone hall',sea:'Deep water on both sides',kaaba:'A warm night wind',five:'Still water lapping',moon:'Desert wind and crickets',well:'Wind over the well, a slow drip',beads:'Night insects and a small flame',garden:'A fountain at night'};
/* pictures that borrow the sound of another */
const SNF={well:'cave',beads:'lantern',garden:'hall'};
const Snd=(()=>{let ax=null,out=null,on=false,cur=null,want=null,node=null;const buf={},EX=.5;
 const load=k=>buf[k]??=fetch('a/'+(SNF[k]||k)+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer();}).then(b=>new Promise((y,n)=>{const p=ax.decodeAudioData(b,y,n);p?.catch?.(n);})).catch(e=>{delete buf[k];throw e;});
 const fade=(n,to,s)=>{const t=ax.currentTime,g=n.g.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(to,t+s);};
 const drop=s=>{if(!node)return;const n=node;node=null;cur=null;fade(n,0,s);setTimeout(()=>{try{n.s.stop();}catch(e){}n.s.disconnect();n.g.disconnect();},s*1000+80);};
 const play=k=>{want=k;if(!on||!k)return;if(k===cur)return;const me=k;load(k).then(b=>{if(!on||want!==me||cur===me)return;drop(1.1);const s=ax.createBufferSource(),g=ax.createGain();s.buffer=b;s.loop=true;s.loopStart=EX;s.loopEnd=b.duration-EX>EX+1?Math.min(b.duration,EX+LN[me]):b.duration;g.gain.value=0;s.connect(g).connect(out);s.start(0,EX);node={s,g};cur=me;fade(node,1,1.3);}).catch(()=>{if(want===me){on=false;api.fail?.();}});};
 const LN=new Proxy({},{get:()=>24});
 const api={get on(){return on;},get playing(){return cur;},get level(){return ax&&api.an?api.an:null;},
  toggle(k){if(on){on=false;want=null;drop(.5);return false;}on=true;try{navigator.audioSession&&(navigator.audioSession.type='playback');}catch(e){}if(!ax){const A=window.AudioContext||window.webkitAudioContext;if(!A){on=false;return false;}ax=new A;out=ax.createGain();out.gain.value=.9;api.an=ax.createAnalyser();api.an.fftSize=256;out.connect(api.an);api.an.connect(ax.destination);}ax.resume?.();play(k);return true;},
  play,hush(){want=null;if(ax)drop(.7);},ready:k=>{if(on)load(k).catch(()=>{});}};
 document.addEventListener('visibilitychange',()=>{if(!ax)return;document.hidden?ax.suspend():on&&ax.resume();});return api;})();

(() => {
  'use strict';
  const art=document.querySelector('#desk-art'), desk=document.querySelector('#george-desk'),head=document.querySelector('#george-head');
  if(!art||!desk||!head)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  // Smooth, bounded head rotation, facial parallax and pupil translation. Geometry in SVG units.
  function gazeFor(dx,dy){
    const x=clamp(dx,-1,1),y=clamp(dy,-1,1);
    return {headX:x*10,headY:y*4,tilt:x*7,scale:1-Math.abs(x)*.035,faceX:x*5,faceY:y*3,eyeX:x*11,eyeY:y*4.5};
  }
  let timeout=0, raf=0, point=null, lockedUntil=0;
  function applyGaze(g){
    for(const [key,v] of Object.entries({'--head-x':g.headX+'px','--head-y':g.headY+'px','--head-tilt':g.tilt+'deg','--head-scale':g.scale,'--face-x':g.faceX+'px','--face-y':g.faceY+'px','--eye-x':g.eyeX+'px','--eye-y':g.eyeY+'px','--painted-eye-x':g.eyeX*2.2+'px','--painted-eye-y':g.eyeY*1.8+'px'}))desk.style.setProperty(key,v);
  }
  function render(){raf=0;if(!point||reduce.matches)return;const r=art.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
    const centerX=r.left+r.width*390/700,centerY=r.top+r.height*189/610;
    applyGaze(gazeFor((point.x-centerX)/(r.width*.42),(point.y-centerY)/(r.height*.43)));
  }
  function look(x,y,hold=false){if(reduce.matches)return;desk.classList.add("gaze-active");point={x,y};if(!hold){clearTimeout(timeout);timeout=0}if(hold){lockedUntil=performance.now()+220;clearTimeout(timeout);timeout=setTimeout(()=>{lockedUntil=0;applyGaze(gazeFor(0,.3));desk.classList.remove("gaze-active")},2400)}if(!raf)raf=requestAnimationFrame(render)}
  addEventListener('pointermove',e=>{if(e.pointerType==='touch'||performance.now()<lockedUntil)return;look(e.clientX,e.clientY)},{passive:true});
  addEventListener('pointerdown',e=>look(e.clientX,e.clientY,true),{passive:true});
  document.addEventListener('focusin',e=>{if(!e.target.matches('a,button,input,select,textarea,summary'))return;const r=e.target.getBoundingClientRect();look(r.left+r.width/2,r.top+r.height/2,true)});
  document.addEventListener('pointerleave',()=>{if(performance.now()>=lockedUntil){point=null;applyGaze(gazeFor(0,.3));desk.classList.remove("gaze-active")}});
  const copy={analyze:'Turning questions into better workflows.',build:'Exploring data, AI and practical products.',hello:'Hey! Thanks for stopping by. 👋'};
  function setMode(mode){if(!Object.hasOwn(copy,mode))return;desk.dataset.deskMode=mode;
    document.querySelectorAll('[data-desk-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.deskMode===mode)));
    document.querySelectorAll('.monitor-view').forEach(g=>g.setAttribute('visibility',g.id==='monitor-'+mode?'visible':'hidden'));
    document.querySelector('#desk-speech').textContent=copy[mode];
  }
  desk.querySelectorAll('button[data-desk-mode]').forEach(b=>b.addEventListener('click',()=>{setMode(b.dataset.deskMode);const r=b.getBoundingClientRect();look(r.left+r.width/2,r.top+r.height/2,true)}));
  // The portrait itself responds to taps, without blocking page scroll or link activation.
  art.addEventListener('pointerdown',e=>{look(e.clientX,e.clientY,true);if(e.pointerType==='touch')point={x:e.clientX,y:e.clientY}},{passive:true});
  reduce.addEventListener?.('change',()=>{if(reduce.matches)applyGaze(gazeFor(0,0))});
  setMode('analyze');applyGaze(gazeFor(0,.3));
  window.GeorgeDeskTest={gazeFor,setMode};
})();

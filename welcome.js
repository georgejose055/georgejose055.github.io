(() => {
'use strict';
const $=s=>document.querySelector(s);
const welcome=$('#festival-welcome'), enter=$('#welcome-enter'), season=$('#season-picker'), welcomeSeason=$('#welcome-season'), effectCanvas=$('#festival-effects'), body=document.body;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let savedHash=location.hash, first=true;
const words={
ordinary:['Welcome','A little curiosity.\nA lot of purpose.','A space for ideas, people and meaningful work.'],
christmas:['Merry Christmas','A season of warmth.\nA world of possibilities.','May the little things bring you the biggest joy.'],
newyear:['Happy New Year','New year.\nNew possibilities.','Here’s to fresh ideas, bold beginnings and meaningful progress.'],
diwali:['Happy Deepavali','Let ideas\nshine brighter.','May light lead the way to new beginnings.'],
holi:['Happy Holi','Colour outside\nthe lines.','Here’s to joy, curiosity and a world full of colour.'],
uttarayan:['Happy Uttarayan','Let your ideas\nfly higher.','A season of new horizons and limitless skies.'],
janmashtami:['Happy Janmashtami','Find joy in\nthe little things.','May this celebration bring peace, love and purpose.'],
republic:['Happy Republic Day','Together, we\nbuild tomorrow.','Celebrating the spirit of India and its people.'],
independence:['Happy Independence Day','Freedom to dream.\nCourage to create.','Celebrating India and the possibilities ahead.'],
onam:['Happy Onam','Celebrate what\nbrings us together.','A wish for happiness, abundance and a beautiful new season.'],
ganesh:['Happy Ganesh Chaturthi','Every great idea\nbegins somewhere.','Wishing you wisdom, joy and wonderful beginnings.'],
navratri:['Happy Navratri','Nine nights.\nEndless energy.','Celebrate strength, joy and new possibilities.'],
dussehra:['Happy Dussehra','Choose courage.\nChoose goodness.','Celebrate hope, resilience and the triumph of good.'],
eid:['Eid Mubarak','Kindness is\nworth sharing.','Wishing you peace, happiness and togetherness.'],
'eid-adha':['Eid Mubarak','Kindness is\nworth sharing.','Wishing you peace, gratitude and togetherness.'],
easter:['Happy Easter','Hope springs\nanew.','Wishing you a joyful season of renewal.'],
rakhi:['Happy Raksha Bandhan','The bonds\nthat matter.','Celebrating the relationships that make life meaningful.'],
shivratri:['Happy Maha Shivaratri','Find stillness.\nDiscover strength.','Wishing you peace and fresh perspective.'],
ugadi:['Happy Ugadi & Gudi Padwa','A fresh chapter.\nA brighter tomorrow.','Wishing you joy, growth and a beautiful new beginning.'],
baisakhi:['Happy Baisakhi','Good things\ngrow together.','Celebrating harvest, gratitude and new beginnings.'],
gurpurab:['Warm wishes on Gurpurab','Live with kindness.\nLead with purpose.','Wishing you peace, compassion and togetherness.'],
buddha:['Happy Buddha Purnima','A quieter mind.\nA kinder world.','Wishing you peace, understanding and clarity.']};
function updateWelcome(){
 const key=body.dataset.season||'ordinary', d=words[key]||words.ordinary;
 $('#welcome-greeting').textContent=$('#season-greeting').textContent||d[0];
 $('#welcome-heading').replaceChildren(document.createTextNode(d[1].split('\n')[0]),document.createElement('br'),document.createTextNode(d[1].split('\n')[1]||''));
 $('#welcome-motto').textContent=d[2];
 welcomeSeason.value=season.value;
 $('#welcome-decoration').replaceChildren(...[...$('#season-decoration').children].map(el=>el.cloneNode(true)));
}
function setWelcome(open){
 welcome.hidden=!open;body.classList.toggle('welcome-open',open);
 for(const node of document.querySelectorAll('body > header,body > main,body > footer,body > nav,body > dialog'))node.inert=open;
 if(open){updateWelcome();enter.focus({preventScroll:true});return}
 if(first){first=false;const target=savedHash&&document.getElementById(savedHash.slice(1));if(target)target.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'})}else scrollTo({top:0,behavior:'instant'});
 const title=$('.hero h1');title.setAttribute('tabindex','-1');title.focus({preventScroll:true});
}
welcomeSeason.replaceChildren(...[...season.options].map(x=>x.cloneNode(true)));
welcomeSeason.addEventListener('change',()=>{season.value=welcomeSeason.value;season.dispatchEvent(new Event('change'));updateWelcome()});
document.addEventListener('portfolio:seasonchange',updateWelcome);
enter.addEventListener('click',()=>setWelcome(false));
$('#replay-welcome').addEventListener('click',()=>setWelcome(true));
welcome.addEventListener('keydown',e=>{if(e.key==='Escape')setWelcome(false);if(e.key==='Tab'){const controls=[enter,welcomeSeason];const current=controls.indexOf(document.activeElement);if(e.shiftKey&&current===0){e.preventDefault();controls[1].focus()}else if(!e.shiftKey&&current===1){e.preventDefault();controls[0].focus()}}});
updateWelcome();setWelcome(true);

// Canvas particles are decorative only. They never intercept the user's pointer or scroll.
const ctx=effectCanvas.getContext('2d');
const themes={
ordinary:{kind:'glow',colors:['#f2d29a','#e1ad84','#efe5cb']},
christmas:{kind:'snow',colors:['#ffffff','#d4efff','#b8d9e2']},
newyear:{kind:'confetti',colors:['#ffd76e','#cfdef8','#fff1bf','#e69fba']},
diwali:{kind:'firework',colors:['#ffd67f','#ffad63','#fff2c0','#f89a98','#fee7ad']},
holi:{kind:'powder',colors:['#ff4ca8','#faba42','#48d4ba','#8a77ff','#ef705a','#77bffb']},
uttarayan:{kind:'kite',colors:['#efb65f','#68c7eb','#ff8fae','#f4e6c9']},
janmashtami:{kind:'feather',colors:['#42b995','#69b9e5','#d4be6b']},
republic:{kind:'confetti',colors:['#f4a04a','#fff8ee','#71b77a']},
independence:{kind:'confetti',colors:['#f4a04a','#fff8ee','#71b77a']},
onam:{kind:'petal',colors:['#ffd765','#ffb96d','#b3d475','#e498ad']},
ganesh:{kind:'petal',colors:['#ffc76a','#f09e6c','#f2e5a6']},
navratri:{kind:'confetti',colors:['#ff8c95','#f8d169','#bc95ec','#83cebd']},
dussehra:{kind:'petal',colors:['#f7ba5d','#ef896c','#e8d78b']},
eid:{kind:'star',colors:['#b4e3bc','#ead18a','#fdf3d0']},
'eid-adha':{kind:'star',colors:['#b4e3bc','#ead18a','#fdf3d0']},
easter:{kind:'confetti',colors:['#bca9f5','#f7b8d4','#a3dbbe','#f6d688']},
rakhi:{kind:'petal',colors:['#eb949b','#f4c56a','#e4d7a2']},
shivratri:{kind:'glow',colors:['#efc781','#a6b9e8','#e5e8f1']},
ugadi:{kind:'petal',colors:['#e8cc6a','#81bc81','#ecc2a0']},
baisakhi:{kind:'petal',colors:['#ffc668','#f6e099','#83c68b']},
gurpurab:{kind:'glow',colors:['#f2c977','#fff2bd','#d4b8ff']},
buddha:{kind:'petal',colors:['#f1d88c','#e6bcba','#e1efc5']}};
let W=0,H=0,dpr=1,lastTap=0,frame=0,previous=0,particles=[],trails=[];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function resize(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);effectCanvas.width=Math.round(W*dpr);effectCanvas.height=Math.round(H*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0)}
function getTheme(key){return themes[key]||themes.ordinary}
function burst(x,y,theme){
 const count=theme.kind==='powder'?34:theme.kind==='firework'?36:theme.kind==='snow'?25:20;
 for(let i=0;i<count;i++){
  const angle=(i/count)*Math.PI*2+Math.random()*.2, speed=(theme.kind==='firework'?75:40)+Math.random()*(theme.kind==='firework'?170:100);
  particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-(theme.kind==='snow'?35:5),life:theme.kind==='powder'?1.05:theme.kind==='snow'?1.25:.9,max:0,size:theme.kind==='powder'?8+Math.random()*23:theme.kind==='firework'?1.7+Math.random()*2.1:2+Math.random()*5,color:theme.colors[i%theme.colors.length],kind:theme.kind,angle,rot:(i%2?1:-1)*2});particles[particles.length-1].max=particles[particles.length-1].life;
 }
 particles=particles.slice(-220);
}
function star(x,y,size){ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?size*.38:size;const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fill()}
function paint(p){
 const a=clamp(p.life/p.max,0,1);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=p.color;ctx.strokeStyle=p.color;
 if(p.kind==='firework'){ctx.lineWidth=p.size*.85;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);ctx.stroke();ctx.beginPath();ctx.arc(p.x,p.y,p.size*.6,0,Math.PI*2);ctx.fill()}
 else if(p.kind==='powder'){ctx.globalAlpha=a*.3;ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1.3-a*.4),0,Math.PI*2);ctx.fill()}
 else if(p.kind==='snow'){ctx.lineWidth=1.25;for(let i=0;i<3;i++){const a2=p.angle+i*Math.PI/3;ctx.beginPath();ctx.moveTo(p.x-Math.cos(a2)*p.size,p.y-Math.sin(a2)*p.size);ctx.lineTo(p.x+Math.cos(a2)*p.size,p.y+Math.sin(a2)*p.size);ctx.stroke()}}
 else if(p.kind==='star'){star(p.x,p.y,p.size)}
 else if(p.kind==='glow'){ctx.globalAlpha=a*.7;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
 else{ctx.translate(p.x,p.y);ctx.rotate(p.angle);if(p.kind==='kite'){ctx.beginPath();ctx.moveTo(0,-p.size*1.4);ctx.lineTo(p.size,0);ctx.lineTo(0,p.size*1.2);ctx.lineTo(-p.size,0);ctx.closePath();ctx.fill()}else if(p.kind==='petal'||p.kind==='feather'){ctx.beginPath();ctx.ellipse(0,0,p.size*.65,p.size*1.5,0,0,Math.PI*2);ctx.fill()}else{ctx.fillRect(-p.size/2,-p.size,p.size,p.size*2)}}
 ctx.restore()
}
function draw(t){
 frame=0;const dt=Math.min(.034,previous?(t-previous)/1000:.016);previous=t;ctx.clearRect(0,0,W,H);
 for(let i=trails.length-1;i>=0;i--){const tr=trails[i];tr.age+=dt;const prog=clamp(tr.age/tr.duration,0,1), px=tr.sx+(tr.x-tr.sx)*prog, py=tr.sy+(tr.y-tr.sy)*prog-Math.sin(Math.PI*prog)*Math.min(85,Math.abs(tr.x-tr.sx)*.15+28);
 ctx.save();ctx.globalAlpha=.8;for(let j=0;j<5;j++){ctx.fillStyle=tr.theme.colors[j%tr.theme.colors.length];ctx.beginPath();ctx.arc(px-(tr.x-tr.sx)*.022*j,py-(tr.y-tr.sy)*.022*j,Math.max(1,5-j*.75),0,Math.PI*2);ctx.fill()}ctx.restore();if(prog>=1){burst(tr.x,tr.y,tr.theme);trails.splice(i,1)}}
 particles=particles.filter(p=>{p.life-=dt;if(p.life<=0)return false;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*.65;p.vy+=dt*(p.kind==='powder'?8:p.kind==='snow'?24:p.kind==='firework'?70:92);p.angle+=p.rot*dt;paint(p);return true});
 if(particles.length||trails.length)frame=requestAnimationFrame(draw);else{previous=0;ctx.clearRect(0,0,W,H)}
}
function throwOrigin(x,y){
 if(!welcome.hidden)return null;
 const art=$('#desk-art'),desk=$('#george-desk'),r=art.getBoundingClientRect();if(r.bottom<40||r.top>H-40||r.width<=0)return null;
 const sx=r.left+r.width*570/700,sy=r.top+r.height*333/610;if(sx<0||sx>W||sy<0||sy>H)return null;
 desk.style.setProperty('--throw-angle',x<sx?'-15deg':'20deg');desk.classList.remove('throwing');void desk.offsetWidth;desk.classList.add('throwing');clearTimeout(throwOrigin.timer);throwOrigin.timer=setTimeout(()=>desk.classList.remove('throwing'),680);return {x:sx,y:sy}
}
function handleTap(e){
 if(!ctx||reduced.matches||body.dataset.lighting==='off'||e.button>0)return;
 const t=performance.now();if(t-lastTap<95)return;lastTap=t;
 const theme=getTheme(body.dataset.season),origin=throwOrigin(e.clientX,e.clientY);
 if(origin){trails.push({sx:origin.x,sy:origin.y,x:e.clientX,y:e.clientY,age:0,duration:.22+Math.min(.22,Math.hypot(e.clientX-origin.x,e.clientY-origin.y)/2000),theme});trails=trails.slice(-9)}
 else burst(e.clientX,e.clientY,theme);
 if(!frame)frame=requestAnimationFrame(draw)
}
if(ctx){resize();addEventListener('resize',resize,{passive:true});document.addEventListener('pointerdown',handleTap,{passive:true});reduced.addEventListener?.('change',()=>{if(reduced.matches){particles=[];trails=[];if(frame)cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,W,H)}})}
window.PortfolioWelcomeTest={getTheme,words,setWelcome,updateWelcome};
})();

(function () {
  'use strict';
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const body = document.body, hero = $('.hero'), root = document.documentElement;
  let lighting = true, targetX=0,targetY=0,raf=0;
  function renderLight(){raf=0;root.style.setProperty('--pointer-x',targetX+'px');root.style.setProperty('--pointer-y',targetY+'px');const r=hero.getBoundingClientRect();hero.style.setProperty('--light-x',(targetX-r.left)+'px');hero.style.setProperty('--light-y',(targetY-r.top)+'px')}
  function moveLight(e){targetX=e.clientX;targetY=e.clientY;if(lighting&&!raf)raf=requestAnimationFrame(renderLight)}
  document.addEventListener('pointermove',moveLight,{passive:true});
  document.addEventListener('pointerdown',moveLight,{passive:true});
  document.addEventListener('scroll',()=>{if(lighting&&!raf)raf=requestAnimationFrame(renderLight)},{passive:true});
  const lightButton=$('#lighting-toggle');
  lightButton.addEventListener('click',()=>{lighting=!lighting;body.dataset.lighting=lighting?'on':'off';lightButton.textContent=lighting?'Light on':'Light off';lightButton.setAttribute('aria-pressed',String(lighting));if(lighting)renderLight()});
  const themes={
    ordinary:{name:'Original portfolio',greet:'',kind:'none'},
    christmas:{name:'Christmas',greet:'Merry Christmas',kind:'christmas'},
    newyear:{name:'New Year',greet:'Happy New Year',kind:'star'},
    diwali:{name:'Deepavali',greet:'Happy Deepavali',kind:'diya'},
    holi:{name:'Holi',greet:'Happy Holi',kind:'holi'},
    uttarayan:{name:'Uttarayan / Makar Sankranti',greet:'Happy Uttarayan',kind:'kite'},
    janmashtami:{name:'Janmashtami',greet:'Happy Janmashtami',kind:'peacock'},
    republic:{name:'Republic Day',greet:'Happy Republic Day',kind:'flag'},
    independence:{name:'Independence Day',greet:'Happy Independence Day',kind:'flag'},
    onam:{name:'Onam',greet:'Happy Onam',kind:'flower'},
    ganesh:{name:'Ganesh Chaturthi',greet:'Happy Ganesh Chaturthi',kind:'flower'},
    navratri:{name:'Navratri',greet:'Happy Navratri',kind:'dandiya'},
    dussehra:{name:'Dussehra',greet:'Happy Dussehra',kind:'flower'},
    eid:{name:'Eid al-Fitr',greet:'Eid Mubarak',kind:'crescent'},
    'eid-adha':{name:'Eid al-Adha',greet:'Eid Mubarak',kind:'crescent'},
    easter:{name:'Easter',greet:'Happy Easter',kind:'egg'},
    rakhi:{name:'Raksha Bandhan',greet:'Happy Raksha Bandhan',kind:'rakhi'},
    shivratri:{name:'Maha Shivaratri',greet:'Happy Maha Shivaratri',kind:'diya'},
    ugadi:{name:'Ugadi / Gudi Padwa',greet:'Happy Ugadi & Gudi Padwa',kind:'flower'},
    baisakhi:{name:'Baisakhi',greet:'Happy Baisakhi',kind:'flower'},
    gurpurab:{name:'Guru Nanak Gurpurab',greet:'Warm wishes on Gurpurab',kind:'diya'},
    buddha:{name:'Buddha Purnima',greet:'Happy Buddha Purnima',kind:'flower'}
  };
  const dayMs=86400000;
  function indiaDate(date=new Date()){return new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Kolkata'}).formatToParts(date).filter(p=>p.type==='year'||p.type==='month'||p.type==='day').reduce((o,p)=>(o[p.type]=p.value,o),{})}
  const dateString=(date)=>{const p=indiaDate(date);return p.year+'-'+p.month+'-'+p.day};
  const stamp=(d)=>Date.parse(d+'T00:00:00Z');
  function activeFestivals(iso,calendar=festivalDates){
    const y=Number(iso.slice(0,4)),m=Number(iso.slice(5,7)),d=Number(iso.slice(8,10)),today=stamp(iso),found=[];
    const add=(key,central,before=2,after=2)=>{const delta=(today-stamp(central))/dayMs;if(delta>=-before&&delta<=after)found.push({key,delta,central})};
    add('republic',y+'-01-26',1,1);add('independence',y+'-08-15',1,1);
    if(m===12&&d>=10&&d<=26)found.push({key:'christmas',delta:d-25,central:y+'-12-25'});
    if(m===12&&d>=27)found.push({key:'newyear',delta:d-32,central:(y+1)+'-01-01'});
    if(m===1&&d<=5)found.push({key:'newyear',delta:d-1,central:y+'-01-01'});
    // Gujarat's kite festival spans January 14–15; include both even when Sankranti observances differ.
    if(m===1&&d>=12&&d<=16)found.push({key:'uttarayan',delta:d-14,central:y+'-01-14'});
    if(m===4&&d>=13&&d<=15)found.push({key:'baisakhi',delta:d-14,central:y+'-04-14'});
    for(let yr=y-1;yr<=y+1;yr++){
      const list=calendar[yr]||{};
      for(const [key,days]of Object.entries(list)){
        if(!themes[key]||key==='uttarayan'||key==='baisakhi')continue;
        for(const central of days){
          const before=key==='diwali'?3:key==='easter'?1:2;
          const after=key==='navratri'?8:key==='ganesh'?5:key==='diwali'?3:2;
          add(key,central,before,after)
        }
      }
    }
    // Closest observance takes visual priority (national day wins a same-day tie).
    found.sort((a,b)=>Math.abs(a.delta)-Math.abs(b.delta)||(['republic','independence'].includes(a.key)?-1:['republic','independence'].includes(b.key)?1:0));
    const already=new Set();return found.filter(x=>!already.has(x.key)&&already.add(x.key)).map(x=>x.key);
  }
  // Vector ornaments, intentionally lightweight and not animated if reduced motion is enabled.
  const svgParts={
    christmas:'<path d="M32 9V0" stroke="#d6ba8a" stroke-width="2"/><path d="M32 10c-10 0-19 9-19 20s9 20 19 20 19-9 19-20-9-20-19-20z" fill="#a54840" stroke="#f4d09b" stroke-width="1.8"/><path d="M18 37c8-12 20-12 29 0M18 23c8 12 20 12 29 0" stroke="#f4d09b" fill="none" stroke-width="1.7"/><path d="M27 8h10v6H27z" fill="#e5cd9b"/>',
    star:'<path d="M32 0v10" stroke="#d8c8a9"/><path d="m32 8 6 16 17 2-13 11 4 17-14-9-14 9 4-17L9 26l17-2z" fill="#efce7d" stroke="#fff1c5"/>',
    diya:'<path d="M9 39Q32 20 55 39Q32 59 9 39Z" fill="#a75d35" stroke="#f9c776" stroke-width="2"/><path d="M32 36C20 28 32 16 32 5c11 15 13 23 0 31z" fill="#ffbd65"/><path d="M32 33c-4-4 0-10 1-15 4 6 4 12-1 15" fill="#fff3c5"/>',
    holi:'<circle cx="23" cy="26" r="15" fill="#ed92b1" opacity=".85"/><circle cx="41" cy="32" r="13" fill="#65c5ad" opacity=".88"/><circle cx="21" cy="43" r="11" fill="#f3bf6a" opacity=".87"/><circle cx="46" cy="15" r="6" fill="#8dbbe5"/>',
    kite:'<path d="M32 3 56 28 32 49 8 28Z" fill="#e7ab5f" stroke="#fbedc1" stroke-width="1.3"/><path d="M32 3V49M8 28h48" stroke="#693c35" stroke-width="1.4"/><path d="M32 49q-18 10-6 16" stroke="#f1d9ab" fill="none" stroke-width="1.3"/><path d="m26 55-6 3 11 3z" fill="#7ac5d9"/>',
    peacock:'<path d="M32 57Q9 20 32 1Q55 20 32 57Z" fill="#579c89" stroke="#a4dfb9"/><path d="M32 49Q17 24 32 13Q47 24 32 49Z" fill="#cbac67"/><ellipse cx="32" cy="28" rx="7" ry="11" fill="#426c98"/><ellipse cx="32" cy="28" rx="3.5" ry="6" fill="#253954"/>',
    flag:'<path d="M16 4v59" stroke="#d6c9ad" stroke-width="2"/><path d="M17 9h38v10H17z" fill="#ef9b50"/><path d="M17 19h38v10H17z" fill="#f4f1e5"/><path d="M17 29h38v10H17z" fill="#63a66d"/><circle cx="36" cy="24" r="4" stroke="#32528d" fill="none"/><path d="M36 20v8M32 24h8M33 21l6 6m0-6-6 6" stroke="#32528d" stroke-width=".8"/>',
    flower:'<circle cx="32" cy="30" r="20" fill="#6c9362"/><g fill="#e8bb63"><circle cx="32" cy="13" r="9"/><circle cx="47" cy="22" r="9"/><circle cx="47" cy="38" r="9"/><circle cx="32" cy="47" r="9"/><circle cx="17" cy="38" r="9"/><circle cx="17" cy="22" r="9"/></g><circle cx="32" cy="30" r="11" fill="#c5644b"/><circle cx="32" cy="30" r="4" fill="#fff0b1"/>',
    dandiya:'<path d="M13 11l39 42M50 10 12 53" stroke="#eeb67c" stroke-width="7" stroke-linecap="round"/><path d="M21 19l8 9m8 9 9 9M42 19l-9 9m-9 10-8 9" stroke="#bd766f" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="5" fill="#f1d995"/>',
    crescent:'<path d="M40 7a23 23 0 1 0 12 39A20 20 0 0 1 40 7Z" fill="#a8d7b2" stroke="#e4e5ba" stroke-width="1.3"/><path d="m49 10 2 7 7 1-5 5 1 7-5-4-6 4 2-7-5-5 7-1Z" fill="#efd99a"/>',
    egg:'<path d="M32 7c-9 0-19 22-19 33a19 19 0 0 0 38 0C51 29 41 7 32 7z" fill="#c5b4df" stroke="#fff0cf" stroke-width="1.5"/><path d="m15 31 9 6 8-6 8 6 9-6" fill="none" stroke="#f2d7a1" stroke-width="3"/>',
    rakhi:'<path d="M0 31h64" stroke="#cb6d68" stroke-width="4"/><circle cx="32" cy="31" r="18" fill="#e3b16a" stroke="#f4deaa"/><circle cx="32" cy="31" r="11" fill="#bf736a"/><circle cx="32" cy="31" r="5" fill="#e9d5a1"/>'
  };
  const decoration=$('#season-decoration'),picker=$('#season-picker'),seasonLabel=$('#season-label'),greeting=$('#season-greeting');
  const makeSvg=(kind,left,bottom,index)=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 64 68');svg.setAttribute('focusable','false');svg.style.left=left+'%';if(bottom)svg.classList.add('ornament-bottom');svg.innerHTML=svgParts[kind]||svgParts.star;svg.style.animationDelay=(-index*.37)+'s';decoration.append(svg)};
  function drawDecor(key){
    decoration.replaceChildren();const kind=themes[key].kind;if(kind==='none')return;
    const banner=document.createElement('div');if(kind==='christmas'){banner.className='garland';decoration.append(banner)}else if(kind==='flag'){banner.className='tricolor';decoration.append(banner)}
    const positions=kind==='christmas'?[18,31,44,57,70,83]:[19,34,49,64,79];
    positions.forEach((x,i)=>makeSvg(kind,x,false,i));
    if(kind==='diya'||kind==='flower'){[3,15,76,89].forEach((x,i)=>makeSvg(kind,x,true,i))}
    if(kind==='christmas'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){Array.from({length:26},(_,i)=>{const snow=document.createElement('i');snow.className='snow';snow.style.setProperty('--left',((i*37)%100)+'%');snow.style.setProperty('--duration',(10+(i%8))+'s');snow.style.setProperty('--delay',(-i*.9)+'s');snow.style.setProperty('--size',(2+i%3)+'px');decoration.append(snow)})}
  }
  function applySeason(){
    const auto=picker.value==='auto';const active=auto?activeFestivals(dateString()):[picker.value];const key=active[0]||'ordinary';body.dataset.season=key;greeting.textContent=active.filter(k=>k!=='ordinary').map(k=>themes[k].greet).join(' · ');seasonLabel.hidden=!greeting.textContent;$('#season-title').textContent=auto?'Automatic: '+themes[key].name:'Preview: '+themes[key].name;
    const provisional=active.some(k=>k==='eid'||k==='eid-adha');
    $('#season-text').textContent=auto?(provisional?'Estimated celebration window; local moon sightings may differ.':'India calendar · automatically selected (movable dates through 2036).'): 'Temporary preview only. Choose Auto to restore today’s seasonal theme.';
    drawDecor(key);
    document.dispatchEvent(new CustomEvent("portfolio:seasonchange",{detail:{key,active,greeting:greeting.textContent,name:themes[key].name}}));
  }
  picker.addEventListener('change',()=>{applySeason();if(scrollY>hero.offsetHeight*.7)hero.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
  applySeason();let dateCache=dateString();setInterval(()=>{const now=dateString();if(now!==dateCache){dateCache=now;if(picker.value==='auto')applySeason()}},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&picker.value==='auto'&&dateCache!==dateString()){dateCache=dateString();applySeason()}});
  window.portfolioFestivalTest={dateString,activeFestivals}; // Read-only, deterministic calendar test.
  // Existing Formspree endpoint is preserved for both standard native POST and enhanced fetch.
  const form=$('#contact-form'),submit=$('#contact-submit'),status=$('#form-state');
  async function sendContact(endpoint,payload,fetcher=fetch){const result=await fetcher(endpoint,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(payload)});if(result.ok)return{ok:true};let msg='Message could not be sent. Please try again.';try{const data=await result.json();if(data.errors?.length)msg=data.errors.map(e=>e.message).filter(Boolean).join(' ')}catch{}return{ok:false,message:msg}}
  window.portfolioContactTest={sendContact};
  form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity()||submit.disabled)return;const data=Object.fromEntries(new FormData(form));if(String(data._gotcha||'').trim()){status.textContent='Please retry using the visible form fields.';status.dataset.status='error';return}
    data.subject=data.subject.trim()||'Portfolio enquiry';data.name=data.name.trim();data.email=data.email.trim();data.message=data.message.trim();if(!data.name||!data.email||!data.message){status.textContent='Please complete your name, email and message.';status.dataset.status='error';return}
    status.textContent='Sending…';status.dataset.status='pending';submit.disabled=true;submit.textContent='Sending…';
    try{const result=await sendContact(form.action,data);if(result.ok){status.dataset.status='success';status.textContent='Message accepted. Thank you for reaching out!';form.reset()}else{status.dataset.status='error';status.textContent=result.message}}catch{status.dataset.status='error';status.textContent='Network error. Your message has not been sent. Please try again or use the email link.'}finally{submit.disabled=false;submit.textContent='Send message'}
  });
})();

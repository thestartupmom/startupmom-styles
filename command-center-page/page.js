(()=>{'use strict';
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'');
/* drawings and logos that are too long to paste into Kajabi */
document.querySelectorAll('.ccs svg[data-part]').forEach(e=>{const t=document.createElement('template');t.innerHTML=window.CC_PARTS[e.dataset.part];e.replaceWith(t.content)});
/* Encore's own script takes over every link that starts with # and lands it under the menu. Written out in full, the same links are left to the browser */
document.querySelectorAll('.ccs a[href^="#"]').forEach(a=>a.setAttribute('href',location.pathname+location.search+a.getAttribute('href')));
document.querySelectorAll('.ccs img[data-at]').forEach(e=>e.src=BASE+e.dataset.at);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(p,a,b)=>cl((p-a)/(b-a)),soft=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t,wait=ms=>new Promise(r=>setTimeout(r,ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=820,FILM=/[?&]film/.test(location.search);

/* ═══ 1. Links and timers. The settings are at the top of index.html ═══ */
const SET=window.CC_SETTINGS||{};
/* A Central Time date and time, as a moment (daylight saving is handled) */
function central(t){
  const d=/^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/.exec(t&&t.date||''),c=/^\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*$/i.exec(t&&t.time||'');
  if(!t||t.on!==true||!d||!c)return null;
  let h=+c[1];if(c[3])h=h%12+(/pm/i.test(c[3])?12:0);
  const want=Date.UTC(+d[1],d[2]-1,+d[3],h,+(c[2]||0));let at=want;
  for(let k=0;k<3;k++){const o={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(at).forEach(x=>o[x.type]=+x.value);at+=want-Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute)}
  return isNaN(at)?null:at}
const day=(t,o)=>new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',month:'long',day:'numeric',...o}).format(t);
const when=t=>day(t,{weekday:'long',hour:'numeric',minute:'2-digit'})+' Central';
/* A checkout link means open for sale. No link means waitlist, and the sale timers stay quiet */
const selling=!!SET.checkoutLink,up=central(SET.priceGoesUp),shut=selling?central(SET.doorsClose):null;
const amount=$('[data-amount]').innerHTML,pay=(small,n)=>`<p>You pay<small>${small}</small></p><p class="num">${n}</p>`;let last='';
if(selling)$$('[data-buy]:not(.nav-buy)').forEach(a=>a.href=SET.checkoutLink);
else $$('[data-buy]').forEach(a=>{a.href=SET.waitlistLink||'#price';a.dataset.wait=''});
waitlist();
/* The waitlist pop-up is Kajabi's own (the "modals" section on the live page), so the form, its spam check and its list are the real ones.
   Without it, as in the preview, the same button opens the waitlist page. The form is sent in a hidden frame, so nobody leaves the page */
function waitlist(){
  const box=document.getElementById('modal-ccs_waitlist'),form=box&&$('form',box);
  if(!form||!box.showModal)return;
  const head=$('h2',box),mail=$('input[type=email]',box),sink=document.createElement('iframe'),note=document.createElement('p');let sent=false,slow;
  if(head){head.id='h-wait';box.setAttribute('aria-labelledby','h-wait')}
  $$('[name^="g-recaptcha"]',form).forEach(e=>{e.tabIndex=-1;e.setAttribute('aria-label','Spam check, filled in by itself')});
  if(mail){mail.autocomplete='email';if(!mail.labels.length)mail.setAttribute('aria-label','Your email')}
  sink.name='cc-wait';sink.title='Waitlist';sink.tabIndex=-1;sink.setAttribute('aria-hidden','true');sink.style.cssText='position:absolute;width:0;height:0;border:0;visibility:hidden';
  const google=document.createElement('p');google.className='cc-google';google.innerHTML='Protected by reCAPTCHA. Google’s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms</a> apply.';if($('[class*=recaptcha]',form))(form.parentElement||box).append(google);
  note.className='cc-note';note.setAttribute('role','status');form.append(note);
  const stuck=()=>{clearTimeout(slow);sent=false;note.innerHTML=`That didn’t go through. <a href="${SET.waitlistLink}">Join on this page</a> instead.`;$$('button[type=submit]',form).forEach(b=>b.disabled=false)};
  const done=()=>{clearTimeout(slow);sent=false;const d=document.createElement('div'),w=form.closest('.nova-block')||form.parentElement;if(head)head.removeAttribute('id');
    d.className='cc-done';d.tabIndex=-1;d.innerHTML='<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h2 id="h-wait">Success, you’re <em>on the list.</em></h2><p>Thanks for signing up. We’ll email you as soon as this releases.</p>';
    [...w.parentElement.children].forEach(e=>{e.style.display='none'});w.parentElement.append(d);d.focus()};
  /* Kajabi answers a good sign-up by going to its confirmation page, and a bad one by staying on the form */
  sink.addEventListener('load',()=>{if(!sent)return;let at='';try{const l=sink.contentWindow.location;if(l.href==='about:blank')return;at=l.pathname}catch(e){}
    if(at&&at!==location.pathname&&!at.startsWith('/forms/'))done();else stuck()});
  box.append(sink);form.target='cc-wait';
  form.addEventListener('submit',()=>{if(!form.checkValidity())return;sent=true;note.textContent='';clearTimeout(slow);slow=setTimeout(()=>{note.innerHTML=`This is taking a while. You can also <a href="${SET.waitlistLink}">join on this page</a>.`},20000)});
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-wait]');if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();if(!box.open)box.showModal();if(mail&&mail.offsetParent)mail.focus({preventScroll:true})})}
function clocks(){
  const now=Date.now(),closed=shut&&now>=shut,upOn=selling&&up&&now<up&&!closed,raised=up&&now>=up,shutOn=shut&&now<shut,list=[];
  if(upOn)list.push(['Price goes up',up,'It goes to $67 on ']);if(shutOn)list.push(['Doors close',shut,'']);
  const state=[closed,upOn,shutOn,raised].map(Number).join('');
  if(state!==last){last=state;
    $('[data-amount]').innerHTML=raised?pay('One-time payment','$67'):upOn?pay('Launch price until '+day(up),'$47'):amount;
    $('#clocks').innerHTML=list.map(([n,t,x])=>`<div class="clock" role="timer" aria-label="${n}"><p>${n}</p><p>${x}${when(t)}</p><ol>${['days','hours','minutes','seconds'].map(u=>`<li><b></b>${u}</li>`).join('')}</ol></div>`).join('');
    if(closed){const link=SET.waitlistLink;
      $$('[data-buy]').forEach(a=>{const p=document.createElement(a.classList.contains('nav-buy')?'span':'div');
        if(a.classList.contains('nav-buy')){p.className='nav-shut';p.textContent='Doors are closed'}
        else{p.className='shut';p.innerHTML='<b>The doors are closed right now.</b>'+(link?`<a href="${link}" data-wait>Join the waitlist</a> and I’ll email you when they open again.`:'<a href="mailto:it@thestartupmom.com?subject=Command%20Center">Email me</a> if you’d like to know when they open again.')}
        a.replaceWith(p)});}
    const strip=$('#strip'),first=list.slice().sort((a,b)=>a[1]-b[1])[0];strip.hidden=!first&&!closed;
    strip.innerHTML=closed?'The doors to Command Center are closed right now.':first?`<span>${first[0]==='Doors close'?'Doors close in':'The price goes up in'}</span><b></b>`:'';strip._t=first&&first[1];document.documentElement.style.setProperty('--strip',strip.offsetHeight+'px');dispatchEvent(new Event('resize'))}
  const part=t=>{const s=Math.max(0,Math.floor((t-now)/1000));return[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]},two=n=>String(n).padStart(2,'0');
  $$('#clocks .clock').forEach((c,i)=>{const v=part(list[i][1]);$$('b',c).forEach((b,k)=>b.textContent=k?two(v[k]):v[k])});
  const s=$('#strip');if(s._t&&!closed){const v=part(s._t);$('b',s).textContent=`${v[0]}d ${two(v[1])}h ${two(v[2])}m ${two(v[3])}s`}}
if(up||shut){clocks();setInterval(clocks,1000)}

/* ═══ Down plays, up is free ═══
   My Desk, the card stack and the hero hold the page while someone scrolls down. Once they have been through one, it gets the class "seen" and is a normal, finished section, so scrolling up
   never stops or runs anything backward. Turning around partway through one lets go of it too. When a section has dropped completely below the screen it goes back to its start,
   out of sight, ready to play again on the way down. The page is always moved by exactly the height that went away, so nothing on screen jumps. */
const scenes=[],once=(sec,box,end,leave)=>{if(!scenes.some(s=>s.sec===sec))scenes.push({sec,box,end,leave})};
let lastY=0,restT=0,upBy=0;  /* upBy: how far the visitor has scrolled up in a row. The page shortening itself does not count */
function finish(s,early){const b=s.box.getBoundingClientRect();s.done=true;if(early&&s.leave)s.leave();s.sec.classList.add('seen');if(s.end)s.end(early);const d=s.box.getBoundingClientRect().bottom-b.bottom;if(Math.abs(d)>.5)scrollTo({top:scrollY+d,behavior:'instant'});lastY=scrollY;if(!early)upBy=0}
/* early: let go of a scene that is only partly through */
function settle(early){for(const s of scenes){if(s.done)continue;const b=s.box.getBoundingClientRect(),r=s.sec.getBoundingClientRect();if(s.sec.offsetHeight<=s.box.offsetHeight+2||r.top>=b.top-1)continue;if(b.bottom<r.bottom-1.5){if(early===true&&b.top>-1&&b.top<innerHeight*.5)finish(s,true)}else finish(s)}}
/* a section that played to its end by itself stops holding the page, as soon as nobody is scrolling */
let movedAt=0;addEventListener('scroll',()=>{movedAt=performance.now()},{passive:true});
function letGo(sec){const s=scenes.find(s=>s.sec===sec);if(!s||s.done||performance.now()-movedAt<220||s.box.getBoundingClientRect().top<-1)return;finish(s);lastY=scrollY}
/* below: everything that starts over once it is under the bottom of the screen. Each has el, used() and back() */
const below=[],again=(el,used,back)=>below.push({el,used,back});
function restart(){for(const s of scenes)if(s.sec!==hero&&s.done&&s.sec.getBoundingClientRect().top>innerHeight+4){s.done=false;s.sec.classList.remove('seen')}for(const x of below)if(x.used()&&x.el.getBoundingClientRect().top>innerHeight+4)x.back()}
/* plays start(alive) when el is on screen, every time the visitor comes down to it. alive() turns false once it has been put back */
function replay(el,threshold,start,back,keep){let id=0,on=false;new IntersectionObserver(e=>{const x=e[e.length-1];if(!on&&x.isIntersecting&&x.intersectionRatio>=threshold-.01){on=true;const n=++id;start(()=>n===id)}},{threshold:[0,threshold]}).observe(el);again(el,()=>on&&!(keep&&keep()),()=>{on=false;id++;back()})}
if(!calm)for(const s of ['#tour','#mindTrack','#deckTrack'])once($(s),$(s+' .hold'));
if(!calm&&!FILM){addEventListener('scroll',()=>{const y=scrollY;clearTimeout(restT);if(y<lastY-2){upBy+=lastY-y;settle(upBy>120);restart()}else if(y>lastY)upBy=0;lastY=scrollY;restT=setTimeout(settle,170)},{passive:true});addEventListener('touchstart',()=>settle(),{passive:true})
  history.scrollRestoration='manual';addEventListener('pagehide',()=>{try{sessionStorage.setItem('cc-place',JSON.stringify([scrollY,scenes.map(s=>+!!s.done)]))}catch(e){}})}
/* the browser's Back button (from the checkout, say) returns to the same spot with the same scenes finished. A reload starts fresh, from the top */
function comeBack(){if(calm||FILM||(performance.getEntriesByType('navigation')[0]||{}).type!=='back_forward')return;try{const [y,d]=JSON.parse(sessionStorage.getItem('cc-place'));scenes.forEach((s,i)=>{if(d[i]){s.done=true;s.sec.classList.add('seen');if(s.end)s.end()}});scrollTo({top:y,behavior:'instant'});lastY=scrollY}catch(e){}}

/* ═══ 2. The real screens. Each is the app's own page, kept in its own box ═══ */
const SETS={d:['screens.js','CC_SCREENS',1440,810],m:['screens-m.js','CC_SCREENS_M',430,1500]},loading={};
const load=k=>loading[k]||(loading[k]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=BASE+SETS[k][0];s.onload=()=>ok(window[SETS[k][1]]);s.onerror=no;document.head.append(s)}));
async function mount(box,name,k){const D=await load(k),S=D.s[name],[,,w,h]=SETS[k],host=document.createElement('div');host.className='host';host.setAttribute('aria-hidden','true');host.inert=true;host.style.cssText=`width:${w}px;height:${h}px`;
  let css='';for(let i=0;i<S.c.length;i+=2)css+=D.rules.slice(S.c[i],S.c[i]+S.c[i+1]).join('');
  const r=host.attachShadow({mode:'open'});r.innerHTML=(`<style>:host{all:initial;display:block}.x-html{width:${w}px;height:${h}px;overflow:hidden;position:relative;contain:layout paint}.x-body{width:100%;height:100%}${css}</style>`+S.h.replace('%%SIDE%%',S.a<0?'':D.asides[S.a])).replaceAll('assets/',BASE);
  box.append(host);$$('[data-st]',r).forEach(e=>e.scrollTop=+e.dataset.st);return host}
/* My Desk, scrolled: the app's own positions, recorded at 36 points and blended between them */
const NUM=/-?\d+(?:\.\d+)?/g,stepAt=(q,n)=>{let v=q[0][1];for(const x of q){if(x[0]>n)break;v=x[1]}return v};
function deskAt(host,f){const T=window.CC_SCREENS.frames,r=host.shadowRoot;f=cl(Math.round(f*200)/200,0,35);if(host._f===f)return;host._f=f;const a=Math.floor(f),t=f-a;
  if(!host._k){host._k={};$$('[data-k]',r).forEach(e=>host._k[e.dataset.k]=e);host._m=$('.main',r)}
  for(const k in T){const e=host._k[k];if(!e)continue;for(const [p,n] of [['s','style'],['c','class']]){const q=T[k][p];if(!q)continue;let v=stepAt(q,a);
    if(t&&p==='s'&&v){const w=stepAt(q,Math.min(35,a+1));if(w&&w!==v&&v.replace(NUM,'#')===w.replace(NUM,'#')){const B=w.match(NUM);let i=0;v=v.replace(NUM,m=>{const n=+B[i++];return +(+m+(n-m)*t).toFixed(2)})}}
    if(v===null)e.style.display='none';else if(e.getAttribute(n)!==v)e.setAttribute(n,v)}}
  host._m.scrollTop=1400*f/35}
/* Follows a moving target the way a weight on a soft spring does: it speeds up and slows down smoothly, however jumpy the scroll is.
   ms is roughly how long it takes to catch up. It feels the same on fast and slow screens. */
function spring(ms){let v=0,t0=0;return{go(x,to,now){const dt=cl((now-(t0||now-16))/1000,.001,.05),w=2000/ms,k=w*dt,e=1/(1+k+.48*k*k+.235*k*k*k),d=x-to,q=(v+w*d)*dt;t0=now;v=(v-w*q)*e;x=to+(d+q)*e;if(Math.abs(x-to)<.0002&&Math.abs(v)<.002){v=0;t0=0;return to}return x},stop(){v=0;t0=0}}}
/* Moves a set of numbers to a new place along the smoothest possible curve. It can be sent somewhere else halfway and carries on from its current speed.
   put(numbers) draws them, during(0 to 1) runs along the way. The promise says true once it arrives, or false if it was sent somewhere else. */
function mover(put){let C=null,M=null,run=false;
  const frame=now=>{if(!M){run=false;return}const m=M,T=m.T,t=cl((now-m.t0)/1000,0,T),c=[],v=[],a=[];m.k.forEach((k,i)=>{c[i]=k[0]+t*(k[1]+t*(k[2]+t*(k[3]+t*(k[4]+t*k[5]))));v[i]=k[1]+t*(2*k[2]+t*(3*k[3]+t*(4*k[4]+t*5*k[5])));a[i]=2*k[2]+t*(6*k[3]+t*(12*k[4]+t*20*k[5]))});C={c,v,a};put(c);if(m.during)m.during(t/T);if(t<T)requestAnimationFrame(frame);else{run=false;M=null;m.ok(true)}};
  return{set(c){if(M)M.ok(false);M=null;const z=c.map(()=>0);C={c,v:z,a:z};put(c)},at:()=>C&&C.c,
    to(c,T,during){if(!C){this.set(c);return Promise.resolve(true)}if(M)M.ok(false);if(!run)C.v=C.a=c.map(()=>0);return new Promise(ok=>{M={T,t0:performance.now(),during,ok,k:c.map((x,n)=>{const p=C.c[n],v=C.v[n],a=C.a[n],h=x-p;return[p,v,a/2,(20*h-12*v*T-3*a*T*T)/(2*T**3),(-30*h+16*v*T+3*a*T*T)/(2*T**4),(12*h-6*v*T-a*T*T)/(2*T**5)]})};if(!run){run=true;requestAnimationFrame(frame)}})}}}
/* Brain dump, step by step: 0 empty, 0 to 1 typing, 2 sorting, 3 sorted */
const LIST='send the invoice to Harbor School\nemail Rachel back about the workshop\npost idea: how I plan our week in 10 minutes\norder more cardstock\ndentist for Theo Tuesday\nmilk, tortillas, bananas\nthe binder thing';
function dumpAt(host,v){const r=host.shadowRoot,t=$('textarea',r),busy=$('.dump-busy',r);if(!t||host._v===v)return;host._v=v;
  t.value=v<=1?LIST.slice(0,Math.round(LIST.length*v)):'';t.scrollTop=v<=1?9999:0;$$('.dump-part,.dump-more,details',r).forEach(e=>e.style.display=v===3?'':'none');if(busy){busy.textContent=v===2?'Saved. Sorting it now':'';busy.style.display=v===2?'':'none'}}
/* the drawer slides shut, 0 to 1, and the Daily Briefing underneath comes back into the light */
function shutDump(host,k){const r=host.shadowRoot;if(host._s===k)return;host._s=k;if(!host._d){host._d=$('.sheet',r);host._w=$$('div',r).filter(x=>/rgba\(9, 9, 11, 0?\.4\)/.test(getComputedStyle(x).backgroundColor))}
  host._d.style.transform=k?`translateX(${k*104}%)`:'';host._w.forEach(x=>x.style.opacity=1-k)}
const ARROW='<svg class="cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2l14 11-6.500.8L9.500 20z" fill="#111" stroke="#fff" stroke-width="1.500"/></svg>';

/* ═══ 3. The laptop ═══ */
const PAL=[".......##.......",".......##.......","..############..",".#............#.",".#............#.",".#............#.","##...#....#...##","##...#....#...##","##............##",".#............#.",".#....#..#....#.",".#.....##.....#.",".#............#.","..############..","....##....##....","...###....###..."];
/* Pixel Pal on the lid, finished like the logo on a real MacBook: a smooth dark mirror set flush into the metal.
   No raised edge. A soft, wide reflection drifts across it as the laptop turns. */
function lidMark(id){const d=PAL.flatMap((r,y)=>[...r].map((c,x)=>c==='#'?`M${x} ${y}h1.02v1.02h-1.02z`:'')).join('');
  return `<svg viewBox="0 0 16.02 16.02" aria-hidden="true"><defs><clipPath id="c${id}"><path d="${d}"/></clipPath><linearGradient id="b${id}" x2=".35" y2="1"><stop stop-color="#55565a"/><stop offset=".5" stop-color="#37383b"/><stop offset="1" stop-color="#27272a"/></linearGradient><linearGradient id="m${id}"><stop stop-color="#a9abb0" stop-opacity="0"/><stop offset=".5" stop-color="#a9abb0" stop-opacity=".62"/><stop offset="1" stop-color="#a9abb0" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#c${id})"><path d="M0 0h17v17H0z" fill="url(#b${id})"/><path class="mirror" d="M0-4h16v26H0z" fill="url(#m${id})"/></g></svg>`}
function Laptop(world,id){
  const row=k=>'<div>'+k.map(f=>`<i style="flex:${f}"></i>`).join('')+'</div>',o=Array(13).fill(1);let b='';
  /* the thin metal rim: small strips that follow the rounded edge, so the whole laptop stays light to draw */
  const rim=(w,h,[a,c,d,e],t)=>{const P=[],arc=(x,y,r,g)=>{for(let k=0;k<=5;k++){const u=(g+k*18)*Math.PI/180;P.push([x+r*Math.cos(u),y+r*Math.sin(u)])}};arc(a,a,a,180);arc(w-c,c,c,270);arc(w-d,h-d,d,0);arc(e,h-e,e,90);
    return P.map(([x,y],k)=>{const [X,Y]=P[(k+1)%P.length],n=Math.hypot(X-x,Y-y);return n<.5?'':`<i class="rim" style="width:${(n+1.2).toFixed(1)}px;height:${t}px;transform:translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotateZ(${(Math.atan2(Y-y,X-x)*180/Math.PI).toFixed(2)}deg) rotateX(-90deg)"></i>`}).join('')};
  b+=`<div class="f bare" style="transform:rotateX(90deg) scaleY(var(--dk,1))">${rim(1200,800,[14,14,44,44],20)}</div>`;
  b+=`<div class="f deck" style="transform:translateY(-.5px) rotateX(90deg) scaleY(var(--dk,1))"><div class="keys">${[[...o,1],[...o,1.6],[1.6,...o],[1.9,...o.slice(2),1.9],[2.5,...o.slice(3),2.5],[1,1,1,1.3,5.6,1.3,1,1,1,1]].map(row).join('')}</div><div class="pad"></div></div>`;
  const e=`<div class="bare">${rim(1200,708,[34,34,10,10],9)}</div>`;
  world.innerHTML=`<div class="float"><div class="pos"><div class="spin"><div class="shift"><div class="shade"></div><div class="slabs">${b}</div><div class="lid"><div class="back">${lidMark(id)}</div>${e}<div class="glass"><div class="scr"><img src="${BASE}screen-desk.webp" alt="" width="1156" height="650"></div></div></div></div></div></div></div>`;
  const pos=$('.pos',world),spin=$('.spin',world),lid=$('.lid',world),back=$('.back',world),R=Math.PI/180;
  /* where the laptop's corners land on the page, so it can be fitted and never cut off */
  const reach=(W,H,x,y,s,rx,ry,L,dk)=>{let l=1e9,t=1e9,r=-1e9,b=-1e9;const a=ry*R,c=rx*R,P=2600;for(const q of [-600,600])for(const [v,z] of [[-708*Math.cos(L*R),-330-708*Math.sin(L*R)],[0,-330],[20,-330],[0,-330+800*dk],[20,-330+800*dk]]){const X=q*Math.cos(a)+z*Math.sin(a),Z=-q*Math.sin(a)+z*Math.cos(a),Y=v*Math.cos(c)-Z*Math.sin(c),Q=v*Math.sin(c)+Z*Math.cos(c),k=P/(P-Q*s),px=W/2+(x+X*s-W/2)*k,py=H*.4+(y+Y*s-H*.4)*k;l=Math.min(l,px);r=Math.max(r,px);t=Math.min(t,py);b=Math.max(b,py)}return{l,t,r,b}};
  return{reach,scr:$('.scr',world),
    fit(W,H,box,rx,rys,L=13,dk=1){let s=.5,x=(box.l+box.r)/2,y=(box.t+box.b)/2;for(let k=0;k<9;k++){const u={l:1e9,t:1e9,r:-1e9,b:-1e9};for(const ry of rys){const q=reach(W,H,x,y,s,rx,ry,L,dk);u.l=Math.min(u.l,q.l);u.t=Math.min(u.t,q.t);u.r=Math.max(u.r,q.r);u.b=Math.max(u.b,q.b)}
      s*=Math.min((box.r-box.l)/(u.r-u.l),(box.b-box.t)/(u.b-u.t));x+=(box.l+box.r-u.l-u.r)/2;y+=(box.t+box.b-u.t-u.b)/2}return{x,y,s,rx}},
    pose({x,y,s,rx},ry,L=13){pos.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale3d(${s.toFixed(4)},${s.toFixed(4)},${s.toFixed(4)}) rotateX(${rx.toFixed(2)}deg)`;spin.style.transform=`rotateY(${ry.toFixed(2)}deg)`;if(L!==13||lid._l)lid.style.transform=`rotateX(${L.toFixed(2)}deg)`,lid._l=1},
    shine(g){back.style.setProperty('--g',g.toFixed(3))}}}

/* ═══ 4. The hero: it goes through the tabs by itself, and turns as you scroll ═══ */
const hero=$('#hero'),stage=$('#stage'),copy=$('#copy'),big=$('#big');
const TABS={desk:86,brief:119,home:185,sup:248,cal:442};
async function runHero(){
  const lap=Laptop($('#heroLap'),'h'),scr=lap.scr,K=1156/1440,hosts={};let A,B,C,W,H,now='',held=false,turn=0,vis=true;
  scr.insertAdjacentHTML('beforeend',ARROW);const cur=$('.cur',scr);
  const go=(x,y)=>cur.style.transform=`translate(${x*K}px,${y*K}px)`;go(96,TABS.desk);
  function size(){W=stage.clientWidth;H=stage.clientHeight;const c=copy.offsetLeft+copy.offsetWidth;
    A=lap.fit(W,H,{l:c+(FILM?-c+20:34),r:W-Math.max(22,Math.min(W*.03,60)),t:Math.max(26,H*.05),b:H-Math.max(20,H*.05)},-14,[-17]);
    B=lap.fit(W,H,{l:12,r:W-12,t:H*.335,b:H-14},-10,[0,-30,-60,-90,-120,-150,-180,-210,-240,-270,-300,-330]);
    C=lap.fit(W,H,{l:W*.05,r:W*.95,t:Math.max(20,H*.03),b:H-Math.max(34,H*.085)},-5,[0])}
  async function get(n){if(!hosts[n]){const h=hosts[n]=mount(scr,n,'d');(await h).style.display='none';(await h).style.transform=`scale(${K})`;scr.append(cur)}return hosts[n]}
  const main=h=>$('.main',h.shadowRoot);
  /* the app's own page change: the old page goes in .12s, the new one rises in over .3s */
  async function show(n,quick){if(now===n)return;now=n;const h=await get(n),old=$$('.host',scr).find(x=>x.style.display!=='none'&&x!==h);if(now!==n)return;
    if(!quick&&!calm&&old){main(old).animate([{opacity:1},{opacity:0}],{duration:120,easing:'ease-out'});await wait(115);if(now!==n)return}
    for(const x of $$('.host',scr))x.style.display=x===h?'':'none';const i=$('img',scr);if(i)i.remove();
    if(!quick&&!calm)main(h).animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'})}
  const free=async ms=>{let t=0;while(t<ms){await wait(80);if(!held&&vis&&!document.hidden)t+=80}};
  const glide=(h,a,b,ms)=>new Promise(ok=>{let t0=0,f=0;const fr=t=>{if(held||!vis)t0=t-f*ms;t0=t0||t;f=cl((t-t0)/ms);if(!held)deskAt(h,mix(a,b,soft(f)));f<1?requestAnimationFrame(fr):ok()};requestAnimationFrame(fr)});
  async function tour(){const d=await get('desk');for(;;){await free(1700);await glide(d,0,35,2600);await free(1500);
      for(const n of ['brief','sup','cal','home','desk']){await get(n);go(96,TABS[n]);await free(1100);if(n==='desk')deskAt(d,0);await show(n);if(n!=='desk')await free(2100)}}}
  /* After the turn, scrolling uses the app, one step at a time. u is how far the visitor has scrolled, in screens. Each STEP is [u, where the arrow goes x, y] on the
     1440 by 810 screen. Scrolling only picks the step. The arrow then glides there in one long move, clicks, and the app answers, so it never darts around. */
  const STEPS=[[1.6,1180,560],[2.18,1386,776],[2.66,1386,776],[3.45,96,248],[4,1324,744],[4.5,96,442],[5,96,185]];
  let st=0,want=0,busy=false,uu=0,turnId=0;const mouse=mover(([x,y,k])=>cur.style.transform=`translate(${x*K}px,${y*K}px) scale(${k})`);
  const spot=(k,T)=>{const [,x,y]=STEPS[k],a=mouse.at()||[x,y,1];return mouse.to([x,y,1],T||.5+Math.hypot(x-a[0],y-a[1])*.00062)};
  const tap=async k=>{const [,x,y]=STEPS[k];await mouse.to([x,y,.8],.11);await mouse.to([x,y,1],.16)};
  async function enter(k,quick){const D=await get('dump3');
    if(k<2){shutDump(D,0);if(k===0)dumpAt(D,cl(seg(uu,1.7,2.1)));else if(quick)dumpAt(D,3);else{dumpAt(D,2);await wait(700);if(st>1||want<1)return;dumpAt(D,3);await wait(650)}await show('dump3',1);return}
    if(now==='dump3'){const t0=performance.now();for(let f=0;f<1;){await new Promise(requestAnimationFrame);f=cl((performance.now()-t0)/520);shutDump(D,soft(f))}}
    if(k===2){await show('brief',now==='dump3');scrollBrief()}else await show(['sup','sent','cal','home'][k-3],quick)}
  const scrollBrief=()=>{if(st===2&&hosts.brief)hosts.brief.then(h=>{main(h).scrollTop=600*soft(seg(uu,2.8,3.3))})};
  async function live(u){uu=u;want=0;STEPS.forEach((x,i)=>{if(u>=x[0])want=i});if(st===0&&hosts.dump3)hosts.dump3.then(h=>st===0&&dumpAt(h,cl(seg(u,1.7,2.1))));scrollBrief();if(st===0&&now!=='dump3'&&!busy)show('dump3',1);if(busy)return;busy=true;const id=turnId;
    while(st!==want&&id===turnId){const back=want<st,k=back?want:want>st+1&&want>2?want:st+1;if(back)spot(k);else{await spot(k);if(id!==turnId)break;await tap(k);if(id!==turnId)break}st=k;await enter(k,back)}busy=false;if(id===turnId&&st!==want)live(uu)}
  const rewind=()=>{turnId++;st=want=0;if(hosts.dump3)hosts.dump3.then(h=>{dumpAt(h,0);shutDump(h,0)});mouse.set([STEPS[0][1],STEPS[0][2],1])};
  /* The phone film asks for an exact moment instead. PATH and TAPS are the same steps, laid out on its clock */
  const PATH=[[1.6,1180,560],[2.05,1180,560],[2.19,1386,776],[3.2,1386,776],[3.68,96,248],[3.72,96,248],[4.03,1324,744],[4.07,1324,744],[4.39,96,442],[4.44,96,442],[5.02,96,185],[5.3,96,185]],TAPS=[2.2,3.7,4.05,4.41,5.03];
  function play(u,quick){const n=u<2.98?'dump3':u<3.72?'brief':u<4.07?'sup':u<4.43?'sent':u<5.05?'cal':'home';show(n,quick||n==='dump3'||now==='dump3');
    if(hosts.dump3)hosts.dump3.then(h=>{dumpAt(h,u<2.2?cl(seg(u,1.7,2.1)):u<2.36?2:3);shutDump(h,soft(seg(u,2.72,2.94)))});
    if(hosts.brief)hosts.brief.then(h=>{main(h).scrollTop=600*soft(seg(u,3.02,3.45))});
    const i=Math.max(0,PATH.findIndex(q=>q[0]>u)-1),a=u>=5.3?PATH[PATH.length-1]:PATH[i],b=PATH[i+1]||a,t=u>=5.3?0:soft(cl((u-a[0])/(b[0]-a[0]||1))),k=TAPS.some(x=>Math.abs(u-x)<.025)?.8:1;
    cur.style.transform=`translate(${mix(a[1],b[1],t)*K}px,${mix(a[2],b[2],t)*K}px) scale(${k})`}
  let intro=1,away=false;const LATE=1.05,SCREENS=5.4+LATE,SWING=-360,ease=t=>t*t*t*(t*(6*t-15)+10),sine=t=>(1-Math.cos(Math.PI*t))/2;
  function draw(p){const u=p*SCREENS,a=ease(seg(u,.03,1.15)),r=seg(u,.3,1.82+LATE),z=soft(seg(u,1.6+LATE,2.1+LATE)),m=(k)=>mix(mix(A[k],B[k],a),C[k],z);
    /* one slow, complete turn. The screen changes while its back is to you */
    const g=sine(r);const up=1-Math.pow(1-seg(intro,0,.8),3),lift=(1-up)*(1-a);lap.pose({x:m('x'),y:m('y')+H*.16*lift,s:m('s'),rx:m('rx')},mix(-17,SWING,g)-30*lift,mix(-86,13,soft(seg(intro,.16,1))));lap.shine(cl((g-.2)/.6));
    const c=1-soft(seg(u,.04,.48));copy.style.opacity=c;copy.style.visibility=c?'visible':'hidden';big.style.opacity=soft(seg(u,.36,1))*(1-seg(u,1.66+LATE,1.9+LATE));big.style.transform=`translateY(${mix(44,0,ease(seg(u,.32,1.15)))-60*soft(seg(u,1.66+LATE,1.94+LATE))}px)`;
    const was=held;held=p>.003;if(held!==was){cur.style.transition=held?'opacity .3s':'';if(!held&&away)go(96,TABS.desk)}cur.style.opacity=held&&u<1.6+LATE?0:1;
    if(held){if(r<.5){if(away){away=false;rewind();show('desk',1)}}else{if(!away){away=true;rewind()}live(Math.max(1.6,u-LATE))}}else if(was&&away){away=false;rewind();show('desk',1).then(()=>hosts.desk&&hosts.desk.then(d=>deskAt(d,0)))}}
  window.__hero={shutDump,draw,play,size,get,show,lap,deskAt,dumpAt,go,cur,SWING,state:()=>({A,B,C,W,H})};
  size();draw(0);if(FILM){$('#heroLap').style.opacity=1;return}
  /* seen: the hero is a normal section. park: it is still on screen in its last pose, and goes back to the opening one when it can */
  let seen=false,park=false,hold=1;
  const at=()=>seen?(park?hold:0):document.documentElement.classList.contains('pin')?cl((-hero.getBoundingClientRect().top+parseFloat(getComputedStyle(stage).top))/(hero.offsetHeight-stage.offsetHeight)):0;
  let q=at(),t=q,on=false;const sp=spring(300),step=now=>{t=at();q=sp.go(q,t,now);draw(q);if(q!==t)requestAnimationFrame(step);else on=false},kick=()=>{if(!on){on=true;requestAnimationFrame(step)}};
  const pin=()=>{document.documentElement.classList.toggle('pin',!seen&&!calm&&!phone()&&innerHeight>=520);size();sp.stop();q=at();draw(q)};pin();
  addEventListener('scroll',kick,{passive:true});let rt;addEventListener('resize',()=>{const s=$('#strip');if(!s.hidden)document.documentElement.style.setProperty('--strip',s.offsetHeight+'px');clearTimeout(rt);rt=setTimeout(pin,80)});document.fonts.ready.then(pin);
  if(!calm)once(hero,stage,early=>{seen=park=true;hold=early?q:1;document.documentElement.classList.remove('pin')});
  /* back at the very top with the opening picture showing: the turn is ready to play again */
  const ready=()=>{const s=scenes.find(s=>s.sec===hero);if(!s||!s.done)return;s.done=false;seen=false;hero.classList.remove('seen');lastY=scrollY;pin();restart()};
  const open=()=>{park=false;sp.stop();q=0;draw(0)};let fading=false;
  addEventListener('scroll',()=>{const y=scrollY;if(seen&&!park&&!fading&&y<=1)return ready();if(!park||fading)return;const b=stage.getBoundingClientRect();if(b.bottom<=0)open();else if((upBy>120||y<=1&&upBy>0)&&b.top>-b.height*.5){fading=true;stage.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).finished.then(a=>{open();a.cancel();stage.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'});fading=false;if(scrollY<=1)ready()})}},{passive:true});
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(!vis&&park)open()}).observe(stage);
  const box=$('#heroLap');intro=calm||scrollY>innerHeight*.3?1:0;if(intro)box.style.opacity=1;else draw(q);
  const d=await get('desk');deskAt(d,0);await show('desk',1);if(calm){cur.style.opacity=0;return}
  /* the first load: the laptop floats up, turns toward you and opens */
  if(!intro){await document.fonts.ready;await new Promise(ok=>{let t0=0;const T=1900,f=t=>{t0=t0||t;intro=cl((t-t0)/T);box.style.opacity=seg(intro,0,.22);draw(q);intro<1?requestAnimationFrame(f):ok()};requestAnimationFrame(f)})}
  (window.requestIdleCallback||setTimeout)(async()=>{await get('dump3').then(h=>dumpAt(h,0));for(const n of ['brief','sup','sent','cal','home'])await get(n)});tour()}

/* ═══ 5. The close: the lid comes down as soon as you reach it, and the laptop makes half a turn and settles in the middle, facing you.
   It runs on time, not on scroll, so it is always smooth ═══ */
function runEnd(){const w=$('#endLap');w.style.setProperty('--dk','.885');const lap=Laptop(w,'e');let F,G,p=calm?1:0,run=0;const MS=2300,wave=t=>(1-Math.cos(Math.PI*cl(t)))/2;
  const draw=()=>{const lid=wave(p/.5),e=wave((p-.06)/.94),m=k=>mix(F[k],G[k],e);lap.pose({x:m('x'),y:m('y'),s:m('s'),rx:m('rx')},mix(-20,-180,e),mix(13,-89.2,lid));lap.shine(e)};
  const size=()=>{const W=w.clientWidth,H=w.clientHeight,all=[-20,-50,-80,-110,-140,-180];F=lap.fit(W,H,{l:10,r:W-10,t:6,b:H-10},-24,[-20],13,.885);G=lap.fit(W,H,{l:0,r:W,t:4,b:H-4},-38,all,-89.2,.885);const q=lap.reach(W,H,G.x,G.y,G.s,-38,-180,-89.2,.885);G.x+=W/2-(q.l+q.r)/2;G.y+=H/2-(q.t+q.b)/2;draw()};size();
  /* Safari can get here before the styles do, so the space is measured again whenever it changes */
  new ResizeObserver(size).observe(w);if(calm)return;
  const go=()=>{if(run||p===1)return;run=1;let t0=0;const f=t=>{if(!run)return;t0=t0||t;p=cl((t-t0)/MS);draw();p<1?requestAnimationFrame(f):run=0};requestAnimationFrame(f)};
  replay(w,.6,go,()=>{run=0;p=0;draw()})}

/* ═══ 6. Below the hero ═══ */
const near=(el,fn,o)=>{const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();fn()}},o);io.observe(el)};
/* runs fn(progress 0 to 1) while a held section is on screen, eased so it glides */
function held(sec,fn,ms=320,back){const box=$('.hold',sec),sp=spring(ms);let on=false,q=null;
  const seen=()=>sec.classList.contains('seen');
  const at=()=>seen()?(sec._rest===undefined?1:sec._rest):cl(((parseFloat(getComputedStyle(box).top)||0)-sec.getBoundingClientRect().top)/Math.max(1,sec.offsetHeight-box.offsetHeight));
  const tick=now=>{const t=at();q=q===null?t:sp.go(q,t,now);fn(q,t);if(q!==t)requestAnimationFrame(tick);else on=false};
  const kick=()=>{if(seen()&&q===at())return;const b=sec.getBoundingClientRect();if(!on&&b.top<innerHeight*1.2&&b.bottom>-innerHeight*.2){on=true;requestAnimationFrame(tick)}};
  addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{q=null;sp.stop();kick()});q=at();fn(q,q);again(sec,()=>q>0||sec._rest!==undefined,()=>{sec._rest=undefined;sp.stop();q=0;if(back)back();fn(0,0)});return()=>q}

/* 6a. My Desk, up close. It plays through the tabs by itself. Scrolling moves it along sooner, one tab for each swipe, but never stops it or runs it backward.
   It opens on the whole app with the first labels coming straight on, so there is never a wait. After that it is only as close as it takes to leave the side menu out (1.2). One tab melts into the next, already in place: no zooming out and back in. Once the last tab has shown, the section stops holding the page. Off screen it waits.
   Pressing a tab plays that one and stays there until the visitor scrolls on.
   STOPS: tab (which tab it belongs to), page (the desk, or num for the numbers further down it, brief, proj, cal), cam [middle x, middle y, zoom] on the 1440 by 810 screen,
   and parts: the box to lock onto [x, y, width, height], its words, and where its label sits (0 to 1 across and down the window). Phones show one part at a time, with the label at the bottom.
   PACE, in seconds: glide (on the same page), turn (melting into a new page), stay (holding still), lit (boxes and labels snapping on), out (going off) */
const PACE={glide:1.1,turn:.5,stay:3.4,lit:.7,out:.18},PACE_S={glide:1,turn:.45,stay:2.6,lit:.42,out:.15},NEAR=1.35;  /* NEAR: the closest a phone gets */
const STOPS=[{tab:0,cam:[720,405,1],parts:[{r:[662,416,250,186],t:'Today’s list',d:'What matters today. That’s all.',at:[.14,.54]},{r:[666,608,248,62],t:'Brain dump',d:'Anything on your mind goes here.',at:[.14,.77]}]},
  {tab:0,cam:[840,338,1.2],parts:[{r:[1176,66,210,160],t:'Shortcut keys',d:'The links you open most, one press away.',at:[.36,.03]},{r:[1104,318,190,244],t:'Pixel Pal',d:'Not sure what’s next? Ask her.',at:[.36,.74]}]},
  {tab:1,page:'num',cam:[840,390,1.2],parts:[{r:[363,238,408,42],t:'Pick a number',d:'Sales, subscribers or website visits.',at:[.6,.12]},{r:[340,404,606,132],m:[560,404,386,132],t:'How it’s going',d:'See it move through the month.',at:[.66,.72]}]},
  {tab:2,page:'brief',cam:[840,442,1.2],parts:[{r:[346,318,397,226],t:'Ready for you',d:'Replies, to-dos and what’s at home.',at:[.06,.78]},{r:[941,568,381,196],t:'Today’s schedule',d:'Work calls and school pickup, together.',at:[.66,.2]}]},
  {tab:3,page:'proj',cam:[840,452,1.2],parts:[{r:[302,364,440,48],m:[302,364,310,48],t:'Projects',d:'See how far along a launch is.',at:[.62,.1]},{r:[290,498,540,272],m:[290,498,264,203],t:'One step at a time',d:'Every task gets a day and a place.',at:[.6,.76]}]},
  {tab:4,page:'cal',cam:[840,417,1.2],parts:[{r:[434,320,800,48],m:[434,320,270,48],t:'Ideas',d:'Save it now. Give it a day later.',at:[.62,.06]},{r:[446,537,776,112],m:[446,537,310,112],t:'Content Planner',d:'What’s going out, and when.',at:[.3,.49]}]}];
async function runTour(){const sec=$('#tour'),win=$('#win'),layer=c=>{const e=document.createElement('div');e.className='cam'+c;win.append(e);return e},base=layer(''),desk=await mount(base,'desk','d'),over={},hosts=[desk];for(const n of ['num','brief','proj','cal']){await new Promise(r=>(window.requestIdleCallback||setTimeout)(r));over[n]=layer(' over');const h=await mount(over[n],n==='num'?'desk':n,'d');hosts.push(h);if(n==='num')deskAt(h,35)}deskAt(desk,14);let Z=1;
  /* pages fade in over the one before, so nothing blinks. The desk is always underneath. e is how far the change from page a to page b has come */
  const pages=(a,b,e)=>{for(const k in over){const o=k===b?(a===b?1:e):k===a?(b?(e<1?1:0):1-e):0,h=over[k];if(h._o!==o){h._o=o;h.style.opacity=o;h.style.visibility=o?'visible':'hidden'}h.style.zIndex=k===b?2:1}};
  /* the screens are drawn at their closest size (Z) and only ever scaled down, so they stay sharp and light to move */
  const place=(v,n)=>{(n?over[n]:base).style.transform=`translate3d(${(-v.x*v.s).toFixed(2)}px,${(-v.y*v.s).toFixed(2)}px,0) scale(${(v.s/Z).toFixed(5)})`},draft=z=>{Z=z;hosts.forEach(h=>h.style.zoom=z)};  /* the part of the screen in view: its middle lands at (half, ay) of the window, and it never runs past the edge */
  const view=(cx,cy,z,ay=.5)=>{const W=win.clientWidth,H=win.clientHeight,s=Math.max(W/1440,H/810)*z;return{s,x:cl(cx-W/2/s,0,1440-W/s),y:cl(cy-H*ay/s,0,810-H/s)}};
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','hud');svg.setAttribute('aria-hidden','true');win.append(svg);
  let LOCKS=[],SHOTS=[];
  const tag=(p,i)=>{const e=document.createElement('div');e.className='tag';e.setAttribute('aria-hidden','true');e.innerHTML='<b><u></u></b><span></span>';$('u',e).textContent=p.t;$('span',e).textContent=p.d;win.append(e);e.style.setProperty('--tw',$('u',e).offsetWidth+'px');e._n=p.t.length;return e};
  const build=()=>{const small=phone(),W=win.clientWidth,H=win.clientHeight;LOCKS.forEach(l=>{l.g.remove();l.tags.forEach(t=>t.remove())});LOCKS=[];SHOTS=[];const add=(v,page,tab,lock=-1)=>SHOTS.push({v,page,tab,lock});
    STOPS.forEach((S,i)=>{const page=S.page||'';
      const L=small?S.parts.map(p=>({...p,r:p.m||p.r})).map(p=>({v:view(p.r[0]+p.r[2]/2,p.r[1]+p.r[3]/2,Math.max(1,Math.min(NEAR,Math.min(W*.84/p.r[2],H*.46/p.r[3])/Math.max(W/1440,H/810))),.38),parts:[p]})):[{v:view(...S.cam),parts:S.parts}];
      if(small){const z=Math.min(...L.map(l=>l.v.s))/Math.max(W/1440,H/810);L.forEach(l=>{const r=l.parts[0].r;l.v=view(r[0]+r[2]/2,r[1]+r[3]/2,z,.38)})}
      L.forEach(l=>{LOCKS.push(l);add(l.v,page,S.tab,LOCKS.length-1)})});draft(Math.max(...SHOTS.map(x=>x.v.s)));
    LOCKS.forEach(l=>{const g=document.createElementNS(NS,'g'),R=l.parts.map(p=>{const s=l.v.s;return[(p.r[0]-l.v.x)*s,(p.r[1]-l.v.y)*s,p.r[2]*s,p.r[3]*s]}),n=v=>v.toFixed(1);l.g=g;l.tags=l.parts.map(tag);let d=`M0 0H${W}V${H}H0Z`,o='';R.forEach(([x,y,w,h])=>d+=`M${n(x)} ${n(y)}V${n(y+h)}H${n(x+w)}V${n(y)}Z`);
      const put=[];const [x0,y0,w0,h0]=R[0];o+=`<path class="hair" d="M0 ${n(y0+h0/2)}H${W}M${n(x0+w0/2)} 0V${H}"/>`;
      R.forEach(([x,y,w,h],i)=>{const e=l.tags[i],tw=e.offsetWidth,th=e.offsetHeight,c=Math.min(22,h*.34),q=7,X=x-q,Y=y-q,X2=x+w+q,Y2=y+h+q,A=l.parts[i].at;let tx,ty,ln,dx,dy;
        if(small){/* the label sits at the bottom, or at the top when the part itself is low on the screen */const low=Y2>H-th-34;ty=low?14:H-th-14;e.style.transform=`translateY(${ty}px)`;dx=x+w/2;dy=low?Y:Y2;ln=`M${n(dx)} ${n(dy)}V${n(low?ty+th:ty)}`}
        else{tx=cl(A[0]*W,14,W-tw-14);ty=cl(A[1]*H,14,H-th-14);
          /* in a small window a label can land on a lit box or on the other label. It steps aside to the nearest free spot */
          const hit=(a,b)=>[...R.map(r=>[r[0]-q,r[1]-q,r[2]+2*q,r[3]+2*q]),...put].some(r=>a<r[0]+r[2]+4&&a+tw>r[0]-4&&b<r[1]+r[3]+4&&b+th>r[1]-4);
          if(hit(tx,ty)){const far=c=>Math.hypot(c[0]-tx,c[1]-ty),C=[];for(let a=14;a<=W-tw-14;a+=12)for(let b=14;b<=H-th-14;b+=12)if(!hit(a,b))C.push([a,b]);if(C.length)[tx,ty]=C.sort((a,b)=>far(a)-far(b))[0]}put.push([tx,ty,tw,th]);e.style.transform=`translate(${n(tx)}px,${n(ty)}px)`;const my=ty+th/2,left=tx+tw<=X,right=tx>=X2;
          if(left||right){dx=left?X:X2;dy=cl(my,Y+12,Y2-12);const ex=left?tx+tw:tx,k=left?-1:1,el=dx+k*Math.min(Math.abs(ex-dx)*.5,Math.abs(my-dy));ln=Math.abs(my-dy)<2?`M${n(dx)} ${n(dy)}H${n(ex)}`:`M${n(dx)} ${n(dy)}L${n(el)} ${n(dy+Math.sign(my-dy)*Math.min(Math.abs(my-dy),Math.abs(el-dx)))}V${n(my)}H${n(ex)}`}
          else{dx=cl(tx+tw/2,X+20,X2-20);dy=ty>Y2?Y2:Y;ln=`M${n(dx)} ${n(dy)}V${n(ty>Y2?ty:ty+th)}`}}
        o+=`<g class="part"><path class="br" d="M${n(X)} ${n(Y+c)}V${n(Y)}H${n(X+c)}M${n(X2-c)} ${n(Y)}H${n(X2)}V${n(Y+c)}M${n(X2)} ${n(Y2-c)}V${n(Y2)}H${n(X2-c)}M${n(X+c)} ${n(Y2)}H${n(X)}V${n(Y2-c)}"/><path class="ln" pathLength="1" d="${ln}"/><circle cx="${n(dx)}" cy="${n(dy)}" r="4.5"/></g>`});
      g.innerHTML=`<path class="dim" fill-rule="evenodd" d="${d}"/>`+o;svg.append(g)})};
  let size='';
  /* on: the box blinks on and snaps tight, its line shoots out, and the label types itself. All of it takes under half a second. off: everything fades together */
  const light=(k,a,off)=>LOCKS.forEach((l,i)=>{const on=i===k?a:0,key=on+(off?'-':'+');if(l._a===key)return;l._a=key;l.g.style.opacity=off?on:on?1:0;if(off&&on){l.tags.forEach(t=>t.style.opacity=Math.min(t._o||0,on));return}
    l.g.style.setProperty('--a',Math.min(1,on*7));$$('.part',l.g).forEach((g,n)=>{const many=l.parts.length>1,q=many?seg(on,n*.42,n*.42+.58):on,t=l.tags[n],w=seg(q,.3,.85);g.style.setProperty('--b',q<=0?0:q>.1&&q<.17?.25:1);g.style.setProperty('--z',(1+.14*Math.pow(1-seg(q,0,.25),2)).toFixed(3));g.style.setProperty('--l',seg(q,.12,.34).toFixed(3));
      t._o=q>=.3?1:0;t.style.opacity=t._o;t.style.setProperty('--w',(Math.round(w*t._n)/t._n).toFixed(3));t.style.setProperty('--c',w<1?1:0);t.lastChild.style.opacity=q>=.7?1:0})});
  const at=(v,W,H)=>{const w=W/v.s,h=H/v.s;return[Math.log(v.s),1440-w>2?v.x/(1440-w):null,810-h>2?v.y/(810-h):null]},part=(a,b,e)=>a===null?(b===null?0:b):b===null?a:mix(a,b,e);
  /* on the same page the view glides in a straight line. To a new page it melts straight from one close-up to the next. Returns where it is */
  const between=(A,B,t)=>{const e=soft(t);if(A.page!==B.page){place(A.v,A.page);place(B.v,B.page);pages(A.page,B.page,e);return B.v}
    const W=win.clientWidth,H=win.clientHeight,a=at(A.v,W,H),b=at(B.v,W,H),s=Math.exp(mix(a[0],b[0],e)),v={s,x:part(a[1],b[1],e)*Math.max(0,1440-W/s),y:part(a[2],b[2],e)*Math.max(0,810-H/s)};place(v,B.page);pages(B.page,B.page,1);return v};
  /* phase: move, stay or out. i is the stop it is at (or going to), T how long it has been in this phase, goal where it goes next, only the tab that is chosen */
  const tabs=$$('#deskTabs button'),bar=$('#deskTabs');let phase='stay',i=0,T=0,lit=calm?1:0,goal=-1,only=0,from=null,now=null,pend=-1,shown=-1,auto=true,inn=false,cameAt=0;
  const P=()=>phone()?PACE_S:PACE,mark=k=>{if(k===shown)return;shown=k;tabs.forEach((b,n)=>{b.classList.toggle('on',n===k);b.setAttribute('aria-pressed',n===k)})},first=k=>SHOTS.findIndex(x=>x.tab===k),last=k=>{let z=0;SHOTS.forEach((x,n)=>{if(x.lock>=0&&x.tab===k)z=n});return z};
  const go=n=>{from={v:now,page:SHOTS[i].page};i=n;phase='move';T=0;goal=-1;mark(SHOTS[n].tab)};
  const fit=()=>{const k=win.clientWidth+'x'+win.clientHeight;if(k===size)return;size=k;const n=SHOTS.length;build();if(n!==SHOTS.length&&n){i=first(Math.max(0,shown))}if(phase!=='stay'){phase='stay';T=0;lit=0}now=between(SHOTS[i],SHOTS[i],1);light(SHOTS[i].lock,lit)};
  const step=dt=>{fit();const p=P();
    if(phase==='move'){T=Math.min(1,T+dt/(from.page===SHOTS[i].page?p.glide:p.turn));now=between(from,SHOTS[i],T);if(pend>=0&&(from.page===SHOTS[i].page||T>=1)){const n=pend;pend=-1;go(n)}else if(T>=1){phase='stay';T=0;lit=0;}}
    else if(phase==='stay'){T+=dt;const k=SHOTS[i].lock;if(k>=0){lit=cl(T/p.lit);light(k,lit)}
      if(pend>=0){goal=pend;pend=-1;phase='out'}
      else if(i<last(only)&&T>=p.stay){goal=i+1;phase='out'}
      else if(i===last(only)&&only===tabs.length-1){if(T>=p.lit+.3)letGo(sec)}else if(auto&&T>=p.stay&&performance.now()-movedAt>200){pick(only+1);center()}}
    else{lit=Math.max(0,lit-dt/p.out);light(SHOTS[i].lock,lit,true);if(pend>=0){goal=pend;pend=-1}if(!lit)go(goal)}
    /* the line under the tab's name */
    const k=shown,a=first(k),b=last(k),each=p.stay+p.glide,pos=i<a||i>b?0:(i-a)*each+(!from?Math.min(1,T/p.stay)*each:phase==='move'?T*p.glide:p.glide+Math.min(T,p.stay)),rest=i===last(only)&&phase==='stay'&&T>=p.stay;bar.classList.toggle('play',!rest);if(tabs[k])tabs[k].style.setProperty('--t',cl(pos/((b-a+1)*each)).toFixed(4))};
  let seenIt=false,raf=0,t0=0;const loop=t=>{const dt=Math.min(.05,(t-t0)/1000||0);t0=t;step(dt);raf=seenIt&&!document.hidden&&!(pend<0&&phase==='stay'&&i===last(only)&&T>P().stay&&!(auto&&only<tabs.length-1))?requestAnimationFrame(loop):0},run=()=>{if(!raf&&seenIt&&!document.hidden){t0=performance.now();raf=requestAnimationFrame(loop)}};
  const pick=k=>{if(k===only)return;only=k;cameAt=performance.now();mark(k);pend=first(k);run()},box=$('.hold',sec),far=()=>sec.offsetHeight-box.offsetHeight,top=()=>parseFloat(getComputedStyle(box).top)||0;
  const prog=()=>far()<4?0:cl((top()-sec.getBoundingClientRect().top)/far());
  /* Each tab owns an equal stretch of the scroll, and the page always rests in the middle of the stretch of the tab on show. So the page and the tab can never disagree,
     whether a swipe, the timer or a click moved it. The box is held still on screen the whole time, so moving the page within the section is never seen. */
  const n=tabs.length,pinned=()=>{const r=sec.getBoundingClientRect();return !sec.classList.contains('seen')&&far()>4&&r.top<=top()+1&&r.bottom>box.getBoundingClientRect().bottom+1};
  const center=()=>{if(!pinned())return;scrollTo({top:sec.getBoundingClientRect().top+scrollY-top()+far()*(only+.5)/n,behavior:'instant'});lastY=py=scrollY};
  /* One swipe moves one tab. A trackpad keeps scrolling for a second or so after the fingers lift, and browsers don't say which part that is. It always fades, though, so a new push is
     one that comes after a pause, clearly speeds up, or stays even (a mouse wheel). Until there is one, leftover scroll is held at the tab on show. Nobody is held longer than 1.6 seconds. */
  let py=scrollY,wheelAt=0,keyAt=0,touchAt=0,touching=false,pushAt=0,D=[];
  const hand=()=>{const t=performance.now();return t-wheelAt<250||t-keyAt<700||touching||t-touchAt<1800},free=()=>{const t=performance.now()-cameAt;return t>700&&(pushAt-cameAt>250||t>1600)};
  const scrolled=()=>{const y=scrollY,down=y>py;py=y;if(!down||sec.classList.contains('seen')||far()<4)return;const r=sec.getBoundingClientRect();if(r.bottom<0)return;if(r.top>top()+1){inn=false;return}
    if(!inn){inn=true;cameAt=performance.now()}const x=prog()*n,by=hand();
    if(x<only||by&&x>only+.5&&!free()){if(by)center();return}
    const k=Math.min(n-1,by?only+1:n-1,Math.floor(x));if(k>only){auto=true;pick(k);if(by)center()}};
  tabs.forEach((b,k)=>b.addEventListener('click',()=>{if(calm){only=k;mark(k);fit();i=first(k);now=between(SHOTS[i],SHOTS[i],1);light(SHOTS[i].lock,1);return}auto=false;pick(k);center()}));
  if(!calm){const on=(t,f)=>addEventListener(t,f,{passive:true});
    on('wheel',e=>{const t=performance.now(),d=Math.abs(e.deltaY)*(e.deltaMode?30:1),quiet=t-wheelAt>140;wheelAt=t;if(quiet)D=[];if(e.deltaY<=0)return;const lo=Math.min(...D),hi=Math.max(...D);
      if(quiet||D.length>2&&d>lo*1.4&&d>lo+10||D.length>3&&d>=20&&Math.max(hi,d)-Math.min(lo,d)<=d*.05)pushAt=t;D.push(d);if(D.length>5)D.shift()});
    on('touchstart',()=>{touching=true;pushAt=performance.now()});const up=()=>{touching=false;touchAt=performance.now()};on('touchend',up);on('touchcancel',up);
    on('keydown',e=>{if([' ','PageDown','ArrowDown'].includes(e.key))keyAt=pushAt=performance.now()});on('click',()=>{wheelAt=keyAt=touchAt=0})}
  if(!calm){addEventListener('scroll',scrolled,{passive:true});again(sec,()=>i>0||only>0||T>0,()=>{cancelAnimationFrame(raf);raf=0;seenIt=false;phase='stay';i=0;T=lit=0;goal=pend=-1;only=0;cameAt=0;inn=false;auto=true;from=null;tabs.forEach(b=>b.style.removeProperty('--t'));mark(0);light(-1,0);now=between(SHOTS[0],SHOTS[0],1)})}
  await document.fonts.ready;fit();mark(0);if(!calm){new IntersectionObserver(e=>{const r=e[e.length-1].intersectionRatio;if(r>=.55)seenIt=true;else if(r<.3)seenIt=false;run()},{threshold:[0,.3,.55]}).observe(win);document.addEventListener('visibilitychange',run)}
  addEventListener('resize',()=>{if(!raf)fit()})}

/* 6b. Brain dump: as soon as it is on screen, each thing lifts off your mind and lands where it belongs. It plays by itself in about two seconds (SORT).
   The page stays put until everything has landed, however hard the visitor scrolls, and then lets go by itself. Going up is never held */
const SORT=2100;
function runMind(){const hop=$('#palChat .chat-h svg').cloneNode(true);hop.setAttribute('class','hop');$('#sorter .left').prepend(hop);const box=$('#sorter'),chips=$$('.chips li',box);let A=[],B=[],p=calm?1:0;
  const at=e=>{const o=box.getBoundingClientRect(),q=e.getBoundingClientRect();return[q.left-o.left,q.top-o.top,q.width]},put=(c,i,t)=>{const a=A[i],b=B[+c.dataset.to],u=Math.sin(t*Math.PI);c.style.width=mix(a[2],b[2],t)+'px';c.style.zIndex=t>0&&t<1?5:1;c.style.transform=`translate3d(${mix(a[0],b[0],t)}px,${mix(a[1],b[1],t)-u*16}px,0) rotate(${u*(i%2?1.6:-1.6)}deg)`};
  const draw=()=>{chips.forEach((c,i)=>put(c,i,(1-Math.cos(Math.PI*seg(p,i*.085,i*.085+.4)))/2));box.classList.toggle('empty',p>=.96)},size=()=>{A=$$('.plate .slots i',box).map(at);B=$$('.bin .slots i',box).map(at);draw()};size();document.fonts.ready.then(size);addEventListener('resize',size);if(calm)return;
  const sec=$('#mindTrack'),hold=$('.hold',sec),run=()=>sec.offsetHeight-hold.offsetHeight,top=()=>parseFloat(getComputedStyle(hold).top)||0,past=()=>top()-sec.getBoundingClientRect().top;let handAt=-1e4,touch=false,y0=scrollY,since=0;
  scenes.find(s=>s.sec===sec).end=early=>{if(!early&&!id){p=1;draw()}};let id=0;
  const on=(t,f)=>addEventListener(t,f,{passive:true}),now=()=>handAt=performance.now();on('wheel',now);on('touchstart',()=>{touch=true;now()});for(const t of ['touchend','touchcancel'])on(t,()=>{touch=false;now()});on('keydown',e=>{if([' ','PageDown','ArrowDown'].includes(e.key))now()});on('click',()=>{handAt=-1e4});
  /* still sorting: the page is kept a third of the way into the section, where it can't be seen to move. Never for longer than 4 seconds */
  on('scroll',()=>{const down=scrollY>y0,t=performance.now();y0=scrollY;if(!down||p>=1||sec.classList.contains('seen')||run()<4||!(touch||t-handAt<1800))return;const q=past();if(q<0||sec.getBoundingClientRect().bottom<0){since=0;return}since=since||t;if(t-since>4000)return;if(q>run()*.34){scrollTo({top:scrollY-q+run()*.33,behavior:'instant'});lastY=y0=scrollY}});
  const free=()=>{if(sec.classList.contains('seen')||p<1)return;letGo(sec);if(!sec.classList.contains('seen'))setTimeout(free,120)};
  replay(box,phone()?.4:.6,async alive=>{id=1;await wait(350);let t0=0;const f=t=>{if(!alive())return;t0=t0||t;p=cl((t-t0)/SORT);draw();if(p<1)requestAnimationFrame(f);else setTimeout(free,350)};requestAnimationFrame(f)},()=>{p=0;id=0;since=0;draw()})}

/* 6c. The stacking pages. Each shows a real screen doing its job */
const crop=el=>(phone()?el.dataset.m:el.dataset.c).split(',').map(Number);
function frame(el){const [x,y,w,h]=crop(el);el.style.aspectRatio=w+'/'+h;const k=el.clientWidth/w;$$('.host',el).forEach(s=>s.style.transform=`scale(${k}) translate(${-x}px,${-y}px)`);el._k=k}
const press=e=>e.animate([{transform:'none'},{transform:'scale(.94)'},{transform:'none'}],{duration:180});
/* an arrow that moves to a spot given in the screen's own numbers */
const pointer=el=>{el.insertAdjacentHTML('beforeend',ARROW);const c=$('.cur',el);return{c,to(x,y){const [X,Y]=crop(el);c.style.transform=`translate(${(x-X)*el._k}px,${(y-Y)*el._k}px)`}}};
const PLAY={
  async supShot(el){const [a,b]=el._h,send=$$('button',a.shadowRoot).find(x=>/^\s*Send\s*$/.test(x.textContent)),q=crop(el),c=pointer(el);c.to(q[0]+q[2]*.35,q[1]+q[3]*.3);await wait(1500);const at=send.getBoundingClientRect(),o=el.getBoundingClientRect();c.c.style.transform=`translate(${at.left-o.left+at.width*.55}px,${at.top-o.top+at.height*.5}px)`;await wait(1000);press(send);await wait(220);a.style.display='none';b.style.display='';const said=$('.said');said.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'});$('p',said).textContent='I’d love to come to Plan Your Week, but I may have to leave early for school pickup. Will there be a replay?';$('cite',said).textContent='Rachel';await wait(900);c.c.style.opacity=0},
  async calShot(el){if(phone())return;const c=pointer(el),[X,Y]=crop(el),k=el._k,g=document.createElement('div');c.to(900,520);await wait(900);c.to(830,352);await wait(900);g.className='ghost';g.innerHTML='<small>9am Newsletter</small>Three pages I print';el.append(g);const put=(x,y,s,r)=>`translate(${(x-X)*k}px,${(y-Y)*k}px) scale(${s}) rotate(${r}deg)`;
    g.style.width=150*k+'px';g.style.transformOrigin='0 0';const go=(a,b,d)=>g.animate([{transform:a},{transform:b}],{duration:d,fill:'forwards',easing:'cubic-bezier(.5,0,.15,1)'}).finished;await go(put(745,332,1,0),put(760,344,1.060,-3),250);c.to(696,600);await go(put(760,344,1.060,-3),put(626,582,1.060,-3),900);await go(put(626,582,1.060,-3),put(613,573,.98,0),220);c.c.style.opacity=0},
  async projShot(el){if(phone())return;const r=el._h[0].shadowRoot,t=$$('.kcard',r).find(x=>/Film two reels/.test(x.textContent));if(!t)return;for(let e=t.parentElement;e&&!e.matches('.main');e=e.parentElement)e.style.overflow='visible';const col=t.closest('.board-col');col.style.zIndex=9;col.style.position='relative';const c=pointer(el);c.to(640,740);await wait(800);c.to(430,575);await wait(900);t.style.boxShadow='0 14px 30px rgba(30,30,30,.2)';c.to(705,737);setTimeout(()=>$$('.kcard',col).filter(x=>x!==t).forEach(x=>x.animate([{transform:'none'},{transform:'translateY(-81px)'}],{duration:400,fill:'forwards',easing:'cubic-bezier(.16,1,.3,1)'})),450);await t.animate([{transform:'none'},{transform:'translate(20px,-8px) rotate(-2deg)',offset:.2},{transform:'translate(265px,156px) rotate(-2deg)',offset:.85},{transform:'translate(275px,162px)'}],{duration:1100,fill:'forwards',easing:'cubic-bezier(.5,0,.2,1)'}).finished;t.style.boxShadow='';await wait(500);c.c.style.opacity=0},
  async homeShot(el){const r=$$('.panel li,.panel tr,.panel .item',el._h[0].shadowRoot);r.forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,delay:110*i,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'}))},
  async weekShot(el){const b=$$('button',el._h[0].shadowRoot).find(x=>/Yes, do it/.test(x.textContent));if(!b)return;const c=pointer(el),q=crop(el);c.to(q[0]+q[2]*.4,q[1]+q[3]*.35);await wait(1400);const at=b.getBoundingClientRect(),o=el.getBoundingClientRect();c.c.style.transform=`translate(${at.left-o.left+at.width*.6}px,${at.top-o.top+at.height*.5}px)`;await wait(1000);press(b);await wait(900);c.c.style.opacity=0}};
async function fill(el){const k=phone()?'m':'d';el._set=k;$$('.host,.cur,.ghost',el).forEach(x=>x.remove());el._h=[];for(const n of el.dataset.s.split(','))el._h.push(await mount(el,n,k));el._h.slice(1).forEach(h=>h.style.display='none');if(k==='d')$$('.toast,.toasts,[role=status]',el._h[el._h.length-1].shadowRoot).forEach(x=>/Sending your reply/.test(x.textContent)&&(x.style.display='none'));frame(el);
  const play=PLAY[el.id];if(!play||el._done||calm)return;near(el,()=>{el._done=1;play(el).catch(()=>{}).then(()=>{const t=$('.pop',el.parentElement);if(t)t.classList.add('in')})},{threshold:.55})}
function runPages(){const all=$$('.shot'),P=$$('.panel'),pills=$$('#pagePills a');let line=Promise.resolve();all.forEach(el=>{frame(el);near(el,()=>{line=line.then(()=>fill(el)).then(()=>wait(90))},{rootMargin:'1400px 0px'})});
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>all.forEach(el=>el._set&&el._set!==(phone()?'m':'d')?fill(el):frame(el)),120)});
  const track=$('#deckTrack'),deck=$('.pile'),LAND=.82,land=t=>t<.45?1.379*t:1-.55*Math.pow((1-t)/.55,2)*.69,last=P.length-1,mark=k=>pills.forEach((a,i)=>a.classList.toggle('on',i===k));
  /* x is how many cards have landed. Each one comes up at a steady pace and slows to a stop as it lands, and every card under it steps back a few pixels and a little smaller */
  const draw=p=>{const peek=phone()?8:9,x=p*(last+.25),T=P.map((e,i)=>i?land(seg(x,i-LAND,i)):1),drop=innerHeight-deck.offsetTop+40;let top=0;
    P.forEach((e,i)=>{let d=0;for(let k=i+1;k<=last;k++)d+=T[k];if(T[i]>.5)top=i;e.style.visibility=T[i]>0&&d<3.98?'visible':'hidden';e.style.opacity=d>3?4-d:1;e.style.transform=`translate3d(0,${((1-T[i])*drop-Math.min(d,4)*peek).toFixed(2)}px,0) scale(${(1-Math.min(d,4)*.032).toFixed(5)})`;e.style.setProperty('--k',Math.min(d*.3,.75).toFixed(3))});mark(top)};
  /* once the deck has been seen, the switcher deals the cards itself */
  let hand=null,dealing=0;if(calm)mark(0);else{const q=held(track,p=>draw(hand===null?p:hand),340,()=>{hand=null;dealing++});scenes.find(s=>s.sec===track).leave=()=>{track._rest=Math.round(q()*(last+.25))/(last+.25)}}
  const deal=i=>{const id=++dealing,a=hand===null?(track._rest===undefined?1:track._rest):hand,b=Math.min(1,i/(last+.25)+.001),T=420+Math.abs(b-a)*900;let t0=0;const f=t=>{if(id!==dealing)return;t0=t0||t;const k=cl((t-t0)/T);hand=mix(a,b,soft(k));draw(hand);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  pills.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();if(calm){P[i].scrollIntoView();return mark(i)}if(track.classList.contains('seen'))return deal(i);const run=track.offsetHeight-$('.hold',track).offsetHeight,y=track.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle($('.hold',track)).top);scrollTo({top:y+run*i/(last+.25)+1,behavior:'smooth'})}))}

/* 6d. Pixel Pal. Once she is in view she answers a question, tries on a look, and so on, one time through. Visitors can press any of it, and then she leaves it to them.
   BEATS: q is a question (0 to 3), look is which face */
const BEATS=[{q:0},{look:1},{q:1},{look:2},{q:2},{look:3},{q:3},{look:0}];
function runPal(){const who=$$('#palStage .lcd span'),pick=$('#picker'),keys=$$('button',pick),list=$('#palChat .qa'),tries=$$('#palChat .tries button'),line=$('#palChat .box p'),words=$('span',line),send=$('#palChat .box b');
  const face=$('#palChat .chat-h svg'),wear=i=>{who.forEach((w,k)=>w.classList.toggle('on',k===i));keys.forEach((w,k)=>w.setAttribute('aria-pressed',k===i));face.innerHTML=$('svg',keys[i]).innerHTML};wear(0);
  let cur=null;keys.forEach((b,i)=>b.addEventListener('click',()=>{lookId++;wear(i);if(cur)cur.style.opacity=0}));let lookId=0;if(calm)return;
  pick.insertAdjacentHTML('beforeend',ARROW);cur=$('.cur',pick);const aim=b=>{const o=pick.getBoundingClientRect(),q=b.getBoundingClientRect();cur.style.transform=`translate(${q.left-o.left+q.width*.6}px,${q.top-o.top+q.height*.5}px)`};aim(keys[0]);
  const look=async i=>{const id=++lookId;cur.style.opacity=1;aim(keys[i]);await wait(820);if(id!==lookId)return;keys[i].classList.add('press');await wait(140);keys[i].classList.remove('press');if(id===lookId)wear(i)};
  const QA=$$('li',list).map(l=>$$('p',l).map(p=>p.textContent));list.innerHTML='';let turn=0;
  const say=(li,c,t,still)=>{const p=document.createElement('p');p.className=c+(still?'':' new');if(t)p.textContent=t;else p.innerHTML='<i></i><i></i><i></i>';li.append(p);return p};
  const ask=async i=>{const id=++turn,[q,a]=QA[i],ok=()=>id===turn;tries[i].classList.add('press');await wait(200);tries[i].classList.remove('press');for(let k=1;k<=q.length&&ok();k+=2){words.textContent=q.slice(0,k+1);line.classList.toggle('full',words.offsetWidth>line.clientWidth-6);await wait(26)}if(!ok())return;await wait(220);if(!ok())return;press(send);words.textContent='';line.classList.remove('full');
    const li=document.createElement('li');list.append(li);while(list.children.length>4)list.firstChild.remove();say(li,'ask',q);await wait(420);if(!ok())return;const d=say(li,'ans dots');await wait(700);if(!ok())return;d.remove();say(li,'ans',a)};
  tries.forEach((b,i)=>b.addEventListener('click',()=>{if($('.dots',list))$('.dots',list).remove();words.textContent='';ask(i)}));
  let own=false;[...keys,...tries].forEach(b=>b.addEventListener('pointerdown',()=>{own=true}));
  replay($('#palChat'),.45,async alive=>{for(const b of BEATS){if(own||!alive())return;if(b.q===undefined){await look(b.look);await wait(900)}else{await ask(b.q);await wait(1900)}}if(alive())cur.style.opacity=0},()=>{turn++;lookId++;list.innerHTML='';words.textContent='';line.classList.remove('full');[...keys,...tries].forEach(b=>b.classList.remove('press'));wear(0);aim(keys[0])},()=>own)}


/* 6e. Tools connect, one by one, and My Desk fills in */
function runWires(){const box=$('#wires'),svg=$('.lines',box),from=$$('.from li',box),to=$$('.desk li',box),face=$('.face',box);const ns='http://www.w3.org/2000/svg';
  const size=()=>{const o=box.getBoundingClientRect(),f=face.getBoundingClientRect(),fx=f.left-o.left+f.width/2,fy=f.top-o.top+f.height*(phone()?.5:.64),wide=!phone();svg.innerHTML='';const P=[];
    const line=(a,b,c,d)=>{const p=wide?`M${a} ${b}C${(a+c)/2} ${b} ${(a+c)/2} ${d} ${c} ${d}`:`M${a} ${b}C${a} ${(b+d)/2} ${c} ${(b+d)/2} ${c} ${d}`;P.push(p)};
    const A=from.map(x=>x.getBoundingClientRect()),last=A[A.length-1],D=$('.desk',box).getBoundingClientRect();
    from.forEach((x,i)=>wide?line(A[i].right-o.left,A[i].top-o.top+A[i].height/2,fx-f.width*.45,fy):line(last.left-o.left+last.width*(.12+.19*i),last.bottom-o.top,fx,fy-f.height/2));
    to.forEach((x,i)=>{const q=x.getBoundingClientRect();wide?line(fx+f.width*.45,fy,D.left-o.left,q.top-o.top+q.height/2):line(fx,fy+f.height/2,D.left-o.left+D.width*(.12+.19*i),D.top-o.top)});
    svg.innerHTML=P.map(d=>`<path d="${d}"/>`).join('')+(calm?'':P.map((d,i)=>`<circle r="5" fill="#bd1b1b"><animateMotion dur="2.4s" begin="${((i%5)*.47+(i>4?1.2:0)).toFixed(2)}s" repeatCount="indefinite" path="${d}" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .3 1"/></circle>`).join(''))};
  size();document.fonts.ready.then(size);addEventListener('resize',size);if(calm){[...from,...to].forEach(x=>x.classList.add('ok'));return}
  replay(box,phone()?.25:.5,async alive=>{for(let i=0;i<from.length;i++){await wait(420);if(!alive())return;from[i].classList.add('ok');await wait(260);if(!alive())return;to[i].classList.add('ok')}},()=>[...from,...to].forEach(x=>x.classList.remove('ok')))}

/* 6f. The one sentence types itself */
function runSay(){const t=$('#sayText'),full=t.textContent;if(calm)return;t.parentElement.style.minHeight=t.parentElement.offsetHeight+'px';t.textContent='';replay($('#say'),.6,async alive=>{await wait(350);for(let i=1;i<=full.length;i++){if(!alive())return;t.textContent=full.slice(0,i);await wait(52)}await wait(450);if(!alive())return;$('#say').classList.add('sent');await wait(200);$('#say').classList.remove('sent')},()=>{t.textContent=''})}

/* ═══ 7. Phones get the same laptop as a short, silent film ═══ */
function runFilm(){const v=$('#film');if(calm)return;v.src=v.dataset.src;new IntersectionObserver(e=>e[0].isIntersecting?v.play().catch(()=>{}):v.pause(),{threshold:.15}).observe(v)}

if(calm)document.documentElement.classList.add('calm');if(!FILM){near($('#tour'),()=>runTour(),{rootMargin:phone()?'500px 0px':'1600px 0px'});runMind();runPages();runPal();runWires();runSay();runEnd()}let big1=false,small1=false;const pick=()=>{if(phone()&&!FILM){if(!small1){small1=true;runFilm()}}else if(!big1){big1=true;runHero()}};pick();addEventListener('resize',pick);

comeBack();})();

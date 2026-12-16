'use strict';
// Shared UI and local demo state. No passwords or photos are persisted.
window.AC = (() => {
  const prefix = 'alumni-connect-demo:';
  const read = (key, fallback) => {try {return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;} catch {return fallback;}};
  const write = (key, value) => {try {localStorage.setItem(prefix + key, JSON.stringify(value));return true;} catch {return false;}};
  const remove = key => {try {localStorage.removeItem(prefix + key);} catch {}};
  let toastTimer;
  const toast = message => {const el=document.querySelector('#toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3500);};
  const dialog=(title,body)=>{const el=document.querySelector('#dialog');document.querySelector('#dialog-title').textContent=title;document.querySelector('#dialog-body').textContent=body;if(!el.open)el.showModal();};
  const owner=()=>{const s=read('session',null);return s?s.role+':'+(s.email||read('profile',{}).email):'guest';};
  const record=(type,name)=>{const activity=read('activity',[]),id=owner();if(!activity.some(x=>x.type===type&&x.name===name&&x.owner===id))activity.unshift({type,name,owner:id});return write('activity',activity);};
  const status=(form,message)=>{const target=form.querySelector('.form-message');if(target)target.textContent=message;else toast(message);};
  const append=(parent,tag,value)=>{const el=document.createElement(tag);el.textContent=value;parent.append(el);return el;};
  function bindActions(){
    document.querySelectorAll('.connect,.mentor-request,.save-job').forEach(button=>{
      if(button.dataset.bound)return;button.dataset.bound='1';
      const type=button.classList.contains('connect')?'Connection':button.classList.contains('mentor-request')?'Mentorship request':'Saved opportunity';
      const done=type==='Connection'?'Request saved':type==='Mentorship request'?'Request saved':'Saved';
      const name=button.dataset.name;
      const setDone=()=>{button.textContent=done;button.disabled=true;};
      if(read('activity',[]).some(x=>x.type===type&&x.name===name&&x.owner===owner()))setDone();
      button.addEventListener('click',()=>{if(record(type,name)){setDone();toast(type+' saved on this device.');}else toast('Local storage is unavailable.');});
    });
  }
  document.querySelector('.menu-toggle')?.addEventListener('click',e=>{const nav=document.querySelector('#navlinks');const open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));});
  document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('#navlinks').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');}));
  document.querySelectorAll('.close-dialog').forEach(button=>button.addEventListener('click',()=>document.querySelector('#dialog').close()));
  document.querySelectorAll('[data-policy]').forEach(button=>button.addEventListener('click',()=>dialog(button.dataset.policy==='privacy'?'Privacy policy':'Terms and conditions',button.dataset.policy==='privacy'?'This preview stores profile details and activity in your browser only. Passwords and uploaded photos are not saved. Do not enter sensitive or real personal information. Use your browser settings to clear saved site data.':'This site is a frontend preview, not a live university service. All profiles, listings, testimonials and statistics are illustrative. Requests and messages are not transmitted to anyone.')));
  document.querySelectorAll('[data-social]').forEach(button=>button.addEventListener('click',()=>dialog(button.dataset.social,'No official social account has been configured yet.')));
  document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const ok=record(form.dataset.demoForm,'Submitted locally');status(form,ok?'Saved on this device. No message was sent.':'Local storage unavailable. Nothing saved.');if(ok)form.reset();}));
  const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
  // Remote photographs progressively enhance the bundled SVG fallback if online.
  document.querySelectorAll('img[data-photo]').forEach(img=>{const candidate=new Image();candidate.onload=()=>{img.src=candidate.src;};candidate.src=img.dataset.photo;});
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}});},{threshold:.08});document.querySelectorAll('.section .section-head,.section .join-card,.section .editorial-image,.section .feature,.section .profile-card,.section .post-card,.section .steps article,.section .testimonials blockquote').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');observer.observe(el);}});}
  bindActions();
  const session=read('session',null);
  if(session&&['student','alumni'].includes(session.role)){
    const base=document.body.dataset.page==='index'?'./pages/':'./';
    const actions=document.querySelector('.nav-actions');
    if(actions){const link=document.createElement('a');link.className='btn primary';link.href=base+session.role+'-panel.html';link.textContent='My workspace';actions.replaceChildren(link);}
  }
  document.querySelectorAll('.btn,.feature,.profile-card,.post-card').forEach(el=>el.addEventListener('pointerdown',()=>{el.classList.add('pressed');setTimeout(()=>el.classList.remove('pressed'),180);},{passive:true}));
  return {read,write,remove,toast,dialog,record,status,append,bindActions};
})();

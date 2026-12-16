'use strict';
const counters=document.querySelectorAll('[data-count]');
function countUp(el){const total=Number(el.dataset.count);if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=total.toLocaleString('en-IN')+'+';return;}const start=performance.now();function frame(now){const progress=Math.min((now-start)/850,1);el.textContent=Math.round(total*(1-Math.pow(1-progress,3))).toLocaleString('en-IN')+'+';if(progress<1)requestAnimationFrame(frame);}requestAnimationFrame(frame);}
if('IntersectionObserver' in window){const statObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){countUp(e.target);statObserver.unobserve(e.target);}}));counters.forEach(el=>statObserver.observe(el));}else counters.forEach(countUp);

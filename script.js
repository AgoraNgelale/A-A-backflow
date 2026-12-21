const dialog=document.querySelector('#booking');
const form=document.querySelector('#booking-form');
const success=document.querySelector('#success');
document.querySelectorAll('[data-book]').forEach(button=>button.addEventListener('click',()=>{
  form.reset();
  success.hidden=true;
  if(button.dataset.service)form.elements.service.value=button.dataset.service;
  dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
form.addEventListener('submit',event=>{
  event.preventDefault();
  success.hidden=false;
  success.scrollIntoView({block:'nearest',behavior:'smooth'});
});
const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav-links');
menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}));

/* Respect reduced-motion settings. Reveal each section only once, stagger siblings,
   and never suppress content when JavaScript or IntersectionObserver is unavailable. */
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const revealGroups=[
 ['.trust-grid > div',65,'up'],
 ['.section-head > div,.section-head > p',85,'up'],
 ['.service-grid > article',100,'up'],
 ['.extra',0,'up'],
 ['.process-intro','0','left'],
 ['.steps > article',95,'right'],
 ['.about-panel',0,'left'],
 ['.about-copy > .eyebrow,.about-copy > h2,.about-copy > p,.property-grid',70,'right'],
 ['.reviews .section-head > a',0,'up'],
 ['.review-feature',0,'left'],
 ['.review-theme',100,'right'],
 ['.review-note,.review-disclosure',80,'up'],
 ['.faq-grid > div:first-child',0,'left'],
 ['.questions > details',60,'up'],
 ['.cta-inner > div',90,'up'],
 ['.footer-grid > div',65,'up'],
 ['.footer-bottom',0,'up']
];
if('IntersectionObserver' in window&&!reducedMotion.matches){
 const items=[];
 revealGroups.forEach(([selector,interval,direction])=>document.querySelectorAll(selector).forEach((item,index)=>{
   item.dataset.reveal=direction;
   item.style.setProperty('--delay',Math.min(index*Number(interval)*.35,95)+'ms');
   items.push(item);
 }));
 const io=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('revealed');io.unobserve(entry.target);}
  });
 },{threshold:0,rootMargin:'0px 0px 140px 0px'});
 // Batch geometry reads before DOM writes; reveal the visible area immediately.
 const ready=items.map(item=>item.getBoundingClientRect().top<window.innerHeight+140);
 items.forEach((item,index)=>{if(ready[index])item.classList.add('revealed');else io.observe(item)});
 document.documentElement.classList.add('motion-ready');
 reducedMotion.addEventListener?.('change',e=>{
  if(e.matches){io.disconnect();document.documentElement.classList.remove('motion-ready');items.forEach(item=>item.classList.add('revealed'))}
 });
}
const stickyHeader=document.querySelector('.header');
let headerScrolled;
const updateHeader=()=>{const next=window.scrollY>30;if(next!==headerScrolled){headerScrolled=next;stickyHeader.classList.toggle('scrolled',next)}};
updateHeader();
window.addEventListener('scroll',updateHeader,{passive:true});
/* Active anchor state reflects the section currently under the sticky nav. */
if('IntersectionObserver' in window){
 const links=[...nav.querySelectorAll('a[href^="#"]')];
 const visible=new Set();
 const sectionObserver=new IntersectionObserver(records=>{
   records.forEach(r=>r.isIntersecting?visible.add(r.target.id):visible.delete(r.target.id));
   const current=links.find(link=>visible.has(link.hash.slice(1)));
   links.forEach(link=>{link.classList.toggle('active',link===current);if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
 },{rootMargin:'-16% 0px -52% 0px',threshold:0});
 links.forEach(link=>{const target=document.querySelector(link.hash);if(target)sectionObserver.observe(target)});
}

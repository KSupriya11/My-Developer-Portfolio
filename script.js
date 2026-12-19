// Landing screen: plays your animation, then slides away to reveal the main page.
const landing=document.getElementById('landing');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let closed=false;
function closeLanding(){
  if(closed)return;closed=true;
  document.body.classList.remove('locked');
  landing.classList.add('hide');
  setTimeout(()=>landing.classList.add('gone'),reduce?0:1300);
}
setTimeout(closeLanding,reduce?300:3800);   // change 3800 to show the landing longer or shorter (milliseconds)
landing.addEventListener('click',closeLanding); // click to skip

// Mobile menu
const btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}));

// Journey: the line fills and each step lights up as you scroll
const tl=document.querySelector('.timeline'),steps=[...tl.children];
function updateJourney(){
  const r=tl.getBoundingClientRect(),mid=innerHeight*0.6;
  const pct=Math.min(1,Math.max(0,(mid-r.top)/r.height));
  tl.style.setProperty('--fill',pct*100+'%');
  steps.forEach(li=>li.classList.toggle('on',li.getBoundingClientRect().top<mid));
}
addEventListener('scroll',updateJourney,{passive:true});addEventListener('resize',updateJourney);updateJourney();

// Contact form: sends with Formspree once you put your form ID in index.html; until then it opens your email app.
const form=document.getElementById('form'),status=form.querySelector('.status');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=new FormData(form);
  if(form.action.includes('YOUR_FORM_ID')){
    const body=encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+' ('+d.get('email')+')');
    location.href='mailto:supriya2005k@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+body;
    return;
  }
  try{
    const res=await fetch(form.action,{method:'POST',body:d,headers:{Accept:'application/json'}});
    if(res.ok){form.reset();status.textContent='Thank you. Your message was sent.'}
    else status.textContent='The message could not be sent. Please email me directly.';
  }catch{status.textContent='No connection. Please try again or email me directly.'}
});
document.getElementById('year').textContent=new Date().getFullYear();

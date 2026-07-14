
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hide'),450));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.13});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const sections=[...document.querySelectorAll('main section[id]')],items=[...document.querySelectorAll('.nav-links a')],topBtn=document.querySelector('.back-top');
window.addEventListener('scroll',()=>{let current='home';sections.forEach(s=>{if(scrollY>=s.offsetTop-150)current=s.id});items.forEach(i=>i.classList.toggle('active',i.getAttribute('href')===`#${current}`));topBtn.classList.toggle('show',scrollY>500)},{passive:true});

const words=['Full Stack Developer','MERN Stack Developer','Python Developer','PHP Developer'];
let wi=0,ci=0,del=false;const typed=document.getElementById('typed-text');
function type(){const w=words[wi];typed.textContent=del?w.slice(0,ci--):w.slice(0,ci++);let d=del?45:85;if(!del&&ci>w.length){del=true;d=1200}else if(del&&ci<0){del=false;wi=(wi+1)%words.length;ci=0;d=350}setTimeout(type,d)}type();

const toggle=document.getElementById('theme-toggle');
const saved=localStorage.getItem('theme');if(saved)document.documentElement.setAttribute('data-theme',saved);
toggle.addEventListener('click',()=>{const dark=document.documentElement.getAttribute('data-theme')==='dark';const next=dark?'light':'dark';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('theme',next);toggle.textContent=next==='dark'?'☀':'☾'});

const glow=document.querySelector('.cursor-glow');window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name').value.trim(),email=document.getElementById('email').value.trim(),subject=encodeURIComponent(document.getElementById('subject').value.trim()),message=document.getElementById('message').value.trim();const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);location.href=`mailto:suraya.akter066@gmail.com?subject=${subject}&body=${body}`});
document.getElementById('year').textContent=new Date().getFullYear();

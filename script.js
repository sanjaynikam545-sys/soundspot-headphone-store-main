
const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav-links');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>{nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',nav.classList.contains('open'));});}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('[data-demo]').forEach(btn=>btn.addEventListener('click',()=>{const toast=document.querySelector('.toast');if(toast){toast.textContent=btn.dataset.demo;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600);}}));
const form=document.querySelector('#contactForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const toast=document.querySelector('.toast');toast.textContent='Thanks! Your message is ready. Connect a backend to receive submissions.';toast.classList.add('show');form.reset();setTimeout(()=>toast.classList.remove('show'),4000);});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
// Close the mobile menu with Escape.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav&&toggle){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});

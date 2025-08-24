/* ========= Helpers ========= */
const $ = (q, ctx=document) => ctx.querySelector(q);
const $$ = (q, ctx=document) => [...ctx.querySelectorAll(q)];

/* ========= Theme Toggle ========= */
const themeBtn = $('#themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// persist preference
const savedTheme = localStorage.getItem('theme');
if (!savedTheme) {
  document.body.className = prefersDark ? 'theme-dark' : 'theme-light';
} else {
  document.body.className = savedTheme;
}
updateThemeButton();

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
  document.body.classList.toggle('theme-light');
  localStorage.setItem('theme', document.body.className);
  updateThemeButton();
});

function updateThemeButton(){
  themeBtn.textContent = document.body.classList.contains('theme-dark') ? '☀️' : '🌙';
}

/* ========= Mobile Nav ========= */
const menuBtn = $('#menuToggle');
const navList = $('#nav-links');

menuBtn?.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('show');
  menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

/* ========= Smooth Scroll + Active Link ========= */
const links = $$('#nav-links a');
const sections = links.map(a => $(a.getAttribute('href')));

function setActiveLink(){
  const y = window.scrollY + 120;
  let idx = sections.findIndex(sec => sec.offsetTop <= y && (sec.offsetTop + sec.offsetHeight) > y);
  if (idx === -1) idx = 0;
  links.forEach(l => l.classList.remove('active'));
  links[idx]?.classList.add('active');
}
window.addEventListener('scroll', setActiveLink);
setActiveLink();

/* ========= Typing Effect ========= */
const typingEl = $('.typing');
const phrases = ['MERN Stack Developer', 'Frontend Enthusiast', 'Creative Coder'];
let pi = 0, ci = 0, del = false;

function typeLoop(){
  const full = phrases[pi];
  typingEl.textContent = full.slice(0, ci);
  if (!del && ci < full.length) ci++;
  else if (del && ci > 0) ci--;
  if (ci === full.length){ del = true; setTimeout(typeLoop, 900); return; }
  if (ci === 0){ del = false; pi = (pi + 1) % phrases.length; }
  setTimeout(typeLoop, del ? 45 : 90);
}
typeLoop();

/* ========= Reveal on Scroll (IntersectionObserver) ========= */
const revealEls = $$('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
},{threshold:.15});
revealEls.forEach(el=>io.observe(el));

/* ========= Animate Skill Bars when visible ========= */
$$('.bar span').forEach(bar=>{
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const w = bar.dataset.width || 80;
        requestAnimationFrame(()=> bar.style.width = w + '%');
        obs.disconnect();
      }
    });
  },{threshold:.5});
  obs.observe(bar);
});

/* ========= 3D Tilt on Project Cards ========= */
$$('.tilt').forEach(card=>{
  let rect;
  const strength = 12; // degrees
  const enter = () => { rect = card.getBoundingClientRect(); card.style.transition = 'transform .08s ease'; };
  const leave = () => { card.style.transform = 'rotateX(0) rotateY(0)'; card.style.transition = 'transform .25s ease'; };
  const move = (e) => {
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * strength;
    const ry = (x - 0.5) * strength;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  card.addEventListener('mouseenter', enter);
  card.addEventListener('mousemove', move);
  card.addEventListener('mouseleave', leave);
});

/* ========= Contact Form Validation (no backend) ========= */
const form = $('#contactForm');
const status = $('#formStatus');

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const msg = form.message.value.trim();

  let ok = true;

  // name
  const nameErr = form.querySelector('input[name="name"] + .error');
  if (name.length < 2){ nameErr.textContent = 'Please enter a valid name.'; ok = false; }
  else nameErr.textContent = '';

  // email
  const emailErr = form.querySelector('input[name="email"] + .error');
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  if (!re.test(email)){ emailErr.textContent = 'Enter a valid email.'; ok = false; }
  else emailErr.textContent = '';

  // message
  const msgErr = form.querySelector('textarea[name="message"] + .error');
  if (msg.length < 10){ msgErr.textContent = 'Message should be at least 10 characters.'; ok = false; }
  else msgErr.textContent = '';

  if (!ok){
    status.textContent = 'Please fix the highlighted fields.';
    return;
  }

  status.textContent = 'Thanks! Your message is ready to be sent (demo).';
  form.reset();
});

/* ========= Footer Year ========= */
$('#year').textContent = new Date().getFullYear();

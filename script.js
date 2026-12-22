const header = document.getElementById('siteHeader');
let lastY = window.scrollY;
window.addEventListener('scroll', () => { const y = window.scrollY; header.classList.toggle('scrolled', y > 40); header.classList.toggle('hidden', y > 180 && y > lastY); lastY = y; }, { passive: true });

const revealObserver = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } }); }, { rootMargin: '0px 0px 500px 0px', threshold: 0 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const filterBtns = document.querySelectorAll('.filter-btn');
const photos = document.querySelectorAll('.photo');
filterBtns.forEach(btn => btn.addEventListener('click', () => { filterBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active'); const f = btn.dataset.filter; photos.forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.category !== f)); }));

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lightbox-open'); }
photos.forEach(p => p.addEventListener('click', () => { const img = p.querySelector('img'); lightboxImg.src = img.src; lightboxImg.alt = img.alt; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.classList.add('lightbox-open'); }));
lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target.classList.contains('lightbox-close')) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

document.querySelectorAll('.faq-item').forEach(item => { const q = item.querySelector('.faq-question'); const a = item.querySelector('.faq-answer'); q.addEventListener('click', () => { const open = item.classList.contains('open'); document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-answer').style.maxHeight = null; i.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); }); if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; q.setAttribute('aria-expanded', 'true'); } }); });

const form = document.getElementById('bookingForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', e => { e.preventDefault(); if (!form.checkValidity()) { note.textContent = 'Please complete your names, email, date and venue so Claire can reply.'; form.reportValidity(); return; } note.textContent = 'Merci. Your enquiry is ready — connect this form to your email service to receive it.'; form.reset(); });

if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo('.hero-name',{scale:1,opacity:1,y:0,letterSpacing:'10px'},{scale:4.2,opacity:0,y:-40,letterSpacing:'22px',ease:'power1.in',immediateRender:false,scrollTrigger:{trigger:'.hero',start:'top top',end:'70% top',scrub:true,invalidateOnRefresh:true}});
    gsap.fromTo('.hero-photo img', { y: -26 }, { y: 26, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-script', { y: -34, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    window.addEventListener('load',()=>ScrollTrigger.refresh());
    document.querySelectorAll('.photo img').forEach(img => { gsap.fromTo(img, { y: -12 }, { y: 12, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } }); });
}

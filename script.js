
// Big Bite Bakehaus — shared interactions
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loading screen ---------- */
  const loader = document.getElementById('loader');
  if (loader){
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 350);
    });
    // fallback in case load event already fired
    setTimeout(() => loader.classList.add('hidden'), 1800);
  }

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const header = document.querySelector('.site-header');

  const onScroll = () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    if (progress) progress.style.width = scrolled + '%';
    if (backToTop) backToTop.classList.toggle('show', h.scrollTop > 500);
    if (header) header.classList.toggle('scrolled', h.scrollTop > 30);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop){
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const panel = document.querySelector('.mobile-panel');
  const backdrop = document.querySelector('.mobile-backdrop');
  const closeMobile = () => { toggle?.classList.remove('open'); panel?.classList.remove('open'); backdrop?.classList.remove('open'); document.body.style.overflow=''; };
  if (toggle && panel){
    toggle.addEventListener('click', () => {
      const willOpen = !panel.classList.contains('open');
      toggle.classList.toggle('open', willOpen);
      panel.classList.toggle('open', willOpen);
      backdrop?.classList.toggle('open', willOpen);
      document.body.style.overflow = willOpen ? 'hidden' : '';
    });
    backdrop?.addEventListener('click', closeMobile);
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));
  }

  /* ---------- Active nav link ---------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-panel a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item){ other.classList.remove('open'); other.querySelector('.faq-a').style.maxHeight = null; }
      });
      item.classList.toggle('open', !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
    });
  });

  /* ---------- Menu filter chips ---------- */
  const chips = document.querySelectorAll('.filter-chip');
  const cookieCards = document.querySelectorAll('[data-category]');
  if (chips.length && cookieCards.length){
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.dataset.filter;
        cookieCards.forEach(card => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Forms (static demo submit) ---------- */
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const success = form.parentElement.querySelector('.form-success') || form.querySelector('.form-success');
      form.reset();
      const msg = form.nextElementSibling && form.nextElementSibling.classList.contains('form-success')
        ? form.nextElementSibling
        : document.getElementById(form.dataset.successTarget || '');
      if (msg) msg.classList.add('show');
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('.current-year').forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- Subtle cursor crumb (desktop only) ---------- */
  if (window.matchMedia('(hover: hover)').matches){
    const crumb = document.getElementById('cursor-crumb');
    if (crumb){
      let raf = null;
      document.addEventListener('mousemove', (e) => {
        crumb.style.opacity = '0.55';
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          crumb.style.left = e.clientX + 'px';
          crumb.style.top = e.clientY + 'px';
        });
      });
      document.addEventListener('mouseleave', () => crumb.style.opacity = '0');
    }
  }
});


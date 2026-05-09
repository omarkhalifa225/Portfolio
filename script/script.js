/* ─── NAVBAR SCROLL ─── */
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 40);
    setActiveNav();
  }, { passive: true });

  function setActiveNav() {
    const ids = ['home','about','projects','certifications','contact-wrapper'];
    const links = document.querySelectorAll('.nav-links a');
    let cur = 'home';
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el && scrollY >= el.offsetTop - 130) cur = id;
    });
    links.forEach(a => {
      const h = a.getAttribute('href').replace('#','');
      a.classList.toggle('active', h === cur);
    });
  }

  /* ─── HAMBURGER ─── */
  const hb  = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');

  hb.addEventListener('click', () => {
    const isOpen = hb.classList.toggle('open');
    mob.classList.toggle('open', isOpen);
    hb.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  function closeM() {
    hb.classList.remove('open');
    mob.classList.remove('open');
    hb.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mob.classList.contains('open')) closeM();
  });

  /* ─── TYPING ─── */
  const words = ['Frontend Developer','Java Engineer','Database Architect','UI/UX Enthusiast'];
  let wi = 0, ci = 0, del = false;
  const typEl = document.getElementById('typeTxt');

  function type() {
    const w = words[wi];
    typEl.textContent = del ? w.slice(0, ci--) : w.slice(0, ci++);
    if (!del && ci > w.length)  { del = true; setTimeout(type, 1800); return; }
    if (del && ci < 0)          { del = false; wi = (wi + 1) % words.length; ci = 0; }
    setTimeout(type, del ? 55 : 90);
  }
  type();

  /* ─── SCROLL REVEAL ─── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); revObs.unobserve(e.target); } });
  }, { threshold:0.08, rootMargin:'0px 0px -40px 0px' });

  document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => revObs.observe(el));

  /* ─── WHATSAPP ─── */
  function sendWA() {
    const name  = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg   = document.getElementById('cMsg').value.trim();
    if (!name || !email || !msg) {
      alert('Please fill in all fields before sending!');
      return;
    }
    const text = `Hello Omar! 👋\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${msg}`;
    window.open(`https://wa.me/201098236588?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
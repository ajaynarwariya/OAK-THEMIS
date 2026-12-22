/* Oak & Themis — site behaviour (no dependencies) */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* Bar Council of India disclaimer: shown until accepted */
  const disc = $('#disclaimer');
  if (disc && store.get('ot-disclaimer') !== 'agreed') {
    disc.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('#disc-agree')?.focus();
  }
  $('#disc-agree')?.addEventListener('click', () => {
    store.set('ot-disclaimer', 'agreed');
    disc.classList.remove('open');
    document.body.style.overflow = '';
  });
  $('#disc-leave')?.addEventListener('click', () => {
    location.href = 'https://www.google.com/';
  });

  /* header shadow + back to top */
  const header = $('.site-header');
  const toTop = $('.to-top');
  const onScroll = () => {
    const y = scrollY;
    header?.classList.toggle('scrolled', y > 10);
    toTop?.classList.toggle('show', y > 600);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => scrollTo({ top: 0 }));

  /* mobile drawer */
  const drawer = $('#drawer');
  const openDrawer = (open) => {
    drawer?.classList.toggle('open', open);
    $('.menu-btn')?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  $('.menu-btn')?.addEventListener('click', () => openDrawer(true));
  $('#drawer-close')?.addEventListener('click', () => openDrawer(false));
  $$('#drawer nav a').forEach(a => a.addEventListener('click', () => openDrawer(false)));

  /* site search */
  const INDEX = [
    { t: 'Commercial Litigation & Recovery', d: 'Commercial suits, recovery and execution, summary judgment, interim relief', u: 'practice.html#commercial-litigation', k: 'practice' },
    { t: 'Arbitration & ADR', d: 'Sections 9, 11, 17, 34 and 36 of the A&C Act, award enforcement, mediation', u: 'practice.html#arbitration', k: 'practice' },
    { t: 'Intellectual Property & Media', d: 'Trade mark, copyright, patent and design suits, oppositions, royalty disputes', u: 'practice.html#intellectual-property', k: 'practice' },
    { t: 'Labour & Employment', d: 'Labour Codes compliance, Labour Courts, POSH, retrenchment, maternity benefits', u: 'practice.html#labour-employment', k: 'practice' },
    { t: 'Insolvency & Restructuring', d: 'Sections 7, 8 and 9 IBC, CIRP, NCLT and NCLAT, DRT and DRAT', u: 'practice.html#insolvency', k: 'practice' },
    { t: 'Consumer Disputes', d: 'State and National Consumer Commissions, for consumers and service providers', u: 'practice.html#consumer', k: 'practice' },
    { t: 'Supreme Court & Constitutional', d: 'Special leave petitions, interventions, briefs for Senior Advocates', u: 'practice.html#supreme-court', k: 'practice' },
    { t: 'Corporate Advisory & Compliance', d: 'Due diligence, SEBI and Companies Act compliance, PPAs, licence agreements', u: 'practice.html#corporate-advisory', k: 'practice' },
    { t: 'Shashank S. Dwivedi', d: 'Partner · arbitration, insolvency, commercial, consumer, labour and employment', u: 'people.html#shashank-dwivedi', k: 'people' },
    { t: 'Ritvik Jha', d: 'Partner · commercial and intellectual property litigation', u: 'people.html#ritvik-jha', k: 'people' },
    { t: 'The Firm', d: 'Litigation and advisory counsel across courts and tribunals in India', u: 'firm.html', k: 'page' },
    { t: 'Forums we appear before', d: 'Supreme Court, High Courts, NCLT, NCLAT, NGT, APTEL, DRT, Labour Courts', u: 'practice.html#forums', k: 'page' },
    { t: 'Sectors we have advised', d: 'Automobiles, FMCG, insurance, pharmaceuticals, real estate, media, banking', u: 'practice.html#sectors', k: 'page' },
    { t: 'Contact & offices', d: 'New Delhi, Noida, Lucknow · info@oakandthemis.com', u: 'contact.html', k: 'page' }
  ];
  const search = $('#search');
  const sInput = $('#search-q');
  const sScope = $('#search-scope');
  const sList = $('#search-results');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const runSearch = () => {
    const q = sInput.value.trim().toLowerCase();
    const scope = sScope.value;
    const hits = INDEX.filter(i => (scope === 'all' || i.k === scope) && (!q || (i.t + ' ' + i.d).toLowerCase().includes(q)));
    sList.innerHTML = hits.length
      ? hits.map(i => `<li><a href="${i.u}"><b>${esc(i.t)}</b><span>${esc(i.d)}</span></a></li>`).join('')
      : '<li class="hint">Nothing matches that. Try a forum, statute or practice, such as "NCLT" or "trade mark".</li>';
  };
  const openSearch = (open) => {
    search?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { runSearch(); sInput.focus(); }
  };
  $$('.search-btn').forEach(b => b.addEventListener('click', () => openSearch(true)));
  $('#search-close')?.addEventListener('click', () => openSearch(false));
  sInput?.addEventListener('input', runSearch);
  sScope?.addEventListener('change', runSearch);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { openSearch(false); openDrawer(false); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !disc?.classList.contains('open')) {
      e.preventDefault(); openSearch(true);
    }
  });

  /* practice filter chips */
  const chips = $$('.chip');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
    const f = c.dataset.filter;
    $$('.pcard').forEach(card => { card.hidden = f !== 'all' && !card.dataset.group.includes(f); });
  }));

  /* reveal on scroll (content stays visible if this script never runs) */
  document.documentElement.classList.add('js');
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); } });
  }, { threshold: .12 });
  $$('.reveal').forEach(el => reveal.observe(el));

  /* enquiry form: no server yet, so it prepares an email to the firm */
  const form = $('#enquiry');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const to = 'info@oakandthemis.com';
    const body = `Name: ${d.name}\nOrganisation: ${d.org || '-'}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\nOffice: ${d.office}\nArea: ${d.area}\n\n${d.message}`;
    const href = `mailto:${to}?subject=${encodeURIComponent('Enquiry: ' + d.area)}&body=${encodeURIComponent(body)}`;
    const status = $('#form-status');
    status.innerHTML = `Your email app should open with the enquiry filled in. If it doesn't, please write to <b>${to}</b>.`;
    status.classList.add('show');
    location.href = href;
  });

  /* year */
  $$('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
}

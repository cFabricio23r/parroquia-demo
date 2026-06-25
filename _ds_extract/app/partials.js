/* ============================================================
   partials.js — shared chrome for all parish screens
   Renders: top bar, sticky nav, mobile drawer, footer w/ radio bar.
   Usage: each page sets  window.PAGE = 'inicio'  before this script,
   and includes <div id="site-header"></div> / <div id="site-footer"></div>.
   ============================================================ */
(function () {
  const PAGE = window.PAGE || '';
  const B = (window.BASE || ''); // '' for app root pages

  const MARK = `<span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none">
    <path d="M12 2.5 8.5 6v3.2c-1.6.5-3 1.4-3 1.4V21h6.5V2.5Z" fill="#fff" opacity=".95"/>
    <path d="M12 2.5 15.5 6v3.2c1.6.5 3 1.4 3 1.4V21H12V2.5Z" fill="#fff" opacity=".72"/>
    <path d="M12 0v6M9.6 3h4.8" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>
  </svg></span>`;

  const NAV_ITEMS = [
    { id:'inicio',   label:'Inicio',     href:'index.html' },
    { id:'horarios', label:'Horarios',   href:'horarios.html' },
    { id:'sectores', label:'Sectores',   href:'sectores.html' },
    { id:'grupos',   label:'Grupos',     href:'grupos.html' },
    { id:'eventos',  label:'Eventos',    href:'eventos.html' },
    { id:'radio',    label:'Radio',      href:'radio.html' },
    { id:'noticias', label:'Noticias',   href:'noticias.html' },
    { id:'contacto', label:'Contacto',   href:'contacto.html' },
  ];

  const navLinks = NAV_ITEMS.map(i =>
    `<a href="${B}${i.href}"${i.id===PAGE?' class="active"':''}>${i.label}</a>`
  ).join('');

  const drawerLinks = NAV_ITEMS.map(i =>
    `<a href="${B}${i.href}"${i.id===PAGE?' style="background:var(--blue-tint);color:var(--blue)"':''}>${i.label}</a>`
  ).join('');

  const header = `
  <div class="topbar"><div class="wrap">
    <span class="loc">Ciudad Arce, La Libertad · El Salvador</span>
    <div class="links">
      <a href="#" aria-label="Facebook">Facebook</a>
      <a href="#" aria-label="YouTube">YouTube</a>
      <a href="${B}contacto.html">WhatsApp</a>
      <a href="${B}radio.html" class="live-pill"><span class="live-dot"></span> Radio en vivo</a>
    </div>
  </div></div>

  <header class="nav" id="nav"><div class="wrap">
    <a href="${B}index.html" class="brand">
      ${MARK}
      <span class="txt"><b>Inmaculada Concepción</b><span>Parroquia · Ciudad Arce</span></span>
    </a>
    <nav class="menu" aria-label="Principal">${navLinks}</nav>
    <a href="${B}horarios.html" class="btn btn-primary nav-cta">Ver horarios</a>
    <button class="nav-toggle" id="navToggle" aria-label="Abrir menú">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="var(--blue)" stroke-width="2.2" stroke-linecap="round"/></svg>
    </button>
  </div></header>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer" aria-label="Menú móvil">
    <button class="x" id="drawerClose" aria-label="Cerrar menú">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="var(--text)" stroke-width="2.2" stroke-linecap="round"/></svg>
    </button>
    <nav>${drawerLinks}</nav>
    <a href="${B}horarios.html" class="btn btn-primary btn-block">Ver horarios de misa</a>
  </aside>`;

  const footer = `
  <footer class="footer"><div class="wrap">
    <div class="radio-bar">
      <span class="lbl"><span class="live-dot"></span> Radio parroquial en vivo</span>
      <span class="desc">Reflexiones, música católica, avisos y voces de la comunidad.</span>
      <a href="${B}radio.html" class="now">Hoy: Evangelio del día · 6:00 p.m. →</a>
    </div>
    <div class="footer-top">
      <div>
        <a href="${B}index.html" class="brand">${MARK}<span class="txt"><b>Inmaculada Concepción</b><span>Ciudad Arce, La Libertad</span></span></a>
        <p class="blurb">Una parroquia viva, una comunidad en misión. Un espacio digital para encontrarnos, servir y caminar juntos como familia parroquial.</p>
        <div class="footer-actions">
          <a href="${B}radio.html" class="btn btn-amber">Escuchar radio</a>
          <a href="${B}contacto.html" class="btn btn-outline-light">Contactar</a>
        </div>
      </div>
      <div class="footer-col"><h5>Vida parroquial</h5><ul>
        <li><a href="${B}horarios.html">Horarios y sacramentos</a></li>
        <li><a href="${B}sectores.html">Sectores y ermitas</a></li>
        <li><a href="${B}grupos.html">Grupos y ministerios</a></li>
        <li><a href="${B}eventos.html">Agenda de eventos</a></li>
      </ul></div>
      <div class="footer-col"><h5>Comunicación</h5><ul>
        <li><a href="${B}radio.html">Radio parroquial</a></li>
        <li><a href="${B}noticias.html">Noticias y avisos</a></li>
        <li><a href="${B}noticias.html">Formación católica</a></li>
        <li><a href="#">Transmisiones</a></li>
      </ul></div>
      <div class="footer-col"><h5>Contacto</h5>
        <p class="muted">Templo parroquial<br>Ciudad Arce, La Libertad</p>
        <p class="muted" style="margin-top:14px">Facebook · YouTube · WhatsApp<br>Canales oficiales de la parroquia</p>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Parroquia Inmaculada Concepción de María, Ciudad Arce.</span>
      <span>Una parroquia viva, una comunidad en misión.</span>
    </div>
  </div></footer>`;

  const hEl = document.getElementById('site-header');
  const fEl = document.getElementById('site-footer');
  if (hEl) hEl.outerHTML = header;
  if (fEl) fEl.outerHTML = footer;

  // ---- behaviors ----
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
    onScroll(); window.addEventListener('scroll', onScroll, { passive:true });
  }
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const open = () => { drawer.classList.add('open'); backdrop.classList.add('open'); };
  const close = () => { drawer.classList.remove('open'); backdrop.classList.remove('open'); };
  const tgl = document.getElementById('navToggle');
  if (tgl) tgl.addEventListener('click', open);
  const xb = document.getElementById('drawerClose');
  if (xb) xb.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);

  // reveal on scroll
  document.documentElement.classList.add('anim');
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold:.12, rootMargin:'0px 0px -8% 0px' });
  const runReveal = () => document.querySelectorAll('.reveal:not(.in)').forEach((el,i) => {
    el.style.transitionDelay = (Math.min(i,4)*0.05) + 's'; io.observe(el);
  });
  runReveal();
  window.__revealRescan = runReveal;
  // Safety net: never leave content hidden if the observer doesn't fire
  // (e.g. offscreen iframes, restored bfcache, tab not yet painted).
  setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach(el => el.classList.add('in')), 1400);
})();

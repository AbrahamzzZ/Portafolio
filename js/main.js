const EMAIL = 'hermanosfarfan@gmail.com';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('year').textContent = new Date().getFullYear();

/* Tema claro / oscuro */
const root = document.documentElement;
const sun = document.getElementById('iconSun'), moon = document.getElementById('iconMoon');
function syncThemeIcon() { const dark = root.dataset.theme !== 'light'; sun.style.display = dark ? '' : 'none'; moon.style.display = dark ? 'none' : ''; }
syncThemeIcon();
document.getElementById('themeBtn').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('tema', root.dataset.theme); } catch (e) {}
  syncThemeIcon();
});

/* Menú móvil */
const navLinks = document.getElementById('navLinks');
document.getElementById('menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* Barra de progreso, navegación y enlace activo */
const nav = document.getElementById('nav'), progress = document.getElementById('progress');
const sections = [...document.querySelectorAll('main section')];
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  nav.classList.toggle('scrolled', scrollY > 10);
  let current = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
  navLinks.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Texto que se escribe solo */
const phrases = ['Desarrollador Full Stack', 'Angular + .NET', 'Microservicios con Docker y Kafka', 'APIs REST y SQL Server', 'Apps en tiempo real con Node.js'];
const typedEl = document.getElementById('typed');
if (reduceMotion) { typedEl.textContent = phrases[0]; }
else {
  let pi = 0, ci = 0, deleting = false;
  (function tick() {
    const word = phrases[pi];
    typedEl.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(tick, 65); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1700); }
    else if (ci > 0) { ci--; setTimeout(tick, 32); }
    else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 300); }
  })();
}

/* Aparición al hacer scroll */
const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

/* Brillo que sigue al cursor */
document.querySelectorAll('.spot, .project').forEach(card => {
  card.classList.add('spot');
  card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', (e.clientX - r.left) + 'px'); card.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--mx', '-500px'); card.style.setProperty('--my', '-500px'); });
});

/* Pestañas Capturas / Arquitectura */
document.querySelectorAll('[data-project]').forEach(p => {
  p.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
    p.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === tab));
    p.querySelectorAll('[data-panel]').forEach(pn => pn.classList.toggle('active', pn.dataset.panel === tab.dataset.tab));
  }));
});

/* Diagrama de arquitectura */
const nodes = {
  frontend: ['Frontend · Angular', 'Aplicación web con Angular Material, gráficos con Chart.js y mapas con Google Maps y Leaflet. Funciona con el monolito o con los microservicios cambiando solo la configuración.'],
  gateway: ['API Gateway · Ocelot', 'Punto de entrada único del sistema: enruta cada petición al microservicio correcto, valida los tokens JWT y aplica CORS.'],
  auth: ['Auth', 'Usuarios, roles, menús e inicio de sesión. Emite tokens JWT firmados con RS256 y publica sus claves mediante JWKS.'],
  admin: ['Admin', 'Datos maestros (productos, categorías, clientes, proveedores, sucursales), reportes, asistente de IA y logs del sistema.'],
  order: ['Order', 'Registro de compras y ventas con sus detalles.'],
  inventory: ['Inventory', 'Stock de productos, movimientos de inventario e historial de precios.'],
  kafka: ['Apache Kafka', 'Comunicación por eventos entre microservicios, para que cada servicio reaccione a lo que ocurre en los demás sin depender de llamadas directas.'],
  sql: ['SQL Server + EF Core', 'Cada servicio crea su propia base de datos, stored procedures y datos iniciales al arrancar (Code First).'],
  seq: ['Serilog + Seq', 'Logs estructurados de todos los servicios centralizados en un solo panel para depurar y monitorear.']
};
const info = document.getElementById('archInfo');
function showNode(key) {
  info.querySelector('h5').textContent = nodes[key][0];
  info.querySelector('p').textContent = nodes[key][1];
  document.querySelectorAll('.node').forEach(n => n.classList.toggle('active', n.dataset.node === key));
}
document.querySelectorAll('.node').forEach(n => { n.addEventListener('click', () => showNode(n.dataset.node)); n.addEventListener('mouseenter', () => showNode(n.dataset.node)); });
showNode('gateway');

/* Galerías y visor de imágenes */
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('.lb-caption');
let lbList = [], lbIndex = 0;
function openLightbox(list, index) {
  lbList = list; lbIndex = index; renderLightbox();
  lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
  const multi = list.length > 1; lb.querySelector('.lb-prev').style.display = multi ? '' : 'none'; lb.querySelector('.lb-next').style.display = multi ? '' : 'none';
}
function renderLightbox() { lbImg.src = lbList[lbIndex].src; lbImg.alt = lbList[lbIndex].alt; lbCap.textContent = lbList[lbIndex].alt + (lbList.length > 1 ? `  (${lbIndex + 1}/${lbList.length})` : ''); }
function closeLightbox() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
function step(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; renderLightbox(); }
lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); step(1); });
lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1);
});

document.querySelectorAll('.gallery').forEach(g => {
  const main = g.querySelector('.gallery-main img');
  const thumbs = [...g.querySelectorAll('.thumbs button')];
  const list = thumbs.length ? thumbs.map(t => ({ src: t.dataset.src, alt: t.dataset.alt })) : [{ src: main.getAttribute('src'), alt: main.alt }];
  thumbs.forEach((t, i) => t.addEventListener('click', () => {
    thumbs.forEach(x => x.classList.toggle('active', x === t));
    main.style.opacity = 0;
    setTimeout(() => { main.src = t.dataset.src; main.alt = t.dataset.alt; main.style.opacity = 1; }, 150);
  }));
  g.querySelector('.gallery-main').addEventListener('click', () => {
    const idx = Math.max(0, list.findIndex(x => main.getAttribute('src').endsWith(x.src)));
    openLightbox(list, idx);
  });
});
const minis = [...document.querySelectorAll('.mini-img')].map(m => ({ src: m.dataset.zoom, alt: m.dataset.alt }));
document.querySelectorAll('.mini-img').forEach((m, i) => m.addEventListener('click', () => openLightbox(minis, i)));

/* Demo del chat incrustada */
document.getElementById('chatLoad').addEventListener('click', () => {
  const stage = document.getElementById('chatStage');
  stage.innerHTML = '<div><div class="spinner"></div><p>Despertando el servidor de Render...</p></div>';
  const frame = document.createElement('iframe');
  frame.src = 'https://sistema-de-chat.onrender.com';
  frame.title = 'Demo del Sistema de Chat';
  frame.style.opacity = 0;
  frame.addEventListener('load', () => { frame.style.transition = 'opacity .4s'; frame.style.opacity = 1; });
  stage.appendChild(frame);
});

/* Copiar correo */
const toast = document.getElementById('toast');
function showToast(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(showToast.t); showToast.t = setTimeout(() => toast.classList.remove('show'), 2200); }
document.querySelectorAll('.copy-email').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(EMAIL); showToast('Correo copiado: ' + EMAIL); }
  catch (e) { showToast(EMAIL); }
}));

/* Tecnologías con logos */
const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const skills = {
  'Frontend': [['Angular','angular/angular-original'],['React','react/react-original'],['TypeScript','typescript/typescript-original'],['JavaScript','javascript/javascript-original'],['HTML5','html5/html5-original'],['CSS / SCSS','sass/sass-original']],
  'Backend': [['C#','csharp/csharp-original'],['.NET','dotnetcore/dotnetcore-original'],['Node.js','nodejs/nodejs-original'],['Express','express/express-original',1],['Socket.IO','socketio/socketio-original',1],['Swagger','swagger/swagger-original']],
  'Datos y DevOps': [['SQL Server','microsoftsqlserver/microsoftsqlserver-original'],['MySQL','mysql/mysql-original'],['Docker','docker/docker-original'],['Kafka','apachekafka/apachekafka-original',1],['Git','git/git-original'],['GitHub','github/github-original',1]],
  'Otros': [['Java','java/java-original'],['Figma','figma/figma-original']]
};
const sk = document.getElementById('skills');
Object.entries(skills).forEach(([group, items]) => {
  const card = document.createElement('div');
  card.className = 'card spot skill-group reveal';
  card.innerHTML = `<h4>${group}</h4><div class="skill-items">` + items.map(([n, p, mono]) =>
    `<div class="skill"><img class="${mono ? 'mono-logo' : ''}" src="${D}${p}.svg" alt="" loading="lazy">${n}</div>`).join('') + '</div>';
  sk.appendChild(card); io.observe(card);
  card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', (e.clientX - r.left) + 'px'); card.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
});

/* Island Green Construction · agent portal */
(() => {
'use strict';
const D = window.IG;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const num = v => {const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0};
const money = n => '£\u202f' + Math.round(n || 0).toLocaleString('ru-RU');
const m2 = n => n ? String(n).replace('.', ',') + '\u202fм²' : '';
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const fdate = s => {if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return (d ? d + '.' : '') + m + '.' + y};
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const img = (n, s) => n ? (n.includes('/') ? n : 'img/' + n + (s ? '-s' : '') + '.jpg') : '';
const plural = (n, a, b, c) => {n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d > 1 && d < 5 ? b : d === 1 ? a : c};
const store = {
  get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}},
  set(k, v) {try {localStorage.setItem(k, JSON.stringify(v)); return true} catch (e) {return false}},
  del(k) {try {localStorage.removeItem(k)} catch (e) {}}
};
const toast = (s, ms = 2600) => {const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, ms)};
const IC = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15v3"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  pdf:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>',
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>', tour:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';

/* ---------- data ---------- */
const PJ = Object.fromEntries(D.projects.map(p => [p.id, p]));
const TY = {}; D.projects.forEach(p => p.types.forEach(t => TY[p.id + ':' + t.id] = t));
const UNITS = D.projects.flatMap(p => p.units.map(u => ({...u, pid:p.id, key:p.id + ':' + u.id})));
const UK = Object.fromEntries(UNITS.map(u => [u.key, u]));
const typeOf = u => TY[u.pid + ':' + u.t] || {name:'', cat:'', ext:[], int:[], plans:[], feat:[]};
const ulabel = u => (u.label || ('№ ' + u.id));
const uname = u => {const t = typeOf(u); return t.name + ' · ' + ulabel(u)};
const kindOf = u => u.kind || typeOf(u).cat;
const cover = u => {const t = typeOf(u); return (t.real && t.real[0] && u.st === 'a' && realFor(u)) ? t.real[0] : t.ext[0] || PJ[u.pid].hero};
const realFor = u => {const t = typeOf(u); if (!t.real) return false; if (u.pid === 'ya' && u.t === 'and') return u.id === '8'; if (u.pid === 'ya' && u.t === 'orion') return ['18', '19'].includes(u.id); return true};
const ST = {a:'Свободен', r:'Резерв', s:'Продан'};
const CAT = [['all', 'Все'], ['1+1', '1+1'], ['2+1', '2+1'], ['3+1', '3+1'], ['4+1', '4+1']];
const avail = p => p.units.filter(u => u.st === 'a');
const minPrice = us => {const p = us.map(u => u.price).filter(Boolean); return p.length ? Math.min(...p) : 0};

/* ---------- payment calculator ---------- */
const PLANS = Object.fromEntries(D.plans.map(p => [p.id, p]));
const addM = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28));
const MON = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const MONF = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const dmy = d => pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
const monthsBetween = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
function defPlan(id = 'dev'){const P = PLANS[id] || D.plans[0]; const p = {...P.p, id:P.id, disc:0, start:today()}; if (p.keys) {const k = addM(new Date(), 12); p.keysDate = k.getFullYear() + '-' + pad(k.getMonth() + 1)} return p}
function schedule(price, p){
  p = p || defPlan(); price = Math.max(0, num(price));
  const disc = Math.min(price, Math.max(0, num(p.disc))), net = price - disc;
  const start = p.start ? new Date(p.start + 'T12:00:00') : new Date();
  const rows = [];
  const dep = Math.min(net, Math.max(0, num(p.dep)));
  const downPct = Math.min(100, Math.max(0, num(p.down)));
  const downTotal = Math.max(dep, net * downPct / 100);
  if (dep > 0) rows.push({d:start, l:'Депозит (бронирование)', a:dep, k:'dep'});
  const downD = addM(start, Math.max(0, num(p.downIn)));
  if (downTotal - dep > 0.5) rows.push({d:downD, l:downPct >= 100 ? 'Оплата остатка' : 'Первый взнос до ' + downPct + '%', a:downTotal - dep, k:'down'});
  let rest = net - downTotal; const every = Math.max(1, num(p.every) || 1);
  const mk = Math.max(0, num(p.mk)); const markup = rest * mk / 100; rest += markup;
  let keysD = null, n1 = 0, n2 = 0;
  if (rest > 0.5) {
    if (p.keys && p.keysDate) {
      keysD = new Date(p.keysDate + '-15T12:00:00');
      const pre = Math.min(rest, (net + markup) * Math.max(0, num(p.keysShare)) / 100); const post = rest - pre;
      n1 = Math.max(1, Math.floor(monthsBetween(downD, keysD) / every));
      for (let i = 1; i <= n1; i++) rows.push({d:addM(downD, i * every), l:'Взнос ' + i + ' из ' + n1 + ' до ключей', a:pre / n1, k:'pre'});
      n2 = Math.max(post > 0.5 ? 1 : 0, Math.round(num(p.after)));
      for (let i = 1; i <= n2; i++) rows.push({d:addM(keysD, i * every), l:'Взнос ' + i + ' из ' + n2 + ' после ключей', a:post / n2, k:'post'});
    } else {
      n1 = Math.max(1, Math.round(num(p.n)));
      for (let i = 1; i <= n1; i++) rows.push({d:addM(downD, i * every), l:'Взнос ' + i + ' из ' + n1, a:rest / n1, k:'inst'});
    }
  }
  rows.sort((a, b) => a.d - b.d);
  let cum = 0; const total = net + markup;
  rows.forEach(r => {cum += r.a; r.cum = cum; r.left = Math.max(0, total - cum); r.pct = total ? cum / total * 100 : 0});
  const inst = rows.filter(r => ['inst', 'pre', 'post'].includes(r.k));
  const last = rows.length ? rows[rows.length - 1].d : start;
  return {price, disc, net, markup, total, dep, downTotal, downPct, rows, inst, perInst:inst.length ? inst[0].a : 0, n:inst.length, every, keysD, n1, n2, start, end:last, months:monthsBetween(start, last), p};
}
const everyName = e => ({1:'ежемесячно', 3:'раз в квартал', 6:'раз в полгода', 12:'раз в год'})[e] || 'раз в ' + e + ' мес.';
const instText = s => {if (!s.n) return ''; if (s.n1 && s.n2) {const a = s.inst[0].a, b = s.inst[s.inst.length - 1].a; if (Math.abs(a - b) > 1) return s.n1 + ' × ' + money(a) + ' + ' + s.n2 + ' × ' + money(b)} return s.n + ' × ' + money(s.perInst)};
function planSummary(s){
  if (!s.inst.length) return 'Полная оплата: ' + money(s.total);
  return 'Первый взнос ' + money(s.downTotal) + ' (' + Math.round(s.downTotal / s.total * 100) + '%), затем ' + s.inst.length + ' ' + plural(s.inst.length, 'платёж', 'платежа', 'платежей') + ' ' + everyName(s.every) + (s.markup ? '' : ' без процентов');
}
function extrasFor(pid, price){
  return D.extras.filter(e => !e.only || e.only.includes(pid)).map(e => ({...e, amt:e.pct ? price * e.pct / 100 : e.gbp || 0}));
}

/* ---------- auth & storage ---------- */
let ME = store.get('ig-me', null);
let OFFERS = [];
const blankOffer = () => ({id:uid('KP'), title:'', items:[], brand:'ig', show:{project:true, real:true, plans:true, extras:true, schedule:true}, note:'', status:'draft', created:today(), updated:today()});
let OFFER = null;
const okey = () => 'ig-offers-' + (ME ? ME.phone : '');
function loadMine(){OFFERS = store.get(okey(), []); OFFER = store.get('ig-draft-' + (ME ? ME.phone : ''), null) || blankOffer()}
const saveDraft = () => {if (ME) store.set('ig-draft-' + ME.phone, OFFER)};
const saveOffers = () => store.set(okey(), OFFERS);
const normPhone = s => String(s || '').replace(/[^\d+]/g, '').replace(/^00/, '+');
async function sha(s){
  try {const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ig:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')}
  catch (e) {let h = 0; for (const c of 'ig:' + s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h}
}
async function api(action, body = {}){
  if (!D.api) return null;
  try {
    const r = await fetch(D.api, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({action, ...body})});
    return await r.json();
  } catch (e) {return {ok:false, error:'net'}}
}
async function register(f){
  const phone = normPhone(f.phone), hash = await sha(phone + ':' + f.pass);
  const prof = {fn:f.fn.trim(), ln:f.ln.trim(), agency:f.agency.trim(), city:f.city.trim(), email:f.email.trim(), phone, created:today()};
  if (D.api) {
    const r = await api('register', {agent:prof, hash});
    if (!r || !r.ok) return r && r.error === 'exists' ? 'Агент с этим номером уже зарегистрирован. Войдите.' : 'Не удалось связаться с сервером. Попробуйте ещё раз.';
    prof.id = r.id; prof.token = r.token;
  }
  const users = store.get('ig-users', {});
  if (!D.api && users[phone]) return 'Агент с этим номером уже зарегистрирован на этом устройстве. Войдите.';
  users[phone] = {hash, prof}; store.set('ig-users', users);
  ME = prof; store.set('ig-me', ME); return '';
}
async function login(phone, pass){
  phone = normPhone(phone); const hash = await sha(phone + ':' + pass);
  if (D.api) {
    const r = await api('login', {phone, hash});
    if (!r || !r.ok) return r && r.error === 'net' ? 'Нет связи с сервером.' : 'Неверный номер или пароль.';
    ME = r.agent; store.set('ig-me', ME);
    if (Array.isArray(r.offers)) {const loc = store.get('ig-offers-' + phone, []); const ids = new Set(loc.map(o => o.id)); store.set('ig-offers-' + phone, [...loc, ...r.offers.filter(o => !ids.has(o.id))])}
    return '';
  }
  const u = store.get('ig-users', {})[phone];
  if (!u) return 'Агент с таким номером не найден на этом устройстве. Зарегистрируйтесь.';
  if (u.hash !== hash) return 'Неверный пароль.';
  ME = u.prof; store.set('ig-me', ME); return '';
}
function logout(){ME = null; store.del('ig-me'); location.hash = '#/'; render()}
function saveProfile(p){
  ME = {...ME, ...p}; store.set('ig-me', ME);
  const users = store.get('ig-users', {}); if (users[ME.phone]) {users[ME.phone].prof = ME; store.set('ig-users', users)}
  api('profile', {agent:ME, phone:ME.phone, token:ME.token});
}

/* ---------- offer ---------- */
const inOffer = key => OFFER.items.some(i => i.key === key);
function addToOffer(key, plan){
  if (inOffer(key)) return;
  const u = UK[key]; if (!u) return;
  OFFER.items.push({key, price:u.price || 0, plan:plan ? {...plan} : defPlan()}); OFFER.updated = today(); saveDraft(); navBadge();
  toast(uname(u) + ' добавлен в КП');
}
function removeFromOffer(key){OFFER.items = OFFER.items.filter(i => i.key !== key); saveDraft(); navBadge()}
const offerTotal = o => (o.items || []).reduce((s, i) => s + schedule(i.price, i.plan).total, 0);
const offerName = o => o.title || (o.items || []).map(i => UK[i.key] ? typeOf(UK[i.key]).name + ' ' + ulabel(UK[i.key]) : '').filter(Boolean).join(', ') || 'Без названия';
function storeOffer(status){
  if (!OFFER.items.length) {toast('Добавьте в КП хотя бы один юнит'); return false}
  OFFER.updated = today(); if (status) OFFER.status = status;
  const i = OFFERS.findIndex(o => o.id === OFFER.id); const copy = JSON.parse(JSON.stringify(OFFER));
  if (i >= 0) OFFERS[i] = copy; else OFFERS.unshift(copy);
  saveOffers(); saveDraft();
  api('saveOffer', {agentId:ME && ME.id, phone:ME && ME.phone, token:ME && ME.token, offer:copy, summary:{name:offerName(copy), total:offerTotal(copy), units:copy.items.map(x => x.key).join(', ')}});
  return true;
}

/* ---------- render: landing ---------- */
const brandHtml = light => '<a class="brand' + (light ? ' light' : '') + '" href="#/"><img src="img/' + (light ? 'ig-logo-w' : 'ig-logo') + '.png" alt="Island Green Construction"><span>Портал<br>агента</span></a>';
function landing(){
  const all = UNITS.filter(u => u.st === 'a');
  return `<div class="pub">
  <header class="nav" id="nav"><div class="wrap">${brandHtml(true)}
    <nav class="links"><a href="#projects">Проекты</a><a href="#how">Как это работает</a><a href="#contacts">Контакты</a></nav>
    <div class="nav-r">${ME ? `<a class="btn sm gold" href="#/units">Мой кабинет</a>` : `<button class="btn sm ghost-w" data-act="login">Войти</button><button class="btn sm gold" data-act="reg">Регистрация</button>`}</div>
  </div></header>
  <section class="hero">
    <div class="hero-bg" style="background-image:url(${img('aq-hero')})"></div>
    <div class="wrap hero-in">
      <div class="eyebrow">Island Green Construction · Северный Кипр</div>
      <h1>Портал для агентов:<br><i>подбор, рассрочка<br>и КП за минуту</i></h1>
      <p>Три проекта застройщика, актуальные прайс-листы и свободные юниты, калькулятор рассрочки 0% и красивые коммерческие предложения в PDF — с логотипом Island Green или под вашим брендом.</p>
      <div class="cta">${ME ? `<a class="btn gold" href="#/units">Открыть подбор ${ic('arrow')}</a>` : `<button class="btn gold" data-act="reg">Зарегистрироваться ${ic('arrow')}</button><button class="btn ghost-w" data-act="login">У меня есть аккаунт</button>`}</div>
    </div>
    <div class="hero-band"><div class="wrap">
      <div><b>${all.length}</b><span>свободных юнитов</span></div>
      <div><b>${money(minPrice(all))}</b><span>минимальная цена</span></div>
      <div><b>0%</b><span>рассрочка застройщика</span></div>
      <div><b>3</b><span>проекта у моря</span></div>
    </div></div>
  </section>
  <section id="projects" class="sec"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Проекты</div><h2>Что вы предлагаете клиенту</h2></div><p>Две готовые резиденции в Карпазе и виллы у марины Богаз. Цены и наличие — по прайс-листам застройщика.</p></div>
    <div class="pcards">${D.projects.map(p => {const a = avail(p); return `<a class="pcard" href="${ME ? '#/p/' + p.id : '#/login'}" data-pid="${p.id}">
      <div class="ph" style="background-image:url(${img(p.hero, 1)})"><span class="chip">${esc(p.status)}</span></div>
      <div class="pc-b"><div class="eyebrow dk">${esc(p.place)}</div><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p>
      <div class="pc-f"><div><b>${a.length}</b><span>${plural(a.length, 'свободный юнит', 'свободных юнита', 'свободных юнитов')}</span></div><div><b>от ${money(minPrice(a))}</b><span>${[...new Set(a.map(u => u.rooms))].sort().join(' · ')}</span></div></div></div></a>`}).join('')}</div>
  </div></section>
  <section id="how" class="sec how"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Как это работает</div><h2>От подбора до PDF за минуту</h2></div></div>
    <ol class="steps">
      <li><b>Регистрация</b><span>Имя, агентство и WhatsApp. Вход по номеру и паролю с любого устройства.</span></li>
      <li><b>Подбор юнита</b><span>Фильтры по проекту, комнатам и бюджету. У каждого юнита — площади, этаж, сад, фото и планировки.</span></li>
      <li><b>Рассрочка</b><span>Готовые планы застройщика или свой график: первый взнос, срок, периодичность, дата ключей.</span></li>
      <li><b>КП в PDF</b><span>С логотипом Island Green или без него — под брендом вашего агентства. Без персональных данных клиента.</span></li>
    </ol>
  </div></section>
  <footer class="foot" id="contacts"><div class="wrap">
    ${brandHtml(true)}
    <div class="fc"><b>Отдел продаж Island Green</b>${D.company.phones.map(([p, l]) => `<a href="tel:${p.replace(/\s/g, '')}">${p} <small>${l}</small></a>`).join('')}</div>
    <div class="fc"><b>Почта и офис</b>${D.company.emails.map(e => `<a href="mailto:${e}">${e}</a>`).join('')}<span>${esc(D.company.address)}</span></div>
    <div class="fc"><b>Данные</b><span>Цены и статусы — прайс-листы застройщика: Aquamarine ${PJ.aq.priceDate}, Green & Blue ${PJ.gb.priceDate}, Yalusa ${PJ.ya.priceDate}.</span></div>
  </div></footer></div>`;
}

/* ---------- auth modal ---------- */
function authHtml(mode){
  const reg = mode === 'reg';
  return `<div class="auth"><div class="auth-ph" style="background-image:url(${img(reg ? 'gb-sunset5' : 'ya-hero', 1)})"><div><img src="img/ig-logo-w.png" alt=""><ul><li>Актуальные цены и наличие</li><li>Калькулятор рассрочки 0%</li><li>КП с логотипом и без</li></ul></div></div>
  <form class="auth-f" id="authf" novalidate data-mode="${mode}">
    <div class="eyebrow dk">${reg ? 'Регистрация агента' : 'Вход для агентов'}</div>
    <h3>${reg ? 'Создайте кабинет' : 'С возвращением'}</h3>
    ${reg ? `<div class="two"><label class="fl"><span>Имя</span><input name="fn" autocomplete="given-name" required></label><label class="fl"><span>Фамилия</span><input name="ln" autocomplete="family-name" required></label></div>
    <label class="fl"><span>Агентство</span><input name="agency" autocomplete="organization" required></label>
    <div class="two"><label class="fl"><span>Город / страна</span><input name="city"></label><label class="fl"><span>Email</span><input name="email" type="email" autocomplete="email"></label></div>` : ''}
    <label class="fl"><span>Телефон / WhatsApp</span><input name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000 00 00" required></label>
    <label class="fl"><span>Пароль</span><input name="pass" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" minlength="6" required></label>
    ${reg ? '<label class="cons"><input type="checkbox" name="ok" checked> Согласен на передачу моих контактов застройщику Island Green</label>' : ''}
    <div class="err" id="autherr"></div>
    <button class="btn gold wide">${reg ? 'Создать кабинет' : 'Войти'}</button>
    <p class="switch">${reg ? 'Уже есть аккаунт? <a href="#/login">Войти</a>' : 'Нет аккаунта? <a href="#/register">Зарегистрироваться</a>'}</p>
    ${D.api ? '' : '<p class="hint">Пока сервер не подключён, аккаунт и КП хранятся в этом браузере.</p>'}
  </form></div>`;
}
async function submitAuth(f){
  const fd = Object.fromEntries(new FormData(f)); const err = $('#autherr'); err.textContent = '';
  const reg = f.dataset.mode === 'reg';
  if (normPhone(fd.phone).replace('+', '').length < 8) return err.textContent = 'Укажите телефон с кодом страны.';
  if ((fd.pass || '').length < 6) return err.textContent = 'Пароль — минимум 6 символов.';
  if (reg && (!fd.fn || !fd.agency)) return err.textContent = 'Заполните имя и агентство.';
  if (reg && !fd.ok) return err.textContent = 'Нужно согласие на передачу контактов.';
  const b = $('button', f); b.disabled = true; b.textContent = 'Подождите…';
  const e = reg ? await register(fd) : await login(fd.phone, fd.pass);
  b.disabled = false; b.textContent = reg ? 'Создать кабинет' : 'Войти';
  if (e) return err.textContent = e;
  dlgClose(); loadMine(); location.hash = PENDING || '#/units'; PENDING = null; render();
  toast(reg ? 'Кабинет создан. Добро пожаловать!' : 'Здравствуйте, ' + ME.fn + '!');
}

/* ---------- shell ---------- */
const VIEWS = [['units', 'Подбор', 'grid'], ['projects', 'Проекты', 'home'], ['offer', 'Конструктор КП', 'calc'], ['offers', 'Мои КП', 'doc'], ['docs', 'Материалы', 'folder'], ['me', 'Профиль', 'user']];
function shell(view, body){
  return `<div class="app">
  <aside class="side" id="side">${brandHtml(true)}
    <nav>${VIEWS.map(([v, n, i]) => `<a href="#/${v}" class="${view === v ? 'on' : ''}">${ic(i)}<span>${n}</span>${v === 'offer' ? `<em id="kpn"${OFFER.items.length ? '' : ' hidden'}>${OFFER.items.length}</em>` : ''}</a>`).join('')}</nav>
    <div class="side-me"><div class="av">${esc(((ME.fn || '')[0] || '') + ((ME.ln || '')[0] || ''))}</div><div><b>${esc(ME.fn + ' ' + (ME.ln || ''))}</b><span>${esc(ME.agency || '')}</span></div><button data-act="logout" title="Выйти" aria-label="Выйти">${ic('out')}</button></div>
  </aside>
  <div class="main"><div class="topm"><button class="burger" data-act="menu" aria-label="Меню">${ic('menu')}</button>${brandHtml(false)}<a href="#/offer" class="kpbtn">${ic('calc')}<em>${OFFER.items.length}</em></a></div>${body}</div></div>`;
}
function navBadge(){const e = $('#kpn'); if (e) {e.textContent = OFFER.items.length; e.hidden = !OFFER.items.length} const m = $('.kpbtn em'); if (m) m.textContent = OFFER.items.length}
const head = (title, sub, right = '') => `<header class="vh"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;

/* ---------- units view ---------- */
let F = store.get('ig-filter', {p:'all', r:'all', st:'a', max:0, q:'', sort:'price'});
function unitCard(u){
  const t = typeOf(u), p = PJ[u.pid], on = inOffer(u.key);
  return `<article class="uc st-${u.st}">
    <a class="uc-ph" href="#/u/${u.pid}/${encodeURIComponent(u.id)}" style="background-image:url(${img(cover(u), 1)})"><span class="tag">${esc(p.short)}</span>${u.st !== 'a' ? `<span class="tag st">${ST[u.st]}</span>` : ''}${realFor(u) && u.st === 'a' ? '<span class="tag real">Реальные фото</span>' : ''}</a>
    <div class="uc-b">
      <div class="uc-t"><a href="#/u/${u.pid}/${encodeURIComponent(u.id)}"><b>${esc(t.name)}</b> <span>${esc(ulabel(u))}</span></a><em>${esc(u.rooms)}</em></div>
      <div class="uc-k">${esc(kindOf(u))}</div>
      <div class="uc-s">${[m2(u.net), u.land ? 'участок ' + m2(u.land) : '', u.floor].filter(Boolean).map(esc).join(' · ')}</div>
      <div class="uc-out">${esc(u.out || '')}</div>
      <div class="uc-f"><div class="pr">${u.price ? money(u.price) : '—'}</div>
      ${u.st === 'a' ? `<button class="btn sm ${on ? 'on' : 'line'}" data-act="add" data-key="${u.key}">${on ? ic('check') + 'В КП' : ic('plus') + 'В КП'}</button>` : ''}</div>
    </div></article>`;
}
function filtered(){
  const q = (F.q || '').toLowerCase().trim();
  let us = UNITS.filter(u => (F.p === 'all' || u.pid === F.p) && (F.r === 'all' || u.rooms === F.r) && (F.st === 'all' || u.st === F.st || (F.st === 'a' && u.st === 'r' && false)) && (!F.max || (u.price && u.price <= F.max)));
  if (q) us = us.filter(u => (uname(u) + ' ' + PJ[u.pid].name + ' ' + kindOf(u) + ' ' + (u.out || '') + ' ' + u.blk).toLowerCase().includes(q));
  const k = F.sort; us.sort((a, b) => k === 'price' ? (a.price || 9e9) - (b.price || 9e9) : k === 'pricedesc' ? (b.price || 0) - (a.price || 0) : k === 'area' ? (b.net || 0) - (a.net || 0) : 0);
  return us;
}
function unitsView(){
  const us = filtered();
  const maxes = [0, 150000, 200000, 300000, 400000, 500000];
  return head('Подбор юнитов', `${UNITS.filter(u => u.st === 'a').length} свободных из ${UNITS.length} · цены по прайс-листам застройщика`) + `
  <div class="flt" id="flt">
    <div class="seg" data-f="p">${[['all', 'Все проекты'], ...D.projects.map(p => [p.id, p.name])].map(([v, n]) => `<button aria-pressed="${F.p === v}" data-v="${v}">${esc(n)}</button>`).join('')}</div>
    <div class="seg" data-f="r">${CAT.map(([v, n]) => `<button aria-pressed="${F.r === v}" data-v="${v}">${n}</button>`).join('')}</div>
    <div class="flt-r">
      <label class="sel"><span>Бюджет до</span><select data-f="max">${maxes.map(m => `<option value="${m}"${F.max == m ? ' selected' : ''}>${m ? money(m) : 'любой'}</option>`).join('')}</select></label>
      <label class="sel"><span>Статус</span><select data-f="st">${[['a', 'Свободные'], ['all', 'Все'], ['r', 'Резерв'], ['s', 'Проданные']].map(([v, n]) => `<option value="${v}"${F.st === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="sel"><span>Сортировка</span><select data-f="sort">${[['price', 'Сначала дешевле'], ['pricedesc', 'Сначала дороже'], ['area', 'По площади']].map(([v, n]) => `<option value="${v}"${F.sort === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="srch">${ic('eye')}<input type="search" placeholder="Поиск: Opal, сад, A3…" value="${esc(F.q)}" data-f="q"></label>
    </div>
  </div>
  <div class="cnt">${us.length} ${plural(us.length, 'юнит', 'юнита', 'юнитов')}</div>
  <div class="ugrid" id="ugrid">${us.map(unitCard).join('') || '<div class="empty">Ничего не найдено. Измените фильтры.</div>'}</div>`;
}

/* ---------- unit page ---------- */
function specRows(u){
  const t = typeOf(u), p = PJ[u.pid];
  return [
    ['Проект', p.name + ' · ' + p.place], ['Тип', t.name + ' — ' + kindOf(u)], ['Номер', ulabel(u) + (u.old ? ' (старый № ' + u.old + ')' : '')], ['Блок', u.blk],
    ['Комнат', u.rooms], ['Этаж', u.floor], ['Закрытая площадь', m2(u.net)], ['Общая площадь', m2(u.gross)], ['Участок / сад', m2(u.land)],
    ['Терраса', m2(u.ter)], ['Терраса на крыше', m2(u.roof)], ['Балкон', m2(u.bal)], ['Сторона света', u.face], ['Бассейн', u.pool], ['Особенности', u.out],
    ['Статус', ST[u.st]], ['Сдача', p.status]
  ].filter(r => r[1]);
}
function gallery(list, cls = ''){
  return `<div class="gal ${cls}">${list.map((g, i) => `<button class="g${i === 0 ? ' big' : ''}" data-act="lb" data-list="${esc(list.join(','))}" data-i="${i}" style="background-image:url(${img(g, i ? 1 : 0)})" aria-label="Фото ${i + 1}"></button>`).join('')}</div>`;
}
let CALC = null;
function unitView(pid, id){
  const u = UK[pid + ':' + id]; if (!u) return head('Юнит не найден', '<a href="#/units">Вернуться к подбору</a>');
  const t = typeOf(u), p = PJ[u.pid];
  const ext = [...(realFor(u) ? t.real || [] : []), ...t.ext].slice(0, 5);
  if (!CALC || CALC.key !== u.key) {const it = OFFER.items.find(i => i.key === u.key); CALC = {key:u.key, price:it ? it.price : u.price, plan:it ? {...it.plan} : defPlan()}}
  return `<div class="crumbs"><a href="#/units">${ic('back')} Подбор</a> / <a href="#/p/${p.id}">${esc(p.name)}</a> / ${esc(ulabel(u))}</div>
  <div class="uhead"><div><div class="eyebrow dk">${esc(p.name)} · ${esc(p.place)}</div><h1>${esc(t.name)} <span>${esc(ulabel(u))}</span></h1><p>${esc(kindOf(u))} · ${esc(u.rooms)} · ${esc(m2(u.net))}${u.land ? ' · участок ' + esc(m2(u.land)) : ''}</p></div>
  <div class="uh-r"><div class="pr">${u.price ? money(u.price) : '—'}</div><span class="stb st-${u.st}">${ST[u.st]}</span></div></div>
  ${gallery(ext, 'g5')}
  <div class="ucols">
    <div class="ucol-l">
      <section class="card"><h3>Характеристики</h3><dl class="spec">${specRows(u).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      ${u.rent && u.price ? `<div class="rent">${ic('sun')} Ожидаемая аренда по оценке застройщика ≈ ${u.rent}% в год — около ${money(u.price * u.rent / 100)}.</div>` : ''}</section>
      <section class="card"><h3>О доме</h3><p>${esc(t.desc)}</p>${t.feat.length ? `<ul class="feat">${t.feat.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul>` : ''}</section>
      ${t.plans.length ? `<section class="card"><h3>Планировки</h3><div class="plans">${t.plans.map(([s, c], i) => `<figure><button data-act="lb" data-list="${esc(t.plans.map(x => x[0]).join(','))}" data-i="${i}" style="background-image:url(${img(s, 1)})" aria-label="${esc(c)}"></button><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></section>` : ''}
      ${t.int.length ? `<section class="card"><h3>Интерьеры</h3>${gallery(t.int, 'g3')}<p class="muted">3D-визуализация застройщика. Мебель в стоимость не входит, если не оговорено отдельно.</p></section>` : ''}
      ${realFor(u) && t.real ? `<section class="card"><h3>${esc(t.realNote || 'Реальные фото')}</h3>${gallery(t.real, 'g3')}</section>` : ''}
    </div>
    <div class="ucol-r"><section class="card calc" id="calc">${calcHtml(u)}</section></div>
  </div>`;
}
function calcHtml(u){
  const c = CALC, p = c.plan, s = schedule(c.price, p), on = inOffer(u.key);
  const fld = (k, l, v, o = {}) => `<label class="fl sm"><span>${l}</span><input data-c="${k}" type="${o.type || 'number'}" value="${esc(v)}"${o.step ? ' step="' + o.step + '"' : ''}${o.min != null ? ' min="' + o.min + '"' : ''}${o.max != null ? ' max="' + o.max + '"' : ''}></label>`;
  return `<div class="calc-h"><h3>Калькулятор рассрочки</h3><span>${esc(PLANS[p.id] ? PLANS[p.id].t : '')}</span></div>
  <div class="presets">${D.plans.map(P => `<button aria-pressed="${p.id === P.id}" data-act="preset" data-id="${P.id}">${esc(P.n)}</button>`).join('')}</div>
  <div class="cgrid">
    ${fld('price', 'Цена по прайсу, £', c.price, {step:1000, min:0})}
    ${fld('disc', 'Скидка, £', p.disc || 0, {step:1000, min:0})}
    ${fld('dep', 'Депозит, £', p.dep, {step:500, min:0})}
    <label class="fl sm"><span>Первый взнос: <b id="downv">${p.down}%</b></span><input data-c="down" type="range" min="10" max="100" step="5" value="${p.down}"></label>
    ${p.down < 100 ? (p.keys ? `${fld('keysDate', 'Дата ключей', p.keysDate || '', {type:'month'})}${fld('keysShare', 'До ключей, % цены', p.keysShare, {min:0, max:90})}${fld('after', 'Платежей после ключей', p.after, {min:0, max:60})}` : fld('n', 'Количество платежей', p.n, {min:1, max:120})) : ''}
    ${p.down < 100 ? `<label class="fl sm"><span>Периодичность</span><select data-c="every">${[1, 3, 6].map(e => `<option value="${e}"${p.every == e ? ' selected' : ''}>${everyName(e)}</option>`).join('')}</select></label>${fld('mk', 'Наценка за рассрочку, %', p.mk || 0, {min:0, max:50, step:0.5})}` : ''}
    ${fld('start', 'Дата бронирования', p.start || today(), {type:'date'})}
  </div>
  <div class="sumbox">
    <div class="big"><span>Итого к оплате</span><b>${money(s.total)}</b>${s.disc ? `<small>скидка ${money(s.disc)}</small>` : ''}${s.markup ? `<small>с наценкой ${money(s.markup)}</small>` : ''}</div>
    <div class="kv"><span>Первый взнос до ${s.downPct}%</span><b>${money(s.downTotal)}</b></div>
    ${s.n ? `<div class="kv"><span>${s.n} ${plural(s.n, 'платёж', 'платежа', 'платежей')} ${everyName(s.every)}</span><b>${s.n1 && s.n2 ? money(s.inst[0].a) + ' / ' + money(s.inst[s.inst.length - 1].a) : money(s.perInst)}</b></div>
    <div class="kv"><span>Последний платёж</span><b>${dmy(s.end)}</b></div>` : ''}
    ${bar(s)}
  </div>
  <details class="sched"><summary>График платежей · ${s.rows.length} ${plural(s.rows.length, 'строка', 'строки', 'строк')}</summary>${schedTable(s)}</details>
  <div class="calc-a">${u.st === 'a' ? `<button class="btn gold wide" data-act="addcalc" data-key="${u.key}">${on ? ic('check') + 'Обновить в КП' : ic('plus') + 'Добавить в КП с этим планом'}</button>` : '<div class="muted">Юнит не в продаже</div>'}
  ${on ? `<a class="btn line wide" href="#/offer">Открыть конструктор КП ${ic('arrow')}</a>` : ''}</div>`;
}
function bar(s){
  const segs = [['dep', 'Депозит', s.dep], ['down', 'Первый взнос', s.downTotal - s.dep], ['pre', 'До ключей', s.rows.filter(r => r.k === 'pre').reduce((a, r) => a + r.a, 0)], ['inst', 'Рассрочка', s.rows.filter(r => r.k === 'inst').reduce((a, r) => a + r.a, 0)], ['post', 'После ключей', s.rows.filter(r => r.k === 'post').reduce((a, r) => a + r.a, 0)]].filter(x => x[2] > 0.5);
  return `<div class="bar">${segs.map(([k, , a]) => `<i class="b-${k}" style="flex:${a}"></i>`).join('')}</div><div class="legend">${segs.map(([k, n, a]) => `<span><i class="b-${k}"></i>${n} ${Math.round(a / s.total * 100)}%</span>`).join('')}</div>`;
}
function schedTable(s){
  return `<table class="st"><thead><tr><th>Дата</th><th>Платёж</th><th>Сумма</th><th>Остаток</th></tr></thead><tbody>${s.rows.map(r => `<tr class="k-${r.k}"><td>${dmy(r.d)}</td><td>${esc(r.l)}</td><td>${money(r.a)}</td><td>${money(r.left)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">Итого</td><td>${money(s.total)}</td><td></td></tr></tfoot></table>`;
}
function calcInput(e){
  const k = e.target.dataset.c; if (!k || !CALC) return;
  const v = e.target.value;
  if (k === 'price') CALC.price = num(v);
  else if (['keysDate', 'start'].includes(k)) CALC.plan[k] = v;
  else CALC.plan[k] = num(v);
  if (k === 'down') {const b = $('#downv'); if (b) b.textContent = v + '%'}
  if (e.type === 'change' || k !== 'down') refreshCalc(e.target);
}
function refreshCalc(focusEl){
  const box = $('#calc'), u = CALC && UK[CALC.key]; if (!box || !u) return;
  const k = focusEl && focusEl.dataset.c, open = $('.sched', box) && $('.sched', box).open;
  box.innerHTML = calcHtml(u); if (open) $('.sched', box).open = true;
  if (k) {const el = $('[data-c="' + k + '"]', box); if (el && el.type !== 'range' && el.tagName !== 'SELECT') {el.focus(); try {const l = el.value.length; el.setSelectionRange && el.type === 'text' && el.setSelectionRange(l, l)} catch (x) {}}}
  if (inOffer(CALC.key)) {const it = OFFER.items.find(i => i.key === CALC.key); it.price = CALC.price; it.plan = {...CALC.plan}; saveDraft()}
}

/* ---------- projects ---------- */
function projectsView(){
  return head('Проекты', 'Описание, генплан, локация и материалы застройщика') + `<div class="pcards in">${D.projects.map(p => {const a = avail(p); return `<a class="pcard" href="#/p/${p.id}"><div class="ph" style="background-image:url(${img(p.hero, 1)})"><span class="chip">${esc(p.status)}</span></div><div class="pc-b"><div class="eyebrow dk">${esc(p.place)}</div><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p><div class="pc-f"><div><b>${a.length}</b><span>свободно</span></div><div><b>от ${money(minPrice(a))}</b><span>${[...new Set(a.map(u => u.rooms))].sort().join(' · ')}</span></div></div></div></a>`}).join('')}</div>`;
}
function projectView(pid){
  const p = PJ[pid]; if (!p) return head('Проект не найден', '');
  const a = avail(p);
  const byType = p.types.map(t => ({t, us:UNITS.filter(u => u.pid === p.id && u.t === t.id)})).filter(x => x.us.some(u => u.st === 'a'));
  return `<div class="crumbs"><a href="#/projects">${ic('back')} Проекты</a> / ${esc(p.name)}</div>
  <section class="phero" style="background-image:linear-gradient(180deg,rgba(13,22,38,.05),rgba(13,22,38,.75)),url(${img(p.hero)})"><div><div class="eyebrow">${esc(p.place)} · ${esc(p.status)}</div><h1>${esc(p.name)} <i>${esc(p.sub)}</i></h1><p>${esc(p.lead)}</p>
  <div class="pacts">${p.tour ? `<a class="btn sm ghost-w" href="${p.tour}" target="_blank" rel="noopener">${ic('tour')} 3D-тур 360°</a>` : ''}${p.video ? `<a class="btn sm ghost-w" href="${p.video}" target="_blank" rel="noopener">${ic('play')} Видео</a>` : ''}<a class="btn sm ghost-w" href="${p.folder}" target="_blank" rel="noopener">${ic('folder')} Папка на Drive</a></div></div></section>
  <div class="pfacts">${p.facts.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  <div class="pcols"><section class="card"><h3>О проекте</h3>${p.about.map(x => `<p>${esc(x)}</p>`).join('')}</section>
  <section class="card"><h3>Почему клиенту стоит купить</h3><ul class="inv">${p.inv.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ul></section></div>
  <section class="card"><div class="ch"><h3>Свободные юниты · ${a.length}</h3><a href="#/units" data-act="flt" data-p="${p.id}">Открыть в подборе ${ic('arrow')}</a></div>
  ${byType.map(({t, us}) => `<div class="tblock"><div class="tb-h"><img src="${img(t.ext[0], 1)}" alt=""><div><b>${esc(t.name)}</b><span>${esc(t.cat)} · ${esc(t.blocks)}</span><p>${esc(t.desc)}</p></div></div>
  <table class="ut"><thead><tr><th>№</th><th>Этаж</th><th>Площадь</th><th>Участок / терраса</th><th>Особенности</th><th>Цена</th><th></th></tr></thead><tbody>${us.filter(u => u.st !== 's').map(u => `<tr class="st-${u.st}"><td><a href="#/u/${p.id}/${encodeURIComponent(u.id)}">${esc(ulabel(u))}</a></td><td>${esc(u.floor)}</td><td>${esc(m2(u.net))}${u.gross ? ' / ' + esc(m2(u.gross)) : ''}</td><td>${esc([u.land ? m2(u.land) : '', u.ter ? 'тер. ' + m2(u.ter) : '', u.roof ? 'крыша ' + m2(u.roof) : ''].filter(Boolean).join(' · ') || '—')}</td><td>${esc(u.out || '')}</td><td class="pr">${u.st === 'a' ? money(u.price) : ST[u.st]}</td><td>${u.st === 'a' ? `<button class="mini ${inOffer(u.key) ? 'on' : ''}" data-act="add" data-key="${u.key}" title="В КП">${ic(inOffer(u.key) ? 'check' : 'plus')}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>`).join('')}
  <p class="muted">Прайс-лист застройщика от ${esc(p.priceDate)}. Продано: ${p.units.filter(u => u.st === 's').length} из ${p.units.length}.</p></section>
  <section class="card"><h3>Генплан</h3><button class="mp" data-act="lb" data-list="${esc([p.masterplan, p.masterplan2].filter(Boolean).join(','))}" data-i="0"><img src="${img(p.masterplan)}" alt="Генплан ${esc(p.name)}"></button><p class="muted">${esc(p.mapNote || '')}</p></section>
  <div class="pcols"><section class="card"><h3>Локация</h3><ul class="dist">${p.dist.map(([l, v]) => `<li><span>${esc(l)}</span><b>${esc(v)}</b></li>`).join('')}</ul></section>
  <section class="card"><h3>Галерея</h3>${gallery(p.gallery.slice(0, 7), 'g7')}</section></div>`;
}

/* ---------- offer builder ---------- */
function offerView(){
  const o = OFFER;
  if (!o.items.length) return head('Конструктор КП', 'Соберите коммерческое предложение для клиента') + `<div class="emptybig">${ic('calc')}<h3>В КП пока нет юнитов</h3><p>Откройте подбор, выберите юнит и настройте рассрочку — он появится здесь.</p><a class="btn gold" href="#/units">Перейти к подбору ${ic('arrow')}</a></div>`;
  const tot = offerTotal(o);
  return head('Конструктор КП', 'Без персональных данных клиента: в КП только объекты, цены и график оплаты', `<div class="vh-a"><button class="btn line" data-act="newkp">Новое КП</button></div>`) + `
  <div class="kp">
    <div class="kp-l">
      <section class="card"><h3>Оформление</h3>
        <div class="brandpick">
          <label class="bp ${o.brand === 'ig' ? 'on' : ''}"><input type="radio" name="brand" value="ig" ${o.brand === 'ig' ? 'checked' : ''}><div class="bp-ph ig"><img src="img/ig-logo-w.png" alt=""></div><b>С логотипом Island Green</b><span>Логотип и контакты отдела продаж застройщика + ваши контакты</span></label>
          <label class="bp ${o.brand === 'agent' ? 'on' : ''}"><input type="radio" name="brand" value="agent" ${o.brand === 'agent' ? 'checked' : ''}><div class="bp-ph ag">${ME.logo ? `<img src="${ME.logo}" alt="">` : `<b>${esc(ME.agency || 'Ваше агентство')}</b>`}</div><b>Без логотипа застройщика</b><span>Под брендом вашего агентства, без контактов Island Green</span></label>
        </div>
        ${o.brand === 'agent' && !ME.logo ? `<p class="hint">Загрузите логотип агентства в <a href="#/me">профиле</a> — он появится на обложке. Без него на обложке будет название агентства.</p>` : ''}
        <label class="fl"><span>Название КП (видите только вы)</span><input data-o="title" value="${esc(o.title)}" placeholder="Например: виллы у моря до £400 000"></label>
        <label class="fl"><span>Комментарий для клиента (необязательно)</span><textarea data-o="note" rows="3" placeholder="Например: отличный вариант под аренду — 600 м до моря.">${esc(o.note)}</textarea></label>
        <div class="checks">${[['project', 'Страница о проекте'], ['plans', 'Планировки'], ['real', 'Реальные фото готовых домов'], ['schedule', 'Полный график платежей'], ['extras', 'Дополнительные расходы (НДС, сборы)']].map(([k, n]) => `<label><input type="checkbox" data-show="${k}" ${o.show[k] ? 'checked' : ''}> ${n}</label>`).join('')}</div>
      </section>
      ${o.items.map((it, i) => kpItem(it, i)).join('')}
    </div>
    <aside class="kp-r"><section class="card sticky">
      <h3>Итого по КП</h3>
      <ul class="kpsum">${o.items.map(it => {const u = UK[it.key], s = schedule(it.price, it.plan); return `<li><span>${esc(uname(u))}</span><b>${money(s.total)}</b></li>`}).join('')}</ul>
      <div class="kptot"><span>${o.items.length} ${plural(o.items.length, 'объект', 'объекта', 'объектов')}</span><b>${money(tot)}</b></div>
      <button class="btn gold wide" data-act="pdf">${ic('pdf')} Скачать PDF</button>
      <button class="btn line wide" data-act="preview">${ic('eye')} Предпросмотр</button>
      <button class="btn wa wide" data-act="wa">${ic('wa')} Отправить в WhatsApp</button>
      <button class="btn ghost wide" data-act="savekp">Сохранить в «Мои КП»</button>
      <p class="muted">PDF собирается прямо в браузере: ${o.brand === 'ig' ? 'с логотипом Island Green' : 'под брендом ' + esc(ME.agency || 'агентства')}.</p>
    </section></aside>
  </div>`;
}
function kpItem(it, i){
  const u = UK[it.key]; if (!u) return '';
  const s = schedule(it.price, it.plan), t = typeOf(u);
  return `<section class="card kpi"><div class="kpi-h"><img src="${img(cover(u), 1)}" alt=""><div><div class="eyebrow dk">${esc(PJ[u.pid].name)}</div><h3>${esc(t.name)} ${esc(ulabel(u))}</h3><p>${esc(kindOf(u))} · ${esc(u.rooms)} · ${esc(m2(u.net))}</p></div>
  <div class="kpi-a"><a class="btn sm line" href="#/u/${u.pid}/${encodeURIComponent(u.id)}">${ic('edit')} Рассрочка</a><button class="mini" data-act="rm" data-key="${u.key}" title="Убрать из КП">${ic('trash')}</button></div></div>
  <div class="kpi-b"><div><span>Цена</span><b>${money(s.price)}</b></div>${s.disc ? `<div><span>Скидка</span><b>− ${money(s.disc)}</b></div>` : ''}<div><span>План</span><b>${esc((PLANS[it.plan.id] || {}).n || 'Свой')}</b></div><div><span>Первый взнос</span><b>${money(s.downTotal)}</b></div>${s.n ? `<div><span>Платежи</span><b>${instText(s)}</b></div>` : ''}</div>
  <p class="muted">${esc(planSummary(s))}${s.n ? ', до ' + dmy(s.end) : ''}.</p></section>`;
}

/* ---------- my offers ---------- */
function offersView(){
  return head('Мои КП', OFFERS.length ? OFFERS.length + ' ' + plural(OFFERS.length, 'предложение', 'предложения', 'предложений') : 'Сохранённые предложения появятся здесь') +
  (OFFERS.length ? `<div class="olist">${OFFERS.map(o => `<article class="oc"><div class="oc-ph" style="background-image:url(${img(UK[o.items[0] && o.items[0].key] ? cover(UK[o.items[0].key]) : 'aq-hero', 1)})"></div><div class="oc-b"><b>${esc(offerName(o))}</b><span>${o.items.length} ${plural(o.items.length, 'объект', 'объекта', 'объектов')} · ${money(offerTotal(o))} · ${o.brand === 'ig' ? 'с логотипом' : 'без логотипа'}</span><small>${fdate(o.updated)} · ${o.status === 'sent' ? 'отправлено' : 'черновик'}</small></div>
  <div class="oc-a"><button class="btn sm line" data-act="open" data-id="${o.id}">${ic('edit')} Открыть</button><button class="btn sm line" data-act="dup" data-id="${o.id}">${ic('copy')} Копия</button><button class="mini" data-act="del" data-id="${o.id}" title="Удалить">${ic('trash')}</button></div></article>`).join('')}</div>`
  : `<div class="emptybig">${ic('doc')}<h3>Пока нет сохранённых КП</h3><p>Соберите первое предложение в конструкторе.</p><a class="btn gold" href="#/units">Начать подбор</a></div>`);
}

/* ---------- materials & profile ---------- */
function docsView(){
  return head('Материалы застройщика', 'Презентации, рендеры, планировки и видео на Google Drive Island Green') + `<div class="docs">${D.projects.map(p => `<article class="card dc"><div class="dc-ph" style="background-image:url(${img(p.gallery[1] || p.hero, 1)})"></div><h3>${esc(p.name)}</h3><p>${esc(p.place)}</p>
  <div class="dc-l"><a href="${p.folder}" target="_blank" rel="noopener">${ic('folder')} Папка проекта на Drive</a>${p.tour ? `<a href="${p.tour}" target="_blank" rel="noopener">${ic('tour')} 3D-тур 360°</a>` : ''}${p.video ? `<a href="${p.video}" target="_blank" rel="noopener">${ic('play')} Видео на YouTube</a>` : ''}<a href="#/p/${p.id}">${ic('home')} Страница проекта</a></div></article>`).join('')}
  <article class="card dc"><div class="dc-ph" style="background-image:url(${img('gb-real-aerial', 1)})"></div><h3>Весь диск Island Green</h3><p>Видео о компании, шоурум, фото стройки</p><div class="dc-l"><a href="${D.company.drive}" target="_blank" rel="noopener">${ic('folder')} Открыть Google Drive</a><a href="${D.company.site}" target="_blank" rel="noopener">${ic('tour')} Сайт застройщика</a></div></article></div>
  <section class="card"><h3>Дополнительные расходы покупателя</h3><table class="ut"><thead><tr><th>Платёж</th><th>Размер</th><th>Когда</th></tr></thead><tbody>${D.extras.map(e => `<tr><td>${esc(e.n)}${e.only ? ' <small>(Aquamarine)</small>' : ''}</td><td>${e.pct ? e.pct + '% от цены' : e.gbp ? money(e.gbp) : esc(e.text)}</td><td>${esc(e.when)}</td></tr>`).join('')}</tbody></table><p class="muted">По листу «Payment plan» из презентации Aquamarine. Уточняйте у отдела продаж для каждого проекта.</p></section>
  <section class="card"><h3>Отдел продаж Island Green</h3><div class="contacts">${D.company.phones.map(([p, l]) => `<a href="https://wa.me/${p.replace(/\D/g, '')}" target="_blank" rel="noopener">${ic('wa')} ${p} <small>${l}</small></a>`).join('')}${D.company.emails.map(e => `<a href="mailto:${e}">${ic('doc')} ${e}</a>`).join('')}</div></section>`;
}
function meView(){
  return head('Профиль', 'Эти данные попадают в КП как ваши контакты') + `<section class="card prof"><form id="proff">
  <div class="two"><label class="fl"><span>Имя</span><input name="fn" value="${esc(ME.fn)}"></label><label class="fl"><span>Фамилия</span><input name="ln" value="${esc(ME.ln)}"></label></div>
  <div class="two"><label class="fl"><span>Агентство</span><input name="agency" value="${esc(ME.agency)}"></label><label class="fl"><span>Должность</span><input name="role" value="${esc(ME.role || '')}" placeholder="Эксперт по недвижимости"></label></div>
  <div class="two"><label class="fl"><span>Телефон / WhatsApp (логин)</span><input value="${esc(ME.phone)}" disabled></label><label class="fl"><span>Email</span><input name="email" value="${esc(ME.email || '')}"></label></div>
  <div class="two"><label class="fl"><span>Город / страна</span><input name="city" value="${esc(ME.city || '')}"></label><label class="fl"><span>Сайт или Instagram</span><input name="web" value="${esc(ME.web || '')}"></label></div>
  <div class="logo-up"><div class="lp">${ME.logo ? `<img src="${ME.logo}" alt="Логотип">` : ic('img')}</div><div><b>Логотип агентства</b><span>Для КП без логотипа застройщика. PNG или JPG, лучше на прозрачном фоне.</span><label class="btn sm line"><input type="file" accept="image/*" id="logof" hidden> Загрузить</label>${ME.logo ? '<button type="button" class="btn sm ghost" data-act="rmlogo">Убрать</button>' : ''}</div></div>
  <button class="btn gold">Сохранить</button></form></section>`;
}

/* ---------- PDF / share ---------- */
let DL = null; try {if (window.claude && window.claude.use) window.claude.use('downloads').then(x => DL = x).catch(() => {})} catch (e) {}
const TR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
const latin = s => String(s).replace(/[а-яё]/gi, c => {const l = TR[c.toLowerCase()] || ''; return c === c.toLowerCase() ? l : l.charAt(0).toUpperCase() + l.slice(1)}).replace(/№\s*/g, 'No ').replace(/[^\w.\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
const fname = () => ('KP ' + latin(offerName(OFFER)).slice(0, 60) + ' ' + fdate(today())).trim().replace(/ /g, '_') + '.pdf';
async function buildPdf(){
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, plural, PLANS, img};
  toast('Собираю PDF…', 20000);
  try {const blob = await window.IGPDF.build(OFFER, ME, ctx); $('#toast').hidden = true; return blob}
  catch (e) {console.error(e); toast('Не удалось собрать PDF: ' + e.message, 5000); return null}
}
async function download(blob){
  const name = fname();
  if (DL) {try {await DL.save({filename:name, data:blob}); return true} catch (e) {if (e && /declin|cancel|abort/i.test(e.code || e.name || e.message || '')) return false}}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
function waText(){
  const L = ['Коммерческое предложение' + (OFFER.brand === 'ig' ? ' · Island Green Construction' : ''), ''];
  OFFER.items.forEach(it => {const u = UK[it.key], s = schedule(it.price, it.plan), p = PJ[u.pid];
    L.push('▪ ' + p.name + ' — ' + typeOf(u).name + ' ' + ulabel(u) + ' (' + kindOf(u) + ', ' + u.rooms + ', ' + m2(u.net) + ')');
    L.push('  Цена: ' + money(s.total) + (s.disc ? ' (скидка ' + money(s.disc) + ')' : ''));
    L.push('  ' + planSummary(s) + (s.n ? ': ' + instText(s) + ', до ' + dmy(s.end) : '') + '.'); L.push('')});
  if (OFFER.note) L.push(OFFER.note, '');
  L.push(ME.fn + ' ' + (ME.ln || '') + (ME.agency ? ', ' + ME.agency : '') + ' · ' + ME.phone);
  return L.join('\n');
}
async function doPdf(){if (!storeOffer()) return; const b = await buildPdf(); if (b && await download(b)) {storeOffer('sent'); toast('PDF скачан и сохранён в «Мои КП»')}}
let WAFILE = null;
const canShareFile = f => {try {return !!(navigator.canShare && navigator.share && navigator.canShare({files:[f]}))} catch (e) {return false}};
async function shareWa(){
  if (!WAFILE) return false;
  try {await navigator.share({files:[WAFILE], text:waText()}); dlgClose(); toast('КП отправлено'); return true}
  catch (e) {if (e && e.name === 'AbortError') {toast('Отправка отменена'); return true} return false}
}
async function doWa(){
  if (!storeOffer('sent')) return;
  const b = await buildPdf(); if (!b) return;
  WAFILE = new File([b], fname(), {type:'application/pdf'});
  const url = 'https://wa.me/?text=' + encodeURIComponent(waText());
  if (canShareFile(WAFILE)) {
    if (await shareWa()) return;
    showDlg(`<div class="wad"><h3>КП готово</h3><p>Нажмите кнопку — откроется меню «Поделиться». Выберите WhatsApp и чат клиента: PDF и краткое описание прикрепятся сами.</p><div class="wad-a"><button class="btn wa big" data-act="sharewa">${ic('wa')} Отправить PDF в WhatsApp</button></div></div>`);
    return;
  }
  await download(b);
  showDlg(`<div class="wad"><h3>Отправка в WhatsApp</h3><p>PDF скачан. Откройте WhatsApp, выберите клиента и прикрепите файл из «Загрузок». Текст с кратким описанием уже подставлен.</p><pre>${esc(waText())}</pre><div class="wad-a"><a class="btn wa" href="${url}" target="_blank" rel="noopener">${ic('wa')} Открыть WhatsApp</a><button class="btn line" data-act="copywa">${ic('copy')} Скопировать текст</button></div><p class="muted">На телефоне PDF прикрепляется к сообщению автоматически.</p></div>`);
}
async function preview(){
  if (!OFFER.items.length) return;
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, plural, PLANS, img};
  showDlg('<div class="pv"><div class="pv-h"><b>Предпросмотр КП</b><span>Страницы A4 так, как их увидит клиент</span></div><div class="pv-p" id="pvp"><div class="spin"></div></div></div>', 'wide');
  try {const cs = await window.IGPDF.pages(OFFER, ME, ctx); const box = $('#pvp'); box.innerHTML = ''; cs.forEach(c => {const i = new Image(); i.src = c.toDataURL('image/jpeg', .8); box.appendChild(i)})}
  catch (e) {console.error(e); $('#pvp').textContent = 'Ошибка: ' + e.message}
}

/* ---------- dialogs & lightbox ---------- */
const dlg = $('#dlg');
let PENDING = null;
function showDlg(html, cls = ''){$('.dbody', dlg).innerHTML = html; dlg.className = 'dlg ' + cls; if (!dlg.open) dlg.showModal()}
function dlgClose(){if (dlg.open) dlg.close()}
function lightbox(list, i){
  const go = n => {i = (n + list.length) % list.length; $('#lbimg').src = img(list[i]); $('#lbn').textContent = (i + 1) + ' / ' + list.length};
  showDlg(`<div class="lb"><img id="lbimg" alt=""><button class="lbp" data-act="lbp" aria-label="Назад">${ic('back')}</button><button class="lbn" data-act="lbn" aria-label="Вперёд">${ic('arrow')}</button><span id="lbn"></span></div>`, 'lbd');
  go(i); dlg._lb = go; dlg._i = () => i;
}

/* ---------- router ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/, '');
  const [v, a, b] = h.split('/').map(decodeURIComponent);
  return {v:v || '', a, b};
}
function render(){
  const r = route(), app = $('#app');
  if (r.v === 'login' || r.v === 'register') {
    if (ME) {location.hash = '#/units'; return}
    app.innerHTML = landing(); showDlg(authHtml(r.v === 'register' ? 'reg' : 'login'), 'authd'); bindNav(); return;
  }
  if (!ME || !r.v) {dlgClose(); app.innerHTML = landing(); bindNav(); if (r.v && !ME) {PENDING = location.hash; showDlg(authHtml('login'), 'authd')} return}
  dlgClose();
  let body = '';
  const view = r.v === 'u' ? 'units' : r.v === 'p' ? 'projects' : r.v;
  if (r.v === 'units') body = unitsView();
  else if (r.v === 'u') body = unitView(r.a, r.b);
  else if (r.v === 'projects') body = projectsView();
  else if (r.v === 'p') body = projectView(r.a);
  else if (r.v === 'offer') body = offerView();
  else if (r.v === 'offers') body = offersView();
  else if (r.v === 'docs') body = docsView();
  else if (r.v === 'me') body = meView();
  else {location.hash = '#/units'; return}
  app.innerHTML = shell(view, `<div class="view v-${r.v}">${body}</div>`);
  if (r.v !== 'u') CALC = null;
  window.scrollTo(0, 0);
}
function bindNav(){const n = $('#nav'); if (!n) return; const f = () => n.classList.toggle('solid', scrollY > 40); f(); window.onscroll = f}
window.addEventListener('hashchange', render);

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-f] button'); if (!t) return;
  if (t.closest('[data-f]') && !t.dataset.act) {const f = t.closest('[data-f]').dataset.f; F[f] = t.dataset.v; store.set('ig-filter', F); rerenderUnits(); return}
  const a = t.dataset.act;
  if (a === 'login') {location.hash = '#/login'; return}
  if (a === 'reg') {location.hash = '#/register'; return}
  if (a === 'dclose') {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'; return}
  if (a === 'logout') return logout();
  if (a === 'menu') {$('#side').classList.toggle('open'); return}
  if (a === 'add') {const k = t.dataset.key; if (inOffer(k)) removeFromOffer(k); else addToOffer(k); const was = window.scrollY; render(); window.scrollTo(0, was); return}
  if (a === 'addcalc') {const k = t.dataset.key; if (inOffer(k)) {const it = OFFER.items.find(i => i.key === k); it.price = CALC.price; it.plan = {...CALC.plan}; saveDraft(); toast('План обновлён в КП')} else addToOffer(k, CALC.plan), OFFER.items.find(i => i.key === k).price = CALC.price, saveDraft(); refreshCalc(); return}
  if (a === 'preset') {const id = t.dataset.id, keep = {disc:CALC.plan.disc, start:CALC.plan.start}; CALC.plan = {...defPlan(id), ...keep}; refreshCalc(); return}
  if (a === 'rm') {removeFromOffer(t.dataset.key); render(); return}
  if (a === 'lb') {lightbox(t.dataset.list.split(','), +t.dataset.i); return}
  if (a === 'lbp') {dlg._lb(dlg._i() - 1); return}
  if (a === 'lbn') {dlg._lb(dlg._i() + 1); return}
  if (a === 'pdf') return doPdf();
  if (a === 'wa') return doWa();
  if (a === 'preview') return preview();
  if (a === 'savekp') {if (storeOffer()) toast('Сохранено в «Мои КП»'); return}
  if (a === 'newkp') {if (OFFER.items.length) storeOffer(); OFFER = blankOffer(); saveDraft(); render(); toast('Начато новое КП'); return}
  if (a === 'open' || a === 'dup') {const o = OFFERS.find(x => x.id === t.dataset.id); if (!o) return; OFFER = JSON.parse(JSON.stringify(o)); if (a === 'dup') {OFFER.id = uid('KP'); OFFER.title = (o.title || offerName(o)) + ' (копия)'; OFFER.status = 'draft'; OFFER.created = today()} saveDraft(); location.hash = '#/offer'; return}
  if (a === 'sharewa') {if (!(await shareWa())) {await download(WAFILE); toast('Не удалось открыть «Поделиться» — PDF скачан, прикрепите его в WhatsApp')} return}
  if (a === 'copywa') {try {await navigator.clipboard.writeText(waText()); toast('Текст скопирован')} catch (x) {toast('Не удалось скопировать — выделите текст вручную')} return}
  if (a === 'del') {if (!t.classList.contains('sure')) {t.classList.add('sure'); t.title = 'Нажмите ещё раз, чтобы удалить'; toast('Нажмите ещё раз, чтобы удалить КП'); setTimeout(() => t.classList.remove('sure'), 3000); return} OFFERS = OFFERS.filter(x => x.id !== t.dataset.id); saveOffers(); render(); return}
  if (a === 'flt') {F.p = t.dataset.p; F.st = 'a'; store.set('ig-filter', F); return}
  if (a === 'rmlogo') {saveProfile({logo:''}); render(); return}
});
function rerenderUnits(){const v = $('.v-units'); if (!v) return; v.innerHTML = unitsView(); const s = $('[data-f="q"]'); if (s && document.activeElement !== s && F.q) {}}
document.addEventListener('input', e => {
  if (e.target.dataset.c) return calcInput(e);
  if (e.target.dataset.f === 'q') {F.q = e.target.value; store.set('ig-filter', F); const g = $('#ugrid'); const us = filtered(); g.innerHTML = us.map(unitCard).join('') || '<div class="empty">Ничего не найдено.</div>'; $('.cnt').textContent = us.length + ' ' + plural(us.length, 'юнит', 'юнита', 'юнитов'); return}
  if (e.target.dataset.o) {OFFER[e.target.dataset.o] = e.target.value; saveDraft()}
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.c) return calcInput(e);
  if (el.tagName === 'SELECT' && el.dataset.f) {F[el.dataset.f] = el.dataset.f === 'max' ? +el.value : el.value; store.set('ig-filter', F); rerenderUnits(); return}
  if (el.name === 'brand') {OFFER.brand = el.value; saveDraft(); render(); return}
  if (el.dataset.show) {OFFER.show[el.dataset.show] = el.checked; saveDraft(); return}
  if (el.id === 'logof' && el.files[0]) {
    const f = el.files[0]; const r = new FileReader();
    r.onload = () => {const i = new Image(); i.onload = () => {const c = document.createElement('canvas'), s = Math.min(1, 600 / Math.max(i.width, i.height)); c.width = i.width * s; c.height = i.height * s; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); saveProfile({logo:c.toDataURL('image/png')}); render(); toast('Логотип сохранён')}; i.src = r.result};
    r.readAsDataURL(f);
  }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'authf') return submitAuth(e.target);
  if (e.target.id === 'proff') {const fd = Object.fromEntries(new FormData(e.target)); saveProfile(fd); toast('Профиль сохранён'); render()}
});
dlg.addEventListener('click', e => {if (e.target === dlg) {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'}});
dlg.addEventListener('close', () => {if (/^#\/(login|register)/.test(location.hash) && !ME) history.replaceState(null, '', '#/')});
document.addEventListener('keydown', e => {if (dlg.open && dlg._lb && dlg.classList.contains('lbd')) {if (e.key === 'ArrowLeft') dlg._lb(dlg._i() - 1); if (e.key === 'ArrowRight') dlg._lb(dlg._i() + 1)}});

if (ME) loadMine(); else OFFER = blankOffer();
render();
window.IGAPP = {schedule, defPlan, UNITS, UK};
})();

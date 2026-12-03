// Nosso roteiro · Campos do Jordão — escolhas salvas só neste aparelho (localStorage)
(() => {
  'use strict';
  const PLACES = window.PLACES;
  const CHALLENGES = window.CHALLENGES || [];
  const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const KEY = 'roteiro-campos.v1';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const STATUS = {
    yes: { label: 'Quero ir', short: '❤️ Quero', tag: 'Quero ir ❤️' },
    maybe: { label: 'Talvez', short: '🤔 Talvez', tag: 'Talvez' },
    no: { label: 'Não quero', short: '👎 Não', tag: 'Não quero' }
  };
  const FILTERS = [
    { id: 'all', label: 'Todos' },
    { id: 'yes', label: '❤️ Quero ir' },
    { id: 'maybe', label: '🤔 Talvez' },
    { id: 'none', label: 'Sem resposta' },
    { id: 'no', label: '👎 Não quero' }
  ];

  // ---------- estado ----------
  function load() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { s = {}; }
    const known = new Set(PLACES.map(p => p.id));
    const order = (s.order || []).filter(id => known.has(id));
    PLACES.forEach(p => { if (!order.includes(p.id)) order.push(p.id); });
    return { order, status: s.status || {}, notes: s.notes || {}, filter: s.filter || 'all', sort: ['mine', 'region', 'cat'].includes(s.sort) ? s.sort : 'mine',
      visits: s.visits || {}, challenges: s.challenges || {} };
  }
  let state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { /* sem espaço ou modo privado */ } }

  // ---------- utilidades ----------
  function km(a, b) {
    if (a.lat == null || b.lat == null) return null;
    const R = 6371, toR = x => x * Math.PI / 180;
    const dLat = toR(b.lat - a.lat), dLng = toR(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function howFar(d) {
    if (d < 0.02) return { big: 'Mesmo lugar', small: 'no mesmo complexo' };
    const road = d * 1.4; // as ruas da serra fazem curva
    if (road <= 1.3) return { big: `${Math.max(1, Math.round(road * 1000 / 50) * 50)} m`, small: `~${Math.max(2, Math.round(road * 13))} min a pé` };
    return { big: `${road.toFixed(road < 10 ? 1 : 0).replace('.', ',')} km`, small: `~${Math.max(3, Math.round(road * 2.2 + 2))} min de carro` };
  }
  const mapsUrl = p => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.maps);

  function photoHTML(p, i, cls = '') {
    const src = p.photos[i];
    if (!src) return `<div class="ph">${p.emoji}</div>`;
    return `<img src="${esc(src)}" alt="${esc(p.name)}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" class="${cls}" data-pid="${p.id}" data-fallback="1">`;
  }

  // Foto que não carrega: tenta a próxima do mesmo lugar; sem mais nenhuma, mostra o emoji
  document.addEventListener('error', e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.fallback) return;
    const slide = img.closest('.slide');
    if (slide) { slide.remove(); syncDots(); return; }
    const p = byId[img.dataset.pid];
    const tried = (img.dataset.tried || img.getAttribute('src')).split('|');
    const next = p && p.photos.find(u => !tried.includes(u));
    if (next) { img.dataset.tried = tried.concat(next).join('|'); img.src = next; }
    else { const ph = document.createElement('div'); ph.className = 'ph'; ph.textContent = p ? p.emoji : '📍'; img.replaceWith(ph); }
  }, true);

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800);
  }

  // ---------- fotos do casal (guardadas no aparelho, IndexedDB) ----------
  const dbp = new Promise((res, rej) => {
    if (!('indexedDB' in window)) { rej(new Error('sem IndexedDB')); return; }
    const r = indexedDB.open('bia-victor-fotos', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  dbp.catch(() => {});
  function idb(mode, fn) {
    return dbp.then(db => new Promise((res, rej) => {
      const tx = db.transaction('photos', mode);
      const req = fn(tx.objectStore('photos'));
      tx.oncomplete = () => res(req && req.result);
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error);
    }));
  }
  const urlCache = new Map();
  async function photoUrl(id) {
    if (urlCache.has(id)) return urlCache.get(id);
    const blob = await idb('readonly', st => st.get(id)).catch(() => null);
    if (!blob) return null;
    const u = URL.createObjectURL(blob); urlCache.set(id, u); return u;
  }
  const getBlob = id => idb('readonly', st => st.get(id)).catch(() => null);
  function delPhoto(id) {
    if (urlCache.has(id)) { URL.revokeObjectURL(urlCache.get(id)); urlCache.delete(id); }
    return idb('readwrite', st => st.delete(id)).catch(() => {});
  }
  async function compress(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const max = 1600, s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return (await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82))) || file;
    } catch (_) { return file; } finally { URL.revokeObjectURL(url); }
  }
  async function savePhotos(files) {
    const ids = [];
    for (const f of files) {
      const blob = await compress(f);
      const id = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      await idb('readwrite', st => st.put(blob, id));
      ids.push(id);
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    return ids;
  }
  // preenche as <img data-photo="id"> depois de desenhar a tela
  function hydrate(root) {
    (root || document).querySelectorAll('img[data-photo]:not([src])').forEach(async img => {
      const u = await photoUrl(img.dataset.photo);
      if (u) img.src = u; else img.closest('.ph-wrap, .shot') ? img.closest('.ph-wrap, .shot').remove() : img.remove();
    });
  }
  const fmtDate = iso => {
    const d = new Date(iso);
    return d.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', '') +
      ' · ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  // seletor de fotos único, reaproveitado por lembranças e desafios
  let pickTarget = null;
  const fileIn = $('#fileIn');
  function pickPhotos(target) { pickTarget = target; fileIn.multiple = target.type === 'visit'; fileIn.value = ''; fileIn.click(); }
  fileIn.addEventListener('change', async () => {
    const files = [...fileIn.files]; const t = pickTarget; pickTarget = null;
    if (!files.length || !t) return;
    toast('Guardando as fotos… 💕');
    let ids;
    try { ids = await savePhotos(t.type === 'visit' ? files : files.slice(0, 1)); }
    catch (_) { toast('Não consegui guardar a foto neste aparelho 😢'); return; }
    if (t.type === 'visit') {
      const v = state.visits[t.id] || (state.visits[t.id] = { date: new Date().toISOString(), memory: '', photos: [] });
      v.photos.push(...ids); save(); renderDetail(t.id, true); renderList(); toast('Lembrança guardada 📸');
    } else {
      const old = state.challenges[t.id] && state.challenges[t.id].photo;
      if (old) delPhoto(old);
      const before = bingoLines().length;
      state.challenges[t.id] = { date: new Date().toISOString(), photo: ids[0] };
      save(); afterChallenge(t.id, before);
    }
  });

  // ---------- resumo ----------
  function renderSummary() {
    const c = { yes: 0, maybe: 0, no: 0 };
    PLACES.forEach(p => { const s = state.status[p.id]; if (s) c[s]++; });
    const pending = PLACES.length - c.yes - c.maybe - c.no;
    $('#summary').innerHTML = `
      <div class="stat"><b>${c.yes}</b><span>quero ir</span></div>
      <div class="stat"><b>${c.maybe}</b><span>talvez</span></div>
      <div class="stat"><b>${pending}</b><span>sem resposta</span></div>
      <p class="total">${pending
        ? 'Bia, toque em ❤️, 🤔 ou 👎 em cada lugar para montar o nosso roteiro.'
        : 'Tudo escolhido! Toque em 💌 para mandar a lista pro Victor.'}</p>`;
  }

  // ---------- filtros ----------
  function matches(p, f) {
    const s = state.status[p.id];
    return f === 'all' ? true : f === 'none' ? !s : s === f;
  }
  function renderFilters() {
    $('#filters').innerHTML = FILTERS.map(f => {
      const n = PLACES.filter(p => matches(p, f.id)).length;
      return `<button class="chip" role="tab" aria-selected="${state.filter === f.id}" data-filter="${f.id}">${f.label}<span class="n">${n}</span></button>`;
    }).join('');
    $('#sortSel').value = state.sort;
  }

  // ---------- lista ----------
  function sorted() {
    const mine = id => state.order.indexOf(id);
    const list = PLACES.filter(p => matches(p, state.filter));
    if (state.sort === 'region') return list.sort((a, b) => a.region.localeCompare(b.region, 'pt') || mine(a.id) - mine(b.id));
    if (state.sort === 'cat') return list.sort((a, b) => a.cat.localeCompare(b.cat, 'pt') || mine(a.id) - mine(b.id));
    return list.sort((a, b) => mine(a.id) - mine(b.id));
  }
  function voteHTML(p) {
    const s = state.status[p.id];
    return `<div class="vote" role="group" aria-label="O que acha de ${esc(p.name)}?">${
      Object.entries(STATUS).map(([k, v]) => `<button class="${k}${s === k ? ' on' : ''}" data-vote="${k}" data-id="${p.id}" aria-pressed="${s === k}">${v.short}</button>`).join('')
    }</div>`;
  }
  function cardHTML(p, idx, list) {
    const s = state.status[p.id];
    const canMove = state.sort === 'mine';
    const rank = state.order.indexOf(p.id) + 1;
    return `<article class="card${s === 'no' ? ' is-no' : ''}" data-id="${p.id}">
      <button class="card-open" data-open="${p.id}" aria-label="Ver detalhes de ${esc(p.name)}">
        <div class="thumb">${photoHTML(p, 0)}
          <span class="badge">${esc(p.cat)}</span>
          ${s ? `<span class="status-tag ${s}">${STATUS[s].tag}</span>` : ''}
          ${canMove ? `<span class="rank" aria-hidden="true">${rank}</span>` : ''}
          ${state.visits[p.id] ? '<span class="been">Fomos ✓</span>' : ''}
        </div>
        <div class="card-body">
          <h2 class="card-title">${p.emoji} ${esc(p.name)}</h2>
          <div class="meta"><span>📍 ${esc(p.region)}</span><span>📷 ${p.photos.length} fotos</span></div>
          <p class="card-desc">${esc(p.desc)}</p>
        </div>
      </button>
      <div class="card-actions">
        ${voteHTML(p)}
        ${canMove ? `<div class="move">
          <button data-move="-1" data-id="${p.id}" aria-label="Subir ${esc(p.name)}" ${idx === 0 ? 'disabled' : ''}>▲</button>
          <button data-move="1" data-id="${p.id}" aria-label="Descer ${esc(p.name)}" ${idx === list.length - 1 ? 'disabled' : ''}>▼</button>
        </div>` : ''}
      </div>
    </article>`;
  }
  function renderList() {
    const list = sorted();
    const groupKey = state.sort === 'region' ? 'region' : state.sort === 'cat' ? 'cat' : null;
    let html = '', last = null;
    list.forEach((p, i) => {
      if (groupKey && p[groupKey] !== last) { last = p[groupKey]; html += `<h3 class="group-title">${esc(last)}</h3>`; }
      html += cardHTML(p, i, list);
    });
    $('#list').innerHTML = html || `<div class="empty"><b>♥</b>Nada por aqui ainda.</div>`;
    $('#hint').textContent = state.sort === 'mine' && list.length > 1
      ? 'Use ▲ ▼ para colocar na ordem que você prefere. Toque no lugar para ver fotos e o que tem perto.'
      : 'Toque no lugar para ver fotos, detalhes e o que tem perto.';
  }
  function renderAll() { renderSummary(); renderFilters(); renderList(); }

  function burst(el) {
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 7; i++) {
      const h = document.createElement('span');
      h.className = 'burst'; h.textContent = ['❤️', '💖', '💕', '💗'][i % 4];
      h.style.left = (r.left + r.width / 2 - 10 + (Math.random() * 30 - 15)) + 'px';
      h.style.top = (r.top - 4) + 'px';
      h.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px');
      h.style.animationDelay = (i * 45) + 'ms';
      document.body.appendChild(h); setTimeout(() => h.remove(), 1400);
    }
  }
  function setVote(id, v, el) {
    state.status[id] = state.status[id] === v ? undefined : v;
    if (!state.status[id]) delete state.status[id];
    if (state.status[id] === 'yes') burst(el);
    save(); renderAll();
    if (!$('#sheet').hidden) renderDetail(id, true);
    if (state.status[id]) toast(v === 'yes' ? `${byId[id].name}: vamos juntos! ❤️` : `${byId[id].name}: ${STATUS[v].label.toLowerCase()}`);
  }
  function move(id, dir) {
    // move entre os itens visíveis, respeitando o filtro atual
    const visible = sorted().map(p => p.id);
    const i = visible.indexOf(id), j = i + dir;
    if (j < 0 || j >= visible.length) return;
    const a = state.order.indexOf(id), b = state.order.indexOf(visible[j]);
    [state.order[a], state.order[b]] = [state.order[b], state.order[a]];
    save(); renderList();
    const btn = document.querySelector(`.card[data-id="${id}"] [data-move="${dir}"]`) || document.querySelector(`.card[data-id="${id}"] [data-move]`);
    if (btn) { btn.focus({ preventScroll: true }); btn.closest('.card').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }

  // ---------- detalhe ----------
  function nearby(p) {
    return PLACES.filter(o => o.id !== p.id)
      .map(o => ({ o, d: km(p, o) }))
      .filter(x => x.d != null)
      .sort((a, b) => a.d - b.d)
      .slice(0, 7);
  }
  function renderDetail(id, keepScroll) {
    const p = byId[id]; if (!p) return;
    const sheet = $('#sheet'), inner = $('#sheetInner');
    const top = sheet.scrollTop;
    const near = nearby(p);
    const st = s => s ? `<span class="st" style="color:${s === 'yes' ? 'var(--wine)' : s === 'maybe' ? '#9a6b06' : 'var(--no)'}">· ${STATUS[s].tag}</span>` : '';
    inner.innerHTML = `
      <div class="gallery">
        <button class="back" data-close aria-label="Voltar">←</button>
        <div class="track" id="track">${p.photos.map((u, i) =>
          `<button class="slide" data-zoom="${i}" aria-label="Ampliar foto ${i + 1}">${photoHTML(p, i)}</button>`).join('')}</div>
        <div class="dots" id="dots"></div>
      </div>
      <div class="detail">
        <h2>${p.emoji} ${esc(p.name)}</h2>
        <div class="meta"><span>${esc(p.cat)}</span><span>📍 ${esc(p.region)}</span></div>
        <p class="lead">${esc(p.desc)}</p>
        <div class="facts">
          <div class="fact"><span class="ic">🕒</span><div><small>Quando</small>${esc(p.hours)}</div></div>
        </div>
        ${p.tips && p.tips.length ? `<ul class="tips">${p.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${voteHTML(p)}
        <a class="map-btn" href="${mapsUrl(p)}" target="_blank" rel="noopener">📍 Abrir no mapa</a>

        <h3 class="section-title">Nossa lembrança aqui</h3>
        ${memoryHTML(p)}

        <h3 class="section-title">Perto daqui</h3>
        ${p.lat == null
          ? `<p class="section-sub">Ainda não temos a localização exata deste lugar. Use “Abrir no mapa” para ver onde fica.</p>`
          : `<p class="section-sub">Distâncias aproximadas pelas ruas.</p>
             <div class="near">${near.map(({ o, d }) => {
               const f = howFar(d);
               return `<button class="near-item${d < 0.02 ? ' same-place' : ''}" data-open="${o.id}">
                 <span class="mini">${photoHTML(o, 0)}</span>
                 <span><b>${o.emoji} ${esc(o.name)}</b><small>${esc(o.cat)}${st(state.status[o.id])}</small></span>
                 <span class="dist">${f.big}<small>${f.small}</small></span>
               </button>`;
             }).join('')}</div>`}

        <h3 class="section-title">Anotação</h3>
        <textarea class="note" id="note" placeholder="Ex.: ir no sábado à tarde, levar casaco…">${esc(state.notes[p.id] || '')}</textarea>
        <div class="saved" id="saved"></div>
      </div>`;
    syncDots();
    const track = $('#track');
    track.addEventListener('scroll', () => { cancelAnimationFrame(track.r); track.r = requestAnimationFrame(syncDots); }, { passive: true });
    const note = $('#note');
    note.addEventListener('input', () => {
      const v = note.value.trim();
      if (v) state.notes[p.id] = note.value; else delete state.notes[p.id];
      save(); $('#saved').textContent = 'Salvo ✓';
      clearTimeout(note.t); note.t = setTimeout(() => { const s = $('#saved'); if (s) s.textContent = ''; }, 1500);
    });
    const mem = $('#memory');
    if (mem) mem.addEventListener('input', () => {
      const v = state.visits[p.id]; if (!v) return;
      v.memory = mem.value; save();
      $('#memSaved').textContent = 'Salvo ✓';
      clearTimeout(mem.t); mem.t = setTimeout(() => { const s = $('#memSaved'); if (s) s.textContent = ''; }, 1500);
    });
    hydrate(inner);
    sheet.scrollTop = keepScroll ? top : 0;
  }
  function memoryHTML(p) {
    const v = state.visits[p.id];
    if (!v) return `<p class="section-sub">Quando vocês estiverem aqui, guardem o momento.</p>
      <button class="love-btn" data-been="${p.id}">📸 Fomos! Guardar a lembrança</button>`;
    return `<div class="memory-box">
      <p class="been-date">💕 Fomos juntos em ${esc(fmtDate(v.date))}</p>
      <div class="shots">${v.photos.map((id, i) => `<div class="shot"><button class="shot-img" data-mzoom="${p.id}" data-i="${i}" aria-label="Ver foto"><img data-photo="${id}" alt=""></button>
        <button class="shot-del" data-delshot="${id}" data-place="${p.id}" aria-label="Apagar foto">✕</button></div>`).join('')}
        <button class="shot add" data-addphoto="${p.id}" aria-label="Adicionar fotos">＋<small>fotos</small></button></div>
      <textarea class="note" id="memory" placeholder="O que a gente mais gostou aqui…">${esc(v.memory || '')}</textarea>
      <div class="saved" id="memSaved"></div>
      <button class="link-btn" data-unbeen="${p.id}">Desmarcar “fomos”</button>
    </div>`;
  }
  function syncDots() {
    const track = $('#track'), dots = $('#dots');
    if (!track || !dots) return;
    const n = track.children.length;
    if (n === 0) { const p = byId[currentId()]; track.innerHTML = `<div class="slide ph">${p ? p.emoji : '📍'}</div>`; dots.innerHTML = ''; return; }
    const i = Math.round(track.scrollLeft / (track.clientWidth || 1));
    dots.innerHTML = n > 1 ? Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('') : '';
  }
  const currentId = () => (location.hash.match(/^#\/lugar\/([\w-]+)/) || [])[1];

  // ---------- rotas (o botão voltar do celular fecha o detalhe) ----------
  let view = 'lugares';
  function setView(v) {
    view = v;
    document.body.dataset.view = v;
    $('#viewLugares').hidden = v !== 'lugares';
    $('#viewDesafios').hidden = v !== 'desafios';
    $('#viewAlbum').hidden = v !== 'album';
    document.querySelectorAll('.tabbar a').forEach(a => a.setAttribute('aria-current', a.dataset.tab === v ? 'page' : 'false'));
    if (v === 'desafios') renderDesafios();
    if (v === 'album') renderAlbum();
  }
  function route() {
    const id = currentId();
    const sheet = $('#sheet');
    const h = location.hash;
    if (!id) {
      const v = h.startsWith('#/desafios') ? 'desafios' : h.startsWith('#/album') ? 'album' : 'lugares';
      if (v !== view) { setView(v); window.scrollTo(0, 0); }
    }
    if (id && byId[id]) {
      renderDetail(id);
      sheet.hidden = false; document.body.style.overflow = 'hidden';
      document.title = byId[id].name + ' · Bia & Victor';
    } else {
      sheet.hidden = true; document.body.style.overflow = ''; closeViewer();
      document.title = 'Bia & Victor · Campos do Jordão';
    }
  }
  function open(id) {
    if (currentId()) location.replace('#/lugar/' + id); else location.hash = '/lugar/' + id;
  }
  function close() { if (history.length > 1 && currentId()) history.back(); else location.hash = view === 'lugares' ? '' : '/' + view; }

  // ---------- foto em tela cheia ----------
  function openViewer(i) {
    const track = $('#track');
    showViewer([...track.querySelectorAll('img')].map(im => im.currentSrc || im.src), i);
  }
  let viewerAction = null;
  function showViewer(urls, i, action) {
    urls = urls.filter(Boolean);
    if (!urls.length) return;
    const vt = $('#viewerTrack');
    vt.innerHTML = urls.map(u => `<img src="${esc(u)}" alt="">`).join('');
    viewerAction = action || null;
    const ab = $('#viewerAction');
    ab.hidden = !action; if (action) ab.textContent = action.label;
    $('#viewer').hidden = false;
    requestAnimationFrame(() => { vt.scrollLeft = vt.clientWidth * Math.min(i || 0, urls.length - 1); });
  }
  function closeViewer() { $('#viewer').hidden = true; $('#viewerTrack').innerHTML = ''; viewerAction = null; }
  async function zoomPhotos(ids, i) { showViewer(await Promise.all(ids.map(photoUrl)), i); }

  // ---------- desafios do casal (bingo 4 x 4) ----------
  const LINES = (() => {
    const L = [];
    for (let r = 0; r < 4; r++) L.push([0, 1, 2, 3].map(c => r * 4 + c));
    for (let c = 0; c < 4; c++) L.push([0, 1, 2, 3].map(r => r * 4 + c));
    L.push([0, 5, 10, 15], [3, 6, 9, 12]);
    return L;
  })();
  const isDone = i => CHALLENGES[i] && state.challenges[CHALLENGES[i].id];
  const bingoLines = () => LINES.filter(l => l.every(isDone));
  function renderDesafios() {
    const done = CHALLENGES.filter(c => state.challenges[c.id]).length;
    const lines = bingoLines();
    const inLine = new Set(lines.flat());
    $('#viewDesafios').innerHTML = `
      <div class="panel">
        <h2 class="panel-title">Bingo do casal 💘</h2>
        <p class="panel-sub">Cumpram os desafios pela viagem. Completem uma linha, coluna ou diagonal para fazer <b>BINGO</b>!</p>
        <div class="meter"><i style="width:${Math.round(done / CHALLENGES.length * 100)}%"></i></div>
        <p class="meter-txt"><b>${done}</b> de ${CHALLENGES.length} desafios · <b>${lines.length}</b> ${lines.length === 1 ? 'bingo' : 'bingos'}${done === CHALLENGES.length ? ' · cartela completa! 🏆' : ''}</p>
      </div>
      <div class="bingo">${CHALLENGES.map((c, i) => {
        const d = state.challenges[c.id];
        return `<button class="sq${d ? ' done' : ''}${inLine.has(i) ? ' line' : ''}" data-ch="${c.id}" aria-label="${esc(c.text)}${d ? ' (cumprido)' : ''}">
          ${d && d.photo ? `<img data-photo="${d.photo}" alt="">` : ''}
          <span class="sq-emoji">${d ? (d.photo ? '' : '💖') : c.emoji}</span>
          <span class="sq-txt">${esc(c.text)}</span>
          ${d ? '<span class="sq-ok">✓</span>' : ''}
        </button>`;
      }).join('')}</div>
      <p class="hint">Toque num quadrado para ver o desafio e guardar a foto.</p>`;
    hydrate($('#viewDesafios'));
  }
  function openChallenge(id) {
    const c = CHALLENGES.find(x => x.id === id); if (!c) return;
    const d = state.challenges[id];
    const p = c.place && byId[c.place];
    $('#dlgCard').innerHTML = `
      <button class="dlg-x" data-dlgclose aria-label="Fechar">✕</button>
      <div class="dlg-emoji">${c.emoji}</div>
      <h3 class="dlg-title">${esc(c.text)}</h3>
      ${p ? `<button class="chip-link" data-open="${p.id}" data-dlgclose>${p.emoji} ${esc(p.name)} ›</button>` : ''}
      ${d ? `<p class="been-date">💕 Cumprido em ${esc(fmtDate(d.date))}</p>
        ${d.photo ? `<button class="dlg-photo" data-chzoom="${d.photo}"><img data-photo="${d.photo}" alt="Foto do desafio"></button>` : ''}
        <button class="love-btn" data-chphoto="${id}">📸 ${d.photo ? 'Trocar a foto' : 'Adicionar foto'}</button>
        <button class="link-btn" data-chundo="${id}">Desfazer</button>`
      : `<button class="love-btn" data-chphoto="${id}">📸 Cumprir com foto</button>
        <button class="ghost-btn" data-chdone="${id}">✓ Cumprir sem foto</button>`}`;
    $('#dlg').hidden = false;
    hydrate($('#dlgCard'));
  }
  function closeDlg() { $('#dlg').hidden = true; $('#dlgCard').innerHTML = ''; }
  function afterChallenge(id, before) {
    closeDlg(); renderDesafios(); renderAlbumIfOpen();
    const now = bingoLines().length;
    const sq = document.querySelector(`.sq[data-ch="${id}"]`);
    burst(sq);
    if (now > before) { toast(now === 1 ? 'BINGO! 💘 Primeira linha completa!' : `BINGO de novo! 💘 (${now})`); setTimeout(() => burst(sq), 350); }
    else toast('Desafio cumprido! 💖');
  }

  // ---------- álbum da viagem ----------
  function renderAlbumIfOpen() { if (view === 'album') renderAlbum(); }
  function renderAlbum() {
    const visits = Object.entries(state.visits).filter(([id]) => byId[id])
      .sort((a, b) => a[1].date.localeCompare(b[1].date));
    const chDone = CHALLENGES.filter(c => state.challenges[c.id]);
    const photos = visits.reduce((n, [, v]) => n + v.photos.length, 0) + chDone.filter(c => state.challenges[c.id].photo).length;
    const empty = !visits.length && !chDone.length;
    $('#viewAlbum').innerHTML = `
      <div class="panel">
        <h2 class="panel-title">Nosso álbum 📸</h2>
        <p class="panel-sub">As lembranças da Bia e do Victor em Campos. Fica guardado só neste celular.</p>
        <div class="summary album-stats">
          <div class="stat"><b>${visits.length}</b><span>lugares</span></div>
          <div class="stat"><b>${photos}</b><span>fotos</span></div>
          <div class="stat"><b>${chDone.length}</b><span>desafios</span></div>
        </div>
        ${empty ? '' : '<button class="love-btn" id="retroBtn">💝 Gerar nossa retrospectiva</button>'}
      </div>
      ${empty ? `<div class="empty"><b>♥</b>Ainda sem lembranças. Quando vocês forem a um lugar, toquem em <b>“Fomos!”</b> na página dele, ou cumpram um desafio do bingo.</div>` : ''}
      <div class="timeline">${visits.map(([id, v], n) => {
        const p = byId[id];
        return `<article class="moment">
          <div class="moment-dot">${n + 1}</div>
          <div class="moment-card">
            <button class="moment-head" data-open="${id}"><b>${p.emoji} ${esc(p.name)}</b><small>${esc(fmtDate(v.date))}</small></button>
            ${v.photos.length ? `<div class="moment-photos">${v.photos.map((ph, i) =>
              `<button class="ph-wrap" data-mzoom="${id}" data-i="${i}"><img data-photo="${ph}" alt=""></button>`).join('')}</div>` : ''}
            ${v.memory && v.memory.trim() ? `<p class="moment-memory">“${esc(v.memory.trim())}”</p>` : ''}
          </div>
        </article>`;
      }).join('')}</div>
      ${chDone.length ? `<h3 class="section-title album-sub">Desafios cumpridos 💘</h3>
        <div class="ch-grid">${chDone.map(c => {
          const d = state.challenges[c.id];
          return `<button class="ch-item" data-ch="${c.id}">${d.photo ? `<img data-photo="${d.photo}" alt="">` : `<span class="ch-emo">${c.emoji}</span>`}<small>${esc(c.text)}</small></button>`;
        }).join('')}</div>` : ''}`;
    hydrate($('#viewAlbum'));
  }

  // retrospectiva: uma imagem para guardar ou mandar
  async function makeRetro() {
    toast('Montando a retrospectiva… 💝');
    const visits = Object.entries(state.visits).filter(([id]) => byId[id]).sort((a, b) => a[1].date.localeCompare(b[1].date));
    const ids = [];
    visits.forEach(([, v]) => { if (v.photos[0]) ids.push(v.photos[0]); });
    CHALLENGES.forEach(c => { const d = state.challenges[c.id]; if (d && d.photo) ids.push(d.photo); });
    visits.forEach(([, v]) => v.photos.slice(1).forEach(x => ids.push(x)));
    const pics = [];
    for (const id of [...new Set(ids)].slice(0, 6)) {
      const b = await getBlob(id); if (!b) continue;
      try { pics.push(await createImageBitmap(b)); } catch (_) {
        const u = URL.createObjectURL(b);
        pics.push(await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; }));
      }
    }
    const imgs = pics.filter(Boolean);
    try { await document.fonts.load('700 100px "Dancing Script"'); } catch (_) {}
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#6d0a26'); grad.addColorStop(.55, '#b0153c'); grad.addColorStop(1, '#e04a6c');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,209,220,.18)'; g.textAlign = 'center';
    [[90, 120, 60], [990, 170, 44], [80, 1250, 50], [1000, 1230, 70], [540, 90, 30]].forEach(([x, y, s]) => { g.font = `${s}px serif`; g.fillText('♥', x, y); });
    g.fillStyle = '#fff'; g.font = '700 112px "Dancing Script", cursive';
    g.fillText('Bia ♥ Victor', W / 2, 175);
    g.font = '600 34px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.88)';
    g.fillText('Campos do Jordão · dezembro de 2026', W / 2, 235);
    const top = 290, bottom = 1150, left = 60, right = W - 60, gap = 16;
    const n = imgs.length;
    const cols = n <= 1 ? 1 : 2, rows = n <= 2 ? 1 : n <= 4 ? 2 : 3;
    const cw = (right - left - gap * (cols - 1)) / cols, ch = (bottom - top - gap * (rows - 1)) / rows;
    if (!n) { g.font = '200px serif'; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillText('💕', W / 2, 800); }
    imgs.forEach((im, i) => {
      let col = i % cols, row = Math.floor(i / cols);
      let w = cw;
      if (n === 3 && i === 2) { col = 0; w = right - left; }
      if (n === 5 && i === 4) { col = 0; w = right - left; }
      const x = left + col * (cw + gap), y = top + row * (ch + gap);
      const iw = im.width || im.naturalWidth, ih = im.height || im.naturalHeight;
      const s = Math.max(w / iw, ch / ih), sw = w / s, sh = ch / s;
      g.save(); g.beginPath();
      if (g.roundRect) g.roundRect(x, y, w, ch, 26); else g.rect(x, y, w, ch);
      g.clip(); g.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, ch); g.restore();
      g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 6; g.beginPath();
      if (g.roundRect) g.roundRect(x, y, w, ch, 26); else g.rect(x, y, w, ch); g.stroke();
    });
    const chDone = CHALLENGES.filter(x => state.challenges[x.id]).length;
    g.fillStyle = '#fff'; g.font = '700 40px Inter, sans-serif';
    g.fillText(`${visits.length} ${visits.length === 1 ? 'lugar' : 'lugares'} · ${chDone} ${chDone === 1 ? 'desafio' : 'desafios'} · ${bingoLines().length} bingo${bingoLines().length === 1 ? '' : 's'}`, W / 2, 1225);
    g.font = '600 30px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.8)';
    g.fillText('nossos dias juntinhos na serra 💕', W / 2, 1280);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .9));
    const url = URL.createObjectURL(blob);
    showViewer([url], 0, {
      label: '💌 Salvar / compartilhar',
      run: async () => {
        const file = new File([blob], 'bia-e-victor-campos.jpg', { type: 'image/jpeg' });
        try {
          if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Bia & Victor em Campos' }); return; }
        } catch (e) { if (e && e.name === 'AbortError') return; }
        const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
      }
    });
  }

  // ---------- compartilhar ----------
  async function share() {
    const ord = id => state.order.indexOf(id);
    const pick = s => PLACES.filter(p => state.status[p.id] === s).sort((a, b) => ord(a.id) - ord(b.id));
    const yes = pick('yes'), maybe = pick('maybe');
    if (!yes.length && !maybe.length) { toast('Escolhe alguns lugares primeiro 😘'); return; }
    let text = '💌 Roteiro da Bia & do Victor em Campos do Jordão\n';
    if (yes.length) text += '\n❤️ Quero ir:\n' + yes.map((p, i) => `${i + 1}. ${p.emoji} ${p.name}${state.notes[p.id] ? ' — ' + state.notes[p.id].trim() : ''}`).join('\n') + '\n';
    if (maybe.length) text += '\n🤔 Talvez:\n' + maybe.map(p => `• ${p.emoji} ${p.name}`).join('\n') + '\n';
    try {
      if (navigator.share) { await navigator.share({ title: 'Bia & Victor em Campos', text }); return; }
      await navigator.clipboard.writeText(text); toast('Lista copiada ✓');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      try { await navigator.clipboard.writeText(text); toast('Lista copiada ✓'); } catch (_) { prompt('Copie sua lista:', text); }
    }
  }

  // ---------- eventos ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a'); if (!t) return;
    if (t.dataset.vote) { e.stopPropagation(); setVote(t.dataset.id, t.dataset.vote, t); return; }
    if (t.dataset.move) { move(t.dataset.id, +t.dataset.move); return; }
    if (t.dataset.open) { if (t.hasAttribute('data-dlgclose')) closeDlg(); open(t.dataset.open); return; }
    if (t.hasAttribute('data-close')) { close(); return; }
    if (t.dataset.zoom != null) { openViewer([...t.parentNode.children].indexOf(t)); return; }
    if (t.dataset.been) { const id = t.dataset.been; state.visits[id] = { date: new Date().toISOString(), memory: '', photos: [] }; save(); burst(t); renderDetail(id, true); renderList(); toast('Que lindo! Agora guardem umas fotos 📸'); return; }
    if (t.dataset.unbeen) { const id = t.dataset.unbeen; if (!confirm('Desmarcar e apagar as fotos e a lembrança deste lugar?')) return; (state.visits[id].photos || []).forEach(delPhoto); delete state.visits[id]; save(); renderDetail(id, true); renderList(); return; }
    if (t.dataset.addphoto) { pickPhotos({ type: 'visit', id: t.dataset.addphoto }); return; }
    if (t.dataset.delshot) { const v = state.visits[t.dataset.place]; if (!v || !confirm('Apagar esta foto?')) return; v.photos = v.photos.filter(x => x !== t.dataset.delshot); delPhoto(t.dataset.delshot); save(); renderDetail(t.dataset.place, true); return; }
    if (t.dataset.mzoom) { const v = state.visits[t.dataset.mzoom]; if (v) zoomPhotos(v.photos, +t.dataset.i); return; }
    if (t.dataset.ch) { openChallenge(t.dataset.ch); return; }
    if (t.dataset.chphoto) { pickPhotos({ type: 'ch', id: t.dataset.chphoto }); return; }
    if (t.dataset.chdone) { const before = bingoLines().length; state.challenges[t.dataset.chdone] = { date: new Date().toISOString(), photo: null }; save(); afterChallenge(t.dataset.chdone, before); return; }
    if (t.dataset.chundo) { const d = state.challenges[t.dataset.chundo]; if (d && d.photo) delPhoto(d.photo); delete state.challenges[t.dataset.chundo]; save(); closeDlg(); renderDesafios(); renderAlbumIfOpen(); return; }
    if (t.dataset.chzoom) { zoomPhotos([t.dataset.chzoom], 0); return; }
    if (t.id === 'retroBtn') { makeRetro(); return; }
    if (t.hasAttribute('data-dlgclose') && !t.dataset.open) { closeDlg(); return; }
    if (t.dataset.filter) { state.filter = t.dataset.filter; save(); renderFilters(); renderList(); window.scrollTo({ top: $('.controls').offsetTop, behavior: 'smooth' }); return; }
  });
  $('#sortSel').addEventListener('change', e => { state.sort = e.target.value; save(); renderList(); });
  $('#shareBtn').addEventListener('click', share);
  $('#viewerClose').addEventListener('click', closeViewer);
  $('#viewerAction').addEventListener('click', () => { if (viewerAction) viewerAction.run(); });
  $('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') closeDlg(); });
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Apagar todas as escolhas, a ordem e as anotações? (O álbum e os desafios continuam.)')) return;
    state = { order: PLACES.map(p => p.id), status: {}, notes: {}, filter: 'all', sort: 'mine', visits: state.visits, challenges: state.challenges };
    save(); renderAll(); toast('Tudo zerado, vamos de novo 💕');
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('#viewer').hidden) closeViewer(); else if (!$('#dlg').hidden) closeDlg(); else if (currentId()) close();
  });
  window.addEventListener('hashchange', route);

  function together() {
    const start = new Date(2026, 11, 3), end = new Date(2026, 11, 6);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const day = 864e5;
    let msg;
    if (today < start) { const n = Math.round((start - today) / day); msg = n === 1 ? 'falta 1 dia pra nossa viagem 💕' : `faltam ${n} dias pra nossa viagem 💕`; }
    else if (today <= end) { const n = Math.round((today - start) / day) + 1; msg = n === 4 ? 'último dia juntinhos na serra 💕' : `dia ${n} de 4 juntinhos na serra 💕`; }
    else msg = 'foi lindo demais 💕';
    $('#together').textContent = msg;
    const f = $('#floaters');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      f.innerHTML = Array.from({ length: 10 }, (_, i) =>
        `<i style="left:${5 + i * 9.5}%;font-size:${12 + (i % 4) * 5}px;animation-delay:${(i * 0.9).toFixed(1)}s;animation-duration:${8 + (i % 3) * 2}s">♥</i>`).join('');
    }
  }

  together();
  renderAll();
  setView(location.hash.startsWith('#/desafios') ? 'desafios' : location.hash.startsWith('#/album') ? 'album' : 'lugares');
  route();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();

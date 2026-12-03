// Nosso roteiro · Campos do Jordão — escolhas salvas só neste aparelho (localStorage)
(() => {
  'use strict';
  const PLACES = window.PLACES;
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
    return { order, status: s.status || {}, notes: s.notes || {}, filter: s.filter || 'all', sort: ['mine', 'region', 'cat'].includes(s.sort) ? s.sort : 'mine' };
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
    sheet.scrollTop = keepScroll ? top : 0;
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
  function route() {
    const id = currentId();
    const sheet = $('#sheet');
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
  function close() { if (history.length > 1 && currentId()) history.back(); else location.hash = ''; }

  // ---------- foto em tela cheia ----------
  function openViewer(i) {
    const track = $('#track');
    const imgs = [...track.querySelectorAll('img')].map(im => im.currentSrc || im.src);
    if (!imgs.length) return;
    const vt = $('#viewerTrack');
    vt.innerHTML = imgs.map(u => `<img src="${esc(u)}" alt="">`).join('');
    $('#viewer').hidden = false;
    requestAnimationFrame(() => { vt.scrollLeft = vt.clientWidth * Math.min(i, imgs.length - 1); });
  }
  function closeViewer() { $('#viewer').hidden = true; $('#viewerTrack').innerHTML = ''; }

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
    if (t.dataset.open) { open(t.dataset.open); return; }
    if (t.hasAttribute('data-close')) { close(); return; }
    if (t.dataset.zoom != null) { openViewer([...t.parentNode.children].indexOf(t)); return; }
    if (t.dataset.filter) { state.filter = t.dataset.filter; save(); renderFilters(); renderList(); window.scrollTo({ top: $('.controls').offsetTop, behavior: 'smooth' }); return; }
  });
  $('#sortSel').addEventListener('change', e => { state.sort = e.target.value; save(); renderList(); });
  $('#shareBtn').addEventListener('click', share);
  $('#viewerClose').addEventListener('click', closeViewer);
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Apagar todas as escolhas, a ordem e as anotações?')) return;
    state = { order: PLACES.map(p => p.id), status: {}, notes: {}, filter: 'all', sort: 'mine' };
    save(); renderAll(); toast('Tudo zerado, vamos de novo 💕');
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('#viewer').hidden) closeViewer(); else if (currentId()) close();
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
  route();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();

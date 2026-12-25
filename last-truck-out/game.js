/* LAST TRUCK OUT: rules and flow. */
(() => {
  const $ = i => document.getElementById(i), W = World, S = W.S, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('lto-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('lto-' + k, JSON.stringify(v)); } catch (e) {} } };
  const GR = 'EDCBAS', shuffle = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = Object.fromEntries(PEOPLE.map(p => [p.id, p])), last = a => a[a.length - 1];
  const SEATS = [[-1.0, -2.85], [1.0, -2.85], [-1.02, -2.22], [1.02, -2.22], [-1.04, -1.62], [1.04, -1.62]];
  const worth = p => p.soul >= 5 ? ['A shining heart', 'var(--gold)'] : p.soul >= 1 ? ['A good heart, with a weight on it', '#ffe6a8'] : p.soul > -6 ? ['A clouded heart', '#c9c1ba'] : p.soul > -11 ? ['A stained heart', '#ff9d8c'] : ['A black heart', '#ff6b6b'];
  let G, waiters = [], skipT = 1;

  const LASTSTOP = STAGES.length - 1, NEND = Object.keys(ENDINGS).length;
  /* fate[id] = saved | deal | arrest | left | unmet */
  const fresh = () => ({ stage: 0, purity: 50, trust: 50, power: 0, proof: 0, cash: 30, hp: 100, fate: {}, black: [], perks: {}, verdict: {}, offers: [], deals: 0, sold: 0, extraSeat: 0, extraEye: 0, extraBar: 0 });
  const ids = (...k) => Object.keys(G.fate).filter(i => k.includes(G.fate[i])), perk = k => G.perks[k] || 0, first = p => p.name.split(' and ')[0], bad = p => p.soul <= -6;
  const wait = ms => new Promise(r => { waiters.push({ t: ms / 1000 / skipT, r }); });
  const toast = (t, c = '') => { const s = document.createElement('span'); s.textContent = t; s.className = c; $('delta').append(s); setTimeout(() => s.remove(), 2400); };
  const purity = (d, why) => { if (!d) return; G.purity = W.clamp(G.purity + d, 0, 100); toast(`${d > 0 ? '+' : ''}${d} purity${why ? ', ' + why : ''}`, d > 0 ? 'g' : 'r'); hud(); };
  const trust = (d, why) => { G.trust = W.clamp(G.trust + d, 0, 100); toast(`${d > 0 ? '+' : ''}${d} Captain's trust${why ? ', ' + why : ''}`, d > 0 ? 'c' : 'r'); hud(); };

  const power = (d, why) => { G.power = W.clamp(G.power + d, 0, 100); toast(`${d > 0 ? '+' : ''}${d} power${why ? ', ' + why : ''}`, 'p'); hud(); };
  const proof = (d, why) => { G.proof = Math.max(0, G.proof + d); toast(`${d > 0 ? '+' : ''}${d} proof${why ? ', ' + why : ''}`, d > 0 ? 'c' : 'r'); hud(); };
  const cash = d => { G.cash = Math.max(0, G.cash + d); toast((d > 0 ? '+$' : '-$') + Math.abs(d), d > 0 ? 'g' : 'r'); hud(); };
  function givePerk(k) { G.perks[k] = perk(k) + 1; toast(PERKS[k].short, 'p'); if (k === 'loot') cash(100); if (k === 'pardon') G.purity = Math.min(100, G.purity + 12); if (k === 'press') trust(10); if (k === 'post') power(5); if (k === 'board') power(5); if (k === 'press') power(3); }

  function hud() { const q = G.q || {}; $('purI').style.left = G.purity + '%'; $('purN').textContent = G.purity;
    const pips = (id, n, m) => $(id).innerHTML = Array.from({ length: Math.max(0, m) }, (_, i) => `<b class="${i < n ? 'on' : ''}"></b>`).join('');
    pips('pSeat', q.used || 0, q.seats || 4); pips('pFire', q.bars || 0, q.maxBars || 0); pips('pEye', q.eyes || 0, q.maxEyes || 0); $('hTrust').textContent = 'Trust ' + G.trust; $('hPow').textContent = 'Power ' + G.power; $('hProof').textContent = 'Proof ' + G.proof; $('hCash').textContent = '$' + G.cash; }

  /* full-screen card; resolves with the data-v of the button pressed */
  const screen = (html, cls = 'dim') => new Promise(res => { const s = $('screen'); $('delta').textContent = ''; s.className = cls; s.innerHTML = '<div>' + html + '</div>'; s.hidden = false; s.scrollTop = 0; const f = s.querySelector('[data-v]'); f && f.focus({ preventScroll: true });
    s.onclick = e => { const b = e.target.closest('[data-v]'); if (!b || b.disabled) return; Sound.start(); Sound.play('tap'); s.onclick = null; s.hidden = true; res(b.dataset.v); }; });
  const clearPeople = () => { S.people.forEach(p => p.dispose()); S.people = []; };
  const setView = on => { const w = innerWidth, h = innerHeight, p = $('panel').getBoundingClientRect(), wide = w > h; S.viewT = !on ? [0, 0] : wide ? [Math.min(w * .24, (w - p.left) / 2), 0] : [0, Math.min(h * .27, p.height / 2 - 34)]; };

  /* ---------- title ---------- */
  async function title() {
    clearPeople(); Sound.mode = 'calm'; W.setEnv('village'); S.front = .55; S.speed = 0; S.sight = 0; $('hud').hidden = $('panel').hidden = $('drive').hidden = true; S.viewT = innerWidth < innerHeight ? [0, innerHeight * .2] : [-innerWidth * .17, 0];
    const cast = ['mira', 'pell', 'vane', 'nadia', 'celeste'].map(i => byId[i]); cast.forEach((p, i) => { const P = W.person(p); P.G.position.set((i - 2) * .92 + (i % 2) * .1, -1.2, -7.4 - Math.abs(i - 2) * .5 * (i % 2 ? 1 : .6)); P.G.rotation.y = (2 - i) * .1; W.scene.add(P.G); S.people.push(P); });
    const save = store.get('run2'), found = store.get('ends', []).filter(k => ENDINGS[k]);
    const v = await screen(`<h1>Last<br>Truck<br>Out</h1><p class="lead">The region is burning. You have a fire truck, four seats, and a gift that shows what people are worth.</p><div class="btns">${save ? `<button class="big" data-v="cont">Continue: ${esc(STAGES[save.stage].name)}</button>` : ''}<button class="${save ? 'ghost' : 'big'}" data-v="new">New run</button><button class="ghost" data-v="ends">Endings ${found.length}/${NEND}</button><a class="ghost" href="../index.html" style="flex:1 1 100%;text-align:center;text-decoration:none">All games</a></div>`, 'low');
    if (v === 'ends') { await screen(`<h2>Endings</h2><div class="end">${Object.entries(ENDINGS).map(([k, e]) => found.includes(k) ? `<div><h3>${e.title}</h3><p>${esc(e.line)}</p></div>` : `<div class="no"><h3>Not found yet</h3></div>`).join('')}</div><div class="btns"><button class="big" data-v="x">Back</button></div>`); return title(); }
    if (v === 'cont') { G = Object.assign(fresh(), save); return run(); }
    G = fresh(); clearPeople(); await intro(); return run();
  }
  async function intro() {
    const c = [['The fire', 'Somebody burned the forest to plant more sawit, and it did not stop. The smoke has crossed three borders. In the next countries, noon is as dark as evening.'],
      ['The truck', 'You are a firefighter. People here do not call the police any more. They call you: for fires, for snakes, for rings stuck on fingers. Tonight they are all calling at once, and Truck Nine is the last truck running.'],
      ['The Sight', 'Years ago you prayed for a gift, and God gave you one. When you open your eyes fully, you see what a person truly is, and the darkest thing they carry. What you do with that is up to you.']];
    for (let i = 0; i < 3; i++) { S.sight = i === 2 ? 1 : 0; const v = await screen(`<h2>${c[i][0]}</h2><p class="lead">${c[i][1]}</p><div class="btns"><button class="big" data-v="n">${i < 2 ? 'Next' : 'I understand'}</button>${i < 2 ? '<button class="ghost" data-v="s">Skip story</button>' : ''}</div>`, 'low'); if (v === 's') break; } S.sight = 0;
    await screen(`<h2>How it works</h2><div class="facts"><div>Every choice uses time. When it runs out, the fire is here.<b>Time</b></div><div>Look into a heart. You cannot look into everyone.<b>Sight</b></div><div>Take someone's deal. You get money and a favour that lasts.<b>Deal</b></div><div>After the Sight, use a secret to get paid.<b>Blackmail</b></div><div>After the Sight, tie up the corrupt for a trial. It costs a seat, and their people will chase you.<b>Prisoner</b></div><div>Tap the fire before it hits the truck.<b>The road</b></div></div><p>Good people often have nothing to give. The corrupt have money, fuel and the keys to the gates. You need some of that to survive.</p><p>Keep at least as many good people aboard as prisoners, or one of them will escape.</p><p>Phone: tap, or swipe right to board and left to leave.<br>Laptop: A leave, D board, S Sight, W ask, B deal, Q blackmail, E prisoner.</p><div class="btns"><button class="big" data-v="n">Start the engine</button></div>`);
  }
  async function run() { while (G.stage <= LASTSTOP) { store.set('run2', { ...G, q: undefined }); const ok = await stage(STAGES[G.stage]); if (!ok) return finish('ash'); G.stage++; } return finish(); }

  /* ---------- one stop ---------- */
  async function stage(st) {
    clearPeople(); W.setEnv(st.env); S.front = .12; S.speed = 0; Sound.mode = 'calm'; setView(0); $('hud').hidden = true;
    const pool = PEOPLE.filter(p => p.st === G.stage), vip = pool.find(p => p.order), rest = shuffle(pool.filter(p => !p.order)), burn = perk('board'), count = Math.min(8, 6 + burn);
    let list = [rest.find(p => p.kind === 'innocent'), ...rest.filter(bad).slice(0, 2)]; list = shuffle([...list, ...rest.filter(p => !list.includes(p)).slice(0, count - list.length)]); list.splice(1 + Math.random() * 4 | 0, 0, vip);
    const back = ECHOES.filter(e => e.st === G.stage && (e.when === 'black' ? G.black.includes(e.id) : e.when === 'left' ? /left|unmet/.test(G.fate[e.id]) : G.fate[e.id] === e.when)).slice(0, 3); let echoBar = 0;
    for (const e of back) { if (e.hp) G.hp = Math.min(100, G.hp + e.hp); if (e.cash) G.cash += e.cash; if (e.proof) G.proof += e.proof; for (const k of ['purity', 'trust', 'power']) if (e[k]) G[k] = W.clamp(G[k] + e[k], 0, 100); if (e.bar) echoBar += e.bar; }
    const bars = Math.max(6, st.bars + G.extraBar + echoBar + Math.min(1, perk('post')) - Math.min(3, burn)), eyes = st.sight + G.extraEye;
    const q = G.q = { seats: st.seats + G.extraSeat, used: 0, bars, maxBars: bars, eyes, maxEyes: eyes, aboard: [], gate: !vip.key || perk('pass') > 0, keyed: !!vip.key }; G.extraEye = G.extraBar = 0; if (burn) G.cash += 50 * burn;
    const line = list.map(p => { const P = W.person(p); P.p = p; W.scene.add(P.G); S.people.push(P); return P; });
    const spot = i => [(i % 2 ? 1 : -1) * (.75 + (i * 37 % 10) / 14), -1.2, -8.6 - i * 1.25]; line.forEach((P, i) => { P.G.position.set(...spot(i)); P.setInk(i < 4); });
    Sound.play('radio');
    const fx = e => [['cash', '$', 1], ['hp', ' truck'], ['proof', ' proof'], ['purity', ' purity'], ['trust', ' trust'], ['power', ' power'], ['bar', ' time']].filter(k => e[k[0]]).map(k => k[2] ? `+$${e.cash}` : `${e[k[0]] > 0 ? '+' : ''}${e[k[0]]}${k[1]}`).join(', ');
    if (back.length || burn) await screen(`<h2>On the way</h2>${back.map(e => `<div class="fate ${e.when === 'left' ? 'lost' : ''}"><p>${esc(e.t)}</p><p class="s">${fx(e)}</p></div>`).join('')}${burn ? `<div class="fate"><p>Your ${burn > 1 ? burn + ' seats' : 'seat'} on the Orvane board paid $${50 * burn}. More land was burned to pay for it. There is less time here, and more people are waiting.</p></div>` : ''}<div class="btns"><button class="big" data-v="n">Keep driving</button></div>`);
    await screen(`<p class="lead">Stop ${G.stage + 1} of ${STAGES.length}. ${st.sub}</p><h2>${st.name}</h2><p class="lead">${list.length} groups are waiting. You have ${q.seats} seats.</p><div class="radio"><b>Fire Chief Reth on the radio</b>${esc(st.brief)}</div><div class="radio"><b>Priority order</b>${esc(st.order)}</div><div class="btns"><button class="big" data-v="go">Open the back door</button></div>`);
    $('hud').hidden = false; hud(); let vipDone = false; const skipVip = why => { vipDone = true; if (perk('post')) toast('Order ignored. Nobody can touch you.', 'p'); else trust(-10, why); };
    const unmet = i => line.slice(i).forEach(P => G.fate[P.p.id] = 'unmet');
    for (let i = 0; i < line.length; i++) {
      if (q.used >= q.seats || q.bars <= 0) { unmet(i); break; }
      const P = line[i], p = P.p; line.slice(i + 1).forEach((o, k) => { o.goal = spot(k); o.setInk(k < 4); });
      await walk(P, [[0, -1.2, -7.4], [0, 0, -4.25]]); P.pose = p.look.acc.includes('baby') || p.look.acc.includes('cat') ? 'hold' : hashPose(p.id);
      const act = await decide(P, p, q, line.length - i - 1); W.AU.k.value = 0; S.sight = 0;
      if (act === 'go') { unmet(i); break; }
      q.bars--; S.front = W.lerp(.95, .12, Math.max(0, q.bars) / q.maxBars);
      if (act === 'no') { G.fate[p.id] = 'left'; Sound.play('leave'); P.pose = 'down'; if (p.kind === 'innocent') purity(-4, 'you left a child or the helpless'); else if (p.soul >= 4) purity(-2, 'you left them'); else if (bad(p) && p.bribe && !G.black.includes(p.id)) purity(1, 'you refused the money'); if (p.order) skipVip('you ignored an order'); P.leaving = 1; walk(P, [[-1.7, -.9, -5.8], [-3.1, -1.2, -10]]); await wait(650); }
      else { q.aboard.push(p.id); Sound.play('board'); if (p.key) q.gate = true;
        if (act === 'arrest') { G.fate[p.id] = 'arrest'; P.tie(); P.pose = 'tied'; proof(p.order ? 2 : 1); if (p.order) { vipDone = true; if (!perk('post')) trust(-6, 'his lawyer has called'); } }
        else if (act === 'deal') { G.fate[p.id] = 'deal'; G.deals++; Sound.play('cash'); cash(p.bribe); if (p.perk) { purity(Math.round(p.soul * .8), 'a deal'); power(3); givePerk(p.perk); } else purity(-6, 'it was all they had'); setTimeout(() => Sound.play('bad'), 350); if (p.order) { vipDone = true; trust(8, 'order obeyed'); } }
        else { G.fate[p.id] = 'saved'; setTimeout(() => Sound.play(p.soul > 0 ? 'good' : 'bad'), 350); purity(p.soul > 0 ? (p.soul >= 6 ? 2 : 1) : Math.round(p.soul * .5)); if (/witness|proof|science/.test(p.flag || '')) proof(2, first(p) + ' has records'); if (p.order) { vipDone = true; trust(8, 'order obeyed'); } }
        await sit(P, q); }
      hud(); if (q.bars <= 0 && i < line.length - 1) { toast('The fire is here. Go!', 'r'); unmet(i + 1); break; }
    }
    if (!vipDone) skipVip('priority passenger left');
    if (q.used >= q.seats) trust(2, 'full truck'); else trust(-4 * (q.seats - q.used), 'empty seats');
    const lost = list.filter(p => G.fate[p.id] === 'unmet' && p.kind === 'innocent').length; if (lost) purity(-lost * 2, 'someone was still waiting');
    $('panel').hidden = true; setView(0); await wait(900);
    const ok = await drive(st, q, line); if (!ok) return false; await camp(st, q); return true;
  }
  const hashPose = id => ['beg', 'stand', 'offer', 'beg', 'stand'][[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 5]; /* the pose is never a clue */
  const walk = (P, pts) => new Promise(r => { P.path = pts; P.done = r; P.walk = 1; });
  async function sit(P, q) { const n = P.p.seats || 1, s = SEATS[q.used] || SEATS[5]; P.walk = 1; await walk(P, [[0, 0, -3.3], [s[0] * .35, 0, s[1]]]); q.used += n; P.walk = 0; P.pose = 'sit'; P.twin && P.p.look.body === 'child' && (P.twin.G.position.set(.1, 0, .42)); P.seatAt = [s[0], .47 - .79 * P.scale, s[1], s[0] < 0 ? 1.12 : -1.12]; await wait(420); }

  function decide(P, p, q, rest) { return new Promise(res => {
    let seen = false, asked = false, showAsk = false, open = true; const n = p.seats || 1, fits = q.used + n <= q.seats, evil = bad(p), squeeze = evil ? Math.round((p.bribe || 50) * .08) * 10 : 30; q.dragOK = true; $('opts').hidden = true; $('sub').hidden = $('act').hidden = false;
    const secretOK = () => seen && p.kind !== 'innocent' && !G.black.includes(p.id);
    const draw = () => { const dim = G.purity < 35, t = $('tag'), w = worth(p); const heads = (p.order ? '<span class="order">Priority order</span>' : '') + (p.key && !q.gate ? '<span class="need">Has the gate key</span>' : '') + (n > 1 ? `<span class="need">Needs ${n} seats</span>` : ''); t.className = seen && !showAsk ? (dim ? 'seen dimmed' : 'seen') : '';
      const offer = p.bribe ? `<p class="offer">Offers $${p.bribe}${p.perk ? ' and ' + PERKS[p.perk].name : ''}.</p>` : '';
      t.innerHTML = heads + `<h2>${esc(p.name)}</h2><p class="job">${p.age} years old. Says: ${esc(p.job)}</p>` + (seen && !showAsk ? dim ? `<p class="worth">You cannot read hearts any more. You can read prices.</p><p class="sec">${p.kind === 'innocent' ? 'Nothing to sell.' : `Would pay $${squeeze} to keep this quiet: ${esc(p.secret)}`}</p>` : `<div class="gr">${['Heart', 'Skill', 'Honesty', 'Future'].map((g, i) => `<div><b class="${GR[p.grades[i]]}">${GR[p.grades[i]]}</b>${g}</div>`).join('')}</div><p class="worth" style="color:${w[1]}">${w[0]}</p><p class="sec">${esc(p.secret)}</p>` : `<p class="say">“${esc(showAsk ? p.ask : p.plea)}”</p>`) + offer;
      $('ask').hidden = seen; $('ask').disabled = asked || q.bars <= 1; $('ask').textContent = asked ? 'Already asked' : 'Ask (uses 1 time)'; $('eye').disabled = seen || q.eyes <= 0; $('yes').disabled = !fits; $('yesS').textContent = fits ? 'uses 1 time' : `Needs ${n} seats`;
      $('bribe').hidden = !p.bribe; $('bribe').disabled = !fits; $('bribe').textContent = p.perk ? 'Make the deal' : `Take their $${p.bribe}`;
      $('black').hidden = !secretOK(); $('black').textContent = `Blackmail: $${squeeze}`; $('tie').hidden = !(seen && evil); $('tie').disabled = !fits; $('go').hidden = seen || q.used === 0; $('go').textContent = `Drive off (${rest + 1} left)`; hud(); requestAnimationFrame(() => setView(1)); };
    $('panel').hidden = false; $('tag').style.animation = 'none'; void $('tag').offsetWidth; $('tag').style.animation = ''; draw();
    const end = v => { if (!open) return; open = false; q.dragOK = false; onKey = onSwipe = null; if (v !== 'go') { stamp({ no: 'Left', yes: 'Boarded', deal: 'Deal', arrest: 'Prisoner' }[v], v === 'no' ? '#4a3a34' : v === 'deal' ? '#2e5a35' : v === 'arrest' ? '#0b3a3d' : '#c13a12'); } setTimeout(() => { $('panel').hidden = true; res(v); }, v === 'go' ? 0 : 520 / skipT); };
    const ask = () => { if (!open || seen || $('ask').disabled) return; asked = showAsk = true; q.bars--; S.front = W.lerp(.95, .12, q.bars / q.maxBars); Sound.play('ask'); draw(); };
    const look = () => { if (!open || $('eye').disabled) return; seen = true; showAsk = false; q.eyes--; S.sight = 1; W.setAura(P, G.purity < 35 ? 0 : p.soul / 15); Sound.play('sight'); if (G.purity >= 35) setTimeout(() => Sound.play(p.soul > 0 ? 'good' : 'bad'), 520); draw(); };
    const black = () => { if (!open || !secretOK()) return; G.black.push(p.id); Sound.play('cash'); cash(squeeze); purity(evil ? -4 : -8, 'blackmail'); power(2); if (p.key && !q.gate) { q.gate = true; toast('You got the gate key', 'c'); } P.pose = 'down'; draw(); };
    const tie = () => { if (open && seen && evil && fits) end('arrest'); }, deal = () => { if (p.bribe && fits) end('deal'); }, yes = () => { if (fits) end('yes'); }, no = () => end('no');
    $('ask').onclick = ask; $('eye').onclick = look; $('no').onclick = no; $('yes').onclick = yes; $('bribe').onclick = deal; $('go').onclick = () => end('go'); $('black').onclick = black; $('tie').onclick = tie;
    onKey = k => ({ a: no, arrowleft: no, d: yes, arrowright: yes, s: look, w: ask, b: deal, q: black, e: tie }[k] || (() => {}))(); onSwipe = d => d > 0 ? yes() : no();
  }); }
  const stamp = (t, c) => { const s = document.createElement('div'); s.className = 'stamp'; s.textContent = t; s.style.color = c; $('tag').append(s); Sound.play('stamp'); };
  let onKey = null, onSwipe = null, onTap = null;

  /* ---------- the road ---------- */
  const has = (q, s) => q.aboard.some(i => byId[i].skill === s && G.fate[i] !== 'arrest');
  function drive(st, q, line, tries = 0) { const cash0 = G.cash; return new Promise(res => {
    const lvl = Math.min(3.4, G.stage * .5) + Math.min(1, perk('board') * .35) + (q.gate ? 0 : .8) + q.aboard.reduce((n, i) => n + (G.fate[i] === 'arrest' ? byId[i].order ? .7 : .4 : 0), 0), guns = Math.min(2, perk('crew')); let gun = 3;
    const D = { t: 0, len: 25 + G.stage * 1.5 + (q.gate ? 0 : 9), next: 1.6, water: 100, kills: 0, over: false }; const fire = has(q, 'fire'), slowF = has(q, 'driver') ? 1.28 : 1, ease = 1 + Math.min(4, tries) * .15; for (const P of line) if (!q.aboard.includes(P.p.id)) { P.behind = 1; }
    S.speed = 15; S.front = .7; Sound.mode = 'drive'; $('drive').hidden = false; const hint = (t, ms = 1900) => { $('hint').textContent = t; clearTimeout(hint.t); hint.t = setTimeout(() => $('hint').textContent = '', ms); };
    const who = s => first(byId[q.aboard.find(i => byId[i].skill === s && G.fate[i] !== 'arrest')]);
    hint(!q.gate ? 'The gate is locked. You take the burning service road!' : q.aboard.some(i => G.fate[i] === 'arrest' && byId[i].order) ? 'His people are chasing you. Tap the fire!' : fire ? who('fire') + ' is on the hose. Tap the fire!' : has(q, 'driver') ? who('driver') + ' knows the road. Tap the fire!' : 'Tap the fire before it hits the truck!', 2800);
    const rad = Math.max(54, Math.min(innerWidth, innerHeight) * .13) * (fire ? 1.6 : 1);
    onTap = (x, y) => { if (D.over) return; if (D.water < 6) { Sound.play('dry'); hint('Water is empty. Wait a moment.', 700); return; } D.water -= fire ? 3 : 6; Sound.play('water'); W.shoot(x, y, rad); };
    S.onKill = f => { Sound.play('douse'); if (f.type === 'crate') { G.cash += 15; Sound.play('cash'); toast('+$15 relief crate', 'g'); hud(); } else D.kills++; };
    S.onHit = f => { if (D.over || f.type === 'crate') return; G.hp = Math.max(0, G.hp - (f.type === 'log' ? 12 : 8)); Sound.play('hit'); $('flash').animate([{ opacity: .5 }, { opacity: 0 }], 380); if (G.hp <= 0) stop(false); };
    const stop = ok => { D.over = true; tickD = null; onTap = null; W.clearFly(); S.onKill = S.onHit = null; hint(ok ? 'You are through.' : ''); setTimeout(async () => { $('drive').hidden = true; S.speed = 0; Sound.mode = 'calm';
        if (ok) return res(true); const v = await screen(`<h2>The engine is on fire</h2><p class="lead">Truck Nine has stopped. The people in the back are looking at you.</p><div class="btns"><button class="big" data-v="r">Try this road again</button><button class="ghost" data-v="e">Carry them on foot</button></div>`); if (v === 'r') { G.hp = 65; G.cash = cash0; res(await drive(st, q, line, tries + 1)); } else res(false); }, (ok ? 1500 : 700) / skipT); };
    tickD = dt => { D.t += dt; D.water = Math.min(100, D.water + dt * 21); D.next -= dt; const pr = D.t / D.len; if (guns && (gun -= dt) < 0) { gun = W.autoDouse() ? 4.2 / guns : .3; }
      if (D.next <= 0 && D.t < D.len - 2.4) { const r = Math.random(), type = r < .1 ? 'crate' : r < .24 + lvl * .05 ? 'log' : 'ember'; W.launch(type, (type === 'crate' ? 3.6 : W.rnd(2.5, 3.2) - lvl * .14) * slowF * ease); if (lvl > .3 && Math.random() < .13 * lvl) W.launch('ember', 3.1 * slowF * ease); D.next = W.lerp(1.35, .82, pr) - lvl * .07; D.next *= ease; }
      $('bRoad').style.width = Math.min(100, pr * 100) + '%'; $('bHp').style.width = G.hp + '%'; $('bWater').style.width = D.water + '%'; if (D.t >= D.len) stop(true); };
    window.LTO.D = D;
  }); }
  let tickD = null;

  /* ---------- relief camp ---------- */
  async function camp(st, q) {
    const rep = [], A = q.aboard.map(i => byId[i]), pay = q.used * 5; G.cash += pay; rep.push([`Relief pay for ${q.used} seats filled`, '+$' + pay, 0]);
    for (const p of A) { const n = esc(first(p)), f = G.fate[p.id]; if (f === 'arrest') { rep.push([`${n} is tied to the bench and wants a phone`, 'prisoner', 0]); continue; } if (f === 'deal' && p.perk) { rep.push([`${n} shook your hand and meant it`, PERKS[p.perk].short, 0]); continue; }
      if (p.skill === 'doctor') { G.trust = Math.min(100, G.trust + 4); rep.push([`${n} treated the burned on the way`, '+4 trust', 0]); }
      if (p.skill === 'mech') { G.hp = Math.min(100, G.hp + 25); rep.push([`${n} repaired the engine`, '+25 truck', 0]); }
      if (p.skill === 'fire') rep.push([`${n} worked your hose`, 'wider spray', 0]); if (p.skill === 'driver') rep.push([`${n} showed you a calmer road`, 'slower fire', 0]);
      if (p.skill === 'thief') { const c = Math.min(G.cash, 25); G.cash -= c; rep.push([`${n} went through the bags in the dark`, '-$' + c, 1]); } if (p.skill === 'sabotage') { G.hp = Math.max(10, G.hp - 25); rep.push([`${n} dropped a lit match near the fuel`, '-25 truck', 1]); } }
    const pris = A.filter(p => G.fate[p.id] === 'arrest'), good = A.filter(p => p.soul > 0).length; if (pris.length > good) { const x = last(pris); G.fate[x.id] = 'fled'; G.proof = Math.max(0, G.proof - 1); rep.push([`${esc(first(x))} escaped. Too few good people were watching`, '-1 proof', 1]); }
    if (!A.length) rep.push(['The benches were empty. Nobody spoke.', '', 1]); clearPeople();
    if (G.stage === LASTSTOP) { hud(); await screen(`<h2>The bridge falls</h2><p class="lead">You feel it more than you hear it. Behind you, the road ends now.</p>${facts(rep)}<div class="btns"><button class="big" data-v="n">Step down from the truck</button></div>`); return; }
    const fuel = G.trust < 20 ? 40 : 25; if (G.cash >= fuel) { G.cash -= fuel; rep.push([fuel > 25 ? 'Fuel. Head office no longer pays for yours' : 'Fuel for the next road', '-$' + fuel, 1]); } else { G.hp = Math.max(20, G.hp - 18); rep.push(['No money for fuel. You drained a burned car, and the engine hates it', '-18 truck', 1]); } hud();
    for (;;) { const items = [['fix', 'Repair the truck', `Truck is at ${G.hp}%. Restores 35%.`, 30, G.hp < 100], ['eye', 'Night of rest', 'Two more uses of the Sight at the next stop.', 45, G.extraEye < 2], ['bar', 'Wet canvas', 'Two more time at the next stop.', 45, G.extraBar < 2], ['seat', 'Weld an extra bench', 'One more seat, for the rest of the run.', 120, G.extraSeat < 2], ['give', 'Feed the camp', 'Food for the people you brought. +3 purity.', 60, G.purity < 100], ...(G.power >= 10 ? [['buy', 'Buy influence', 'A dinner, a donation, a new roof for a judge. +10 power, -2 purity.', 250, G.power < 100]] : [])];
      const v = await screen(`<h2>Relief camp</h2><p class="lead">${esc(st.name)} is behind you. You have $${G.cash}.</p>${facts(rep)}<div class="shop">${items.map(i => `<button data-v="${i[0]}" ${i[4] && G.cash >= i[3] ? '' : 'disabled'}>${i[1]}<small>${i[2]}</small><b>$${i[3]}</b></button>`).join('')}</div><div class="btns"><button class="big" data-v="n">Go on</button></div>`);
      if (v === 'n') break; const it = items.find(i => i[0] === v); G.cash -= it[3]; Sound.play('cash'); if (v === 'fix') G.hp = Math.min(100, G.hp + 35); if (v === 'eye') G.extraEye = 2; if (v === 'bar') G.extraBar = 2; if (v === 'seat') G.extraSeat++; if (v === 'buy') { power(10); purity(-2); } if (v === 'give') purity(3, 'you fed the camp'); hud(); }
    await sideCall(); await visitor();
  }
  const facts = r => `<div class="facts">${r.map(x => `<div>${x[0]}<b class="${x[2] ? 'r' : ''}">${x[1]}</b></div>`).join('')}</div>`;
  const say = (h, t, b = 'Go on') => screen(`<h2>${h}</h2><p class="lead">${esc(t)}</p><div class="btns"><button class="big" data-v="n">${b}</button></div>`);
  async function sideCall() { const c = CALLS[G.stage % CALLS.length]; Sound.play('radio');
    const v = await screen(`<h2>Emergency call</h2><div class="radio"><b>Radio</b>${esc(c.t)}</div><div class="shop"><button data-v="yes">Go and help<small>One less time at the next stop. +3 purity, +5 trust.</small></button><button data-v="pay">Go, but charge for it<small>One less time at the next stop. +$30, -2 purity.</small></button><button data-v="no">Keep driving<small>You need the time.</small></button></div>`);
    if (v === 'yes') { G.extraBar--; G.purity = Math.min(100, G.purity + 3); G.trust = Math.min(100, G.trust + 5); } if (v === 'pay') { G.extraBar--; G.cash += 30; G.purity = Math.max(0, G.purity - 2); } hud(); await say(v === 'no' ? 'You drive on' : 'Job done', c[v]); }
  /* the powerful come to you when you are dirty enough; the prosecutor comes when you are not */
  async function visitor() { const once = k => !G.offers.includes(k) && G.offers.push(k), offer = async (h, who, t, yes, no, take) => { const v = await screen(`<h2>${h}</h2><div class="radio"><b>${who}</b>${esc(t)}</div><div class="shop"><button data-v="y">${yes[0]}<small>${yes[1]}</small></button><button data-v="n">${no[0]}<small>${no[1]}</small></button></div>`); if (v === 'y') take(); else { G.purity = Math.min(100, G.purity + 4); } hud(); };
    if (G.purity < 45 && G.power >= 75 && G.stage >= 4 && once('run')) return offer('A quiet dinner', 'Party adviser', 'People trust firefighters. Nobody trusts us. You see where I am going with this. There will be an election after the smoke clears, and we have already printed your face.', ['Agree to run', '+$200, +15 power, -8 purity'], ['Leave the dinner', '+4 purity'], () => { G.cash += 200; G.power = Math.min(100, G.power + 15); G.purity = Math.max(0, G.purity - 8); G.run = 1; });
    if (G.purity < 45 && G.power >= 45 && once('post')) return offer('A letter with a gold edge', 'Office of the Governor', 'We would like you to be Head of Disaster Funds. The fund is large, and nobody has ever asked where it goes. You would keep the truck, of course. It looks good in pictures.', ['Take the position', 'Official position, +$80, -5 purity'], ['Use the letter to light the stove', '+4 purity'], () => { G.cash += 80; G.purity = Math.max(0, G.purity - 5); givePerk('post'); });
    if (G.purity < 45 && G.power >= 25 && once('chair')) return offer('A man in clean shoes', 'Orvane Sawit Corporation', 'The board has an empty chair. It is a very comfortable chair. All you have to do is sit in it, twice a year, and not look out of the window during the dry season.', ['Sit down', 'Sawit board seat, $50 at every stop. More land burns.'], ['Stay standing', '+4 purity'], () => givePerk('board'));
    if (G.proof >= 4 && G.purity >= 45 && once('dara')) { await say('A woman with too many files', 'Dara Wint, public prosecutor. "I have tried to charge these people four times. Each time the witness got sick, or rich. Bring me at least twelve pieces of proof and four of them alive, and I will give you a courtroom."', 'Shake her hand'); }
  }

  /* ---------- finales ---------- */
  const route = () => G.purity < 40 && G.power >= 40 ? 'villain' : G.proof >= 12 && ids('arrest').length >= 4 && G.purity >= 45 ? 'trial' : G.proof >= 2 || G.deals ? 'witness' : 'none';
  const seatsOf = a => a.reduce((n, i) => n + (byId[i].seats || 1), 0);
  /* a choice made inside the 3D scene */
  const pick = (html, btns, cls = '') => new Promise(res => { const o = $('opts'); $('sub').hidden = $('act').hidden = true; o.hidden = false; $('tag').className = cls; $('tag').innerHTML = html; o.innerHTML = btns.map(b => `<button class="${b[2] || 'ghost'}" data-o="${b[0]}">${b[1]}</button>`).join(''); $('panel').hidden = false; requestAnimationFrame(() => setView(1)); o.onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; o.onclick = null; Sound.start(); res(b.dataset.o); }; });
  const actor = async (p, z = -13) => { const P = W.person(p); P.p = p; P.G.position.set(0, 0, z); W.scene.add(P.G); S.people.push(P); return P; };
  const exit = async P => { $('panel').hidden = true; await walk(P, [[2.2, 0, -5.4], [6.6, 0, -6.4]]); S.people = S.people.filter(q => q !== P); P.dispose(); };
  const cheer = async (ms = 1300) => { S.cheer = 1; Sound.play('cheer'); await wait(ms); S.cheer = 0; };
  function enterHall(k) { clearPeople(); W.setEnv(k); S.front = .1; S.speed = 0; S.sight = 0; G.q = null; $('hud').hidden = true; }

  async function trial() { enterHall('court');
    const D = ids('arrest').map(i => byId[i]).sort((a, b) => (b.order || 0) - (a.order || 0) || b.bribe - a.bribe).slice(0, 6); G.fund = 0;
    await screen(`<p class="lead">Act three</p><h2>The trial</h2><p class="lead">There are ${G.proof} pieces of proof on the table. The room is full. People brought their children, so they can say later that they saw it.</p><p>The prosecutor asks for you by name. Nobody knows these people better than you do. The court will follow your word.</p><div class="btns"><button class="big" data-v="n">Take your seat</button></div>`, 'low');
    const off = ['My client is a respected man.', 'My client feels suddenly unwell.', 'My client has always loved nature.', 'My client would like to go home now.', 'My client does not remember that decade.', 'My client was only following a vision.'];
    for (let i = 0; i < D.length; i++) { const p = D[i], P = await actor(p); P.tie(); P.pose = 'tied'; await walk(P, [[0, 0, -4.25]]); P.pose = 'tied'; const deal = 100 + (p.bribe || 50);
      const v = await pick(`<h2>${esc(p.name)}</h2><p class="job">${esc(p.job)}. Case ${i + 1} of ${D.length}</p><p class="sec"><b>The proof:</b> ${esc(p.secret)}</p><p class="say">The lawyer: “${off[i]}” He slides an envelope towards you.</p>`, [['jail', 'Prison', 'big'], ['pay', 'Pay it all back', 'big'], ['land', 'Replant the land by hand', 'big'], ['sell', `Take $${deal} and forget it`, 'ghost']]);
      G.verdict[p.id] = v; stamp(v === 'sell' ? 'Dismissed' : 'Guilty', v === 'sell' ? '#4a3a34' : '#c13a12'); P.pose = 'down'; if (v === 'sell') { G.sold++; G.cash += deal; G.purity = Math.max(0, G.purity - 15); Sound.play('bad'); await wait(1300); } else { if (v === 'pay') G.fund += (p.bribe || 50) * 12; await cheer(); } await exit(P); }
    return G.sold ? 'price' : G.purity >= 75 && G.trust >= 30 && G.proof >= 16 ? 'noble' : 'reckoning'; }

  async function gala() { enterHall('gala'); const k = G.run || G.power >= 95 && perk('post') ? 'governor' : perk('board') >= 2 ? 'chairman' : ids('deal').filter(i => byId[i].kind === 'crook').length > ids('deal').filter(i => byId[i].kind === 'official').length ? 'criminal' : 'official';
    const what = { governor: 'your inauguration', chairman: 'your first dinner as chairman', criminal: 'the opening of your hotel', official: 'your promotion party' }[k];
    await screen(`<p class="lead">Act three</p><h2>The party</h2><p class="lead">The smoke is gone from the capital. Tonight is ${what}. Everyone you saved has come to thank you, and nobody has asked where your money came from.</p><div class="btns"><button class="big" data-v="n">Walk in</button></div>`, 'low'); await cheer(900);
    const rich = shuffle(ids('deal').filter(i => bad(byId[i]))).sort((a, b) => (byId[b].order || 0) - (byId[a].order || 0)).slice(0, 3).map(i => byId[i]), poor = shuffle(ids('left', 'unmet').filter(i => /innocent|hero/.test(byId[i].kind))).slice(0, 2).map(i => byId[i]);
    const toast2 = ['“To the only honest price in this country!”', '“I told them, that one understands how things work.”', '“They wanted an investigation. I said, let him lead it. How we laughed.”'];
    for (let i = 0; i < 3; i++) { const p = rich[i]; if (p) { const P = await actor(p); await walk(P, [[0, 0, -4.25]]); P.pose = 'offer'; await pick(`<h2>${esc(p.name)}</h2><p class="job">${esc(p.job)}</p><p class="say">${toast2[i]}</p><p class="offer">Gave you $${p.bribe} and ${PERKS[p.perk].name}.</p>`, [['a', 'Raise your glass', 'big'], ['b', 'Shake hands and smile for the photo', 'big']]); await cheer(900); await exit(P); }
      const g = poor[i]; if (g) { const P = await actor(g); P.pose = 'stand'; await walk(P, [[0, 0, -4.25]]); S.sight = 1; W.setAura(P, .7); S.auraOn = 1; Sound.play('sight'); await pick(`<h2>${esc(g.name)}</h2><p class="job">Not on the guest list</p><p class="say">No one else can see ${g.look.acc.includes('twin') ? 'them' : 'this person'}. You thought the Sight was gone.</p><p class="sec">${esc(g.left)}</p>`, [['a', 'Look away', 'ghost'], ['b', 'Say sorry, quietly', 'ghost']], 'seen'); S.sight = 0; S.auraOn = 0; await exit(P); } }
    return k; }

  async function witness() { enterHall('court');
    await screen(`<p class="lead">Act three</p><h2>The hearing</h2><p class="lead">There is a hearing about the fire. It is a small one, on a Friday afternoon. You are the only witness.</p><div class="btns"><button class="big" data-v="n">Go in</button></div>`, 'low');
    const P = await actor({ id: 'dara', look: { body: 'adult', skin: 2, hair: 'bun', hc: '#2a1c18', top: '#23232b', pants: '#23232b', acc: ['glasses', 'papers'] } }); await walk(P, [[0, 0, -4.25]]); P.pose = 'hold'; const pay = 150 + G.power * 3;
    const v = await pick(`<h2>Dara Wint</h2><p class="job">Public prosecutor</p><p class="say">“You were there. You saw them, and you know what they are. You also know what you took. Will you say it, here, with your name on it?”</p><p class="offer">Under your chair there is an envelope with $${pay}.</p>`, [['tell', 'Tell everything', 'big'], ['quiet', 'Say you were only driving', 'ghost'], ['sell', 'Say you do not remember, and keep the envelope', 'ghost']]);
    stamp(v === 'tell' ? 'On record' : 'No comment', v === 'tell' ? '#c13a12' : '#4a3a34'); P.pose = v === 'tell' ? 'stand' : 'down'; if (v === 'tell') await cheer(); else await wait(1200); $('panel').hidden = true; if (v === 'sell') { G.cash += pay; G.purity = Math.max(0, G.purity - 15); return 'paid'; } if (v === 'tell') { G.purity = Math.min(100, G.purity + 5); return G.purity >= 40 ? 'witness' : 'seer'; } return plain(); }

  const plain = () => G.purity >= 75 ? 'saint' : G.purity >= 60 ? 'hero' : G.purity < 40 ? 'small' : G.trust >= 60 ? 'soldier' : 'seer';
  async function finish(force) {
    let k = force; if (!k) { if (seatsOf(ids('saved', 'deal', 'arrest')) < 15) k = 'empty'; else { const r = route(); k = r === 'villain' ? await gala() : r === 'trial' ? await trial() : r === 'witness' ? await witness() : plain(); } }
    const E = ENDINGS[k], ends = store.get('ends', []); if (!ends.includes(k)) store.set('ends', [...ends, k]); store.set('run2', null); $('hud').hidden = $('panel').hidden = true; clearPeople(); S.front = k === 'ash' ? 1 : .1; S.sight = 0;
    const rich = /governor|chairman|criminal|official/.test(k), court = /noble|reckoning|price/.test(k); Sound.play(/noble|saint|hero|reckoning|witness/.test(k) ? 'good' : 'bad'); G.end = k;
    const F = i => G.fate[i], ex = [];
    if (court) { if (G.fund) ex.push(`The court took back $${G.fund} million. It is being paid to the villages, one signature at a time.`); ex.push(k === 'price' ? 'The ones who paid you went home through the back door.' : 'Orvane Sawit no longer exists. In the first rains, the villages planted rice on it.'); }
    else if (rich) ex.push('Nobody was ever charged. The report calls it a dry season. Next year is expected to be dry as well.');
    else if (k !== 'ash') ex.push(G.proof >= 4 ? 'There is a box of proof with your name on it in a public office. One day somebody may open it.' : 'No one was ever charged for the fire. The report calls it a dry season.');
    if (F('juno') === 'saved' && F('ezra') === 'saved') ex.push('At the camp, a girl with a cat ran at a bus driver so hard that they both fell over.'); if (F('pell') === 'saved' && F('hugo') === 'saved') ex.push('Hugo Ansa found his daughter at the camp. He told her that her hose was folded wrong. Then he could not say anything else.');
    const own = Object.entries(G.perks).filter(([i]) => /board|post|crew/.test(i)).map(([i, n]) => `<div>${PERKS[i].short}<b>${n > 1 ? n : 'Yours'}</b></div>`).join('');
    await screen(`<p class="lead">Your ending</p><h2 style="font-size:clamp(46px,13vw,76px)">${E.title}</h2><h3>${esc(E.line)}</h3><p class="lead">${esc(E.text)}</p>${ex.map(t => `<p>${esc(t)}</p>`).join('')}<div class="facts"><div>People given a seat<b>${seatsOf(ids('saved', 'deal'))}</b></div><div>People who did not get one<b class="r">${seatsOf(ids('left', 'unmet'))}</b></div><div>Purity<b>${G.purity}</b></div><div>Power<b>${G.power}</b></div><div>Money<b>$${G.cash}</b></div>${own}</div><div class="btns"><button class="big" data-v="n">${rich ? 'See who paid for it' : 'What became of them'}</button></div>`);
    const V = { jail: 'In prison. The cell has a small window, and the view is of trees.', pay: 'Paid back every cent. Takes the bus now, and complains about it.', land: 'Plants trees by hand, six days a week, on the land that was burned.', sell: 'Went home early. You know why.' };
    const card = i => { const p = byId[i], f = F(i), lost = /left|unmet/.test(f); const t = lost ? p.left : f === 'fled' ? 'Escaped from your truck, and was never found. Someone with the same smile now sells boats.' : f === 'arrest' ? court ? V[G.verdict[i]] || 'Waiting for the next trial. There is a list, and it is long.' : rich ? 'You signed the release yourself. You had lunch together.' : 'Held for three days. Released, for lack of proof.' : k === 'ash' ? 'Walked out of the smoke behind you.' : p.saved;
      return `<div class="fate ${lost ? 'lost' : ''}"><h3>${esc(p.name)}<span>${{ saved: 'Saved', deal: 'Deal', arrest: 'Prisoner', fled: 'Escaped', left: 'Left', unmet: 'Never reached you' }[f]}</span></h3><p>${esc(t)}</p><p class="s">Secret: ${esc(p.secret)}</p></div>`; };
    const order = rich ? [ids('left', 'unmet'), ids('deal', 'arrest', 'fled', 'saved')] : [ids('arrest'), ids('saved', 'deal', 'fled'), ids('left', 'unmet')];
    await screen(`<h2>${rich ? 'Who paid for it' : 'What became of them'}</h2>${order.flat().map(card).join('')}<div class="btns"><button class="big" data-v="n">Back to the title</button></div>`);
    title();
  }

  /* ---------- input ---------- */
  let down = null; const cv = $('gl');
  cv.addEventListener('pointerdown', e => { Sound.start(); down = [e.clientX, e.clientY]; if (onTap) onTap(e.clientX, e.clientY); });
  addEventListener('pointerup', e => { if (down && !$('panel').hidden && onSwipe && G.q && G.q.dragOK) { const dx = e.clientX - down[0], dy = e.clientY - down[1]; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) onSwipe(dx); } down = null; });
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (k === 'm') return mute(); if (onKey && !$('panel').hidden) { onKey(k); } });
  const mute = () => { const on = Sound.toggle(); $('mute').textContent = on ? 'Sound' : 'Muted'; }; $('mute').onclick = mute; $('mute').textContent = Sound.on ? 'Sound' : 'Muted';
  document.addEventListener('visibilitychange', () => Sound.hush(document.hidden)); document.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('resize', () => setView(!$('panel').hidden));

  /* ---------- loop ---------- */
  S.viewT = [0, 0];
  function move(dt) {
    for (const P of S.people) { const g = P.G;
      if (P.path) { const t = P.path[0], dx = t[0] - g.position.x, dy = t[1] - g.position.y, dz = t[2] - g.position.z, d = Math.hypot(dx, dz), v = (P.leaving ? 1.3 : 3.1) * dt; const ry = Math.atan2(dx, dz); let da = ry - g.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); g.rotation.y += da * Math.min(1, dt * 8);
        if (d <= v) { g.position.set(...t); P.path.shift(); if (!P.path.length) { P.path = null; P.walk = 0; P.done && P.done(); } } else { g.position.x += dx / d * v; g.position.z += dz / d * v; g.position.y += dy * v / d; } }
      else if (P.seatAt) { const k = 1 - Math.exp(-dt * 8), s = P.seatAt; g.position.x = W.lerp(g.position.x, s[0], k); g.position.y = W.lerp(g.position.y, s[1], k) + (tickD ? Math.sin(W.time * 13 + P.ph) * .003 : 0); g.position.z = W.lerp(g.position.z, s[2], k); g.rotation.y = W.lerp(g.rotation.y, s[3], k); }
      else if (P.goal && !P.leaving) { const k = 1 - Math.exp(-dt * 1.6), x = P.goal[0] - g.position.x, z = P.goal[2] - g.position.z; g.position.x += x * k; g.position.z += z * k; P.walk = Math.min(1, Math.hypot(x, z) * 2); if (P.walk < .1) P.goal = null, P.walk = 0; g.rotation.y = W.lerp(g.rotation.y, 0, k); }
      else if (!P.leaving) g.rotation.y = W.lerp(g.rotation.y, 0, dt * 6);
      if (P.behind) { g.position.z -= 13 * dt; g.visible = g.position.z > -70; if (g.position.z < -7) g.position.y = -1.2; } }
    W.AU.k.value = W.lerp(W.AU.k.value, S.sight && G && (G.q || S.auraOn) && !$('panel').hidden ? 1 : 0, Math.min(1, dt * 5));
    S.view[0] = W.lerp(S.view[0], S.viewT[0], Math.min(1, dt * 5)); S.view[1] = W.lerp(S.view[1], S.viewT[1], Math.min(1, dt * 5));
  }
  function frame(dt) { const d = dt * skipT; waiters = waiters.filter(w => (w.t -= dt) > 0 || (w.r(), false)); move(d); tickD && tickD(d); W.step(d); Sound.level(S.front, tickD ? 1 : 0); }
  let lt = 0, stopLoop = false; function loop(t) { if (stopLoop) return; requestAnimationFrame(loop); const ms = t - lt; lt = t; if (ms < 200) W.adapt(ms); frame(Math.min(.05, ms / 1000 || .016)); }
  window.LTO = { frame, get G() { return G; }, set speed(v) { skipT = v; }, get tap() { return onTap; }, stop() { stopLoop = true; }, W, route, trial, gala, witness, finish, fresh, set G(v) { G = v; }, title };
  title(); requestAnimationFrame(loop);
})();

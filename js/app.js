{
const $ = (s, r = document) => r.querySelector(s), view = $('#view'), pop = $('#pop');
const LET = 'ABCD', DAY = 864e5, pc = x => Math.round(x * 100);
const day = (t = Date.now()) => { const d = new Date(t); return Math.floor((t - d.getTimezoneOffset() * 6e4) / DAY); };
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SPK = '<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';

/* ---------- content ---------- */
const two = s => { const i = s.indexOf(' // '); return i < 0 ? [s, ''] : [s.slice(0, i).trim(), s.slice(i + 4).trim()]; };
const QS = Q_TEXT.trim().split(/\n\s*\n/).map(b => {
  const [h, q, ...r] = b.split('\n'), [id, t, ...v] = h.split(';'), [fr, en] = two(q);
  return { id, t, v: v.join(';'), q: fr, en, o: r.filter(l => /^[*-] /.test(l)).map(l => [...two(l.slice(2)), l[0] === '*' ? 1 : 0]), why: r.find(l => l[0] === '>').slice(2) };
});
const QM = Object.fromEntries(QS.map(q => [q.id, q]));
const LS = LESSON_TEXT.trim().split(/\n\s*\n/).map(b => { const [h, ...body] = b.split('\n'), [id, t, en, fr] = h.split(';'); return { id, t, en, fr, body }; });
const WORDS = WORD_TEXT.trim().split('\n').map(l => { const [fr, en, g] = l.split('|'); return { fr, en, g }; });
const NUMS = NUMBER_TEXT.trim().split('\n').map(l => { const [q, a, t] = l.split('|'); return { q, a, t }; });
const ITEMS = SIGNS.filter(s => s.id), GROUPS = SIGNS.filter(s => s.group); { let g; for (const s of SIGNS) s.group ? g = s.group : s.g = g; }
const DECKS = {
  signs: { name: 'Road signs', sub: 'What does this sign mean?', cards: ITEMS.map(s => ({ id: 's:' + s.id, front: signImg(s.id), back: `<b>${esc(s.en)}</b><span>${esc(s.fr)}</span><span>${esc(s.note)}</span>`, say: s.fr })) },
  words: { name: 'French words', sub: 'Vocabulary used in the exam', cards: WORDS.map(w => ({ id: 'w:' + w.fr, front: `<b lang="fr">${esc(w.fr)}</b>`, back: `<b>${esc(w.en)}</b><span lang="fr">${esc(w.fr)}</span>`, say: w.fr })) },
  numbers: { name: 'Key numbers', sub: 'Limits, distances, points', cards: NUMS.map(n => ({ id: 'n:' + n.q, front: `<b>${esc(n.q)}</b>`, back: `<b>${esc(n.a)}</b><span>${esc(n.q)}</span>` })) },
};

/* glossary: underline known words in a French question */
const EXTRA = { 'céder le passage': 'to give way', 'cède le passage': 'give way', 'cédant le passage': 'giving way', 'marquer l\'arrêt': 'to come to a full stop', 'sens interdit': 'no entry', 'giratoire': 'roundabout (ring)', 'dépassement': 'overtaking', 'arrêt': 'stop / stopping', 'stationnement': 'parking', 'croise': 'meet (coming the other way)', 's\'allume': 'comes on, lights up', 'en face': 'opposite, coming towards you', 'tout droit': 'straight on', 'à droite': 'to the right', 'à gauche': 'to the left', 'lorsque': 'when', 'lequel': 'which one', 'quel': 'which, what', 'quelle': 'which, what', 'combien': 'how much / many', 'pourquoi': 'why', 'jusqu\'à': 'until, up to', 'afin de': 'in order to', 'emplacement': 'space, spot', 'usagers': 'road users', 'véhicule': 'vehicle', 'dépasser': 'to overtake', 'doubler': 'to overtake', 'par temps sec': 'in dry weather', 'par temps de pluie': 'in the rain', 'il pleut': 'it is raining', 'sortie': 'exit', 'moins de': 'less than', 'plus de': 'more than', 'je risque': 'I risk', 'en panne': 'broken down', 'camionnette': 'van', 'autoroute': 'motorway', 'arrêté': 'stopped', 'feu': 'light (also: fire)', 'feux': 'lights', 'gêner': 'to get in the way of', 'dois-je': 'must I', 'devez-vous': 'must you', 'faut-il': 'is it necessary to / should you', 'peut-on': 'may one', 'pouvez-vous': 'may you' };
const GL = {}; WORDS.forEach(w => w.fr.replace(/\(.*?\)/g, '').split(' / ').forEach(f => { f = f.trim().toLowerCase().replace(/^(le |la |les |l'|une? )/, ''); if (f.length > 3) GL[f] = w.en; })); Object.assign(GL, EXTRA);
const GRE = new RegExp('(?<![\\p{L}])(' + Object.keys(GL).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(s|x)?(?![\\p{L}])', 'giu');
const gloss = s => { let o = '', i = 0; for (const m of s.matchAll(GRE)) { o += esc(s.slice(i, m.index)) + `<button class="term" data-act="term" data-en="${esc(GL[m[1].toLowerCase()])}">${esc(m[0])}</button>`; i = m.index + m[0].length; } return o + esc(s.slice(i)); };

/* ---------- saved progress ---------- */
const KEY = 'code-route-1', blank = () => ({ q: {}, c: {}, l: {}, x: [], d: {}, set: { pace: 30, date: '', ts: 0 } });
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { }
let run = null; try { run = JSON.parse(sessionStorage.getItem(KEY + '-run') || 'null'); } catch { }
const keepRun = () => { try { run ? sessionStorage.setItem(KEY + '-run', JSON.stringify(run)) : sessionStorage.removeItem(KEY + '-run'); } catch { } };
// q: id -> [seen, right, last time, last right?, used English?]   c: id -> [box, due day, last time]
const merge = (a, b) => { if ((b.wipe || 0) > (a.wipe || 0)) return b; if ((a.wipe || 0) > (b.wipe || 0)) return a; for (const [k, i] of [['q', 2], ['c', 2]]) for (const id in b[k] || {}) if (!a[k][id] || b[k][id][i] > a[k][id][i]) a[k][id] = b[k][id]; for (const id in b.l || {}) a.l[id] = Math.max(a.l[id] || 0, b.l[id]); for (const d in b.d || {}) a.d[d] = Math.max(a.d[d] || 0, b.d[d]); const seen = new Set(a.x.map(x => x.ts)); a.x = a.x.concat((b.x || []).filter(x => !seen.has(x.ts))).sort((p, q) => p.ts - q.ts).slice(-60); if ((b.set?.ts || 0) > (a.set.ts || 0)) a.set = b.set; return a; };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
// moving progress to another device: a text code the learner copies and pastes
const toCode = () => 'CODE1.' + btoa(JSON.stringify(S));
const num = x => typeof x === 'number' && isFinite(x), dict = (o, ok) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([, v]) => ok(v)));
const row = n => v => Array.isArray(v) && v.length === n && v.every(num);
function fromCode(t) { t = t.replace(/\s/g, ''); if (!t.startsWith('CODE1.')) throw 0; const d = JSON.parse(atob(t.slice(6))), s = d.set || {};
  return { q: dict(d.q, row(5)), c: dict(d.c, row(3)), l: dict(d.l, num), d: dict(d.d, num), x: (Array.isArray(d.x) ? d.x : []).filter(x => num(x?.ts) && num(x?.s)).map(x => ({ ts: x.ts, s: x.s })),
    set: { pace: [0, 30, 60].includes(s.pace) ? s.pace : 30, date: /^\d{4}-\d\d-\d\d$/.test(s.date) ? s.date : '', ts: num(s.ts) ? s.ts : 0 }, wipe: S.wipe }; }
const tick = () => { S.d[day()] = (S.d[day()] || 0) + 1; };

/* ---------- speech: a French device voice if there is one, otherwise a message ---------- */
const frVoice = () => { try { return speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang)); } catch { } };
try { speechSynthesis.getVoices(); } catch { }
const say = async t => { t = t.replace(/ \/ /g, ', '); const v = frVoice(); if (v) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .92; speechSynthesis.speak(u); return; } note('No French voice is available in this browser.'); };
const hush = () => { try { speechSynthesis.cancel(); } catch { } };
let popT; const note = (html, ms = 4500) => { pop.innerHTML = html; pop.hidden = false; clearTimeout(popT); popT = setTimeout(() => pop.hidden = true, ms); };

/* ---------- scoring ---------- */
const stat = t => { const all = QS.filter(q => q.t === t), a = all.filter(q => S.q[q.id]); const ok = a.filter(q => S.q[q.id][3]).length; return { n: all.length, a: a.length, ok, p: a.length ? ok / a.length : 0, lv: a.length < 5 ? '' : ok / a.length >= .875 ? 'good' : ok / a.length >= .7 ? 'mid' : 'weak' }; };
const LV = { '': 'Not enough answers yet', weak: 'Needs work', mid: 'Getting there', good: 'Strong' };
const answered = () => QS.filter(q => S.q[q.id]).length;
const estimate = () => Object.entries(THEMES).reduce((s, [t, T]) => { const x = stat(t); return s + T.exam * (x.ok + .8) / (x.a + 2); }, 0);
const due = k => DECKS[k].cards.filter(c => S.c[c.id] && S.c[c.id][1] <= day()), fresh = k => DECKS[k].cards.filter(c => !S.c[c.id]);
const weakest = () => Object.keys(THEMES).map(t => [t, stat(t)]).filter(x => x[1].a >= 3).sort((a, b) => a[1].p - b[1].p)[0];
const streak = () => { let n = 0, d = day(); if (!S.d[d]) d--; while (S.d[d]) { n++; d--; } return n; };
const mistakes = () => QS.filter(q => S.q[q.id] && !S.q[q.id][3]);
const mark = (q, ok, help) => { const s = S.q[q.id] || [0, 0, 0, 0, 0]; S.q[q.id] = [s[0] + 1, s[1] + (ok ? 1 : 0), Date.now(), ok ? 1 : 0, help ? 1 : 0]; tick(); save(); };

/* ---------- screens ---------- */
const themeRow = (t, href) => { const T = THEMES[t], x = stat(t); return `<li><a href="${href}"><span class="ic">${draw(T.art).replace(/<\/?div[^>]*>/g, '')}</span><span><b>${T.en}</b><span class="mut small" lang="fr">${T.fr}</span></span><span><span class="tag ${x.lv}">${x.a >= 5 ? pc(x.p) + '% · ' + LV[x.lv] : x.a + ' of ' + x.n + ' answered'}</span><span class="bar ${x.lv}" style="display:block"><i style="width:${x.a >= 5 ? pc(x.p) : pc(x.a / x.n)}%"></i></span></span></a></li>`; };
const wrap = h => `<div class="wrap">${h}</div>`;

const V = {
  today() {
    const n = answered(), e = Math.min(40, Math.round(estimate())), L = LS.find(l => !S.l[l.id]), w = weakest(), dc = Object.keys(DECKS).reduce((s, k) => s + due(k).length, 0), left = S.set.date ? Math.round((new Date(S.set.date + 'T12:00') - Date.now()) / DAY) : null;
    const enough = n >= 30;
    return `<div class="hero">${draw('drive:motorway speed=110 car=.2 truck=.16@-1').replace('<svg ', '<svg class="d" preserveAspectRatio="xMidYMax slice" ')}${draw('drive:motorway night speed=110 car=.2').replace('<svg ', '<svg class="n" preserveAspectRatio="xMidYMax slice" ')}
      <div class="gantry"><h1 style="font-size:clamp(25px,5vw,34px)">${enough ? (e >= 35 ? 'You are in the pass zone' : 'On the road to 35') : 'Your road to the code'}</h1>
      ${enough ? `<div class="score"><b>${e}</b><span>/ 40 expected in the exam today,<br>based on your answers</span></div><div class="meter"><i style="width:${e / .4}%"></i><span style="left:87.5%"><em>pass: 35</em></span></div>` : `<p>Learn in English, practise in French. Answer ${30 - n} ${n ? 'more ' : ''}questions and this sign will show your expected exam score.</p><div class="meter" style="margin-bottom:6px"><i style="width:${n / .3}%"></i></div>`}
      ${left !== null && left >= 0 ? `<p><b>${left === 0 ? 'Exam today. Bonne route !' : left + (left === 1 ? ' day' : ' days') + ' until your exam'}</b></p>` : ''}
      ${run ? `<a class="btn" href="#run">Resume your ${run.exam ? 'mock exam' : 'questions'}</a>` : `<button class="btn" data-act="start" data-k="smart">Practise 10 questions</button>`}</div></div>
    ${wrap(`<section><h2>Do this next</h2><div class="todo">
      ${L ? `<a href="#lesson-${L.id}"><span>Lesson ${LS.indexOf(L) + 1} of ${LS.length}</span><b>${L.en}</b><u>Read it</u></a>` : `<a href="#learn"><span>All ${LS.length} lessons read</span><b>Review any lesson</b><u>Open the course</u></a>`}
      <a href="#cards"><span>Flashcards</span><b>${dc ? dc + ' to review today' : 'Learn new signs and words'}</b><u>Open cards</u></a>
      ${w && w[1].p < .875 ? `<a href="#theme-${w[0]}"><span>Weakest theme, ${pc(w[1].p)}% right</span><b>${THEMES[w[0]].en}</b><u>Work on it</u></a>` : `<a href="#practice"><span>40 questions, timed</span><b>Mock exam</b><u>Set it up</u></a>`}</div></section>
    <section><h2>The 10 exam themes</h2><ul class="themes">${Object.keys(THEMES).map(t => themeRow(t, '#theme-' + t)).join('')}</ul></section>
    <section><h2>Exam date</h2><div class="row"><label for="xdate">My exam is on</label><input type="date" id="xdate" value="${esc(S.set.date)}"><a href="#guide">How the exam and an automatic licence work</a></div></section>`)}`;
  },
  learn() {
    return wrap(`<section><h1>Learn</h1><p class="mut" style="margin-top:10px">Everything is explained in English. Tap any underlined French word to see and hear it.</p><div class="links"><a class="btn" href="#signs">All ${ITEMS.length} road signs</a><a class="btn" href="#words">French vocabulary</a><a class="btn" href="#guide">Exam and licence guide</a></div></section>` +
      Object.entries(THEMES).map(([t, T]) => `<section><h2>${T.en}</h2><p class="mut" lang="fr">${T.fr}</p><ul class="themes">${LS.filter(l => l.t === t).map(l => `<li><a href="#lesson-${l.id}" style="grid-template-columns:1fr auto"><span><b>${l.en}</b><span class="mut small" lang="fr">${l.fr}</span></span><span class="tag ${S.l[l.id] ? 'good' : ''}">${S.l[l.id] ? 'Read' : 'To read'}</span></a></li>`).join('')}</ul></section>`).join(''));
  },
  theme(t) {
    const T = THEMES[t]; if (!T) return V.learn(); const x = stat(t);
    return wrap(`<section><h1>${T.en}</h1><p class="mut" lang="fr">${T.fr}</p><p class="tag ${x.lv}">${x.a} of ${x.n} questions answered${x.a >= 5 ? ', ' + pc(x.p) + '% right last time. ' + LV[x.lv] + '.' : '.'}</p><div class="row"><button class="pri" data-act="start" data-k="${t}">Practise 10 questions</button>${x.a > x.ok ? `<button data-act="start" data-k="miss-${t}">Redo ${x.a - x.ok} ${x.a - x.ok === 1 ? 'mistake' : 'mistakes'}</button>` : ''}</div></section><section><h2>Lessons</h2><ul class="themes">${LS.filter(l => l.t === t).map(l => `<li><a href="#lesson-${l.id}" style="grid-template-columns:1fr auto"><span><b>${l.en}</b><span class="mut small" lang="fr">${l.fr}</span></span><span class="tag ${S.l[l.id] ? 'good' : ''}">${S.l[l.id] ? 'Read' : 'To read'}</span></a></li>`).join('')}</ul></section>`);
  },
  lesson(id) {
    const i = LS.findIndex(l => l.id === id), l = LS[i]; if (!l) return V.learn();
    const inl = s => esc(s).replace(/\[\[(.+?)\|(.+?)\]\]/g, (_, f, e) => `<button class="term" lang="fr" data-act="term" data-en="${e}">${f}</button>`);
    let h = '', open = ''; const sw = k => { if (open !== k) { h += open === 'ul' ? '</ul>' : open ? '</div>' : ''; h += k === 'ul' ? '<ul>' : k ? '<div class="facts">' : ''; open = k; } };
    for (const b of l.body) { const c = b[0], r = b.slice(2);
      if (c === '-' && b[1] === ' ') { sw('ul'); h += `<li>${inl(r)}</li>`; }
      else if (c === '=') { sw('facts'); const [a, d] = r.split(' | '); h += `<div><b>${inl(a)}</b>${inl(d)}</div>`; }
      else { sw(''); h += c === '@' ? `<div class="pic">${draw(r)}${r.startsWith('stop') ? '<div class="key"><span><i></i>Reaction</span><span><i class="b"></i>Braking</span></div>' : ''}</div>` : c === '#' ? `<h2>${inl(r)}</h2>` : c === '!' ? `<div class="trap"><b>Exam trap.</b> ${inl(r)}</div>` : `<p>${inl(b)}</p>`; } }
    sw(''); const nx = LS[i + 1];
    return wrap(`<article class="lesson"><a href="#theme-${l.t}">${THEMES[l.t].en}</a><h1 style="margin-top:8px">${l.en}</h1><p class="mut fr" lang="fr" style="margin-top:6px">${l.fr}</p>${h}<div class="row" style="margin-top:22px"><button class="pri" data-act="read" data-k="${l.id}">${S.l[l.id] ? 'Practise this theme' : 'Got it, practise this theme'}</button>${nx ? `<button data-act="next" data-k="${l.id}">Next: ${nx.en}</button>` : ''}</div></article>`);
  },
  signs() { const g = V.g || 'all', q = (V.sq || '').toLowerCase(); const G = GROUPS.find(x => x.group === g);
    return wrap(`<h1>Road signs</h1><p style="margin-top:10px"><label for="sq">Search in English or French</label><br><input id="sq" type="search" value="${esc(V.sq || '')}" placeholder="priority, stationnement…" style="width:min(100%,380px)"></p><div class="chips">${[{ group: 'all', en: 'All' }, ...GROUPS].map(x => `<button data-act="grp" data-k="${x.group}" aria-pressed="${x.group === g}">${x.en}</button>`).join('')}</div>${G ? `<p>${esc(G.note)}</p>` : ''}<div class="lib">${ITEMS.filter(s => (g === 'all' || s.g === g) && (!q || (s.fr + s.en + s.note).toLowerCase().includes(q))).map(s => `<article>${signImg(s.id)}<div><b>${esc(s.en)}</b><p lang="fr">${esc(s.fr)}</p><p class="mut">${esc(s.note)}</p></div></article>`).join('') || '<p>No sign matches. Try another word.</p>'}</div>`); },
  words() { const q = (V.wq || '').toLowerCase(), hit = WORDS.filter(w => !q || (w.fr + w.en).toLowerCase().includes(q));
    return wrap(`<h1>French vocabulary</h1><p style="margin-top:10px"><label for="wq">Search in English or French</label><br><input id="wq" type="search" value="${esc(V.wq || '')}" placeholder="mirror, voie…" style="width:min(100%,380px)"></p>${[...new Set(hit.map(w => w.g))].map(g => `<section><h2>${g}</h2><div class="lib words" style="display:grid">${hit.filter(w => w.g === g).map(w => `<div><button data-act="say" data-t="${esc(w.fr)}" aria-label="Listen to ${esc(w.fr)}">${SPK}</button><span><b lang="fr">${esc(w.fr)}</b><br><span class="mut">${esc(w.en)}</span></span></div>`).join('')}</div></section>`).join('') || '<p>No word matches. Try another spelling.</p>'}`); },
  cards() { return wrap(`<section><h1>Flashcards</h1><p class="mut" style="margin-top:10px">Cards you know come back after 1, 3, 7, 16 then 35 days. Cards you miss come back the same day.</p></section><div class="todo">${Object.entries(DECKS).map(([k, d]) => { const n = due(k).length, f = fresh(k).length, kn = d.cards.filter(c => (S.c[c.id]?.[0] || 0) >= 3).length; return `<a href="#deck-${k}"><b>${d.name}</b><span>${d.sub}</span><span>${n} to review, ${f} new</span><span class="bar" style="display:block;background:var(--line)"><i style="width:${pc(kn / d.cards.length)}%"></i></span><span class="small">${kn} of ${d.cards.length} well known</span><u>Study</u></a>`; }).join('')}</div>`); },
  deck(k) { const d = DECKS[k]; if (!d) return V.cards();
    if (!V.dk || V.dk.k !== k) V.dk = { k, list: [...shuffle(due(k)), ...(k === 'signs' ? shuffle(fresh(k)) : fresh(k)).slice(0, 10)].slice(0, 25).map(c => c.id), i: 0, flip: 0, ok: 0 };
    const s = V.dk, c = d.cards.find(c => c.id === s.list[s.i]);
    if (!c) return wrap(`<div class="flash"><h1>${s.list.length ? 'Session done' : 'Nothing due right now'}</h1><p style="margin-top:12px">${s.list.length ? `You knew ${s.ok} of ${s.i} cards.` : 'You have seen every card in this deck. They will come back when it is time.'}</p><div class="row">${due(k).length + fresh(k).length ? `<button class="pri" data-act="redeck">Study more</button>` : ''}<a class="btn" href="#cards">All decks</a></div></div>`);
    return wrap(`<div class="flash"><div class="qtop"><a href="#cards">${d.name}</a><span class="mut">${s.i + 1} / ${s.list.length}</span></div><div class="dots"><i style="width:${s.i / s.list.length * 100}%"></i></div><button class="face" data-act="flip" id="face">${s.flip ? c.back : c.front}${s.flip ? '' : '<span>Tap to see the answer</span>'}</button><div class="two">${s.flip ? `<button data-act="grade" data-k="0">Not yet</button><button class="pri" data-act="grade" data-k="1">I knew it</button>` : ''}</div>${c.say && (s.flip || k === 'words') ? `<p style="margin-top:14px"><button data-act="say" data-t="${esc(c.say)}">${SPK} Hear it in French</button></p>` : ''}</div>`); },
  practice() { const m = mistakes().length;
    return wrap(`<section><h1>Questions</h1><p class="mut" style="margin-top:10px">${QS.length} questions in French, each with the English translation and explanation one tap away. More than one answer can be right, just like in the real exam.</p>${run ? '<p><a class="btn pri" href="#run">Resume where you stopped</a></p>' : ''}<div class="todo">
      <a href="#go-smart"><b>Smart practice</b><span>10 questions: past mistakes first, then new ones from your weaker themes</span><u>Start</u></a>
      ${m ? `<a href="#go-miss"><b>My mistakes</b><span>${m} ${m === 1 ? 'question' : 'questions'} you got wrong last time</span><u>Redo them</u></a>` : ''}</div></section>
      <section><h2>Mock exam</h2><p>40 questions across the 10 themes, French only, no going back. You need 35 right to pass. Corrections in English come at the end.</p><div class="row"><label for="pace">Time per question</label><select id="pace"><option value="30">30 s, real pace (10 s to read + 20 s)</option><option value="60">60 s, relaxed</option><option value="0">No timer</option></select><button class="pri" data-act="start" data-k="exam">Start the exam</button></div></section>
      <section><h2>By theme</h2><ul class="themes">${Object.keys(THEMES).map(t => themeRow(t, '#go-' + t)).join('')}</ul></section>`); },
  run() { if (!run) return V.practice(); const q = QM[run.ids[run.i]]; if (!q) { run = null; return V.practice(); }
    const E = run.exam, ord = run.ord[run.i], done = run.done, en = run.en && !E, good = done && isRight(q, run.sel);
    return wrap(`<div class="qtop"><span>${E ? '<b>Examen blanc</b>' : `<b>${THEMES[q.t].en}</b>`}&ensp;<span class="mut">${run.i + 1} / ${run.ids.length}</span></span>${E && run.pace ? `<span class="timer" id="tm" role="timer">${run.left}</span>` : `<button data-act="quit" style="min-height:40px">Stop</button>`}</div><div class="dots"><i style="width:${run.i / run.ids.length * 100}%"></i></div>
    <div class="q ${q.v ? '' : 'text'}">${q.v ? `<div class="pic">${draw(q.v)}</div>` : ''}<div><h1 lang="fr" id="qh" tabindex="-1">${E ? esc(q.q) : gloss(q.q)}</h1>${en || done ? `<p class="en">${esc(q.en)}</p>` : ''}
      <div class="opts" role="group" aria-label="Réponses">${ord.map((j, n) => { const o = q.o[j], on = run.sel.includes(j); return `<button class="opt ${done ? (o[2] ? 'right' : on ? 'wrong' : '') : ''}" role="checkbox" aria-checked="${on}" data-act="pick" data-k="${j}" ${done ? 'disabled' : ''}><i>${LET[n]}</i><span lang="fr">${esc(o[0])}${(en || done) && o[1] !== o[0] ? `<small lang="en">${esc(o[1])}</small>` : ''}</span>${done && (o[2] || on) ? `<em>${o[2] ? (on ? 'Right' : 'Missed') : 'Wrong'}</em>` : ''}</button>`; }).join('')}</div>
      ${done ? `<div class="why ${good ? 'good' : ''}" role="status"><h2>${good ? 'Correct' : 'Not quite'}</h2><p>${esc(q.why)}</p></div>` : ''}
      <div class="row">${done ? `<button class="pri" data-act="go">${run.i + 1 < run.ids.length ? 'Next question' : 'See my result'}</button>` : `<button class="pri" data-act="check" ${run.sel.length || E ? '' : 'disabled'}>${E ? 'Valider' : 'Check my answer'}</button>`}<button data-act="readq">${SPK} Listen</button>${!E && !done ? `<button data-act="eng">${en ? 'Hide English' : 'Show English'}</button>` : ''}${E ? '<button data-act="quit">Give up</button>' : ''}</div>
      ${!E && !done ? '<p class="mut small" style="margin-top:12px">One or several answers. Tap an underlined word for its meaning.</p>' : ''}</div></div>`); },
  result() { const r = V.last; if (!r) return V.practice(); const ok = r.res.filter(x => x[2]).length, n = r.res.length, pass = ok >= 35;
    const by = {}; r.res.forEach(([id, , k]) => { const t = QM[id].t; (by[t] ||= [0, 0])[1]++; if (k) by[t][0]++; });
    return wrap(`<section><h1>${r.exam ? (pass ? 'Passed. Félicitations !' : 'Not yet, keep going') : 'Your result'}</h1><p class="big" style="margin-top:14px">${ok}<span class="mut" style="font-size:.45em"> / ${n}</span></p><p>${r.exam ? (pass ? 'That is a pass in the real exam. Aim for 37 or more a few times in a row before you book.' : `You need 35. That is ${35 - ok} more right ${35 - ok === 1 ? 'answer' : 'answers'}.`) : ok === n ? 'All correct.' : 'Questions you missed will come back in smart practice.'}</p><div class="row"><button class="pri" data-act="start" data-k="${r.exam ? 'miss' : 'smart'}">${r.exam ? 'Work on my mistakes' : '10 more questions'}</button><a class="btn" href="#today">Back to today</a></div></section>
    ${r.exam ? `<section><h2>By theme</h2><ul class="themes">${Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([t, [a, b]]) => `<li><a href="#theme-${t}" style="grid-template-columns:1fr minmax(92px,190px)"><b>${THEMES[t].en}</b><span><span class="tag">${a} / ${b}</span><span class="bar ${a / b >= .875 ? 'good' : a / b < .7 ? 'weak' : ''}" style="display:block"><i style="width:${pc(a / b)}%"></i></span></span></a></li>`).join('')}</ul></section>` : ''}
    <section><h2>Corrections</h2>${r.res.map(([id, sel, k]) => { const q = QM[id]; return `<details ${k ? '' : 'open'}><summary lang="fr"><span class="tag ${k ? 'good' : 'weak'}">${k ? 'Right' : 'Wrong'}</span> ${esc(q.q)}</summary>${q.v && !k ? `<div class="pic" style="max-width:420px;margin:10px 0">${draw(q.v)}</div>` : ''}<p class="mut">${esc(q.en)}</p><ul>${q.o.map((o, j) => `<li>${o[2] ? '<b>' : ''}<span lang="fr">${esc(o[0])}</span>${o[1] !== o[0] ? ` (${esc(o[1])})` : ''}${o[2] ? '</b>, right' : ''}${sel.includes(j) ? (o[2] ? ', you chose it' : ', your answer, wrong') : ''}</li>`).join('')}</ul><p>${esc(q.why)}</p></details>`; }).join('')}</section>`); },
  progress() { const n = answered(), X = S.x.slice(-12), tot = Object.values(S.q), solo = tot.filter(x => !x[4]).length, kn = Object.values(S.c).filter(c => c[0] >= 3).length;
    const R = Object.keys(THEMES).map(t => [t, stat(t)]), pick = f => R.filter(([, x]) => f(x.lv)).sort((a, b) => a[1].p - b[1].p);
    const list = a => `<ul class="themes">${a.map(([t]) => themeRow(t, '#theme-' + t)).join('')}</ul>`;
    const w = pick(l => l === 'weak'), m = pick(l => l === 'mid'), g = pick(l => l === 'good'), z = pick(l => !l);
    return wrap(`<section><h1>Progress</h1><div class="stats" style="margin-top:16px"><div><b>${n >= 30 ? Math.min(40, Math.round(estimate())) + ' / 40' : 'Not yet'}</b>${n >= 30 ? 'expected exam score' : `expected score, after ${30 - n} more questions`}</div><div><b>${n} / ${QS.length}</b>questions tried</div><div><b>${tot.length ? pc(solo / tot.length) + '%' : '0%'}</b>answered without the English</div><div><b>${kn}</b>cards well known</div><div><b>${Object.keys(S.l).length} / ${LS.length}</b>lessons read</div><div><b>${streak()}</b>${streak() === 1 ? 'day' : 'days'} in a row</div></div></section>
    <section><h2>Mock exams</h2>${X.length ? `<div class="hist" role="img" aria-label="Scores: ${X.map(x => x.s).join(', ')} out of 40"><hr>${X.map(x => `<div class="${x.s >= 35 ? 'good' : ''}" style="height:${x.s / .4}%"><b>${x.s}</b></div>`).join('')}</div><p class="mut small">Oldest to newest. The dashed line is the pass mark, 35.</p>` : '<p>No mock exam yet. Take one once you have read the lessons on signs, priority and speed.</p><a class="btn" href="#practice">Set up a mock exam</a>'}</section>
    ${w.length ? `<section><h2>Needs work</h2>${list(w)}</section>` : ''}${m.length ? `<section><h2>Getting there</h2>${list(m)}</section>` : ''}${g.length ? `<section><h2>Strong</h2>${list(g)}</section>` : ''}${z.length ? `<section><h2>Answer at least 5 questions to rate these</h2>${list(z)}</section>` : ''}
    <section><h2>Your data</h2><p>Progress is saved in this browser only. Clearing your browser data erases it, so copy your progress code now and then and keep it somewhere safe.</p><h3 style="margin-top:20px">Move it to another device</h3><p>Copy the code here, send it to yourself, then paste it on the other device. The two are combined.</p><div class="row"><button data-act="copy">Copy my progress code</button></div><label for="code" style="display:block;margin:16px 0 6px">Progress code from another device</label><div class="row"><input id="code" autocomplete="off" spellcheck="false" placeholder="CODE1.…"><button data-act="paste">Add this progress</button></div><h3 style="margin:28px 0 10px">Start again</h3><button data-act="wipe">${V.sure ? 'Tap again to erase everything' : 'Erase my progress'}</button></section>`); },
  guide() { return wrap(`<article class="lesson"><h1>The exam and an automatic licence</h1>
    <h2>The code exam (ETG)</h2><div class="facts"><div><b>40</b>questions, 20 seconds to answer each</div><div><b>35</b>right answers to pass</div><div><b>30 €</b>exam fee</div></div>
    <ul><li>Questions are shown on a tablet and read aloud, with a photo or a short video. One or several answers can be right. You need ALL the right ones to get the point.</li><li>Book with an approved centre (La Poste, SGS, Dekra and others) at the latest the day before. You need your NEPH candidate number, from the <a href="https://ants.gouv.fr" target="_blank" rel="noopener">France Titres (ANTS)</a> website.</li><li>Bring the ID you registered with. Phones and connected watches are banned.</li><li>The result usually arrives by email within 48 hours.</li><li>A pass is valid for 5 years or 5 driving tests.</li><li>The code is identical for manual and automatic licences.</li></ul>
    <h2>Can I take it in English?</h2><p>There is no standard English version. Several prefectures organise special sessions for people who don't speak French, with a sworn translator that you find and pay for. Ask your prefecture or exam centre. Websites disagree about this, so get the answer in writing.</p>
    <h2>Do you already hold a foreign licence?</h2><p>You may be able to exchange it and skip the exam. Licences from outside Europe are valid for one year after you become resident, and the exchange must be requested in that year. Check <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1460" target="_blank" rel="noopener">Service Public: exchanging a foreign licence</a> first.</p>
    <h2>The automatic licence</h2><div class="facts"><div><b>13 h</b>minimum driving lessons (20 h for manual)</div><div><b>78</b>code on your licence: automatics only</div><div><b>7 h</b>later course to drive manual, no exam</div></div>
    <h2>The driving test</h2><ul><li>32 minutes on the road, with one manoeuvre.</li><li>You need at least 20 points out of 31 and no eliminating mistake.</li><li>You also get one question about the car, one on road safety and one on first aid, in French. The mechanics and first-aid themes here prepare you for them.</li></ul>
    <h2>How this app was made</h2><p>The ${QS.length} questions were written for this app, with the help of AI, in the style of the exam. They are practice questions, not official ones, which are secret. The official number of questions per theme isn't published, so the split in the mock exam is an approximation.</p><p>The lessons and explanations are a study aid and may contain mistakes. If your driving school says something different, check the official sites below.</p><p>The main recent rule changes were checked online in December 2026, mostly on driving-school and legal sites. For anything that matters legally, use <a href="https://www.service-public.gouv.fr" target="_blank" rel="noopener">service-public.gouv.fr</a> or <a href="https://www.securite-routiere.gouv.fr" target="_blank" rel="noopener">securite-routiere.gouv.fr</a>.</p><p class="mut small">Sign artwork: Wikimedia Commons, road signs in France, through the MIT-licensed package <a href="https://github.com/karlnorling/road-signs" target="_blank" rel="noopener">@road-signs/fr</a>.</p></article>`); },
};

/* ---------- question runs ---------- */
const isRight = (q, sel) => q.o.every((o, j) => !!o[2] === sel.includes(j));
const order = q => { const k = q.o.map((_, i) => i); return /^(Oui|Non)\b/.test(q.o[0][0]) || q.o.every(o => /^(Environ |À )?[\d]/.test(o[0])) ? k : shuffle(k); };
const smart = () => { const pr = q => { const s = S.q[q.id], x = stat(q.t); return (s ? (s[3] ? -2 - Math.min(3, s[1]) + Math.min(2, (Date.now() - s[2]) / DAY / 7) : (Date.now() - s[2] > 6e5 ? 3 : 0)) : 1) + (1 - x.p) + Math.random() * 1.6 + THEMES[q.t].exam / 12; }; return QS.map(q => [pr(q), q]).sort((a, b) => b[0] - a[0]).slice(0, 10).map(x => x[1]); };
function start(k) {
  let l, exam = 0;
  if (k === 'exam') { exam = 1; l = shuffle(Object.entries(THEMES).flatMap(([t, T]) => { return shuffle(QS.filter(q => q.t === t)).slice(0, T.exam); })); }
  else if (k === 'smart') l = shuffle(smart());
  else if (k.startsWith('miss')) l = shuffle(mistakes().filter(q => k === 'miss' || q.t === k.slice(5))).slice(0, 20);
  else { const a = QS.filter(q => q.t === k), rank = q => S.q[q.id] ? (S.q[q.id][3] ? 2 : 0) : 1; l = shuffle(a).sort((x, y) => rank(x) - rank(y)).slice(0, 10); }
  if (!l.length) { location.hash = '#practice'; return; }
  run = { exam, pace: exam ? +S.set.pace : 0, left: +S.set.pace, ids: l.map(q => q.id), ord: l.map(order), i: 0, sel: [], res: [], done: 0, en: 0, help: 0 }; keepRun();
  route()[0] === 'run' ? show() : location.hash = '#run';
}
let clock; const stopClock = () => clearInterval(clock);
function armClock() { stopClock(); if (!run?.exam || !run.pace) return; clock = setInterval(() => { if (route()[0] !== 'run' || !run) return stopClock(); run.left--; keepRun(); const t = $('#tm'); if (t) { t.textContent = Math.max(0, run.left); t.classList.toggle('hot', run.left <= 10); } if (run.left <= 0) check(); }, 1000); }
function check() { const q = QM[run.ids[run.i]], ok = isRight(q, run.sel); run.res.push([q.id, run.sel, ok]); mark(q, ok, run.help); if (run.exam) return go(); run.done = 1; keepRun(); show(true); const g = $('[data-act=go]'); g?.scrollIntoView({ block: 'nearest' }); g?.focus({ preventScroll: true }); }
function go() { hush(); run.i++; run.sel = []; run.done = 0; run.en = 0; run.help = 0; run.left = run.pace; if (run.i >= run.ids.length) { V.last = { exam: run.exam, res: run.res }; if (run.exam) { S.x.push({ ts: Date.now(), s: run.res.filter(r => r[2]).length }); save(); } run = null; keepRun(); stopClock(); location.hash = '#result'; return; } keepRun(); show(); }

/* ---------- navigation and events ---------- */
const route = () => { const h = decodeURIComponent(location.hash.slice(1)); const i = h.indexOf('-'); return i < 0 ? [h || 'today', ''] : [h.slice(0, i), h.slice(i + 1)]; };
const TAB = { today: 'today', theme: 'learn', lesson: 'learn', learn: 'learn', signs: 'learn', words: 'learn', guide: 'learn', cards: 'cards', deck: 'cards', practice: 'practice', run: 'practice', result: 'practice', progress: 'progress' };
function show(stay) {
  let [r, a] = route(); if (r === 'go') { history.replaceState(null, '', '#practice'); return start(a); }
  if (typeof V[r] !== 'function') r = 'today';
  if (r !== 'deck') V.dk = null; if (r !== 'progress') V.sure = 0;
  view.innerHTML = V[r](a); document.querySelectorAll('#tabs a').forEach(t => t.getAttribute('href') === '#' + TAB[r] ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  const p = $('#pace'); if (p) p.value = S.set.pace; if (!stay) { pop.hidden = true; scrollTo(0, 0); }
  if (r === 'run') armClock(); else stopClock();
}
addEventListener('hashchange', () => { hush(); show(); });
const ACT = {
  term: b => { note(`<b lang="fr">${esc(b.textContent)}</b><br>${esc(b.dataset.en)}`); say(b.textContent); },
  say: b => say(b.dataset.t), start: b => start(b.dataset.k),
  read: b => { S.l[b.dataset.k] = Date.now(); tick(); save(); start(LS.find(l => l.id === b.dataset.k).t); },
  next: b => { S.l[b.dataset.k] = Date.now(); tick(); save(); location.hash = '#lesson-' + LS[LS.findIndex(l => l.id === b.dataset.k) + 1].id; },
  grp: b => { V.g = b.dataset.k; show(true); },
  flip: () => { V.dk.flip ^= 1; show(true); $('#face')?.focus({ preventScroll: true }); },
  grade: b => { const s = V.dk, id = s.list[s.i], c = S.c[id] || [0, 0, 0], box = +b.dataset.k ? Math.min(5, c[0] + 1) : 0; S.c[id] = [box, day() + [0, 1, 3, 7, 16, 35][box], Date.now()]; if (box) s.ok++; else if (s.list.filter(x => x === id).length < 3) s.list.push(id); s.i++; s.flip = 0; tick(); save(); hush(); show(true); $('#face')?.focus({ preventScroll: true }); },
  redeck: () => { V.dk = null; show(); },
  pick: b => { const j = +b.dataset.k; run.sel = run.sel.includes(j) ? run.sel.filter(x => x !== j) : [...run.sel, j]; keepRun(); document.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-checked', run.sel.includes(+o.dataset.k))); const c = $('[data-act=check]'); if (!run.exam) c.disabled = !run.sel.length; },
  check, go, eng: () => { run.en ^= 1; run.help = 1; keepRun(); show(true); $('[data-act=eng]')?.focus({ preventScroll: true }); },
  readq: () => { const q = QM[run.ids[run.i]]; say(q.q + ' ' + run.ord[run.i].map((j, n) => LET[n] + ' : ' + q.o[j][0]).join('. ')); },
  quit: () => { hush(); if (!run.exam && run.res.length) V.last = { exam: 0, res: run.res }; const e = run.exam || !run.res.length; run = null; keepRun(); location.hash = e ? '#practice' : '#result'; },
  copy: async () => { const t = toCode(); try { await navigator.clipboard.writeText(t); note('Copied. Paste it on your other device.'); } catch { const c = $('#code'); c.value = t; c.select(); note('Select the code in the box and copy it.'); } },
  paste: () => { const t = $('#code').value; if (!t.trim()) return note('Paste a code in the box first.'); let d; try { d = fromCode(t); } catch { return note('That code is not complete. Copy it again and paste all of it.'); } S = Object.assign(blank(), merge(S, d)); save(); show(true); note('Done. The progress has been added.'); },
  wipe: () => { if (!V.sure) { V.sure = 1; return show(true); } S = blank(); S.wipe = Date.now(); V.sure = 0; save(); show(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) ACT[b.dataset.act](b); else if (!pop.contains(e.target)) pop.hidden = true; });
document.addEventListener('change', e => { if (e.target.id === 'xdate') { S.set = { ...S.set, date: e.target.value, ts: Date.now() }; save(); show(true); } if (e.target.id === 'pace') { S.set = { ...S.set, pace: +e.target.value, ts: Date.now() }; save(); } });
document.addEventListener('input', e => { const k = { sq: 'sq', wq: 'wq' }[e.target.id]; if (!k) return; V[k] = e.target.value; const p = e.target.selectionStart; show(true); const n = $('#' + k); n.focus(); try { n.setSelectionRange(p, p); } catch { } });
document.addEventListener('keydown', e => { if (route()[0] !== 'run' || !run || e.target.matches('input,select') || e.metaKey || e.ctrlKey) return; const n = LET.indexOf(e.key.toUpperCase()); if (n >= 0 && e.key.length === 1 && !run.done) document.querySelectorAll('.opt')[n]?.click(); });
show();
}

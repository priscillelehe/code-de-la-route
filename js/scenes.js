// Draws every illustration in the app as SVG from a short text recipe.
//   sign:AB4,M1            one or more road signs
//   light:orange           a traffic light (red, orange, green, blink, arrow, redcross)
//   dash:oil               a dashboard warning lamp
//   agent:face             a police officer directing traffic (face, side, arm)
//   drive:sign=AB4 line=cont car=.4 speed=80 night      the view through the windscreen
//   top:v=S:me:up,E:blue:left sign=S:AB3a                a junction seen from above
//   stop:50,15,25          a stopping-distance bar
{
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const art = id => {
  const m = /^B14-(\d+)$/.exec(id);           // any speed limit, drawn from scratch
  if (m) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="41" fill="#fff" stroke="#e2001a" stroke-width="13"/><text x="50" y="${m[1].length > 2 ? 63 : 66}" font-family="Overpass,Arial,sans-serif" font-weight="800" font-size="${m[1].length > 2 ? 36 : 46}" text-anchor="middle">${m[1]}</text></svg>`;
  return SIGN_ART[id];
};
const cache = {};
const signURL = id => cache[id] ||= 'data:image/svg+xml,' + encodeURIComponent(art(id) || '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>');
const signImg = (id, cls = '') => { const s = SIGNS.find(x => x.id === id); return `<img class="sign ${cls}" src="${signURL(id)}" alt="${esc(s ? 'Panneau : ' + s.fr : 'Panneau ' + id)}">`; };

/* ---------- windscreen view ---------- */
const HX = 400, HY = 205;                                   // vanishing point
const X = (lane, s) => HX + lane * 560 * s, Y = s => HY + 245 * s;
const quad = (l1, l2, s1, s2, f) => `<path d="M${X(l1,s1)} ${Y(s1)}L${X(l2,s1)} ${Y(s1)}L${X(l2,s2)} ${Y(s2)}L${X(l1,s2)} ${Y(s2)}Z" fill="${f}"/>`;
const dashes = (c, w, n, on, f) => { let o = ''; for (let i = 0; i < n; i++) { const a = 1 / (1 + (n - i) * .9) , b = 1 / (1 + (n - i - on) * .9); o += quad(c - w, c + w, Math.max(a, .03), Math.min(b, 1.15), f); } return o; };
// all vehicles are drawn in a unit box: x -50..50, y -100..0 (0 = on the ground)
const veh = {
  car: (c = '#c8102e') => `<ellipse cx="0" cy="0" rx="54" ry="6" fill="#0005"/><path d="M-36-46L-28-76Q0-82 28-76L36-46Z" fill="#22303c"/><path d="M-48-6V-38Q-48-48-36-48H36Q48-48 48-38V-6Z" fill="${c}"/><rect x="-46" y="-40" width="17" height="10" rx="2" fill="#ff5a4d"/><rect x="29" y="-40" width="17" height="10" rx="2" fill="#ff5a4d"/><rect x="-14" y="-28" width="28" height="8" fill="#fff"/><rect x="-46" y="-12" width="92" height="8" fill="#0004"/><rect x="-42" y="-6" width="14" height="8" fill="#111"/><rect x="28" y="-6" width="14" height="8" fill="#111"/>`,
  brake: () => veh.car('#3d6db5').replaceAll('#ff5a4d', '#ff1500') + '<circle cx="-38" cy="-35" r="18" fill="#ff150055"/><circle cx="38" cy="-35" r="18" fill="#ff150055"/>',
  on: (c = '#e9e9e4', n) => `<ellipse cx="0" cy="0" rx="54" ry="6" fill="#0005"/><path d="M-36-46L-28-76Q0-82 28-76L36-46Z" fill="#5d7688"/><path d="M-48-6V-38Q-48-48-36-48H36Q48-48 48-38V-6Z" fill="${c}"/><rect x="-22" y="-32" width="44" height="12" fill="#222"/><circle cx="-36" cy="-30" r="8" fill="#fffbe0"/><circle cx="36" cy="-30" r="8" fill="#fffbe0"/>${n ? '<circle cx="-36" cy="-30" r="26" fill="#fff8c266"/><circle cx="36" cy="-30" r="26" fill="#fff8c266"/>' : ''}<rect x="-42" y="-6" width="14" height="8" fill="#111"/><rect x="28" y="-6" width="14" height="8" fill="#111"/>`,
  truck: () => `<ellipse cx="0" cy="0" rx="66" ry="7" fill="#0005"/><rect x="-60" y="-160" width="120" height="142" fill="#e8e6df"/><path d="M0-160V-18" stroke="#b9b6ac" stroke-width="3"/><rect x="-60" y="-20" width="120" height="12" fill="#333"/><rect x="-56" y="-32" width="20" height="9" fill="#e33"/><rect x="36" y="-32" width="20" height="9" fill="#e33"/><rect x="-52" y="-9" width="22" height="11" fill="#111"/><rect x="30" y="-9" width="22" height="11" fill="#111"/>`,
  bus: () => `<ellipse cx="0" cy="0" rx="62" ry="7" fill="#0005"/><rect x="-56" y="-138" width="112" height="128" rx="8" fill="#1d7a6d"/><rect x="-48" y="-112" width="96" height="46" fill="#22303c"/><text x="0" y="-119" font-size="13" font-weight="700" text-anchor="middle" fill="#ffd84a">BUS 42</text><rect x="-52" y="-36" width="16" height="12" fill="#ff9d00"/><rect x="36" y="-36" width="16" height="12" fill="#e33"/><rect x="-48" y="-10" width="20" height="12" fill="#111"/><rect x="28" y="-10" width="20" height="12" fill="#111"/>`,
  tractor: () => `<ellipse cx="0" cy="0" rx="60" ry="6" fill="#0005"/><rect x="-26" y="-118" width="52" height="58" fill="#2b6b2f"/><rect x="-20" y="-110" width="40" height="30" fill="#bcd3dc"/><rect x="-30" y="-64" width="60" height="42" fill="#2b6b2f"/><rect x="-56" y="-66" width="28" height="68" rx="8" fill="#161616"/><rect x="28" y="-66" width="28" height="68" rx="8" fill="#161616"/><circle cx="0" cy="-124" r="6" fill="#ff9d00"/>`,
  bike: () => `<ellipse cx="0" cy="0" rx="14" ry="4" fill="#0005"/><rect x="-3.500" y="-36" width="7" height="38" rx="3" fill="#111"/><path d="M-13-62L-8-24M13-62L8-24" stroke="#26313d" stroke-width="8" stroke-linecap="round"/><path d="M-15-98Q0-106 15-98L12-60H-12Z" fill="#d8e021"/><circle cx="0" cy="-112" r="10" fill="#d33"/><rect x="-3" y="-52" width="6" height="6" fill="#f22"/>`,
  moto: () => `<ellipse cx="0" cy="0" rx="18" ry="4" fill="#0005"/><rect x="-6" y="-34" width="12" height="36" rx="4" fill="#111"/><path d="M-20-50Q0-62 20-50L14-30H-14Z" fill="#333"/><rect x="-7" y="-48" width="14" height="7" fill="#f22"/><path d="M-20-92Q0-102 20-92L16-50H-16Z" fill="#222c3a"/><circle cx="0" cy="-108" r="13" fill="#f2f2f2"/>`,
  ped: () => `<ellipse cx="0" cy="0" rx="14" ry="3" fill="#0005"/><path d="M-4-42L-10-2M4-42L12-2" stroke="#26313d" stroke-width="8" stroke-linecap="round"/><path d="M-11-84Q0-90 11-84L9-40H-9Z" fill="#e0592a"/><path d="M-10-80L-17-52M10-80L18-54" stroke="#e0592a" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-97" r="9" fill="#c98d64"/>`,
  kid: () => `<g transform="scale(.72)">${veh.ped().replaceAll('#e0592a', '#f2c400')}</g>`,
  ball: () => `<circle cx="0" cy="-9" r="9" fill="#e23"/><path d="M-9-9H9" stroke="#fff" stroke-width="2"/>`,
  van: () => `<ellipse cx="0" cy="0" rx="56" ry="6" fill="#0005"/><rect x="-50" y="-112" width="100" height="104" rx="5" fill="#f1f1ec"/><rect x="-40" y="-100" width="36" height="30" fill="#22303c"/><rect x="4" y="-100" width="36" height="30" fill="#22303c"/><path d="M0-108V-10" stroke="#aaa" stroke-width="2"/><rect x="-48" y="-44" width="9" height="20" fill="#e33"/><rect x="39" y="-44" width="9" height="20" fill="#e33"/><rect x="-42" y="-9" width="16" height="11" fill="#111"/><rect x="26" y="-9" width="16" height="11" fill="#111"/>`,
  amb: () => `<ellipse cx="0" cy="0" rx="56" ry="6" fill="#0005"/><rect x="-50" y="-108" width="100" height="100" rx="6" fill="#c8102e"/><rect x="-40" y="-92" width="80" height="34" fill="#22303c"/><circle cx="-34" cy="-114" r="9" fill="#2f7bff"/><circle cx="34" cy="-114" r="9" fill="#2f7bff"/><circle cx="-34" cy="-114" r="24" fill="#2f7bff55"/><circle cx="34" cy="-114" r="24" fill="#2f7bff55"/><rect x="-42" y="-9" width="16" height="11" fill="#111"/><rect x="26" y="-9" width="16" height="11" fill="#111"/>`,
};
const place = (k, s, lane, a) => `<g transform="translate(${X(lane, s).toFixed(1)} ${Y(s).toFixed(1)}) scale(${(3.7 * s).toFixed(3)})">${veh[k](a)}</g>`;
const LANE = { car: 0, brake: 0, on: -1, truck: 0, bus: 0, tractor: 0, bike: .36, moto: 0, ped: .62, kid: .7, ball: .2, van: .5, amb: -1 };

function light(state, x = 0, y = 0, k = 1) {
  const on = { red: 0, orange: 1, green: 2, blink: 1, redarrow: 0 }[state], col = ['#ff2a1f', '#ffa31a', '#20d36b'];
  return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-24" y="-70" width="48" height="140" rx="12" fill="#17191c"/>${[0, 1, 2].map(i => `<circle cx="0" cy="${-44 + i * 44}" r="17" fill="${i === on ? col[i] : '#33373c'}"/>${i === on ? `<circle cx="0" cy="${-44 + i * 44}" r="27" fill="${col[i]}44"/>` : ''}`).join('')}${state === 'redarrow' ? '<rect x="28" y="22" width="44" height="44" rx="10" fill="#17191c"/><path d="M38 44H58M50 35L60 44L50 53" stroke="#ffa31a" stroke-width="6" fill="none"/>' : ''}${state === 'blink' ? '<path d="M-38-14L-50-22M-38 14L-50 22M38-14L50-22M38 14L50 22" stroke="#ffa31a" stroke-width="5"/>' : ''}</g>`;
}

function drive(arg) {
  const o = {}, objs = [];
  arg.split(/\s+/).forEach(t => { const [k, v] = t.split('='); if (LANE[k] !== undefined && v) v.split(',').forEach(q => { const [s, l] = q.split('@'); objs.push([k, +s, l === undefined ? LANE[k] : +l]); }); else o[k] = v ?? true; });
  const n = o.night, mw = o.motorway, sky = n ? ['#070d1c', '#1b2842'] : o.fog ? ['#cfd4d6', '#dfe2e2'] : o.rain ? ['#76838e', '#aab3b8'] : o.snow ? ['#c3ced6', '#eef2f4'] : ['#6fb4e3', '#d9eef8'];
  const land = n ? '#101a14' : o.fog ? '#b4bab4' : o.snow ? '#f1f5f7' : o.rain ? '#5d7452' : '#83a95c', road = n ? '#23262b' : o.snow ? '#b9c1c6' : o.fog ? '#8f9496' : o.rain ? '#4b5157' : '#62676b', W = n ? '#c7c9c4' : '#fff';
  const L = mw ? -2.5 : -1.5, R = o.bau ? 1.05 : .5;
  let g = `<rect width="800" height="${HY + 2}" fill="url(#sk)"/><rect y="${HY}" width="800" height="250" fill="${land}"/>`;
  if (n) g += '<g fill="#fff9">' + [[90,40],[170,90],[260,30],[340,70],[480,36],[560,84],[640,30],[710,66]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.600"/>`).join('') + '</g>';
  if (o.town) { const c = n ? ['#1a2233', '#222c40', '#161e2e'] : ['#d8c7a8', '#c9b18c', '#e4d9c3']; for (let i = 0; i < 5; i++) { const s0 = 1 / (1.1 + i * .9), s1 = 1 / (2 + i * .9); for (const d of [-1, 1]) { const l = d < 0 ? -2 : 1; const h = s => Y(s) - 420 * s; g += `<path d="M${X(l,s0)} ${Y(s0)}L${X(l,s1)} ${Y(s1)}L${X(l,s1)} ${h(s1)}L${X(l,s0)} ${h(s0)}Z" fill="${c[i % 3]}"/>`; for (let f = 0; f < 2; f++) { const m0 = s0 * .75 + s1 * .25, m1 = s0 * .3 + s1 * .7, y = (s, q) => Y(s) - s * (170 + f * 120 + q); g += `<path d="M${X(l,m0)} ${y(m0,0)}L${X(l,m1)} ${y(m1,0)}L${X(l,m1)} ${y(m1,70)}L${X(l,m0)} ${y(m0,70)}Z" fill="${n ? '#f5d27a' : '#5e7480'}"/>`; } } } g += quad(L - .5, L, .02, 1.1, n ? '#3a3d42' : '#c9c6bd') + quad(R, R + .5, .02, 1.1, n ? '#3a3d42' : '#c9c6bd'); }
  else if (!o.tunnel) g += `<path d="M0 ${HY}Q120 ${HY - 46} 250 ${HY - 14}T520 ${HY - 24}T800 ${HY - 8}V${HY + 2}H0Z" fill="${n ? '#0c1410' : o.fog ? '#c3c9c6' : o.snow ? '#dfe7ea' : '#5f8a4c'}"/>`;
  if (!o.town && !o.tunnel && !mw && !o.fog && !o.crest) for (const [l, s] of [[-2.6,.13],[1.7,.12],[-2.8,.24],[2,.21]]) g += `<g transform="translate(${X(l,s)} ${Y(s)}) scale(${s * 4})"><rect x="-5" y="-50" width="10" height="50" fill="#5b4632"/><circle cy="-82" r="42" fill="${n ? '#0a120d' : o.snow ? '#dbe6ea' : '#3f6b35'}"/><circle cx="-12" cy="-92" r="24" fill="${n ? '#0f1b13' : o.snow ? '#f4f8fa' : '#56874a'}"/></g>`;
  g += quad(L, R, .005, 1.1, road);
  const at = -.5;
  if (mw) { g += dashes(-1.5, .012, 7, .4, W) + dashes(-.5, .012, 7, .4, W) + quad(-2.47, -2.43, .01, 1.1, W); }
  else if (o.line === 'cont') g += quad(at - .014, at + .014, .005, 1.1, W);
  else if (o.line === 'mixR') g += quad(at - .035, at - .012, .005, 1.1, W) + dashes(at + .03, .011, 8, .42, W);
  else if (o.line === 'mixL') g += dashes(at - .03, .011, 8, .42, W) + quad(at + .012, at + .035, .005, 1.1, W);
  else if (o.line === 'warn') g += dashes(at, .014, 9, .72, W);
  else if (o.line === 'yellow') g += quad(at - .014, at + .014, .005, 1.1, W) + quad(at + .2, at + .23, .005, 1.1, '#ffd21f');
  else if (o.line !== 'none') g += dashes(at, .012, 7, .36, W);
  if (o.arrows) g += [.2, .42].map(s => `<path d="M${X(-.02,s)} ${Y(s)}L${X(-.02,s*.72)} ${Y(s*.72)}L${X(.06,s*.72)} ${Y(s*.72)}L${X(.13,s*.62)} ${Y(s*.62)}L${X(.13,s*.8)} ${Y(s*.8)}L${X(.06,s*.8)} ${Y(s*.8)}L${X(.05,s)} ${Y(s)}Z" fill="${W}"/>`).join('');
  if (!o.town) g += o.bau ? dashes(.5, .02, 6, .75, W) : dashes(.46, .01, 9, .45, W);
  if (o.bikelane) g += quad(.22, .5, .01, 1.1, '#4f9a5b') + dashes(.22, .01, 9, .5, W);
  if (o.cross) { const s = .3; for (let l = L + .08; l < R - .02; l += .17) g += quad(l, l + .09, s, s * 1.32, '#fff'); }
  if (o.stopline) g += quad(-.47, .47, +o.stopline || .5, (+o.stopline || .5) * 1.07, '#fff');
  if (o.rails) g += [.3, .33].map(s => quad(-6, 6, s, s * 1.045, '#d5d8dc')).join('');
  if (o.side) g += `<path d="M${X(.48,.24)} ${Y(.24)}L${X(.48,.36)} ${Y(.36)}L900 ${Y(.33)}V${Y(.245)}Z" fill="${road}"/>`;
  if (o.crest) g += `<path d="M-10 0H810V${Y(.17) + 14}Q400 ${Y(.17) - 14} -10 ${Y(.17) + 14}Z" fill="url(#sk)"/>`;
  if (o.tunnel) g += `<path d="M0 0H800V450H0ZM${X(L-.2,.06)} ${Y(.06)}V${Y(.06) - 34}Q${X(-.5,.06)} ${Y(.06) - 66} ${X(R+.2,.06)} ${Y(.06) - 34}V${Y(.06)}L${X(R,1.1)} ${Y(1.1)}H${X(L,1.1)}Z" fill="#3a3733" fill-rule="evenodd"/>` + [.1,.16,.26,.45].map(s => `<rect x="${X(-.9,s)}" y="${HY - 330 * s}" width="${440 * s}" height="${16 * s}" fill="#ffd98a"/>`).join('');
  if (o.park) for (const s of [.62, .4, .27]) g += place('car', s, .78, ['#8a9099', '#2f5d8c', '#b8a27a'][[.62, .4, .27].indexOf(s)]);
  if (o.works) for (const s of [.7, .48, .34, .25, .19]) g += `<g transform="translate(${X(.3 - s * .1, s)} ${Y(s)}) scale(${s * 3})"><path d="M-9 0L-3-34H3L9 0Z" fill="#f25c05"/><path d="M-6.500-14H6.500L5-22H-5Z" fill="#fff"/></g>`;
  objs.sort((a, b) => a[1] - b[1]).forEach(([k, s, l], i) => g += place(k, s, l, k === 'on' ? undefined : k === 'car' ? ['#c8102e', '#3d6db5', '#e9e9e4'][i % 3] : undefined).replace(/$/, '') + (k === 'on' && n ? `<circle cx="${X(l, s)}" cy="${Y(s) - 110 * s}" r="${150 * s}" fill="#fff8c222"/>` : ''));
  if (o.light) g += `<rect x="654" y="190" width="9" height="170" fill="#777"/>` + light(o.light, 658, 120, 1.05);
  if (o.sign) { const ids = o.sign.split(','), big = ids.length > 1 ? 104 : 128; const px = 640, top = 58; g += `<rect x="${px - 4}" y="${top + 60}" width="8" height="250" fill="#8b9096"/>`; let y = top; for (const id of ids) { const m = /^M/.test(id); const h = m ? 44 : big; g += `<image href="${signURL(id)}" x="${px - 75}" y="${y}" width="150" height="${h}"/>`; y += h + 4; } }
  if (n && !o.tunnel) g += `<path d="M130 450L${HX - (o.main ? 30 : 110)} ${Y(o.main ? .03 : .24)}H${HX + (o.main ? 60 : 150)}L690 450Z" fill="#fff3c0" opacity=".2"/>`;
  if (o.fog) g += `<rect width="800" height="450" fill="url(#fg)"/>`;
  if (o.rain) { g += '<g stroke="#e8f1f6" stroke-width="2" opacity=".55">'; for (let i = 0; i < 70; i++) { const x = (i * 137) % 800, y = (i * 83) % 400; g += `<path d="M${x} ${y}l-6 20"/>`; } g += '</g>'; }
  if (o.snow) { g += '<g fill="#fff">'; for (let i = 0; i < 80; i++) g += `<circle cx="${(i * 137) % 800}" cy="${(i * 89) % 420}" r="${2 + i % 3}"/>`; g += '</g>'; }
  if (o.sun) g += '<circle cx="450" cy="150" r="170" fill="#fff6c9" opacity=".5"/><circle cx="450" cy="150" r="90" fill="#fffbe6" opacity=".8"/><circle cx="450" cy="150" r="38" fill="#fff"/>';
  // dashboard: automatic gearbox, so the display shows D
  g += `<path d="M0 450V408Q400 366 800 408V450Z" fill="#15171a"/><path d="M118 450A150 150 0 0 1 418 450" fill="none" stroke="#000" stroke-width="24"/><path d="M118 450A150 150 0 0 1 418 450" fill="none" stroke="#2c3036" stroke-width="16"/>`;
  g += `<rect x="196" y="392" width="146" height="50" rx="9" fill="#05070a"/><text x="256" y="428" font-size="32" font-weight="700" fill="#fff" text-anchor="end">${esc(o.speed ?? 50)}</text><text x="262" y="428" font-size="13" fill="#b9c2ca">km/h</text><text x="318" y="428" font-size="24" font-weight="700" fill="#7be0a5" text-anchor="middle">${o.gear || 'D'}</text>`;
  if (o.gps) g += `<rect x="520" y="352" width="130" height="80" rx="8" fill="#0a0d10"/><path d="M585 424V390H620M612 380L624 390L612 400" stroke="#58b4ff" stroke-width="8" fill="none"/>`;
  const id = 'g' + (drive.n = (drive.n || 0) + 1);
  return `<svg viewBox="0 0 800 450" role="img" aria-label="Situation de conduite"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="${HY}"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="${id}f" x2="0" y2="1"><stop offset=".15" stop-color="#d9dddd" stop-opacity=".55"/><stop offset=".47" stop-color="#e2e5e4" stop-opacity=".97"/><stop offset=".62" stop-color="#d9dddd" stop-opacity=".6"/><stop offset="1" stop-color="#d9dddd" stop-opacity="0"/></linearGradient></defs>${g.replaceAll('url(#sk)', `url(#${id})`).replaceAll('url(#fg)', `url(#${id}f)`)}</svg>`;
}

/* ---------- junction from above ---------- */
const COL = { me: '#e2001a', blue: '#2f6fd0', yellow: '#f0b400', green: '#2c8a4b', white: '#f4f4f0' };
const ROT = { S: 0, W: 90, N: 180, E: 270 };
const topcar = (c, me) => c === 'tram' ? '<rect x="-14" y="-52" width="28" height="104" rx="8" fill="#e9e4d5" stroke="#1d7a6d" stroke-width="5"/><path d="M-8-40H8M-8 40H8" stroke="#22303c" stroke-width="6"/>'
  : c === 'bike' ? '<path d="M0-18V18" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M-9-9H9" stroke="#111" stroke-width="3"/><ellipse cy="1" rx="8" ry="6" fill="#d8e021"/><circle r="5" fill="#d33"/>'
  : c === 'ped' ? '<ellipse rx="11" ry="6" fill="#e0592a"/><circle r="5.500" fill="#5b3a22"/>'
  : c === 'fire' ? '<rect x="-14" y="-32" width="28" height="64" rx="4" fill="#c8102e"/><rect x="-11" y="-27" width="22" height="9" fill="#22303c"/><circle cx="-7" cy="-13" r="5" fill="#4f95ff"/><circle cx="7" cy="-13" r="5" fill="#4f95ff"/><circle cy="-13" r="20" fill="#4f95ff44"/><path d="M-6 0V28M6 0V28M-6 7H6M-6 14H6M-6 21H6" stroke="#fff" stroke-width="2"/>'
  : `<rect x="-14" y="-25" width="28" height="50" rx="8" fill="${COL[c] || c}" stroke="#0006"/><path d="M-10-10Q0-16 10-10L9-3H-9Z" fill="#22303c"/><path d="M-9 15H9L10 19H-10Z" fill="#22303c"/><path d="M-11-23H-5M5-23H11" stroke="#fff6c9" stroke-width="3"/>`;
function top(arg) {
  const o = Object.fromEntries(arg.split(/\s+/).map(t => { const i = t.indexOf('='); return i < 0 ? [t, true] : [t.slice(0, i), t.slice(i + 1)]; }));
  const arms = o.arms || 'NESW', cx = 260, cy = 180, w = 46; let g = '<rect x="-60" y="-60" width="640" height="480" fill="#8fb069"/>';
  g += o.town ? '<g fill="#d9cbb0"><rect width="188" height="110"/><rect x="332" width="188" height="110"/><rect y="250" width="188" height="110"/><rect x="332" y="250" width="188" height="110"/></g>' : '<g fill="#5d8a45"><circle cx="70" cy="60" r="34"/><circle cx="120" cy="80" r="22"/><circle cx="430" cy="300" r="36"/><circle cx="82" cy="310" r="26"/></g>';
  const R = { S: `<rect x="${cx - w}" y="${cy}" width="${2 * w}" height="240"/>`, N: `<rect x="${cx - w}" y="-60" width="${2 * w}" height="${cy + 60}"/>`, W: `<rect x="-60" y="${cy - w}" width="${cx + 60}" height="${2 * w}"/>`, E: `<rect x="${cx}" y="${cy - w}" width="320" height="${2 * w}"/>` };
  g += '<g fill="#62676b">' + [...arms].map(a => R[a]).join('') + (o.round ? `<circle cx="${cx}" cy="${cy}" r="112"/>` : `<rect x="${cx - w}" y="${cy - w}" width="${2 * w}" height="${2 * w}"/>`) + '</g>';
  if (o.round) g += `<circle cx="${cx}" cy="${cy}" r="48" fill="#8fb069" stroke="#ded9cb" stroke-width="7"/><path d="M${cx - 12} ${cy - 24}A27 27 0 1 0 ${cx + 22} ${cy - 16}" fill="none" stroke="#fff" stroke-width="5"/>`;
  const rr = o.round ? 112 : w;
  for (const a of arms) { const len = a === 'W' || a === 'E' ? 320 : 240; g += `<g transform="rotate(${ROT[a]} ${cx} ${cy})"><path d="M${cx} ${cy + rr + 8}V${cy + len}" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>${(o.lines || '').includes(a) || o.round ? `<path d="M${cx + 4} ${cy + rr + 4}H${cx + w - 3}" stroke="#fff" stroke-width="7" ${o.round || (o.lines || '').includes(a + 'd') ? 'stroke-dasharray="9 6"' : ''}/>` : ''}${(o.zebra || '').includes(a) ? [0, 1, 2, 3, 4, 5].map(i => `<rect x="${cx - w + 4 + i * 15}" y="${cy + rr + 12}" width="8" height="26" fill="#fff"/>`).join('') : ''}</g>`; }
  if (o.rails) g += `<path d="M0 ${cy - 8}H520M0 ${cy + 8}H520" stroke="#cfd2d6" stroke-width="3"/>`;
  const tags = [], P = { up: `M${cx + 23} 0V-104`, right: `M${cx + 23} 0V-22Q${cx + 23}-52 ${cx + 52}-52H${cx + 96}`, left: `M${cx + 23} 0V-62Q${cx + 23}-98 ${cx - 14}-98H${cx - 72}` };
  for (const v of (o.v || '').split(',').filter(Boolean)) {
    let [from, c, go, off] = v.split(':'); const me = c === 'me', rot = ROT[from], y = cy + rr + 48 + (+off || 0), x = cx + (c === 'bike' ? 41 : 23);
    if (from === 'R') { const a = +go * Math.PI / 180; g += `<g transform="translate(${cx + 80 * Math.cos(a)} ${cy + 80 * Math.sin(a)}) rotate(${+go})">${topcar(c)}</g>`; tags.push([cx + 80 * Math.cos(a), cy + 80 * Math.sin(a), c]); continue; }
    if (!o.round && go && go !== 'none') { const yy = y - 30; const d = go === 'up' ? `M${x} ${yy}V${cy - 80}` : go === 'right' ? `M${x} ${yy}V${cy + 44}Q${x} ${cy + 23} ${x + 24} ${cy + 23}H${cx + 104}` : `M${x} ${yy}V${cy + 6}Q${x} ${cy - 23} ${x - 30} ${cy - 23}H${cx - 88}`; const col = me ? '#fff' : '#ffe27a'; g += `<g transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"><path d="${d}" stroke-dasharray="1 11"/><path d="${go === 'up' ? `M${x - 9} ${cy - 74}L${x} ${cy - 88}L${x + 9} ${cy - 74}` : go === 'right' ? `M${cx + 98} ${cy + 14}L${cx + 112} ${cy + 23}L${cx + 98} ${cy + 32}` : `M${cx - 82} ${cy - 32}L${cx - 96} ${cy - 23}L${cx - 82} ${cy - 14}`}"/></g>`; }
    g += `<g transform="rotate(${rot} ${cx} ${cy}) translate(${x} ${y})">${topcar(c)}</g>`;
    const r = rot * Math.PI / 180, dx = x - cx, dy = y - cy; tags.push([cx + dx * Math.cos(r) - dy * Math.sin(r), cy + dx * Math.sin(r) + dy * Math.cos(r), c]);
  }
  for (const s of (o.sign || '').split(',').filter(Boolean)) { const [a, id] = s.split(':'), r = ROT[a] * Math.PI / 180, dx = w + 30, dy = rr + 34; g += `<image href="${signURL(id)}" x="${cx + dx * Math.cos(r) - dy * Math.sin(r) - 25}" y="${cy + dx * Math.sin(r) + dy * Math.cos(r) - 25}" width="50" height="50"/>`; }
  for (const s of (o.light || '').split(',').filter(Boolean)) { const [a, st] = s.split(':'), r = ROT[a] * Math.PI / 180, dx = w + 28, dy = rr + 30; g += light(st, cx + dx * Math.cos(r) - dy * Math.sin(r), cy + dx * Math.sin(r) + dy * Math.cos(r), .5); }
  tags.forEach(([x, y, c]) => { if (c === 'me') g += `<g><rect x="${x + 20}" y="${y + 6}" width="50" height="22" rx="4" fill="#fff"/><text x="${x + 45}" y="${y + 22}" font-size="14" font-weight="700" text-anchor="middle" fill="#111">Vous</text></g>`; });
  return `<svg viewBox="${o.round ? '-52 -36 624 432' : '0 0 520 360'}" role="img" aria-label="Intersection vue du dessus">${g}</svg>`;
}

/* ---------- dashboard lamps ---------- */
const LAMP = {
  oil: ['#ff3b30', 'M12 58H26V46L44 38L58 50L84 40V46L62 72H30V60M84 54Q90 62 84 66Q78 62 84 54M38 38V30M32 30H44'],
  battery: ['#ff3b30', 'M16 34H84V74H16ZM26 34V26H38V34M62 34V26H74V34M26 54H40M60 54H74M67 47V61'],
  temp: ['#ff3b30', 'M50 20V54M50 20H60M50 32H60M50 44H60M42 58A10 10 0 1 0 58 58M14 70Q22 62 30 70M70 70Q78 62 86 70M14 84Q26 76 38 84T62 84T86 84'],
  brake: ['#ff3b30', 'M50 22A28 28 0 1 0 50.100 22M14 24Q-2 50 14 76M86 24Q102 50 86 76M50 34V56M50 64V67'],
  belt: ['#ff3b30', 'M50 14A9 9 0 1 0 50.100 14M34 86V52Q34 38 50 38T66 52V86M36 44L64 76M28 86H72'],
  airbag: ['#ff3b30', 'M28 18A9 9 0 1 0 28.100 18M28 42L36 74H64M28 42L18 80M68 32A16 16 0 1 0 68.100 32'],
  door: ['#ff3b30', 'M34 14H66L72 34V66L66 86H34L28 66V34ZM28 40L8 56M72 40L92 56'],
  engine: ['#ffab1a', 'M28 36H40V28H34M46 28H34M40 36H62L70 46H78V40H86V72H78V66H70V74H40L30 64H22V72H14V42H22V50H28Z'],
  abs: ['#ffab1a', 'M50 20A30 30 0 1 0 50.100 20M12 24Q-4 50 12 76M88 24Q104 50 88 76', 'ABS'],
  esp: ['#ffab1a', 'M26 44L32 26H68L74 44V58H26ZM34 58V64M66 58V64M30 72Q42 78 30 90M60 72Q72 78 60 90'],
  tyre: ['#ffab1a', 'M26 22Q8 50 26 74H74Q92 50 74 22M26 74V82M38 74V82M50 74V82M62 74V82M74 74V82M50 30V54M50 62V65'],
  fuel: ['#ffab1a', 'M24 82V20H58V82M18 82H64M30 28H52V46H30ZM58 50H68V70Q76 78 80 66V36L70 26'],
  fogr: ['#ffab1a', 'M56 24Q20 24 20 50T56 76ZM66 34H92M66 50H92M66 66H92M80 24Q72 38 80 50T80 76'],
  fogf: ['#35d06f', 'M44 24Q80 24 80 50T44 76ZM34 30L8 38M34 48L8 56M34 66L8 74M22 22Q14 38 22 50T22 80'],
  dipped: ['#35d06f', 'M50 24Q86 24 86 50T50 76ZM40 28L12 38M40 42L12 52M40 56L12 66M40 70L12 80'],
  side: ['#35d06f', 'M40 30Q18 34 18 50T40 70ZM60 30Q82 34 82 50T60 70ZM4 36L10 40M2 50H10M4 64L10 60M96 36L90 40M98 50H90M96 64L90 60'],
  main: ['#4d9bff', 'M50 24Q86 24 86 50T50 76ZM40 30H10M40 44H10M40 57H10M40 70H10'],
  hazard: ['#ff3b30', 'M50 16L88 82H12ZM50 36L70 72H30Z'],
};
const lamp = k => { const [c, d, t] = LAMP[k]; return `<svg class="lamp" viewBox="0 0 120 120" role="img" aria-label="Voyant du tableau de bord"><rect width="120" height="120" rx="20" fill="#101215"/><g transform="translate(10 10)"><path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${t ? `<text x="50" y="58" font-size="21" font-weight="800" text-anchor="middle" fill="${c}">${t}</text>` : ''}</g></svg>`; };

/* ---------- police officer ---------- */
function agent(k) {
  const town = '<rect width="520" height="360" fill="#bfe0f2"/><rect y="215" width="520" height="145" fill="#62676b"/><rect width="120" height="215" fill="#d8c7a8"/><rect x="400" width="120" height="215" fill="#c9b18c"/><path d="M0 285H170M350 285H520" stroke="#fff" stroke-width="5" stroke-dasharray="34 22"/>';
  const N = '#1c2b4a', leg = '<path d="M-15 0V-86M15 0V-86" stroke="#1c2b4a" stroke-width="22" stroke-linecap="round"/>', head = (p) => `<circle cy="-190" r="21" fill="#c98d64"/><path d="M-24-198Q0-226 24-198Z" fill="${N}"/><path d="${p ? 'M14-200H40V-194H16Z' : 'M-22-199H22V-193H-22Z'}" fill="#0e1830"/>${p ? '<circle cx="12" cy="-189" r="2.500"/>' : '<circle cx="-8" cy="-187" r="2.500"/><circle cx="8" cy="-187" r="2.500"/>'}`;
  const body = w => `<path d="M${-w}-166Q0-176 ${w}-166L${w - 3}-80H${3 - w}Z" fill="#d8e021"/><path d="M${-w}-128H${w}M${3 - w}-100H${w - 3}" stroke="#eef1f3" stroke-width="9"/>`;
  const arm = d => `<path d="${d}" stroke="${N}" stroke-width="17" stroke-linecap="round" fill="none"/>`, hand = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff"/>`;
  const f = k === 'side' ? '<path d="M-3 0V-86M7 0V-86" stroke="#152038" stroke-width="22" stroke-linecap="round"/>' + body(19) + arm('M0-152L6-110') + head(1)
    : k === 'arm' ? leg + body(30) + arm('M-28-156L-34-100') + arm('M28-156L36-250') + hand(37, -262) + head()
    : leg + body(30) + arm('M-28-154H-108') + arm('M28-154H108') + hand(-120, -154) + hand(120, -154) + head();
  return `<svg viewBox="0 0 520 360" role="img" aria-label="Agent de circulation">${town}<ellipse cx="260" cy="322" rx="58" ry="9" fill="#0004"/><g transform="translate(260 320) scale(1.05)">${f}</g></svg>`;
}

const stopbar = a => { const [v, r, b] = a.split(',').map(Number), m = 150; return `<div class="stopbar"><b>${v} km/h</b><div><i style="width:${r / m * 100}%"><span>${r} m</span></i><i class="b" style="width:${b / m * 100}%"><span>${b} m</span></i><em>${r + b} m</em></div></div>`; };

window.draw = v => {
  if (!v) return '';
  const i = v.indexOf(':'), k = v.slice(0, i), a = v.slice(i + 1);
  if (k === 'sign') return `<div class="signs">${a.split(',').map(x => signImg(x)).join('')}</div>`;
  if (k === 'drive') return drive(a);
  if (k === 'top') return top(a);
  if (k === 'light') return `<svg viewBox="0 0 520 260" role="img" aria-label="Feu tricolore"><rect width="520" height="260" fill="#bfe0f2"/><rect y="215" width="520" height="45" fill="#62676b"/><rect x="255" y="180" width="10" height="50" fill="#666"/>${light(a, 260, 118, 1.35)}</svg>`;
  if (k === 'dash') return `<div class="lamps">${a.split(',').map(lamp).join('')}</div>`;
  if (k === 'agent') return agent(a);
  if (k === 'stop') return a.split(';').map(stopbar).join('');
  return '';
};
window.signImg = signImg; window.esc = esc; window.LAMPS = LAMP;
}

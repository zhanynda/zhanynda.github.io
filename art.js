/* «Жанында» иллюстрациялары: бір қаңқадан жасалған кейіпкерлер мен көріністер (SVG мәтінін қайтарады) */
(function (root) {
  const C = { ink: '#0b3b3c', teal: '#0f5b5a', teal2: '#2f8480', mint: '#a9d3c8', coral: '#f4603f', coral2: '#c9432a', sun: '#ffcf4d', cream: '#fff6df', skin: '#eab88e', skin2: '#d79c70', hair: '#2a1f1d', white: '#fffdf6', brown: '#8a5a3c' };
  let uid = 0;
  const line = (pts, w, c) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* y — жамбас деңгейі. arms/legs: [шынтақ|тізе, қол|табан] координаттары */
  function person(o) {
    const p = Object.assign({ x: 0, y: 0, s: 1, flip: 1, top: C.coral, topDark: C.coral2, pants: C.ink, skin: C.skin, hair: C.hair, look: 'boy', tilt: 0, head: 0, smile: 1, back: '', hold: '', eyes: 1 }, o);
    const arms = p.arms || [[[-50, -70], [-46, -18]], [[50, -70], [46, -18]]];
    const legs = p.legs || [[[-16, 70], [-18, 142]], [[16, 70], [18, 142]]];
    const id = 'c' + (++uid), apa = p.look === 'apa';
    const leg = l => line([[l[0][0] > 0 ? 14 : -14, 0], ...l], 30, p.pants) + `<path d="M${l[1][0] - 16} ${l[1][1] + 14}h36a14 14 0 0 0-14-16h-22z" fill="${p.shoe || C.hair}"/>`;
    const arm = (a, side, c) => line([[side * 32, -112], ...a], 25, c) + `<circle cx="${a[1][0]}" cy="${a[1][1]}" r="12" fill="${p.skin}"/>`;
    const body = apa ? `<path d="M-38-126Q0-142 38-126L50 6Q${p.seat ? '84 20 88 60' : '58 90 62 118'}H-${p.seat ? 46 : 62}Q-58 60-50 6Z"/>` : `<path d="M-42-118Q-40-134 0-136Q40-134 42-118L36 12Q0 22-36 12Z"/>`;
    const hair = { boy: `<path d="M-37-184Q-42-226 0-228Q42-226 37-184Q30-204 10-206Q-20-202-37-184Z" fill="${p.hair}"/>`,
      girl: `<path d="M-37-176Q-44-228 0-229Q44-228 38-176Q30-206 4-208Q-26-204-37-176Z" fill="${p.hair}"/>`,
      kid: `<path d="M-37-184Q-40-224 0-226Q40-224 37-184Q20-200 0-200T-37-184Z" fill="${p.hair}"/>`,
      man: `<path d="M-37-186Q-38-222 0-224Q38-222 37-186L31-200H-31Z" fill="${p.hair}"/><path d="M-30-170Q0-128 30-170Q28-142 0-140Q-28-142-30-170Z" fill="${p.hair}"/>`, apa: '' }[p.look];
    const backHair = p.look === 'girl' ? `<path d="M-40-190Q-54-120-38-104H38Q54-120 40-190Z" fill="${p.hair}"/>` : '';
    const scarf = apa ? `<path fill-rule="evenodd" d="M0-236Q-52-234-50-180Q-50-136-34-120Q0-104 34-120Q50-136 50-180Q52-234 0-236ZM0-212Q32-210 31-176Q28-144 0-142Q-28-144-31-176Q-32-210 0-212Z" fill="${p.scarf || C.white}"/>` + [[-38, -200], [-22, -220], [4, -225], [28, -215], [41, -190], [-42, -170], [42, -164], [-32, -134], [-10, -124], [14, -125], [34, -138]].map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="4" fill="${C.coral}"/>`).join('') : '';
    const eye = p.eyes ? `<circle cx="-11" cy="-177" r="3.6" fill="${C.hair}"/><circle cx="15" cy="-177" r="3.6" fill="${C.hair}"/>` : `<path d="M-16-176q5 5 10 0M10-176q5 5 10 0" fill="none" stroke="${C.hair}" stroke-width="3" stroke-linecap="round"/>`;
    const mouth = p.smile > .2 && p.smile < .5 ? `<path d="M-6-157H10" stroke="#8c2f22" stroke-width="3" stroke-linecap="round"/>` : p.smile > .5 ? `<path d="M-9-160Q2-147 13-160Z" fill="#8c2f22"/>` : `<path d="M-6-155Q2-160 10-155" fill="none" stroke="#8c2f22" stroke-width="3" stroke-linecap="round"/>`;
    return `<g transform="translate(${p.x} ${p.y}) scale(${p.s * p.flip} ${p.s})"><g transform="rotate(${p.tilt})">
      ${apa && !p.seat ? `<path d="M-30 110h26v34h-30zM6 110h26l4 34H6z" fill="${C.hair}"/>` : apa ? '' : leg(legs[0])}${apa && p.seat ? leg([[62, 26], [64, 108]]) : ''}
      ${arm(arms[0], -1, p.topDark)}${backHair}${p.back}${apa ? '' : leg(legs[1])}
      <clipPath id="${id}">${body}</clipPath><g fill="${p.top}">${body}</g><rect x="8" y="-150" width="90" height="280" fill="#000" opacity=".1" clip-path="url(#${id})"/>
      <rect x="-13" y="-150" width="26" height="28" rx="12" fill="${C.skin2}"/>
      <g transform="rotate(${p.head} 0 -140)"><ellipse cx="0" cy="-178" rx="36" ry="39" fill="${p.skin}"/><path d="M12-216Q38-206 36-176Q32-146 6-139Q26-160 24-184Q22-204 12-216Z" fill="${C.skin2}" opacity=".5"/>${hair}${scarf}
        <path d="M-17-188q6-5 12-1M9-189q6-4 12 1" stroke="${apa ? '#8d8580' : C.hair}" stroke-width="3" fill="none" stroke-linecap="round"/>${eye}<path d="M3-174q5 8-1 10" stroke="${C.skin2}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-19" cy="-164" r="6" fill="${C.coral}" opacity=".35"/><circle cx="23" cy="-164" r="6" fill="${C.coral}" opacity=".35"/>${mouth}</g>
      ${p.front || ''}${arm(arms[1], 1, p.top)}${p.hold}</g></g>`;
  }

  const bag = (x, y, c, inner = '') => `<g transform="translate(${x} ${y})"><path d="M-10 0Q0-22 10 0" fill="none" stroke="${C.brown}" stroke-width="4"/>${inner}<path d="M-24 0h48l-5 54h-38z" fill="${c}"/><path d="M6 0h18l-5 54H4z" fill="#000" opacity=".1"/></g>`;
  const food = `<path d="M-16 4q-6-28 2-34q8 8 4 34z" fill="${C.teal2}"/><rect x="0" y="-30" width="11" height="34" rx="5" fill="${C.sun}"/>`;
  const cross = `<path d="M-5 14h10v9h9v10h-9v9h-10v-9h-9v-10h9z" fill="${C.coral}" transform="translate(0 0)"/>`;
  const pack = `<rect x="-58" y="-124" width="40" height="96" rx="16" fill="${C.teal}"/>`;
  const phone = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-13" y="-24" width="26" height="44" rx="5" fill="${C.ink}"/><rect x="-10" y="-20" width="20" height="34" rx="2" fill="${C.mint}"/></g>`;

  const arman = o => person(Object.assign({ look: 'boy', back: pack, pants: C.ink }, o));
  const apa = o => person(Object.assign({ look: 'apa', top: C.teal2, topDark: C.teal, scarf: C.white }, o));

  function peaks(y, h, c, snow, W = 1920) {
    const P = [[-60, .1], [150, .62], [300, .4], [520, .95], [700, .55], [900, .78], [1080, .5], [1330, 1], [1520, .6], [1720, .82], [1980, .2]];
    let d = `M-60 ${y}`; P.forEach(([x, k]) => d += `L${x} ${y - h * k}`); d += `L${W + 60} ${y}Z`;
    let s = ''; if (snow) P.forEach(([x, k], i) => { if (k < .6 || !P[i + 1]) return; const t = y - h * k, L = P[i - 1], R = P[i + 1], q = .34, l = [x + (L[0] - x) * q, t + (y - h * L[1] - t) * q], r = [x + (R[0] - x) * q, t + (y - h * R[1] - t) * q]; s += `<path d="M${x} ${t}L${l}L${x - 34} ${l[1] - 16}L${x - 8} ${l[1] + 22}L${x + 26} ${r[1] - 14}L${r}Z" fill="${snow}"/>`; });
    return `<path d="${d}" fill="${c}"/>${s}`;
  }
  function block(x, y, w, h, c, side, lit = []) {
    let s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * .82}" y="${y - h}" width="${w * .18}" height="${h}" fill="${side}"/><rect x="${x - 8}" y="${y - h - 12}" width="${w + 16}" height="16" fill="${side}"/>`;
    const nx = Math.floor((w * .8) / 58), ny = Math.floor((h - 70) / 72);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const on = lit.includes(j * nx + i); s += `<rect x="${x + 20 + i * 58}" y="${y - h + 28 + j * 72}" width="34" height="42" rx="3" fill="${on ? C.sun : 'var(--win,#0f5b5a)'}" ${on ? '' : 'opacity=".55"'}/>`; }
    return s + `<path d="M${x + w * .36} ${y}v-52a24 24 0 0 1 48 0v52z" fill="${C.ink}"/>`;
  }
  const tree = (x, y, s, c, c2) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0L-4-90H4L7 0Z" fill="${C.brown}"/><path d="M0-40L-34-70M2-55L30-88" stroke="${C.brown}" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-138" rx="62" ry="74" fill="${c}"/><path d="M20-207Q62-190 62-138Q60-84 16-66Q44-110 38-150Q36-184 20-207Z" fill="${c2}"/></g>`;
  const shadow = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .11}" fill="#0b3b3c" opacity=".2"/>`;
  function chairMan(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(10, 62, 100)}<path d="M-46-96V-6H40" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>${person({ look: 'man', top: C.sun, topDark: '#dfa927', pants: C.teal, y: -20, legs: [[[62, 4], [72, 56]], [[66, 8], [78, 60]]], arms: [[[-46, -66], [-8, -30]], [[46, -72], [74, -108]]] })}<circle cx="-14" cy="14" r="48" fill="none" stroke="${C.ink}" stroke-width="9"/><circle cx="-14" cy="14" r="38" fill="none" stroke="${C.mint}" stroke-width="3"/><path d="M-14-24V52M-52 14H24M-41-13L13 41M13-13L-41 41" stroke="${C.ink}" stroke-width="2.5"/><circle cx="70" cy="50" r="13" fill="none" stroke="${C.ink}" stroke-width="7"/></g>`;
  }

  /* --- Көріністер. t: уақыт (бейнероликте қозғалыс үшін) --- */
  function courtyard(o = {}) {
    const sky = o.sky || 'var(--sky,#ffcf4d)', far = o.far || 'var(--far,#8fc3b6)', near = o.near || 'var(--near,#4d9c92)', gr = o.ground || 'var(--ground,#f3b13c)', gr2 = o.path || 'var(--path,#ffe6a3)';
    return `<rect x="-60" y="-60" width="2040" height="1200" fill="${sky}"/>${o.sun === 0 ? '' : `<circle cx="1610" cy="210" r="88" fill="var(--sun,#fff6df)"/>`}
      ${peaks(700, 420, far, 'var(--snow,#fffdf6)')}<rect x="-60" y="740" width="2040" height="70" fill="${near}"/>${peaks(745, 210, near)}
      ${block(940, 800, 300, 400, 'var(--b1,#fff6df)', 'var(--b1s,#e9cf98)', o.lit || [2, 9, 12])}${block(1650, 800, 320, 500, 'var(--b2,#f58a63)', 'var(--b2s,#d8653f)', o.lit2 || [1, 7, 18])}${block(1300, 800, 270, 290, 'var(--b3,#cfe5da)', 'var(--b3s,#9cc8bb)', [3])}
      ${tree(880, 810, 1.15, C.teal2, C.teal)}${tree(1610, 806, .95, C.teal2, C.teal)}
      <rect x="-60" y="796" width="2040" height="360" fill="${gr}"/><path d="M-60 1140Q700 860 1980 880V1140Z" fill="${gr2}"/>`;
  }
  const people = () => `${shadow(1130, 968, 90)}${shadow(1262, 968, 90)}
      ${arman({ x: 1130, y: 812, s: 1.1, head: 4, arms: [[[-56, -62], [-60, -4]], [[52, -70], [84, -60]]], hold: '', front: bag(-60, 6, C.white, food) })}
      ${apa({ x: 1268, y: 824, s: 1, flip: -1, eyes: 0, arms: [[[-52, -74], [-40, -26]], [[46, -76], [54, -54]]] })}
      ${shadow(1690, 990, 90)}${person({ x: 1700, y: 826, s: 1.1, flip: -1, look: 'girl', top: C.teal, topDark: C.ink, pants: C.coral, head: -5, legs: [[[-26, 70], [-44, 138]], [[22, 68], [30, 142]]], arms: [[[-46, -70], [-30, -20]], [[52, -84], [78, -124]]] })}${chairMan(1500, 906, 1.1)}`;
  const hero = () => courtyard() + people();

  function kitchen(o = {}) {
    const n = o.night !== 0;
    return `<rect x="-60" y="-60" width="2040" height="1200" fill="${o.wall || '#0f5b5a'}"/><rect x="-60" y="880" width="2040" height="260" fill="${o.floor || '#0b3b3c'}"/>
     <rect x="250" y="130" width="560" height="520" rx="10" fill="${C.cream}"/><clipPath id="w${o.k || 0}"><rect x="274" y="154" width="512" height="472"/></clipPath><g clip-path="url(#w${o.k || 0})"><rect x="274" y="154" width="512" height="472" fill="${n ? '#17405a' : '#ffcf4d'}"/><g transform="translate(210 220) scale(.4 .6)">${peaks(700, 420, n ? '#2b6275' : '#8fc3b6', n ? '#9fc3cf' : '#fffdf6')}</g><g transform="translate(-40 200) scale(.56)">${block(620, 800, 300, 380, n ? '#0e2f42' : '#f58a63', n ? '#0a2333' : '#d8653f', [1, 6, 11])}${block(1050, 800, 330, 270, n ? '#0e2f42' : '#fff6df', n ? '#0a2333' : '#e9cf98', [4, 5])}</g>${(o.snow || []).map(f => `<circle cx="${f[0]}" cy="${f[1]}" r="${f[2]}" fill="#fffdf6" opacity=".85"/>`).join('')}</g><path d="M530 154V626M274 380H786" stroke="${C.cream}" stroke-width="16"/><rect x="226" y="640" width="608" height="26" rx="6" fill="#e9cf98"/>
     <path d="M200 100H860" stroke="${C.brown}" stroke-width="10" stroke-linecap="round"/><path d="M206 104Q300 104 326 104Q322 360 210 610Z" fill="${C.coral}"/><path d="M854 104Q760 104 734 104Q738 360 850 610Z" fill="${C.coral}"/><path d="M854 104H800Q800 380 850 610Z" fill="${C.coral2}"/>
     <g transform="translate(1290 0)"><path d="M0-60V150" stroke="${C.ink}" stroke-width="6"/><path d="M-90 220Q-70 140 0 140T90 220Z" fill="${C.sun}"/><ellipse cx="0" cy="222" rx="90" ry="12" fill="${C.cream}"/>${o.glow === 0 ? '' : `<path d="M-90 224L-420 900H420L90 224Z" fill="${C.sun}" opacity=".13"/>`}</g>`;
  }
  const table = (x, y, w, extra = '') => `<path d="M${x + 60} ${y}V${y + 250}M${x + w - 60} ${y}V${y + 250}" stroke="${C.brown}" stroke-width="22" stroke-linecap="round"/><rect x="${x}" y="${y - 14}" width="${w}" height="30" rx="12" fill="#b97a50"/><path d="M${x + 90} ${y - 14}H${x + w - 90}L${x + w - 70} ${y + 56}H${x + 70}Z" fill="${C.white}"/><path d="M${x + 76} ${y + 36}H${x + w - 76}" stroke="${C.coral}" stroke-width="8" stroke-dasharray="20 14"/>${extra}`;
  const bowl = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30-30H30Q28 0 8 0H-8Q-28 0-30-30Z" fill="${C.white}"/><path d="M-30-30H30L28-20H-28Z" fill="${C.teal2}"/><ellipse cx="0" cy="-30" rx="30" ry="6" fill="#b5673a"/></g>`;
  const stool = (x, y) => `<path d="M${x - 40} ${y}L${x - 52} ${y + 150}M${x + 40} ${y}L${x + 52} ${y + 150}" stroke="${C.brown}" stroke-width="14" stroke-linecap="round"/><rect x="${x - 62}" y="${y - 10}" width="124" height="22" rx="10" fill="#b97a50"/>`;
  const pills = (x, y) => `<g transform="translate(${x} ${y}) rotate(-6)"><rect x="-48" y="-62" width="96" height="62" rx="5" fill="${C.white}"/><rect x="-48" y="-62" width="96" height="18" rx="5" fill="${C.coral}"/><path d="M-6-36h12v9h9v11h-9v9h-12v-9h-9v-11h9z" fill="${C.coral}"/><path d="M48-62l26-16v20l-26 14z" fill="#d9cfb6"/></g>`;
  const baursak = (x, y) => `<path d="M${x - 80} ${y - 26}H${x + 80}Q${x + 60} ${y} ${x + 30} ${y}H${x - 30}Q${x - 60} ${y} ${x - 80} ${y - 26}Z" fill="${C.coral}"/>` + [[-50, -34], [-18, -38], [16, -36], [48, -33], [-32, -56], [2, -60], [34, -54]].map(b => `<circle cx="${x + b[0]}" cy="${y + b[1]}" r="19" fill="#e09a45"/><circle cx="${x + b[0] - 5}" cy="${y + b[1] - 6}" r="6" fill="#f3bf72"/>`).join('');

  const alone = (o = {}) => kitchen(o) + stool(1160, 740) + apa({ x: 1160, y: 700, s: 1.45, seat: 1, smile: 0, head: 8 + (o.nod || 0), arms: [[[-50, -64], [10, -34]], [[58, -66], [70, -92]]], hold: phone(74, -112, 10) }) + table(1210, 735, 520, pills(1490, 722) + bowl(1630, 722, 1.1));
  const tea = (o = {}) => kitchen(Object.assign({ wall: '#2f8480', floor: '#0f5b5a', night: 0 }, o)) + stool(1010, 740) + apa({ x: 1010, y: 700, s: 1.4, seat: 1, eyes: 0, head: 5 + (o.nod || 0), arms: [[[-50, -64], [10, -34]], [[62, -58], [84, -82]]], hold: bowl(92, -78, .8) }) + stool(1700, 740) + arman({ x: 1700, y: 712, s: 1.4, flip: -1, back: '', eyes: 0, head: 4 - (o.nod || 0), legs: [[[58, 14], [60, 100]], [[64, 10], [70, 104]]], arms: [[[-50, -64], [6, -40]], [[60, -56], [88, -90]]] }) + table(1080, 735, 560, baursak(1360, 722) + bowl(1530, 722, 1.1) + bowl(1230, 722, .01)) + '';
  const bench = (o = {}) => `<rect x="-60" y="-60" width="2040" height="1200" fill="#ffe6a3"/><rect x="-60" y="860" width="2040" height="280" fill="#f3b13c"/>${[0, 1, 2].map(i => `<g transform="translate(${1010 + i * 330} 0)"><path d="M0 700V260A120 120 0 0 1 240 260V700Z" fill="${C.white}"/><path d="M18 684V262A102 102 0 0 1 222 262V684Z" fill="#8fc3b6"/><path d="M18 684V560L90 480L150 540L222 470V684Z" fill="#4d9c92"/><path d="M120 162V684M18 420H222" stroke="${C.white}" stroke-width="12"/></g>`).join('')}
     ${shadow(1370, 978, 330)}<path d="M1120 770V970M1620 770V970" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><rect x="1070" y="750" width="600" height="30" rx="12" fill="${C.brown}"/><rect x="1070" y="640" width="600" height="46" rx="14" fill="${C.brown}"/>
     ${arman({ x: 1340, y: 726, s: 1.45, head: 9 + (o.nod || 0), smile: o.smile || .3, legs: [[[50, 14], [44, 142]], [[60, 12], [68, 142]]], arms: [[[-48, -64], [10, -48]], [[58, -62], [66, -92]]], hold: phone(72, -112, 10) })}<g transform="translate(1540 748)"><rect x="-40" y="-70" width="86" height="70" rx="10" fill="${C.teal}"/><rect x="-20" y="-40" width="46" height="26" rx="5" fill="${C.teal2}"/></g>`;
  function walk(o = {}) {
    const a = Math.sin((o.t || .35) * 7), b = -a, x = o.x == null ? 1120 : o.x;
    const L = k => [[28 * k + 6, 68], [k > 0 ? 58 * k : 62 * k, 138 - 18 * Math.max(0, -k)]], A = k => [[-44 * k - 6, -66], [-40 * k + 22, -20]];
    return courtyard({ sky: '#17405a', far: '#3f7686', near: '#2b6275', ground: '#dfeceb', path: '#fffdf6', lit: [0, 2, 3, 6, 9, 12, 13], lit2: [1, 3, 7, 10, 14, 18], sun: 0 }).replace(/var\(--b1,[^)]*\)/g, '#2f6c7c').replace(/var\(--b1s,[^)]*\)/g, '#235663').replace(/var\(--b2,[^)]*\)/g, '#1f5262').replace(/var\(--b2s,[^)]*\)/g, '#173f4d').replace(/var\(--b3,[^)]*\)/g, '#2a6170').replace(/var\(--b3s,[^)]*\)/g, '#1f4b58').replace(/var\(--snow,[^)]*\)/g, '#d6e8ea') +
      `<circle cx="1480" cy="180" r="60" fill="#fff6df"/>${shadow(x, 1010, 110)}${arman({ x, y: 820 - Math.abs(a) * 8, s: 1.3, tilt: 4, legs: [L(a), L(b)], arms: [A(b), A(a)], hold: bag(A(a)[1][0], A(a)[1][1] + 4, C.white, '').replace('</g>', cross + '</g>') })}${(o.snow || []).map(f => `<circle cx="${f[0]}" cy="${f[1]}" r="${f[2]}" fill="#fffdf6" opacity=".9"/>`).join('')}`;
  }
  const logo = (a = C.coral, b = C.teal, m = C.ink) => `<path d="M24 42L50 82" stroke="${a}" stroke-width="22" stroke-linecap="round"/><path d="M76 42L50 82" stroke="${b}" stroke-width="22" stroke-linecap="round"/><circle cx="50" cy="82" r="11" fill="${m}"/><circle cx="20" cy="16" r="12" fill="${a}"/><circle cx="80" cy="16" r="12" fill="${b}"/>`;
  const svg = (inner, vb = '0 0 1920 1080', attr = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${attr}>${inner}</svg>`;
  const api = { C, person, arman, apa, hero, courtyard, people, alone, tea, bench, walk, logo, svg, phone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ART = api;
})(typeof window !== 'undefined' ? window : this);

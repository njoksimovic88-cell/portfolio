// Skrol, slike po fazama, osvrtanje po stanu i tekst. Pokret vodi GSAP.
{
const $ = id => document.getElementById(id), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true }); // adresna traka na telefonu ne sme da pomera scenu
const dodir = matchMedia('(pointer:coarse)').matches, slab = navigator.connection?.saveData || navigator.deviceMemory <= 3; // slabiji telefon: samo slike

/* ---------- podaci ---------- */
// naziv, opis, stanje levog i desnog stana ka reci (84 m²); ostali stanovi u opisu
const S = [
  ['Prizemlje', 'Dva lokala, ostava za bicikle i zajednička bašta. Lokali su izdati.'],
  ['1. sprat', 'Dva stana ka reci i dva manja ka dvorištu.', 'prodat', 'prodat'],
  ['2. sprat', 'Dva stana ka reci i dva manja ka dvorištu.', 'prodat', 'slobodan'],
  ['3. sprat', 'Dva stana ka reci i jedan ka dvorištu.', 'prodat', 'rezervisan'],
  ['4. sprat', 'Dva stana ka reci i jedan ka dvorištu.', 'slobodan', 'slobodan'],
  ['5. sprat', 'Dva stana ka reci i jedan ka dvorištu.', 'rezervisan', 'slobodan'],
  ['6. sprat', 'Dva stana ka reci i jedan ka dvorištu.', 'slobodan', 'slobodan'],
  ['7. sprat', 'Jedan stan na celom spratu, terasa od 118 m² ka reci.', 'slobodan']];
// tekst za obilazak: stan na vrhu i stan na nižim spratovima
const TXT = {
  vrh: [['Dnevna soba', 'Uđite u dnevnu sobu', 'Prevucite prstom ili mišem i osvrnite se po stanu.'], ['Trpezarija', 'Kuhinja i trpezarija u jednom potezu', 'Bez pregradnih zidova: sto za osmoro, ostrvo i radna ploča u istom prostoru.'], ['Terasa', 'Terasa sa pogledom na reku', 'Četiri metra dubine, celom širinom zgrade. Dovoljno za garnituru, ležaljke i zelenilo.']],
  stan: [['Dnevna soba', 'Dnevna soba sa kuhinjom', 'Staklo sa dve strane, pa svetlo ulazi od podneva do zalaska.'], ['Spavaća soba', 'Spavaća soba', 'Staklo od poda do plafona, a hrastove letve napolju prave hlad.'], ['Lođa', 'Lođa ka reci', 'Četrnaest kvadrata pod krovom, sa izlazom iz dnevne sobe.']]
};
// obrisi stanova na slici zgrade, u delovima širine i visine slike (d računar, m telefon)
const OBLIK = {"d00":[[0.496,0.7866],[0.4004,0.9015],[0.4958,0.7215],[0.3997,0.8154],[0.7887,0.8223],[0.7883,0.9664],[0.7891,0.7506],[0.7889,0.8685]],"d1-1":[[0.535,0.8251],[0.5348,0.7343],[0.3997,0.807],[0.399,0.7204]],"d11":[[0.6297,0.8377],[0.6298,0.744],[0.789,0.859],[0.7895,0.7604]],"d2-1":[[0.5348,0.7255],[0.5345,0.634],[0.399,0.7119],[0.3984,0.6247]],"d21":[[0.6298,0.7349],[0.6298,0.6405],[0.7896,0.7508],[0.7902,0.6515]],"d3-1":[[0.5345,0.6252],[0.5342,0.5331],[0.3983,0.6163],[0.3977,0.5285]],"d31":[[0.6298,0.6314],[0.6299,0.5363],[0.7902,0.6419],[0.7908,0.5418]],"d4-1":[[0.5342,0.5242],[0.534,0.4315],[0.3976,0.52],[0.397,0.4316]],"d41":[[0.6299,0.5271],[0.6299,0.4314],[0.7909,0.5321],[0.7914,0.4313]],"d5-1":[[0.5339,0.4225],[0.5337,0.3292],[0.3969,0.423],[0.3963,0.3341]],"d51":[[0.6299,0.4221],[0.63,0.3258],[0.7915,0.4215],[0.7921,0.32]],"d6-1":[[0.5337,0.3202],[0.5334,0.2262],[0.3962,0.3255],[0.3955,0.236]],"d61":[[0.63,0.3164],[0.63,0.2194],[0.7921,0.3101],[0.7927,0.2078]],"d70":[[0.494,0.2789],[0.4012,0.2303],[0.4937,0.2006],[0.4005,0.1272],[0.7919,0.263],[0.7928,0.2018],[0.7925,0.1765],[0.7934,0.0841]],"m00":[[0.284,0.514],[0.137,0.5643],[0.2837,0.4766],[0.1362,0.5182],[0.807,0.5304],[0.7815,0.5898],[0.8076,0.4902],[0.7821,0.5393]],"m1-1":[[0.3663,0.5211],[0.366,0.4732],[0.1362,0.5137],[0.1354,0.4674]],"m11":[[0.5238,0.5261],[0.5239,0.4771],[0.7822,0.5344],[0.7828,0.4836]],"m2-1":[[0.366,0.4685],[0.3657,0.4204],[0.1353,0.4629],[0.1346,0.4164]],"m21":[[0.5239,0.4724],[0.5239,0.4231],[0.7829,0.4787],[0.7836,0.4276]],"m3-1":[[0.3657,0.4157],[0.3654,0.3674],[0.1345,0.4119],[0.1337,0.3651]],"m31":[[0.5239,0.4184],[0.524,0.3689],[0.7836,0.4227],[0.7843,0.3714]],"m4-1":[[0.3654,0.3627],[0.3651,0.3141],[0.1336,0.3606],[0.1329,0.3137]],"m41":[[0.524,0.3641],[0.524,0.3144],[0.7843,0.3664],[0.785,0.3149]],"m5-1":[[0.365,0.3094],[0.3647,0.2606],[0.1328,0.3091],[0.132,0.2619]],"m51":[[0.524,0.3096],[0.5241,0.2596],[0.7851,0.3099],[0.7857,0.258]],"m6-1":[[0.3647,0.2558],[0.3644,0.2068],[0.1319,0.2574],[0.1311,0.21]],"m61":[[0.5241,0.2548],[0.5242,0.2045],[0.7858,0.253],[0.7865,0.2009]],"m70":[[0.2812,0.224],[0.1393,0.2064],[0.2807,0.1795],[0.1384,0.1517],[0.8114,0.2179],[0.7879,0.1971],[0.812,0.1699],[0.7887,0.137]]};
const FAZE = ['Početak', 'Temelj', 'Konstrukcija', 'Fasada', 'Spratovi', 'Dnevna soba', 'Trpezarija', 'Terasa'];
const F = [['Priprema i iskop', 'Dozvole, geomehanika, temeljna jama', 0, 4], ['Konstrukcija', 'Osam etaža, sprat na tri nedelje', 4, 6], ['Fasada i instalacije', 'Rade se uporedo, odozdo naviše', 9, 6], ['Završni radovi', 'Podovi, kupatila, stolarija', 14, 6], ['Tehnički prijem', 'Provera, uknjižba, predaja ključeva', 20, 2]];
$('spratovi').innerHTML = S.map((s, i) => `<button type="button" data-i="${i}" aria-label="${s[0]}">${i || 'P'}</button>`).join('');
$('nivoi').innerHTML = FAZE.map((n, i) => `<button type="button" data-i="${i}" aria-label="${n}"><span>${n}</span></button>`).join('');
$('faze').innerHTML = F.map(f => `<li><div><h3>${f[0]}</h3><p>${f[1]}</p></div><div class="traka"><i style="--a:${Math.min(f[2] / 22 * 100, 78)}%;--w:${Math.max(f[3] / 22 * 100, 22)}%">${f[3]} ${f[3] < 5 ? 'meseca' : 'meseci'}</i></div></li>`).join('');

/* ---------- slike: na svakoj stanici fotorealističan render, između njih 3D ---------- */
const stage = $('platno'), canvas = $('scena'), tour = $('obilazak'), steps = [...tour.querySelectorAll('article')], marks = [...$('nivoi').children], poly = document.querySelector('#obrub polygon');
const imgs = FAZE.map((_, i) => { if (!i) return $('prva'); const e = new Image(); e.className = 'slika'; e.alt = ''; $('obrub').before(e); return e; });
const st = { v: 0 };
let vw = 0, vh = 0, tall = false, act = -1, pick = 4, yaw = 0, pitch = 0, yG = 0, pG = 0, drag = null, ready = false, fits = [], side = 0, tura = 'vrh';
const hold = x => { const i = Math.floor(x), f = clamp((x - i - .16) / .68); return i + f * f * (3 - 2 * f); }; // stanica miruje, pa kamera krene
function need(i) { if (i < 0 || i > 7) return; const e = imgs[i], u = `slike/${tall ? 'm' : 'd'}${i > 4 && side ? 'efg'[i - 5] : i}.webp`; if (i ? e.dataset.u !== u : false) { e.dataset.u = u; e.src = u; } }
function place() { // osa kamere na slici mora da padne na istu tačku kao u 3D prikazu
  const wide = vw > 820;
  imgs.forEach((e, i) => {
    const room = i > 4, A = tall ? 830 / 1346 : room ? 16 / 9 : 1600 / 820, fx = tall || room ? .5 : .5 + .225 / A, fy = tall ? (room ? .4 : .35) : .5;
    const ax = wide && !room ? .63 : .5, ay = wide ? .5 : room ? .4 : .35, W = vh * A, X = ax * vw, Y = ay * vh;
    const k = Math.max(1, X / (fx * W), (vw - X) / ((1 - fx) * W), Y / (fy * vh), (vh - Y) / ((1 - fy) * vh)) * 1.002;
    e.style.cssText = `width:${W * k}px;height:${vh * k}px;left:${X - fx * W * k}px;top:${Y - fy * vh * k}px`; fits[i] = [X - fx * W * k, Y - fy * vh * k, W * k, vh * k];
  });
}
function outline() {
  const f = fits[4], q0 = OBLIK[(tall ? 'm' : 'd') + pick + side]; if (!f || !q0) return; const p = q0.map(([u, v]) => [f[0] + u * f[2], f[1] + v * f[3]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = q => { const o = []; for (const c of q) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (c[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (c[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(c); } o.pop(); return o; };
  poly.setAttribute('points', [...half(p), ...half(p.slice().reverse())].map(q => q.map(n => n.toFixed(1)).join()).join(' '));
}
function size() { vw = stage.clientWidth; vh = stage.clientHeight; tall = vw / vh < 1; window.sceneSize?.(vw, vh); place(); for (let i = act - 1; i < act + 2; i++) need(i); outline(); }
function enter(a) {
  if (a === act) return; act = a; yG = pG = 0; for (const i of [a, a + 1, a - 1]) need(i);
  steps.forEach((e, i) => { e.classList.toggle('on', i === a); e.inert = i !== a; }); marks.forEach((e, i) => e.setAttribute('aria-current', i === a ? 'step' : 'false'));
  stage.classList.toggle('soba', a > 4 && ready && !side); if (a > 3 && ready && !side) for (const n of [5, 6, 7]) if (Math.abs(n - a) < 2) window.loadPano?.(n, `slike/p${n}.webp`);
  if (!calm) reveal(steps[a]);
}
const splits = new Map();
function reveal(e) { // naslov izlazi red po red
  const h = e.querySelector('h1,h2'); splits.get(h)?.revert(); const sp = SplitText.create(h, { type: 'lines', mask: 'lines' }); splits.set(h, sp);
  gsap.from(sp.lines, { yPercent: 105, duration: .8, stagger: .09, ease: 'expo.out', onComplete: () => { sp.revert(); splits.delete(h); } });
  gsap.fromTo([...e.children].slice(1), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6, delay: .22, stagger: .08, ease: 'power2.out', clearProps: 'transform,opacity' });
}
function tick() {
  if (tour.getBoundingClientRect().bottom < 0) return;
  enter(Math.round(st.v)); yaw += (yG - yaw) * .14; pitch += (pG - pitch) * .14; if (Math.abs(yaw) + Math.abs(pitch) < .0006 && !yG && !pG) yaw = pitch = 0;
  const s = ready ? hold(st.v) : act, i = Math.round(s), still = Math.abs(s - i) < .004, turned = i > 4 && still && (yaw || pitch);
  imgs.forEach((e, j) => { const on = j === i && still && !turned && (e.complete && e.naturalWidth > 0); if (on !== e.classList.contains('on')) { if (on || ready || imgs[i].naturalWidth) e.classList.toggle('on', on); } });
  $('obrub').classList.toggle('on', imgs[4].classList.contains('on') && Math.abs(st.v - 4) < .18);
  if (!ready && !calm) imgs.forEach((e, j) => { const d = st.v - j; if (Math.abs(d) < 1.1) e.style.scale = (j === 4 ? 1 : 1.06 + .12 * clamp(d, -.5, .5)).toFixed(4); }); // bez 3D-a: blago primicanje
  if (ready) { const shown = imgs[i].classList.contains('on'); if (!shown || performance.now() - (tick.t || 0) < 700) window.sceneDraw?.(s, turned ? yaw : 0, turned ? pitch : 0, turned ? i : 0); if (!shown) tick.t = performance.now();
    const now = performance.now(); if (!shown) { const g = now - (tick.p || now); if (g > 55 && g < 600) tick.n = (tick.n || 0) + 1; else tick.n = Math.max(0, (tick.n || 0) - .5); if (dodir && tick.n > 22) bez3d(); } tick.p = now; }
}
function bez3d() { ready = false; window.sceneDraw = null; canvas.remove(); stage.classList.remove('soba'); yaw = pitch = yG = pG = 0; } // telefon ne stiže: prelazi na slike
window.scenaSpremna = () => { if (!window.sceneDraw) return; imgs.forEach(e => e.style.scale = ''); ready = true; izaberi(pick, side); size(); window.sceneDraw(hold(st.v)); canvas.classList.add('on'); outline(); act = -1; enter(Math.round(st.v)); };

/* ---------- skrol ---------- */
gsap.to(st, { v: 7, ease: 'none', scrollTrigger: { trigger: tour, start: 'top top', end: 'bottom bottom', scrub: calm ? true : .7, snap: calm ? undefined : { snapTo: 1 / 7, directional: false, inertia: false, duration: { min: .25, max: .8 }, delay: .12, ease: 'power2.inOut' } } });
const go = i => { const r = tour.getBoundingClientRect(), y = scrollY + r.top + (r.height - innerHeight) * i / 7; calm ? scrollTo(0, y) : gsap.to(window, { scrollTo: { y, autoKill: true }, duration: clamp(Math.abs(y - scrollY) / 1400, .9, 3.2), ease: 'power2.inOut' }); };
$('nivoi').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
$('kreni').addEventListener('click', () => go(1));
// izbor sprata i stana; sg: -1 levi, 1 desni, 0 ceo sprat
const strana = sg => sg < 0 ? 'levi' : 'desni';
function izaberi(i, sg) {
  const f = S[pick = i], dva = i > 0 && i < 7; if (!dva) sg = 0; else if (!sg) sg = f[3] === 'slobodan' || f[2] !== 'slobodan' ? 1 : -1;
  const nova = side !== sg || sg; side = sg;
  [...$('spratovi').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  $('stanovi').innerHTML = dva ? [-1, 1].map(q => `<button type="button" data-s="${q}" aria-pressed="${q === sg}"><b>${q < 0 ? 'Levi' : 'Desni'} stan</b>84 m², ${f[q < 0 ? 2 : 3]}</button>`).join('') : i ? `<button type="button" data-s="0" aria-pressed="true"><b>Stan na vrhu</b>220 m², ${f[2]}</button>` : '';
  $('opis').innerHTML = `<strong>${f[0]}</strong>${f[1]}`;
  $('obidji').textContent = i ? dva ? `Obiđi ${strana(sg)} stan` : 'Obiđi stan na vrhu' : 'Obiđi stan na vrhu';
  window.setApt?.(i, sg || 1);
  if (nova) { // novi tekst i slike za naredne tri stanice
    TXT[tura = sg ? 'stan' : 'vrh'].forEach((t, k) => { const a = steps[k + 5]; a.querySelector('h2').textContent = t[1]; a.querySelector('p').textContent = (sg && !k ? `${f[0]}, ${strana(sg)} stan. ` : '') + t[2]; const m = marks[k + 5]; m.firstChild.textContent = t[0]; m.setAttribute('aria-label', t[0]); });
    for (let k = 5; k < 8; k++) { imgs[k].classList.toggle('mir', sg < 0); need(k); }
  }
  outline();
}
$('spratovi').addEventListener('click', e => { const b = e.target.closest('button'); if (b) izaberi(+b.dataset.i); });
$('stanovi').addEventListener('click', e => { const b = e.target.closest('button'); if (b) izaberi(pick, +b.dataset.s); });
$('obidji').addEventListener('click', () => go(5));

/* ---------- osvrtanje prevlačenjem ---------- */
stage.addEventListener('pointerdown', e => { if (act < 5 || side || e.target.closest('button,a')) return; drag = [e.clientX, e.clientY, yG, pG]; });
addEventListener('pointermove', e => { if (!drag) return; yG = drag[2] + (e.clientX - drag[0]) * .0045; if (e.pointerType === 'mouse') pG = clamp(drag[3] + (e.clientY - drag[1]) * .003, -.7, .7); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => drag = null);

/* ---------- donji odeljci ---------- */
if (!calm) {
  gsap.from('.traka i', { scaleX: 0, transformOrigin: 'left', duration: .9, stagger: .14, ease: 'expo.out', scrollTrigger: { trigger: '#faze', start: 'top 78%' } });
  for (const e of document.querySelectorAll('#izbliza img')) gsap.fromTo(e, { yPercent: 0 }, { yPercent: -10.5, ease: 'none', scrollTrigger: { trigger: e.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
}
const glava = document.querySelector('header'), meri = () => glava.classList.toggle('pun', tour.getBoundingClientRect().bottom < 70);
addEventListener('scroll', meri, { passive: true }); meri();
new ResizeObserver(size).observe(stage);
size(); izaberi(4, 1); enter(0); gsap.ticker.add(tick);

/* ---------- 3D se učitava tek kad su slika i tekst već na ekranu ---------- */
window.LAKO = dodir;
const skripta = u => new Promise((ok, ne) => { const e = document.createElement('script'); e.src = u; e.onload = ok; e.onerror = ne; document.head.append(e); });
const ucitaj3d = () => skripta('three.min.js').then(() => skripta('scene.js')).then(() => window.scenaSpremna()).catch(() => {});
if (!slab) { const kreni = () => setTimeout(ucitaj3d, dodir ? 900 : 150); document.readyState === 'complete' ? kreni() : addEventListener('load', kreni); }
}

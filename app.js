{
const $ = id => document.getElementById(id), M = window.SPRITES, cv = $('cv'), stage = $('stage'); let g = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const T = {
 az: { title: 'Buketiniz', rose: 'Qızılgül', peo: 'Pion', hyd: 'Hortenziya', scan: 'Bağ gülü', tul: 'Lalə', chr: 'Xrizantema', orc: 'Orxideya', car: 'Qərənfil', eus: 'Eustoma', sun: 'Günəbaxan', lil: 'Zanbaq', gyps: 'Gipsofila', euc: 'Evkalipt', ai: 'Mənim üçün yığ', wrap: 'Bük', pack: 'Qablaşdırma', done: 'Hazırdır', buy: 'Sifariş et', shop: 'Mağaza ekranına baxın', mine: 'Sifarişlərim', color: 'Rəng', rib: 'Lent', del: 'Çıxar', skip: 'Keç', about: 'Bu prototipdir: qiymətlər nümunədir, “Mənim üçün yığ” hazır ssenari ilə işləyir.', by: '3D çiçəklərin müəllifləri (lisenziya CC BY 4.0, rəngi və forması dəyişdirilib):', ok: 'Bağla', undo: 'Geri al', clear: 'Təmizlə', wait: 'Çiçəklər hazırlanır…',
  hint: 'Çiçəyə toxunun və ya onu buketə çəkin', edit: 'Rəngini dəyişin və ya yerini çəkin', full: 'Buket doludur: bir çiçək çıxarın', sum: (n, p) => `${n} budaq, təxminən ${p} ₼`,
  occ: ['Ad günü', 'Görüş', 'Yubiley'], ask: 'Hansı münasibət üçün?', back: 'Geri', say: { green: 'Əvvəlcə yaşıl fon', heart: 'Ortaya ən gözəl çiçək', side: 'Ətrafına digər çiçəklər', air: 'Gipsofila yüngüllük verir', swap: 'Bu ikisi yer dəyişsə, daha yaxşıdır', wrap: 'Bükürük və lent bağlayırıq', box: 'Qutuya düzürük', done: 'Buketiniz hazırdır' } },
 ru: { title: 'Ваш букет', rose: 'Роза', peo: 'Пион', hyd: 'Гортензия', scan: 'Садовая', tul: 'Тюльпан', chr: 'Хризантема', orc: 'Орхидея', car: 'Гвоздика', eus: 'Эустома', sun: 'Подсолнух', lil: 'Лилия', gyps: 'Гипсофила', euc: 'Эвкалипт', ai: 'Собери за меня', wrap: 'Завернуть', pack: 'Упаковка', done: 'Готово', buy: 'Заказать', shop: 'Посмотреть экран магазина', mine: 'Мои заказы', color: 'Цвет', rib: 'Лента', del: 'Убрать', skip: 'Пропустить', about: 'Это прототип: цены для примера, «Собери за меня» работает по готовому сценарию.', by: 'Авторы 3D-цветов (лицензия CC BY 4.0, цвет и форма изменены):', ok: 'Закрыть', undo: 'Отменить', clear: 'Очистить', wait: 'Готовим цветы…',
  hint: 'Коснитесь цветка или перетащите его в букет', edit: 'Смените цвет или перетащите цветок', full: 'Букет полный: уберите один цветок', sum: (n, p) => `Стеблей: ${n}, около ${p} ₼`,
  occ: ['День рождения', 'Свидание', 'Юбилей'], ask: 'По какому поводу?', back: 'Назад', say: { green: 'Сначала зелёный фон', heart: 'В центр самый красивый цветок', side: 'Вокруг него остальные', air: 'Гипсофила добавит воздуха', swap: 'Эти два лучше поменять местами', wrap: 'Заворачиваем и завязываем ленту', box: 'Ставим в коробку', done: 'Ваш букет готов' } } };
let lang = 'az'; try { lang = localStorage.fcLang === 'ru' ? 'ru' : 'az' } catch {}
const t = () => T[lang];
// nv - ракурсы, k - масштаб, neck - от головки до голого стебля (в единицах), R - радиус места, p - цена, rot - насколько наклоняется к краю
const K = {
  rose: { nv: 3, k: .80, neck: .64, R: .170, p: 4 }, peo: { nv: 2, k: .74, neck: .66, R: .285, p: 8 }, hyd: { nv: 2, k: .80, neck: .70, R: .31, p: 12 }, scan: { nv: 2, k: .80, neck: .64, R: .170, p: 5 },
  eus: { nv: 2, k: .84, neck: .30, R: .180, p: 4 }, sun: { nv: 2, k: .74, neck: .30, R: .235, p: 5 }, lil: { nv: 2, k: .74, neck: .30, R: .235, p: 7 },
  tul: { nv: 2, k: .96, neck: .30, R: .150, p: 3, rot: 1.0 }, chr: { nv: 2, k: .74, neck: .36, R: .215, p: 4 }, orc: { nv: 2, k: .62, neck: .66, R: .25, p: 15, rot: .5 }, car: { nv: 2, k: .88, neck: .70, R: .165, p: 2 },
  gyps: { nv: 2, k: .66, neck: .62, R: .17, p: 3 }, euc: { nv: 2, k: .66, neck: .72, R: .13, p: 2 } };
const COL = { rose: { pink: '#e9a0a3', white: '#fbf3ea', lilac: '#cbabd6', peach: '#f5b48e', hot: '#dc3f83', red: '#a81e2f' }, peo: { pink: '#eb9ab4', white: '#f7e6e3', coral: '#f08a74' }, hyd: { blue: '#7f88d8', pink: '#c795cf', white: '#eceee2' }, eus: { white: '#f6f0e6', lilac: '#a98fd2', pink: '#eeb0c3' }, lil: { white: '#f7f3ea', pink: '#e57fa6' }, tul: { sun: '#f3a53f', pink: '#ee9fb8', red: '#a81e2f' }, chr: { white: '#f8f2e4', yellow: '#efc24a', pink: '#e8a2bb' }, orc: { lilac: '#c7a3d0', white: '#f1ecf2' }, car: { red: '#b3182a', pink: '#ee9ab2', white: '#f3ece4' } };
const MAX = 36, pick = {}; for (const k in COL) pick[k] = Object.keys(COL[k])[0]; for (const k in K) if (!M[k + (pick[k] ? '_' + pick[k] : '') + '_0']) delete K[k];
// ---------- упаковка ----------
// цвета: название для чтения вслух az, ru
const C = { milk: ['#f5f1ec', 'süd rəngi', 'молочный'], white: ['#fbf9fa', 'ağ', 'белый'], blush: ['#f6bfc9', 'çəhrayı', 'розовый'], peach: ['#f8b796', 'şaftalı', 'персиковый'], lilac: ['#bfb4e8', 'yasəmən', 'сиреневый'], mint: ['#aedecb', 'nanə', 'мятный'], sky: ['#b0d0f0', 'mavi', 'голубой'], hot: ['#df4b8b', 'tünd çəhrayı', 'малиновый'], red: ['#c01f33', 'qırmızı', 'красный'], wine: ['#7a1b34', 'şərab', 'винный'], black: ['#2c292f', 'qara', 'чёрный'], sage: ['#a9b795', 'adaçayı', 'шалфейный'], olive: ['#7d8655', 'zeytun', 'оливковый'], green: ['#31503f', 'tünd yaşıl', 'тёмно-зелёный'], gold: ['#dcc08c', 'qızılı', 'золотистый'], kraft: ['#cfa36c', 'kraft', 'крафт'], brown: ['#8a5c38', 'qəhvəyi', 'коричневый'], clay: ['#cc7a50', 'terrakota', 'терракотовый'], grey: ['#a9a6ad', 'boz', 'серый'] };
const RIB = ['white', 'blush', 'red', 'wine', 'black', 'gold', 'olive', 'sky', 'lilac'], FILM = ['lilac', 'blush', 'milk', 'peach', 'mint', 'sky', 'hot', 'wine', 'black'];
// geo: y0 высота перевязки над полом, zc плоскость цветов, h выпуклость, le наклон к зрителю, el угол взгляда, R радиус места под цветы, ax/ay форма, w и t габариты, gw тень на полу
const RW = { y0: .50, zc: .74, h: .36, le: 22, el: 14, R: .70, ax: 1, ay: 1, hz: 0, w: .93, t: 1.80, gw: .42 }, TIE = { y0: .60, zc: .70, h: .36, le: 14, el: 14, R: .66, ax: 1, ay: 1, hz: 0, w: .86, t: 1.92, gw: .34 }, BOX = { y0: .13, zc: .86, h: .40, le: 6, el: 14, R: .66, ax: 1, ay: 1, hz: 0, w: .84, t: 1.72, gw: .86 };
// b задние слои, f передние: [спрайт, роль цвета]. c цвет упаковки, i внутренний слой, r лента. st: стебли видны. bow: готовый бант-наклейка [спрайт, x, y, масштаб]
// tie: лента обматывается и завязывается [вид: s узкая, w широкая вокруг коробки, j шпагат; x, y, масштаб (0: по толщине пучка), поворот, сжатие по ширине]
const PK = {
  none: { az: 'Qablaşdırmasız', ru: 'Без упаковки', p: 0, g: TIE, b: [], f: [], st: 1 },
  lent: { az: 'Yalnız lent', ru: 'Только лента', p: 3, g: TIE, b: [], f: [], st: 1, rib: 'blush', tie: ['s', 0, 0, 0] },
  film: { az: 'Dairəvi plyonka', ru: 'Круглая плёнка', p: 6, g: RW, b: [['p_filmB', 'c']], f: [['p_filmF', 'c']], c: FILM, def: 'black', rib: 'red', tie: ['s', 0, 0, 1.07] },
  duo: { az: 'İki qat plyonka', ru: 'Плёнка в два слоя', p: 7, g: RW, b: [['p_filmB', 'c'], ['p_tisB', 'i', 0, .95]], f: [['p_tisF', 'i', .055, .97], ['p_filmF', 'c']], c: FILM, def: 'lilac', rib: 'white', tie: ['s', 0, 0, 1.07] },
  kor: { az: 'Koreya üslubu', ru: 'Корейская', p: 9, g: { ...RW, y0: .44, h: .34, w: 1.0, t: 2.02, gw: .30 }, b: [['p_koraB', 'c'], ['p_korbB', 'l']], f: [['p_korbF', 'l'], ['p_koraF', 'c']], c: FILM, def: 'blush', rib: 'white', st: 1, tie: ['s', 0, 0, 1.0] },
  ple: { az: 'Plisse', ru: 'Плиссе веером', p: 9, g: { ...RW, w: 1.10, t: 1.92 }, b: [['p_pleB', 'c']], f: [['p_pleF', 'c']], c: FILM, def: 'lilac', rib: 'lilac', tie: ['s', 0, 0, 1.07] },
  kra: { az: 'Kraft kağız', ru: 'Крафт', p: 5, g: { ...RW, w: .96, t: 1.95 }, b: [['p_kraB', 'c']], f: [['p_kraF', 'c']], c: ['kraft', 'white', 'brown', 'black'], def: 'kraft', rib: 'white', tie: ['s', 0, 0, 1.03] },
  clr: { az: 'Şəffaf plyonka', ru: 'Прозрачная', p: 5, g: { ...RW, y0: .54, w: .95, t: 1.9, gw: .30 }, b: [['p_clrB', 'c']], f: [['p_clrF', 'c']], c: ['white', 'blush', 'lilac', 'sky'], def: 'white', rib: 'gold', st: 1, tie: ['s', 0, 0, 1.0] },
  con: { az: 'Konus', ru: 'Кулёк', p: 5, g: { ...RW, y0: .42, zc: 1.02, h: .22, le: 12, R: .47, w: .64, t: 2.26, gw: .34, gr: .62 }, b: [['p_conB', 'c']], f: [['p_conF', 'c']], c: ['sage', 'milk', 'blush', 'kraft', 'lilac', 'black'], def: 'sage', rib: 'gold', tie: ['s', 0, .03, .84] },
  news: { az: 'Qəzet naxışı', ru: 'Газетный принт', p: 5, g: { ...RW, y0: .42, zc: 1.02, h: .22, le: 12, R: .47, w: .64, t: 2.26, gw: .34, gr: .62 }, b: [['p_newsB', 'c']], f: [['p_newsF', 'c']], c: ['white', 'blush', 'kraft', 'sky'], def: 'blush', rib: 'wine', tie: ['s', 0, .03, .84] },
  bag: { az: 'Çantada', ru: 'В пакете', p: 10, g: { ...RW, y0: .60, w: .93, t: 1.95, gw: .66 }, b: [['p_bagB', 'k', -.52], ['p_filmB', 'c'], ['p_tisB', 'i', 0, .95]], f: [['p_tisF', 'i', .055, .97], ['p_filmF', 'c'], ['p_bagF', 'k', -.52]], c: FILM, def: 'peach', cut: 1 },
  hat: { az: 'Dairəvi qutu', ru: 'Шляпная коробка', p: 15, g: BOX, b: [['p_hat', 'c']], f: [], c: ['blush', 'milk', 'black', 'wine', 'sky', 'sage', 'hot'], def: 'blush', rib: 'white', tie: ['w', 0, .36, .825] },
  mac: { az: 'Makarunlu qutu', ru: 'Коробка с макарунами', p: 28, g: { ...BOX, y0: .27, t: 1.86 }, b: [['p_mac', 'c'], ['p_macs']], f: [], c: ['milk', 'blush', 'mint', 'sky', 'black'], def: 'milk' },
  heart: { az: 'Ürək qutu', ru: 'Коробка-сердце', p: 18, g: { ...BOX, y0: .52, zc: .40, h: .12, le: 0, el: 42, R: .66, hz: 1, w: .92, t: 1.62, gw: .72 }, b: [['p_heart', 'c']], f: [], c: ['black', 'red', 'blush', 'milk'], def: 'black', rib: 'gold', bow: ['p_bow', .43, -.11, .46] },
  oval: { az: 'Oval qutu', ru: 'Овальная коробка', p: 20, g: { ...BOX, y0: .11, zc: .55, h: .40, R: .68, ax: 1.20, ay: .80, w: 1.08, t: 1.45, gw: .98 }, b: [['p_oval', 'c']], f: [], c: ['green', 'wine', 'black', 'blush', 'grey'], def: 'green' },
  bas: { az: 'Səbət', ru: 'Плетёная корзина', p: 16, g: { ...BOX, y0: .12, zc: .60, h: .40, R: .66, t: 1.86, gw: .72 }, b: [['p_bas', 'c']], f: [], c: ['kraft', 'brown', 'white', 'blush'], def: 'kraft', rib: 'white', tie: ['s', .515, 1.25, .46, -.43] },
  crate: { az: 'Taxta yeşik', ru: 'Деревянный ящик', p: 14, g: { ...BOX, y0: .09, zc: .50, h: .40, R: .66, ax: 1.06, ay: .86, w: .90, t: 1.50, gw: .86 }, b: [['p_crate', 'c']], f: [], c: ['kraft', 'brown', 'white', 'blush'], def: 'kraft', rib: 'lilac', tie: ['s', .6235, 1.10, .42, 0, .75] },
  vase: { az: 'Keramik vaza', ru: 'Керамическая ваза', p: 24, g: { ...BOX, y0: .08, zc: .96, h: .44, R: .66, t: 1.86, gw: .56 }, b: [['p_vase', 'c']], f: [], c: ['milk', 'gold', 'sage', 'grey'], def: 'milk', rib: 'olive', tie: ['w', 0, .75, .53] },
  pot: { az: 'Dibçək', ru: 'Горшок', p: 12, g: { ...BOX, y0: .10, zc: .86, h: .42, R: .62, t: 1.72, gw: .58 }, b: [['p_pot', 'c']], f: [], c: ['clay', 'milk', 'sage', 'blush', 'black'], def: 'clay', rib: 'gold', tie: ['w', 0, .66, .672] } };
const pc = {}, rc = {}; for (const k in PK) { pc[k] = PK[k].def; rc[k] = PK[k].rib }
const SRC = n => window.INLINE?.[n] || `sprites/${n}.webp`;
let W = 0, H = 0, D = 1, S = 160, S0 = 160, SH = 3, ws = .6, wsT = .6, Z = 1, Rd = .3, ox = 0, oy = 0, oyT = 0, img = {}, fit = {}, items = [], uid = 1, sel = null, wrap = null, cur = null, wrapT = 0, tab = 'c', lastPack = 'duo', foc = 'rose', pfoc = 'duo', hist = [], mode = 'edit', ready = 0, run = 0, now = 0, tw = 0, rt = 0, rtD = 2.8, ties = 0, tr = .036;   // tw шпагат завязан на столько-то, rt лента, tr радиус пучка у перевязки
const isHead = i => i.t !== 'gyps' && i.t !== 'euc', nm = (ty, c, v) => c ? `${ty}_${c}_${v}` : `${ty}_${v}`, name = i => nm(i.t, i.c, i.v);
const lerp = (a, b, k) => a + (b - a) * k, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), io = k => k * k * k * (k * (6 * k - 15) + 10);
const wait = ms => new Promise(r => setTimeout(r, calm ? ms * .4 : ms)), buzz = n => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(n) } catch {} };

// ---------- композиция: плотный купол. Место цветка (u, v) на круге, потом круг выгибается и наклоняется к зрителю ----------
const G = { ...TIE }, geoOf = () => PK[wrap && count() ? wrap : 'none'].g, rad = Math.PI / 180;
const HEART = Array.from({ length: 48 }, (_, i) => { const a = i / 24 * Math.PI; return [16 * Math.sin(a) ** 3 / 17 * 1.16, ((13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17 + .10) * 1.16] });
const proj = (u, v) => projG(G, ws, u, v);
function projG(G, ws, u, v) {  // круг -> экран, в единицах от пола
  const x = u / ws, y = v / ws, z = G.zc + G.h * (1 - Math.min(1, (x * x / (G.ax * G.ax) + y * y / (G.ay * G.ay)) / (G.R * G.R))) - .1, q = cl(z / .6), a = G.le * rad * q * q * (3 - 2 * q), e = G.el * rad;
  return [u, (G.y0 + (y * Math.cos(a) - z * Math.sin(a)) * Math.sin(e) + (.1 + y * Math.sin(a) + z * Math.cos(a)) * Math.cos(e)) * ws];
}
function unproj(X, Y) { const m = .55 * G.R * G.ay * ws; let a = -1.05 * G.R * G.ay * ws, b = m; const t_ = proj(X, m)[1]; if (Y >= t_) return [X, Math.min(m + (Y - t_), .9 * G.R * G.ay * ws)]; for (let k = 0; k < 22; k++) { const c = (a + b) / 2; if (proj(X, c)[1] < Y) a = c; else b = c } return [X, (a + b) / 2] }
function inside(i, g_, w, r) {   // держим головку внутри формы упаковки
  if (g_.hz) { const k = g_.R * w; let bd = 1e9, bx = 0, by = 0, c = 0; for (let a = 0, b = 47; a < 48; b = a++) { const [x1, y1] = HEART[a], [x2, y2] = HEART[b], X1 = x1 * k, Y1 = y1 * k, X2 = x2 * k, Y2 = y2 * k, dx = X2 - X1, dy = Y2 - Y1, t_ = cl(((i.px - X1) * dx + (i.py - Y1) * dy) / (dx * dx + dy * dy)), qx = X1 + dx * t_, qy = Y1 + dy * t_, d = Math.hypot(i.px - qx, i.py - qy); if (d < bd) { bd = d; bx = qx; by = qy } if ((Y1 > i.py) !== (Y2 > i.py) && i.px < (X2 - X1) * (i.py - Y1) / (Y2 - Y1) + X1) c = !c }
    const need = r * .62; if (!c || bd < need) { let nx = (i.px - bx) / (bd || 1), ny = (i.py - by) / (bd || 1); if (!c) { nx = -nx; ny = -ny } i.px = bx + nx * need; i.py = by + ny * need } return }
  const L = Math.max(.001, Math.min(Rd * 1.04, g_.R * w) - r * .62), d = Math.hypot(i.px / g_.ax, i.py / g_.ay); if (d > L) { i.px *= L / d; i.py *= L / d }
}
function layout() {
  const g_ = geoOf(), live = items.filter(i => !i.out).sort((a, b) => a.o - b.o), rs = live.filter(isHead), gr = live.filter(i => !isHead(i)), sq = rs.reduce((s, i) => s + K[i.t].R ** 2, 0), N = rs.length;
  Rd = Math.max(.20, .70 * Math.sqrt(sq + gr.length * .003)); wsT = cl(Rd / g_.R, .56, 1.30); const Rm = g_.hz || g_.y0 < .3 ? Math.max(Rd, g_.R * wsT) : Rd, sp = Rm / Rd; Rd = Rm;
  let q = 0; rs.forEach((i, k) => { const a = K[i.t].R ** 2, r = N === 1 ? 0 : N === 2 ? .5 * K[i.t].R * 1.7 : Rm * .90 * Math.sqrt((q + a * .35) / sq), f = 1.9 + k * 2.39996; q += a; i.du = r * Math.cos(f) * g_.ax; i.dv = r * Math.sin(f) * g_.ay });
  const nk = {}; gr.forEach(i => { const k = nk[i.t] = (nk[i.t] ?? -1) + 1, m = gr.length, a = (i.t === 'gyps' ? [58, 128, 100, 160, 22, 80, 142, 40] : [90, 28, 152, 205, -25, 62, 118, 0, 180, 250, -70, 45, 135])[k % (i.t === 'gyps' ? 8 : 13)] * rad + (k > 12 ? .3 : 0) + (m === 1 ? -.35 : 0), r = Math.max(.12, Rm * (i.t === 'gyps' ? .90 : .94) * (g_.gr || 1)) + (N ? 0 : .06); i.du = r * Math.cos(a) * g_.ax; i.dv = r * Math.sin(a) * g_.ay });
  live.forEach(i => { if (i.pin) { i.du = i.pin.x; i.dv = i.pin.y } i.px = i.du; i.py = i.dv });
  for (let n = 0; n < 90; n++) {
    for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
      const A = rs[a], B = rs[b], m = (K[A.t].R + K[B.t].R) * (.86 * Math.max(1, sp * .9)); let dx = B.px - A.px, dy = B.py - A.py, d = Math.hypot(dx, dy) || .001; if (d >= m) continue;
      const f = (m - d) * .30 / d; dx *= f; dy *= f; if (!A.pin) { A.px -= dx; A.py -= dy } if (!B.pin) { B.px += dx; B.py += dy }
    }
    rs.forEach(i => { if (!i.pin) { i.px = lerp(i.px, i.du, .035); i.py = lerp(i.py, i.dv, .035) } if (N > 1 || i.pin) inside(i, g_, wsT, K[i.t].R) });
  }
  live.forEach((i, k) => { if (!isHead(i) && i.pin) inside(i, g_, wsT, 0); i.du = i.px; i.dv = i.py; i.gt = live.length < 2 ? 0 : Math.sqrt((k + .5) / live.length) * Math.sin(2.39996 * k + .6) });   // gt: место стебля в круглом пучке
}
const SW = { rose: .017, scan: .017, peo: .023, hyd: .025, eus: .026, sun: .033, lil: .024, tul: .039, chr: .023, orc: .018, car: .027, gyps: .011, euc: .014 };   // толщина стебля
// ---------- движение ----------
const isG = i => !isHead(i), rotOf = i => isG(i) ? Math.atan2(i.du, i.dv * .8 + (count() < 5 && !wrap ? .5 : .02)) : i.du / Math.max(.3, Rd) * .42 * (K[i.t].rot || 1) + (K[i.t].rot ? 0 : Math.sin(i.ph * 7) * .30);
function step(dt) {
  now += dt;
  const has = count() > 0, tgt = has && wrap && wrap !== 'none' ? wrap : null, g_ = geoOf(), e = 1 - Math.exp(-dt * (calm ? 30 : 4.6));
  if (cur !== tgt) { if (warm !== tgt) { warm = tgt; dye = tgt ? layers(tgt) : [] } if ((!cur || wrapT <= 0) && !dye.length) { cur = tgt; warm = 0; wrapT = 0; rt = 0; prune() } else wrapT = Math.max(0, wrapT - dt / .34) } else if (cur) wrapT = Math.min(1, wrapT + dt / 1.7);
  const land = items.filter(i => i.in > .6 && !i.out), bare = !wrap || wrap === 'none', Q = PK[cur || 'none'];
  if (land.length < 2 || mode === 'run') tw = Math.max(0, tw - dt / .5); else if (tw > 0 || (bare && !cur && land.length > 2 && (window.TIE?.jute || now > 7))) tw = calm ? 1 : Math.min(1, tw + dt / 2.8);
  if (cur && cur === tgt && Q.tie && rc[cur] && wrapT > .62) { if (!rt) rtD = mode === 'pack' && ties++ ? 1.9 : 2.8; rt = calm ? 1 : Math.min(1, rt + dt / rtD) }
  const hug = io(cl(Math.max(tw, Q.st ? rt : 1) * 4)), sr = Math.max(.027, Math.sqrt(land.reduce((q, i) => q + SW[i.t] ** 2, 0) / 3.1)) * (1.45 - .45 * hug); tr += (sr - tr) * e;   // лента затягивается, стебли сжимаются
  for (const i of items) i.tx += (i.gt * (tr - SW[i.t] / 2) - i.tx) * e;
  oy += (oyT - oy) * e; for (const k in G) G[k] += (g_[k] - G[k]) * e; ws += (wsT - ws) * e; Z += (Math.min(1.34, 1.06 / (g_.w * wsT), SH / (g_.t * wsT)) - Z) * e; S = S0 * Z;
  for (const i of items) if (!i.out) [i.gx, i.gy] = proj(i.du, i.dv);
  for (const i of items) {
    if (i.fly) {       // полёт по дуге: вверх из вазы, над букетом, мягко вниз на место
      const f = i.fly; f.t += dt / f.d; if (f.t < 0) continue; const k = io(cl(f.t)), q = 1 - k, tx = i.out ? f.x1 : i.gx, ty = i.out ? f.y1 : i.gy, a = q * q * q, b = 3 * q * q * k, c = 3 * q * k * k, d = k * k * k;
      i.x = a * f.x0 + b * f.x0 + c * (tx * 1.12) + d * tx; i.y = a * f.y0 + b * (f.y0 + f.up) + c * (ty + f.over) + d * ty;
      i.s = lerp(f.s0, i.out ? .7 : 1, io(cl(f.t * 1.25))); i.r = lerp(f.r0, i.out ? f.r1 : rotOf(i), io(cl(f.t * 1.05 - .05))); i.in = i.out ? 0 : cl((f.t - .55) / .45); i.a = i.out ? cl((1 - f.t) * 2.2) : 1; i.vx = i.vy = 0;
      if (f.t >= 1) { i.fly = null; if (i.out) i.dead = 1; else { i.in = 1; i.b = 0; push(i); f.done?.() } }
      continue;
    }
    const drag = i.drag, far = drag ? cl((Math.hypot(drag.x - i.gx, drag.y - i.gy) - .16) / .3) : 0; i.pull = (i.pull || 0) + (far - (i.pull || 0)) * Math.min(1, dt * 7); const kx = drag ? 260 : 46, dm = drag ? 26 : 9.6, X = drag ? drag.x : i.gx, Y = drag ? drag.y : i.gy;
    i.vx += ((X - i.x) * kx - i.vx * dm) * dt; i.vy += ((Y - i.y) * kx - i.vy * dm) * dt; i.x += i.vx * dt; i.y += i.vy * dt;
    const R = drag ? cl(i.vx * .12, -.4, .4) : rotOf(i); i.r += (R - i.r) * Math.min(1, dt * 12); i.s += ((drag ? 1.07 : 1) - i.s) * Math.min(1, dt * 9); i.a = 1; if (i.b < 1) i.b = Math.min(1, i.b + dt / 1.1);
  }
  items = items.filter(i => !i.dead);
}
const bloom = i => calm ? 1 : 1 + .10 * Math.sin(Math.PI * i.b) * (1 - i.b) + .005 * Math.sin(now * .9 + i.ph * 2);   // раскрывается, потом тихо дышит
const gust = x => Math.max(0, Math.sin(now * .42 - x * .5)) ** 5;   // волна сквозняка слева направо
function push(n) {     // соседи мягко раздвигаются от нового цветка
  for (const i of items) if (i !== n && !i.fly && !i.drag) { const dx = i.x - n.x, dy = i.y - n.y, d = Math.hypot(dx, dy) || .01, f = .34 * Math.exp(-d * 3.2); i.vx += dx / d * f; i.vy += dy / d * f - .05 * f }
}
// ---------- рисование ----------
let tint = {};
function prep() { fit = {}; tint = {} }
function fitted(n) {   // каждый спрайт один раз уменьшаем под экран: резко и быстро
  if (fit[n]) return fit[n]; const m = M[n], src = img[n]; if (!m || !src?.naturalWidth) return null;
  const q = n.split('_'), k = Math.min(1, S0 * 1.36 * D * (K[q[0] === 'st' ? q[1] : q[0]]?.k || 1.02) * 1.08 / m.ppu), c = document.createElement('canvas'); c.width = Math.round(m.w * k); c.height = Math.round(m.h * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); return fit[n] = { c, k };
}
const rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255);
const LUT = {};
function stain(x, w, h, hex) {
  const [F, up] = LUT[hex] ||= (() => { const T_ = rgb(hex), dark = Math.max(...T_) < .35 ? 1 : 0; return [T_.map(t_ => Float32Array.from({ length: 256 }, (_, L) => Math.min(1.06, Math.pow(t_, .90 + (1 - L / 255) * .62) * 1.02))), Float32Array.from({ length: 256 }, (_, L) => dark * Math.max(0, L / 255 - .72) * 190)] })(), d = x.getImageData(0, 0, w, h), a = d.data;
  for (let i = 0; i < a.length; i += 4) if (a[i + 3]) { const L = (a[i] * 77 + a[i + 1] * 151 + a[i + 2] * 28) >> 8; a[i] = a[i] * F[0][L] + up[L]; a[i + 1] = a[i + 1] * F[1][L] + up[L]; a[i + 2] = a[i + 2] * F[2][L] + up[L] } x.putImageData(d, 0, 0);
}
function dyed(n, hex, small) { // нейтральный спрайт красим: в тени цвет гуще, на чёрном остаются блики
  const key = n + hex; if (!small && tint[key]) return tint[key]; const m = M[n], src = small ? tinyOf(n)?.c : img[n]; if (!m || !(src?.naturalWidth || src?.width)) return null;
  const k = small ? tiny[n].k : Math.min(1, S0 * 1.36 * D / m.ppu), c = document.createElement('canvas'); c.width = Math.round(m.w * k); c.height = Math.round(m.h * k); const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height);
  if (hex) stain(x, c.width, c.height, hex);
  return small ? { c, k } : tint[key] = { c, k };
}
let dye = [], jobs = [], warm = 0, tiny = {}, TH = {};   // тяжёлое делаем по одному за кадр, чтобы ничего не замирало
const ends = q => ['B', 'F'].map(e => `p_t${q.tie[0]}${e}`).filter(n => M[n]);
const layers = k => [...PK[k].b, ...PK[k].f, ...(PK[k].bow && rc[k] ? [[PK[k].bow[0], 'r']] : []), ...(PK[k].tie && rc[k] ? ends(PK[k]).map(n => [n, 'r']) : [])].map(([n, r]) => [n, hue(k, r)]);
const chores = () => { if (dye.length) dyed(...dye.shift()); else jobs.shift()?.() };
function tinyOf(n) {   // маленькая копия спрайта для миниатюр
  if (tiny[n]) return tiny[n]; const m = M[n], src = img[n]; if (!m || !src?.naturalWidth) return null; const k = .28, c = document.createElement('canvas'); c.width = Math.round(m.w * k); c.height = Math.round(m.h * k); const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); return tiny[n] = { c, k };
}
function prune() { for (const k in tint) if (Object.keys(tint).length > 14) delete tint[k] }
const X = x => ox + x * S, Y = y => oy - y * S, tieY = () => G.y0 * ws;
function stem(i, sway, al) {   // один гибкий стебель: от головки через перевязку до среза, без стыков. free: стебель вынут из букета и висит под цветком
  const n = `st_${i.t}_${i.v}`, m = M[n], F = fitted(n); if (!F || al <= .01) return; const k = K[i.t].k * S / m.ppu * i.s, u = F.k, hy = m.head[1], fy = m.foot[1] - 2, cut = Math.min(fy - 4, hy + K[i.t].neck * m.ppu), q = held(i);
  const hx = X(i.x), hY = Y(i.y), full = (fy - hy) * k, dir = Math.atan2(i.x - i.tx, Math.max(.08, i.y - tieY())) * .5, L = (.40 + i.cut * .5) * ws * S, fr = i.r + sway, fx = -Math.sin(fr) * full, fY = Math.cos(fr) * full;
  let jx = X(i.tx), jy = Y(tieY()), ex = jx - Math.sin(dir) * L, ey = jy + Math.cos(dir) * L; if (q < 1) { jx = lerp(hx + fx * .6, jx, q); jy = lerp(hY + fY * .6, jy, q); ex = lerp(hx + fx, ex, q); ey = lerp(hY + fY, ey, q) }
  const a = Math.max(2, Math.hypot(jx - hx, jy - hY)), c = Math.max(2, Math.hypot(ex - jx, ey - jy)), ax = (jx - hx) / a, ay = (jy - hY) / a, cx = (ex - jx) / c, cy = (ey - jy) / c, bend = Math.abs(ax * cy - ay * cx), r = Math.min(a * .5, c * .6, .2 * S), T = a + c, nk = Math.min((cut - hy) * k, a * .92);
  // путь: прямая, плавный изгиб у перевязки, прямая. at_(s) даёт точку, cr(s) направление, row(s) строку картинки
  const at_ = s => { if (s <= a - r) return [hx + ax * s, hY + ay * s]; if (s >= a + r) return [jx + cx * (s - a), jy + cy * (s - a)]; const v = (s - a + r) / (2 * r), w = 1 - v; return [w * w * (jx - ax * r) + 2 * w * v * jx + v * v * (jx + cx * r), w * w * (jy - ay * r) + 2 * w * v * jy + v * v * (jy + cy * r)] };
  const cr = s => { const v = cl((s - a + r) / (2 * r)), x = lerp(ax, cx, v), y = lerp(ay, cy, v), l = Math.hypot(x, y) || 1; return [x / l, y / l] }, row = s => s < nk ? hy + s / nk * (cut - hy) : cut + (s - nk) / (T - nk) * (fy - cut), mid_ = y => m.c[0] + m.c[1] * (y - m.foot[1]);
  const N = bend < .012 ? 1 : Math.min(9, 3 + Math.ceil(bend * 14)), P = [0, nk, T]; for (let j = 0; j <= N; j++) P.push(a - r + 2 * r * j / N); P.sort((x, y) => x - y); g.globalAlpha = i.a * al;
  for (let j = 0; j < P.length - 1; j++) { const s0 = P[j], s1 = P[j + 1]; if (s1 - s0 < .4) { P[j + 1] = s0; continue } const [x0, y0] = at_(s0), [x1, y1] = at_(s1), [tx, ty] = cr((s0 + s1) / 2), r0 = row(s0), r1 = row(s1), c0 = mid_(r0), c1 = mid_(r1), vx = (x1 - x0 - ty * k * (c1 - c0)) / (r1 - r0), vy = (y1 - y0 + tx * k * (c1 - c0)) / (r1 - r0), o = j < P.length - 2 ? .9 / Math.hypot(vx, vy) : 0;
    g.save(); g.transform(ty * k, -tx * k, vx, vy, x0 - ty * k * c0 - vx * r0, y0 + tx * k * c0 - vy * r0); g.drawImage(F.c, 0, r0 * u, m.w * u, (r1 - r0 + o) * u, 0, r0, m.w, r1 - r0 + o); g.restore() }
  g.globalAlpha = 1;
}
const held = i => io(i.in) * (1 - io(i.out ? 0 : i.pull || 0));   // 1: стебель в пучке, 0: цветок в руке
function bloomHead(i, sway) {
  const n = name(i), m = M[n], F = fitted(n); if (!F) return; const k = K[i.t].k * S / m.ppu * i.s * bloom(i), hx = m.head[0], hy = m.head[1], fl = isHead(i) && !K[i.t].rot && i.id % 2 ? -1 : 1, back = 1 - .10 * i.in * cl(i.dv / Math.max(.2, Rd));
  g.save(); g.translate(X(i.x), Y(i.y)); g.rotate(i.r + sway); g.scale(k * fl, k * (isHead(i) ? back : 1)); g.globalAlpha = i.a;
  const s = img[n + '_s']; if (s && i.in > 0) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .50 * i.in * i.a; g.drawImage(s, -hx - m.sh, -hy - m.sh + .045 * m.ppu, s.width * 4, s.height * 4); g.globalCompositeOperation = 'source-over'; g.globalAlpha = i.a }
  g.drawImage(F.c, -hx, -hy, m.w, m.h); g.restore();
}
function part(n, col, dx, dy, sc, a, rot = 0, slide = 0) {
  const m = M[n], F = dyed(n, col); if (!F || a <= 0) return; const k = S * ws / m.ppu * sc; g.save(); g.translate(X(dx * ws), Y((G.y0 + dy) * ws) + slide); g.rotate(rot); g.scale(k, k); g.globalAlpha = a; g.drawImage(F.c, -m.foot[0], -m.foot[1], m.w, m.h); g.restore();
}
// ---------- лента и шпагат: кадры из Blender. B проходит за стеблями, F перед ними ----------
const REEL = { s: 'satin', j: 'jute', w: 'wide' }, reel = {}, cnv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c };
const soft = (src, w, h) => { const c = cnv(Math.ceil(w / 7), Math.ceil(h / 7)), x = c.getContext('2d'); x.drawImage(src, 0, 0, c.width, c.height); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#1d1430'; x.fillRect(0, 0, c.width, c.height); return c };
function shot(kd, e, p, hex) {   // кадр номер p: заранее распаковываем следующие, держим только нужные
  const T_ = window.TIE[REEL[kd]], L = T_[e === 'F' ? 'f' : 'b'], i = Math.min(L.length - 1, Math.floor(p * L.length)), r = reel[kd + e] ||= { im: {}, i: -1 };
  for (let j = i; j < Math.min(L.length, i + 8); j++) if (L[j] && !r.im[j]) { const m = r.im[j] = new Image(); m.src = 'data:image/webp;base64,' + L[j][4]; m.decode?.().catch(() => {}) }
  for (const j in r.im) if (j < i - 1 || j > i + 8) delete r.im[j];
  if (r.i !== i || r.hex !== hex) { const q = L[i], m = r.im[i]; if (!q) Object.assign(r, { i, hex, m: null }); else if (m.complete && m.naturalWidth) { const [w, h, x, y] = q; let c = m; if (hex) { c = r.c ||= cnv(1, 1); c.width = w; c.height = h; const t_ = c.getContext('2d', { willReadFrequently: true }); t_.drawImage(m, 0, 0); stain(t_, w, h, hex) } Object.assign(r, { i, hex, m: { w, h, foot: [x, y], ppu: T_.ppu }, src: c, sh: e === 'F' ? soft(c, w, h) : null }) } }
  return r.m && r;
}
function knot(e, q, p, hex, a) {
  if (p <= 0 || a <= 0) return; const [kd, dx, dy, k0, rot = 0, sx = 1] = q, n = `p_t${kd}${e}`; let r;
  if (p < 1 && window.TIE?.[REEL[kd]]) r = shot(kd, e, p, hex); else if (M[n]) { const F = dyed(n, hex); if (F) r = { m: M[n], src: F.c, sh: e === 'F' ? F.sh ||= soft(F.c, F.c.width, F.c.height) : null }; if (p < 1) a *= cl(p * 5) } if (!r) return;
  const m = r.m, k = S / m.ppu * (k0 ? k0 * ws : (tr + .003) / .092); g.save(); g.translate(X(dx * ws), Y((G.y0 + dy) * ws)); g.rotate(rot); g.scale(k * sx, k); g.globalAlpha = a;
  if (r.sh) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a * .42; g.drawImage(r.sh, -m.foot[0] - 3, -m.foot[1] + .022 * m.ppu, m.w + 6, m.h); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a }
  g.drawImage(r.src, -m.foot[0], -m.foot[1], m.w, m.h); g.restore();
}
const mixHex = (h, k) => '#' + rgb(h).map(c => Math.round((c + (1 - c) * k) * 255).toString(16).padStart(2, '0')).join('');
const hue = (id, role) => role === 'c' ? C[pc[id]][0] : role === 'r' ? C[rc[id]][0] : role === 'i' ? '#fffdfc' : role === 'k' ? '#fbf9fa' : role === 'l' ? (pc[id] === 'black' ? '#4a464e' : mixHex(C[pc[id]][0], .45)) : null;
const spring = k => k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(7.5 * k);
function draw() {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
  const P_ = PK[cur || 'none'], p1 = cl(wrapT / .5), p2 = cl((wrapT - .22) / .5), p3 = cl((wrapT - .62) / .38), br = calm || P_.g.y0 < .3 ? 0 : (Math.sin(now * .8) * .004 + gust(0) * .006), low = P_.g.y0 < .3;
  g.save(); g.translate(X(0), Y(0)); g.rotate(br); g.translate(-X(0), -Y(0));
  const TJ = ['j', 0, 0, 0], ja = 1 - cl(wrapT * 4), rib = cur && P_.tie && rc[cur] ? hue(cur, 'r') : 0; if (rib) knot('B', P_.tie, rt, rib, cl(p3 * 4)); knot('B', TJ, tw, null, ja);
  if (cur) P_.b.forEach(([n, r, dy = 0, k = 1]) => part(n, hue(cur, r), 0, dy, k * lerp(low ? .94 : .82, 1, io(p1)), cl(p1 * 2.4), 0, (1 - io(p1)) * S * .45));
  const top = [], gr = [], hd = []; for (const i of items) (i.in < .02 || i.pull > .5 ? top : isG(i) && !i.pin ? gr : hd).push(i);
  const z = i => (i.drag || (i.fly && i.fly.t < .5 && !i.out)) ? 9 : -i.y + (i.b < 1 ? .02 : 0); gr.sort((a, b) => b.dv - a.dv || a.id - b.id); hd.sort((a, b) => z(a) - z(b) || a.id - b.id);
  const sw = i => calm ? 0 : Math.sin(now * 1.15 + i.ph) * .012 + gust(i.x) * (.022 + .012 * Math.sin(now * 3.1 + i.ph)), al = P_.st ? 1 : 1 - io(cl(wrapT * 2.2));
  [...gr, ...hd].forEach(i => stem(i, sw(i), Math.max(al, 1 - held(i))));
  knot('F', TJ, tw, null, ja);
  gr.forEach(i => bloomHead(i, sw(i))); hd.forEach(i => bloomHead(i, sw(i)));
  if (cur) { P_.f.forEach(([n, r, dy = 0, k = 1]) => part(n, hue(cur, r), 0, dy, k * lerp(.88, 1, io(p2)), cl(p2 * 2.4), 0, (1 - io(p2)) * S * .45)); if (P_.bow && rc[cur]) { const [n, x, y, k] = P_.bow; part(n, hue(cur, 'r'), x, y, (.25 + .75 * spring(p3)) * k, cl(p3 * 4), (1 - spring(p3)) * -.12) } if (rib) knot('F', P_.tie, rt, rib, cl(p3 * 4)) }
  if (sel && hd.concat(gr).includes(sel) && !sel.drag) { g.beginPath(); g.arc(X(sel.x), Y(sel.y), S * K[sel.t].R * 1.16, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(); g.strokeStyle = '#4b3a8c'; g.lineWidth = 1.8; g.stroke() }
  top.forEach(i => { stem(i, 0, 1); bloomHead(i, 0) }); g.restore(); if (!shoot) light();
}
let shoot = 0;
function photo(w, h) {  // снимок букета на прозрачном фоне, крупно: из него складывается фото от магазина
  const c = document.createElement('canvas'), was = [g, S, ox, oy, W, H, D]; c.width = w; c.height = h; g = c.getContext('2d'); S = Math.min(w * .90 / (2 * Math.max(G.w, 1.02) * ws), h * .90 / (G.t * ws)); ox = w / 2; oy = h * .95; W = w; H = h; D = 1; shoot = 1; try { draw() } finally { shoot = 0; [g, S, ox, oy, W, H, D] = was } return c;
}
// ---------- свет и тень ----------
let leaf = null; const sh = $('sh'), q = sh.getContext('2d');
function dapple() {    // пятна солнца сквозь листву, один раз
  leaf = document.createElement('canvas'); leaf.width = leaf.height = 256; const x = leaf.getContext('2d'); let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  for (let k = 0; k < 34; k++) { x.save(); x.translate(rnd() * 256, rnd() * 256); x.rotate(-.7 + rnd() * .5); x.scale(1, .55); const z = 10 + rnd() * 20, h = x.createRadialGradient(0, 0, 0, 0, 0, z); h.addColorStop(0, 'rgba(255,253,246,.9)'); h.addColorStop(.6, 'rgba(255,253,246,.45)'); h.addColorStop(1, 'rgba(255,253,246,0)'); x.fillStyle = h; x.fillRect(-z, -z, 2 * z, 2 * z); x.restore() }
}
function light() {
  // тень на стене: крошечная копия букета, размытие даёт CSS
  q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, sh.width, sh.height); q.drawImage(cv, 0, 0, sh.width, sh.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#2c2440'; q.fillRect(0, 0, sh.width, sh.height);
  const n = cl(items.filter(i => i.in > .5 && !i.out).length / 3), b = $('ct').style; b.opacity = n; b.transform = `translate(${ox}px,${oy}px) translate(-50%,-50%) scale(${(G.gw * ws * S * 2.5 / 176).toFixed(3)})`;
  if (!leaf) dapple(); const a = calm ? 0 : now, e = S * 3.1, l = X(-1.3), t = Y(2.2);
  g.save(); g.globalCompositeOperation = 'source-atop'; const v = g.createLinearGradient(X(-.9), Y(.2), X(.7), Y(1.9)); v.addColorStop(0, 'rgba(62,48,104,.20)'); v.addColorStop(.55, 'rgba(62,48,104,0)'); g.fillStyle = v; g.fillRect(l, t, e, e);
  g.globalAlpha = .17 + .05 * Math.sin(a * .5); g.drawImage(leaf, l + Math.sin(a * .33) * S * .16 - S * .2, t + Math.cos(a * .27) * S * .10 - S * .2, e, e); g.restore();
}
let last = 0; const perf = window.__perf = [];
function frame(ts) { const dt = Math.min(.25, (ts - last) / 1000 || .016); if (last) { perf.push(ts - last); if (perf.length > 600) perf.shift() } last = ts; for (let n = Math.ceil(dt / .012), k = 0; k < n; k++) step(dt / n); if (aim) spin(dt); chores(); draw(); requestAnimationFrame(frame) }
function size() {
  W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 3, Math.sqrt(4.2e6 / (W * H))); cv.width = Math.round(W * D); cv.height = Math.round(H * D); sh.width = Math.ceil(W / 6); sh.height = Math.ceil(H / 6); tray();
  const r = stage.getBoundingClientRect(), h = mode === 'order' ? H * .58 : r.height; S0 = Math.min(r.width / 2.12, h / 2.05); place(); oy = oyT; S = S0 * Z; prep();
}
function place() { const r = stage.getBoundingClientRect(); ox = r.left + r.width / 2; oyT = r.bottom - 8 - Math.max(0, r.height - S0 * 2.3) * .3; const o = mode === 'order'; SH = (r.height - 14 - (r.bottom - 8 - oyT)) / S0 * (o ? .90 : 1); if (o) oyT -= 6 }   // букет сам плавно перейдёт на новое место и размер
// ---------- действия ----------
const ser = () => ({ w: wrap, lp: lastPack, pc: { ...pc }, rc: { ...rc }, i: items.filter(i => !i.out).map(({ id, t, c, v, o, pin }) => ({ id, t, c, v, o, pin })) });
const snap = () => { hist.push(JSON.stringify(ser())); if (hist.length > 40) hist.shift(); ui() };
let ord = 1;
const make = (ty, c, x, y, s) => ({ id: uid++, t: ty, c, v: Math.floor(ord * 1.7) % K[ty].nv, o: ord++, x, y, gx: x, gy: y, du: 0, dv: 0, vx: 0, vy: 0, r: 0, s, a: 1, in: 0, b: 1, ph: ord * 1.9 % 6.3, tx: 0, gt: 0, cut: .20 + (ord * 37 % 10) / 90 });
function fromVase(ty) { const e = $('t_' + ty).firstChild, r = e.getBoundingClientRect(), m = M[headOf(ty)], x0 = r.left + m.head[0] * r.height / m.h, far = x0 < 20 || x0 > W - 20, k = (far ? e.offsetHeight : r.height) / m.h, b = $('tray').getBoundingClientRect();
  if (far) return { x: 0, y: (oy - b.top - b.height / 2) / S, s: k * m.ppu / S / K[ty].k, late: .36 };   // цветок за краем: карусель сначала докрутится до него
  return { x: (x0 - ox) / S, y: (oy - r.top - m.head[1] * k) / S, s: k * m.ppu / S / K[ty].k } }
const count = () => items.filter(i => !i.out).length;
function fly(i, up = .55, d = 1.25, over = .42, late = 0) { const p = calm ? .35 : d; return new Promise(done => { if (late) i.a = 0; i.fly = { t: -late / p, d: p, x0: i.x, y0: i.y, s0: i.s, r0: i.r, up, over, done } }) }
function put(ty, c, opt = {}) {
  if (mode === 'pack') flowers();
  if (count() >= MAX) { say(t().full); return Promise.resolve() } const p = fromVase(ty), i = make(ty, c, p.x, p.y, p.s); if (opt.v != null) i.v = opt.v % K[ty].nv; items.push(i); layout(); nudge(ty); buzz(8); ui(); const f = fly(i, .6, opt.d || 1.25, .42, p.late); opt.ref?.(i); return f;
}
function nudge(ty) { if (mode === 'pack') return; focus(ty); if (!calm) $('t_' + ty).firstChild.animate([{ opacity: 0, scale: .55 }, { opacity: 1, scale: 1 }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' }) }
function drop(i) { if (!i || i.out) return; i.out = 1; i.fly = { t: 0, d: calm ? .25 : .8, x0: i.x, y0: i.y, s0: i.s, r0: i.r, r1: i.r + (i.x < 0 ? -.7 : .7), up: .35, over: 0, x1: i.x + (i.x < 0 ? -.9 : .9), y1: i.y - .5 }; if (sel === i) sel = null; layout() }
function restore(js) { const s = JSON.parse(js), old = new Map(items.map(i => [i.id, i])); items.forEach(i => { if (!s.i.some(q => q.id === i.id)) drop(i) });
  s.i.forEach(q => { let i = old.get(q.id); if (i && !i.out) Object.assign(i, q, { pin: q.pin }); else { const p = fromVase(q.t); i = Object.assign(make(q.t, q.c, p.x, p.y, p.s), q); items.push(i); fly(i) } uid = Math.max(uid, q.id + 1); ord = Math.max(ord, q.o + 1) }); wrap = PK[s.w] ? s.w : s.w ? 'duo' : null; lastPack = PK[s.lp] ? s.lp : lastPack; Object.assign(pc, s.pc); Object.assign(rc, s.rc); sel = null; layout(); if (mode === 'pack') { pfoc = wrap || 'none'; focus(pfoc) } ui() }
function swap(a, b) { [a.o, b.o] = [b.o, a.o]; const p = a.pin; a.pin = b.pin; b.pin = p; layout(); return Promise.all([fly(a, .5, 1.5, .55), fly(b, .22, 1.5, .25)]) }
const say = s => { $('say').textContent = s };
// ---------- «Собери за меня»: готовый сценарий, приложение разыгрывает сборку ----------
const PLAN = [ // повод: h сердце, a вокруг, e эвкалипт, g гипсофила, w упаковка, c её цвет, r лента
  { h: ['peo', 'pink'], a: [['rose', 'white'], ['rose', 'lilac'], ['peo', 'white'], ['chr', 'white'], ['rose', 'pink'], ['hyd', 'blue'], ['rose', 'lilac'], ['rose', 'white'], ['car', 'pink'], ['peo', 'pink'], ['rose', 'lilac'], ['rose', 'white'], ['rose', 'pink'], ['car', 'pink'], ['rose', 'white'], ['rose', 'pink']], e: 5, g: 3, w: 'duo', c: 'lilac', r: 'white' },
  { h: ['rose', 'red'], a: Array(18).fill(['rose', 'red']), e: 0, g: 0, w: 'film', c: 'black', r: 'red' },
  { h: ['peo', 'white'], a: [['rose', 'peach'], ['scan'], ['rose', 'white'], ['hyd', 'white'], ['rose', 'peach'], ['scan'], ['rose', 'white'], ['car', 'white'], ['rose', 'peach'], ['peo', 'white'], ['rose', 'white'], ['scan'], ['rose', 'peach'], ['rose', 'white']], e: 5, g: 2, w: 'hat', c: 'blush', r: 'white' }];
async function auto(k) {
  const id = ++run, ok = () => id === run, P = PLAN[k], say_ = k => say(t().say[k]); snap(); mode = 'run'; sel = null; wrap = null; items.forEach(drop); ui(); const mk = [], add = (q, d) => put(q[0], q[1], { d, ref: i => mk.push(i) });
  const row = async (L, gap, d) => { for (const q of L) { if (!ok()) return false; add(q, d); await wait(gap) } return ok() }, eu = Array(P.e).fill(['euc']), gy = Array(P.g).fill(['gyps']);
  await wait(500); if (!ok()) return; if (P.e) { say_('green'); if (!await row(eu.slice(0, 2), 380, 1.3)) return; await wait(400); if (!ok()) return }
  say_('heart'); await add(P.h, 1.4); if (!ok()) return; await wait(200);
  say_('side'); if (!await row(P.a.slice(0, 6), 430, 1.2)) return; await wait(850); if (!ok()) return;
  const ro = mk.filter(isHead); if (P.e) { say_('swap'); await swap(ro[2], ro[5]); if (!ok()) return; await wait(250) }
  if (P.g) { say_('air'); if (!await row([...gy, ...eu.slice(2)], 330, 1.2)) return } say_('side');
  if (!await row(P.a.slice(6), 330, 1.15)) return; await wait(950); if (!ok()) return;
  if (P.e) { const r2 = mk.filter(isHead); say_('swap'); await swap(r2[1], r2[9]); if (!ok()) return; await wait(300) }
  if (ok()) finish(k);
}
function finish(k) { const P = PLAN[k]; wrap = lastPack = P.w; pc[P.w] = P.c; rc[P.w] = P.r; layout(); mode = 'edit'; say(PK[P.w].g.y0 < .3 ? t().say.box : t().say.wrap); items.forEach(i => { if (!i.fly) i.vx -= i.x * .5 }); buzz([10, 60, 14]); ui(true); const id = run; setTimeout(() => { if (id === run) { say(t().say.done); setTimeout(() => id === run && ui(), 2600) } }, PK[P.w].tie && !calm ? 4300 : 2100) }
let occ = 0;
function skip() { run++; const P = PLAN[occ], have = {}, key = q => q.join(); items.filter(i => !i.out).forEach(i => { const q = key(i.c ? [i.t, i.c] : [i.t]); have[q] = (have[q] || 0) + 1 });
  [P.h, ...P.a, ...Array(P.e).fill(['euc']), ...Array(P.g).fill(['gyps'])].forEach(q => { const n = key(q); if (have[n] > 0) have[n]--; else put(q[0], q[1], { d: .8 }) }); finish(occ) }
// ---------- интерфейс ----------
const headOf = ty => nm(ty, pick[ty], 0), big = { hyd: .92, orc: .96, euc: .94, gyps: .94, tul: .80, car: .78, chr: .90, rose: .84, scan: .84 };
function tray() {      // ряд головок цветов или ряд упаковок, средняя крупнее
  const pk = mode === 'pack', L = pk ? PK : K; $('tray').innerHTML = Object.keys(L).map(k => `<button id="${pk ? 'p' : 't'}_${k}" aria-label="${pk ? PK[k][lang] : t()[k]}, ${L[k].p} ₼"><img alt="" draggable="false"></button>`).join(''); if (pk) { const I = Object.keys(L), at_ = I.indexOf(pfoc); jobs = jobs.filter(j => !j.th); I.sort((a, b) => Math.abs(Object.keys(L).indexOf(a) - at_) - Math.abs(Object.keys(L).indexOf(b) - at_)).forEach((k, j) => { if (!j || TH[thKey(k)]) thumb(k); else { const f = () => $('p_' + k) && thumb(k); f.th = 1; jobs.push(f) } }) } else for (const k in L) face(k); focus(pk ? pfoc : foc, true);
}
function face(k) { const n = headOf(k), m = M[n], e = $('t_' + k).firstChild, w = $('tray').clientHeight * (big[k] || .92), z = w / Math.max(m.w, m.h); e.src = SRC(n); e.style.cssText = `width:${m.w * z}px;height:${m.h * z}px;left:calc(50% - ${m.w * z / 2}px);top:calc(50% - ${m.h * z / 2}px)` }
const MINI = [[0, 0, 'rose_white_0'], [.30, .05, 'rose_pink_1'], [-.28, .10, 'peo_white_0'], [.05, .32, 'rose_lilac_2'], [-.05, -.33, 'peo_pink_0'], [.45, .34, 'rose_white_1'], [-.42, .40, 'rose_pink_0'], [.42, -.30, 'rose_lilac_0'], [-.44, -.26, 'rose_white_2'], [.02, .56, 'rose_pink_2'], [.60, .02, 'rose_pink_0'], [-.62, .06, 'rose_lilac_1']];
const thKey = k => [k, pc[k], rc[k], $('p_' + k).clientHeight, D].join();
function thumb(k) {    // маленький букет в этой упаковке
  const b = $('p_' + k), key = thKey(k), was = b.firstChild; const e = TH[key] ||= paint(k, b.clientHeight); if (was !== e) { e.style.transform = was.style.transform; e.style.filter = was.style.filter; b.replaceChildren(e) } const all = Object.keys(TH); if (all.length > 60) delete TH[all[0]];
}
function paint(k, h) {
  const e = document.createElement('canvas'), w = 104, d = Math.min(D, 2), P_ = PK[k], q = P_.g, z = Math.min(w / 2 / q.w, h / q.t) * .98; e.width = w * d; e.height = h * d; e.style.cssText = `position:absolute;width:${w}px;height:${h}px;left:calc(50% - ${w / 2}px);top:0`;
  const x = e.getContext('2d', { willReadFrequently: true }); x.setTransform(d, 0, 0, d, w * d / 2, (h / 2 + q.t * z / 2) * d); x.imageSmoothingQuality = 'high';
  const lay = (n, col, dx, dy, sc) => { const m = M[n]; if (!m) return; const s = z / m.ppu * sc, F = dyed(n, col, 1); if (F) x.drawImage(F.c, dx * z - m.foot[0] * s, -(q.y0 + dy) * z - m.foot[1] * s, m.w * s, m.h * s) };
  const tie = P_.tie && rc[k] ? P_.tie : k === 'none' ? ['j', 0, 0, 0] : 0, tl = e => { const n = `p_t${tie[0]}${e}`; if (!tie || !M[n]) return; const [, X_, Y_, s0, rot = 0, sx = 1] = tie; x.save(); x.translate(X_ * z, -(q.y0 + Y_) * z); x.rotate(rot); x.scale(sx, 1); x.translate(0, q.y0 * z); lay(n, k === 'none' ? null : hue(k, 'r'), 0, 0, s0 || .76); x.restore() };
  tl('B'); P_.b.forEach(([n, r, dy = 0, q_ = 1]) => lay(n, hue(k, r), 0, dy, q_)); const f = q.R / .70;
  if (P_.st) for (let a = -4; a < 5; a++) { const m = M.st_rose_0, { c, k: j } = tinyOf('st_rose_0'), y = m.head[1] + m.ppu * .7; x.save(); x.translate(a * .0115 * z, -q.y0 * z); x.rotate(a * .085); x.drawImage(c, (m.foot[0] - 14) * j, y * j, 28 * j, 300 * j, -.022 * z, -.42 * z, .045 * z, .95 * z); x.restore() }
  if (k === 'none') tl('F');
  MINI.map(([u, v, n]) => [...projG(q, 1, u * f * q.ax, v * f * q.ay), n]).sort((a, b) => b[1] - a[1]).forEach(([X_, Y_, n]) => { const m = M[n], s = z / m.ppu * 1.32 * f * K[n.split('_')[0]].k; x.drawImage(tinyOf(n).c, X_ * z - m.head[0] * s, -Y_ * z - m.head[1] * s, m.w * s, m.h * s) });
  P_.f.forEach(([n, r, dy = 0, q = 1]) => lay(n, hue(k, r), 0, dy, q)); if (P_.bow && rc[k]) { const [n, X_, Y_, s] = P_.bow; lay(n, hue(k, 'r'), X_, Y_, s) } if (k !== 'none') tl('F');
  return e;
}
const cell = k => $((mode === 'pack' ? 'p_' : 't_') + k), swapTray = () => { aim = null; $('app').classList.toggle('pk', mode === 'pack'); tray(); if (!calm) $('tray').animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }) };
function packs() { mode = 'pack'; sel = null; pfoc = wrap || lastPack; tab = 'c'; swapTray(); if (!wrap) { snap(); choose(lastPack) } ui() }
function flowers() { if (mode !== 'pack') return; mode = 'edit'; clearTimeout(settle); swapTray(); ui() }
let settle = 0;
function choose(k) { const w = k === 'none' ? null : k; if (w) lastPack = w; if (w === wrap) return; wrap = w; tab = PK[k].c ? 'c' : 'r'; layout(); buzz(8); ui() }
let aim = null, aimX = 0;   // карусель крутим сами: плавная прокрутка браузера спорит с прилипанием
const goal = ty => { const e = cell(ty), b = $('tray'); return e.offsetLeft - (b.clientWidth - e.offsetWidth) / 2 };
function focus(ty, now_) { const b = $('tray'); if (mode === 'pack') pfoc = ty; else foc = ty; b.style.scrollSnapType = 'none'; if (aim == null) aimX = b.scrollLeft; aim = ty; if (now_ || calm) spin(9); }
function spin(dt) { const b = $('tray'), g_ = goal(aim); aimX += (g_ - aimX) * (1 - Math.exp(-dt * 8)); const end = Math.abs(g_ - aimX) < .6; b.scrollLeft = end ? g_ : aimX; if (end) free(); rail() }
function free() { aim = null; $('tray').style.scrollSnapType = '' }
function rail() {      // глубина: чем дальше от середины, тем меньше и бледнее
  const b = $('tray'), mid = b.scrollLeft + b.clientWidth / 2; let best = null, bd = 1e9;
  for (const e of b.children) { const d = Math.abs(e.offsetLeft + e.offsetWidth / 2 - mid) / e.offsetWidth; if (d < bd) { bd = d; best = e } const k = cl(1 - d * .30, .50); e.firstChild.style.transform = `scale(${k.toFixed(3)})`; e.firstChild.style.filter = `opacity(${cl(1.12 - d * .22, .55).toFixed(2)})` }
  const ty = best?.id.slice(2); if (aim || !ty) return;
  if (mode === 'pack') { if (ty !== pfoc) { pfoc = ty; clearTimeout(settle); settle = setTimeout(() => { if (mode === 'pack') { snap(); choose(pfoc) } }, 170); ui() } }
  else if (ty !== foc) { foc = ty; if (mode === 'edit') { sel = null; ui() } }
}
function ui(keep) {
  if (mode === 'order') { Order.show(); return }
  document.documentElement.lang = lang; $('h').textContent = t().title; $('undo').disabled = !hist.length || mode === 'run'; $('clear').disabled = !count() || mode === 'run'; $('lang').textContent = lang === 'az' ? 'RU' : 'AZ'; $('undo').ariaLabel = t().undo; $('a1').textContent = t().about; $('a2').textContent = t().by; $('a3').textContent = t().shop; $('a4').textContent = t().mine; $('a3').hidden = location.protocol === 'file:'; $('ok').textContent = t().ok; $('clear').ariaLabel = t().clear;
  const n = count(), pk = mode === 'pack', dots = (o, on, a) => Object.keys(o).map(c => `<button class="dot" data-${a}="${c}" aria-label="${C[c] ? C[c][lang === 'az' ? 1 : 2] : c}" aria-pressed="${c === on}" style="--c:${o[c]}"><i></i></button>`).join('');
  if (!n && pk) { flowers(); return } const ty = sel ? sel.t : foc, q = PK[pfoc], pal = L => Object.fromEntries(L.map(c => [c, C[c][0]])), rt = pk && tab === 'r' && q.rib;
  $('pn').className = pk ? 'pk' : ''; const sc = $('pn').querySelector('span')?.scrollLeft || 0;
  $('pn').innerHTML = mode === 'ask' ? `<b>${t().ask}</b>` : pk ? `<b>${q[lang]}</b><i>${q.p ? q.p + ' ₼' : ''}</i><span>${rt ? dots(pal(RIB), rc[pfoc], 'r') : q.c ? dots(pal(q.c), pc[pfoc], 'p') : ''}</span>` : `<b>${t()[ty]}</b><span>${COL[ty] ? dots(COL[ty], sel ? sel.c : pick[ty], sel ? 'c' : 'k') : ''}</span><i>${K[ty].p} ₼</i>`; $('pn').inert = mode === 'run'; if (pk) $('pn').querySelector('span').scrollLeft = sc;
  const tb = (k, w, c) => `<button data-t="${k}" aria-pressed="${(rt ? 'r' : 'c') === k}"><i style="--c:${c}"></i>${w}</button>`;
  $('bar').innerHTML = mode === 'run' ? `<button data-a="skip">${t().skip}</button>` : mode === 'ask' ? t().occ.map((o, k) => `<button class="main" data-o="${k}">${o}</button>`).join('') + `<button data-a="back" aria-label="${t().back}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`
    : pk ? (q.c && q.rib ? tb('c', t().color, C[pc[pfoc]][0]) + tb('r', t().rib, C[rc[pfoc]][0]) : '') + `<button class="main" data-a="done">${t().done}</button>`
    : sel ? `<button data-a="del">${t().del}</button>` : n && (wrap || ready) ? `<button data-a="ask" class="wand" aria-label="${t().ai}"><svg viewBox="0 0 24 24"><path d="M4 20 14 10M16 3v4M14 5h4M19 10v3M17.5 11.5h3M9 4v3M7.5 5.5h3"/></svg></button><button data-a="wrap">${t().pack}</button><button class="main" data-a="buy">${t().buy}</button>` : `<button class="main" data-a="ask">${t().ai}</button>` + (n ? `<button data-a="wrap">${wrap ? t().pack : t().wrap}</button>` : '');
  $('bar').className = mode; $('tray').classList.toggle('dim', mode === 'ask' || !!sel); $('empty').textContent = t().hint; $('empty').classList.toggle('off', !!n || mode !== 'edit');
  if (mode !== 'run' && !keep) say(sel ? t().edit : n ? t().sum(n, items.filter(i => !i.out).reduce((s, i) => s + K[i.t].p, wrap ? PK[wrap].p : 0)) : '');
}
$('bar').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { a, o, t: tb } = b.dataset;
  if (tb) { tab = tb; $('pn').querySelector('span').scrollLeft = 0 } else if (o) { occ = +o; mode = 'edit'; auto(occ); return } else if (a === 'skip') { skip(); return } else if (a === 'ask') { mode = 'ask'; sel = null } else if (a === 'back') mode = 'edit'
  else if (a === 'del') { snap(); drop(sel); sel = null } else if (a === 'wrap') { packs(); return } else if (a === 'done') { ready = 1; flowers(); return } else if (a === 'buy') { order(); return } ui() };
$('pn').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { c, p, k, r } = b.dataset; if (c) { snap(); sel.c = c; sel.b = 0; push(sel) } else if (p) { snap(); pc[pfoc] = p; thumb(pfoc); buzz(6) } else if (r) { snap(); rc[pfoc] = r; thumb(pfoc); buzz(6) } else if (k) { pick[foc] = k; face(foc); rail(); if (!calm) $('t_' + foc).firstChild.animate([{ scale: .86 }, { scale: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }) } ui(); $('pn').querySelector(`[aria-pressed=true]`)?.focus({ preventScroll: true }) };
$('tray').onscroll = () => { if (!aim) rail() }; $('tray').onwheel = () => { if (aim) free() };
$('info').onclick = () => { $('about').showModal(); Net.info().then(() => $('a4').hidden = !Net.gate()) }; $('a4').onclick = () => { $('about').close(); mode = 'order'; sel = null; run++; $('app').classList.remove('pk'); $('app').classList.add('ord'); Order.mine(); place() }; $('about').onclick = e => { if (e.target.id === 'about' || e.target.id === 'ok') $('about').close() };
$('undo').onclick = () => { if (hist.length) { run++; restore(hist.pop()) } };
$('clear').onclick = () => { snap(); run++; items.forEach(drop); wrap = null; ready = 0; sel = null; if (mode === 'pack') flowers(); ui() };
$('lang').onclick = () => { lang = lang === 'az' ? 'ru' : 'az'; try { localStorage.fcLang = lang } catch {} tray(); ui() };
// ---------- заказ (order.js): букет остаётся живым наверху, форма под ним ----------
function order() { mode = 'order'; sel = null; run++; $('app').classList.remove('pk'); $('app').classList.add('ord'); Order.open({ price: cost(), n: count(), types: [...new Set(items.filter(i => !i.out).map(name))], has: ty => items.some(i => i.t === ty && !i.out), tie: !!(wrap && rc[wrap]), w: wrap || 'none', p: wrap ? pc[wrap] || '' : '', r: wrap ? rc[wrap] || '' : '', items: items.filter(i => !i.out).reduce((m, i) => { const k = i.t + (i.c ? '_' + i.c : ''); m[k] = (m[k] || 0) + 1; return m }, {}), state: JSON.stringify(ser()) }); place() }
const cost = () => items.filter(i => !i.out).reduce((s, i) => s + K[i.t].p, wrap ? PK[wrap].p : 0);
window.FC = { get lang() { return lang }, src: SRC, meta: M, photo, place, buzz, calm, layout,
  add: (ty, n) => { for (let k = 0; k < n && count() < MAX; k++) { const i = make(ty, null, 0, 1, 1); i.in = 1; i.b = 1; items.push(i); layout(); [i.x, i.y] = [i.gx, i.gy] = proj(i.du, i.dv) } }, ribbon: () => { if (cur && rc[cur]) rc[cur] = RIB[(RIB.indexOf(rc[cur]) + 1) % RIB.length] },
  load: state => { snap(); restore(state); place() },
  close: (state, fresh) => { mode = 'edit'; $('app').classList.remove('ord', 'ph'); if (state) { restore(state) } if (fresh) { items.forEach(drop); wrap = null; ready = 0 } place(); tray(); ui() } };
let P = null; const at = e => ({ x: (e.clientX - ox) / S, y: (oy - e.clientY) / S });
$('tray').onclick = e => { const b = e.target.closest('button'); if (b && e.detail === 0 && mode === 'pack') { snap(); focus(b.id.slice(2)); choose(b.id.slice(2)); ui(); return } if (b && e.detail === 0 && mode !== 'run') { snap(); put(b.id.slice(2), pick[b.id.slice(2)]) } };   // клавиатура
$('tray').onpointerdown = e => { const b = e.target.closest('button'); if (!b || mode === 'run') return; if (aim) free(); if (mode === 'pack') { P = { pk: b.id.slice(2), x: e.clientX, y: e.clientY, id: e.pointerId, ms: e.pointerType === 'mouse', sl: $('tray').scrollLeft }; return } mode = 'edit'; sel = null; P = { ty: b.id.slice(2), x: e.clientX, y: e.clientY, id: e.pointerId, ms: e.pointerType === 'mouse', sl: $('tray').scrollLeft }; ui() };
stage.onpointerdown = e => { if (mode === 'run' || mode === 'order') return; const p = at(e); const hit = items.filter(i => !i.out && !i.fly && Math.hypot(i.x - p.x, i.y - p.y) < K[i.t].R * 1.05 + .02).sort((a, b) => (isHead(b) - isHead(a)) || Math.hypot(a.x - p.x, a.y - p.y) / K[a.t].R - Math.hypot(b.x - p.x, b.y - p.y) / K[b.t].R)[0]; if (hit) flowers();
  if (hit) P = { it: hit, x: e.clientX, y: e.clientY, dx: hit.x - p.x, dy: hit.y - p.y, id: e.pointerId }; else if (mode === 'pack') return; else { sel = null; mode = 'edit'; const w = G.w * ws; if (wrap && Math.abs(p.x) < w * .8 && p.y > 0 && p.y < G.t * ws) packs(); else ui() } };
let lx = 0, ly = 0;
addEventListener('pointermove', e => { const bx = (e.clientX - lx) / S, by = (ly - e.clientY) / S; lx = e.clientX; ly = e.clientY;
  if (!P && !calm && mode !== 'ask') { const p = at(e), z = Math.min(1, .16 / (Math.hypot(bx, by) || 1)); for (const i of items) if (!i.fly && !i.drag && i.in === 1) { const d = Math.hypot(i.x - p.x, i.y - p.y); if (d < .5) { const f = 1.1 * z * (1 - d / .5); i.vx += bx * f; i.vy += by * f } } }   // провели рукой: цветы качнулись
  if (!P || e.pointerId !== P.id) return; if (P.pk && !P.sc && Math.abs(e.clientX - P.x) <= 8) return; if (P.sc || P.pk || (P.ty && !P.on && Math.abs(e.clientX - P.x) > 8 && Math.abs(e.clientX - P.x) > (P.y - e.clientY) * 1.1)) { if (P.ms) { P.sc = 1; $('tray').style.scrollSnapType = 'none'; $('tray').scrollLeft = P.sl - (e.clientX - P.x) } return }   /* вбок: листаем, вверх: тянем цветок */ if (!P.on && Math.hypot(e.clientX - P.x, e.clientY - P.y) < 9) return;
  if (!P.on) { P.on = 1; if (P.ty) { if (count() >= MAX) { say(t().full); P = null; return } snap(); const f = fromVase(P.ty); P.it = make(P.ty, pick[P.ty], f.x, f.y, f.s); P.dx = 0; P.dy = .06; P.nw = 1; P.it.hold = 1; items.push(P.it); nudge(P.ty) } else snap() }
  const p = at(e); P.it.drag = { x: p.x + P.dx, y: p.y + P.dy }; });
const up = e => { if (!P || e.pointerId !== P.id) return; const q = P; P = null; if (q.sc) { $('tray').style.scrollSnapType = ''; return }
  if (!q.on) { if (e.type === 'pointercancel') return; if (q.pk) { if (q.pk !== (wrap || 'none')) snap(); focus(q.pk); choose(q.pk); ui() } else if (q.ty) { snap(); put(q.ty, pick[q.ty]) } else { sel = sel === q.it ? null : q.it; ui() } return }
  const i = q.it, d = i.drag; i.drag = null; const o = proj(0, 0), far = Math.hypot(d.x / (G.R * G.ax * ws + (q.nw ? .45 : .20)), (d.y - o[1] + .1) / (G.R * ws * .8 + (q.nw ? .58 : .24))); if (far > 1) { drop(i); ui(); return }
  [d.x, d.y] = unproj(d.x, d.y);
  i.pin = { x: d.x, y: d.y }; layout(); if (q.nw) { i.in = 0; fly(i, .05, .5, .04) } else push(i); buzz(10); sel = null; ui() };
addEventListener('pointerup', up); addEventListener('pointercancel', up); $('tray').oncontextmenu = e => e.preventDefault();
window.__fc = { get items() { return items }, get wrapT() { return wrapT }, get tw() { return tw }, set tw(v) { tw = v }, get rt() { return rt }, set rt(v) { rt = v }, get tied() { const q = PK[cur || 'none']; return cur ? !q.tie || !rc[cur] || rt === 1 : tw === 1 || count() < 3 }, get mode() { return mode }, get sel() { return sel }, get wrap() { return wrap }, get cur() { return cur }, get pc() { return pc }, get rc() { return rc }, get pfoc() { return pfoc }, get ws() { return ws }, PK, K, packs, choose, flowers, get foc() { return foc }, get geo() { return { S, ox, oy, D } }, auto, skip };
// ---------- загрузка ----------
(async () => { for (const k of ['jute', 'satin', 'wide']) if (!window.TIE?.[k]) await new Promise(r => { const e = document.createElement('script'); e.src = `tie/${k}.js?v=1271cdf2`; e.onload = e.onerror = r; document.head.append(e) }) })();   // кадры завязывания грузим по очереди, пока человек собирает
(async () => { ui(); $('wait').firstChild.textContent = t().wait; const L = []; for (const n in M) { L.push(n); if (M[n].sh) L.push(n + '_s') } let d = 0;
  await Promise.all(L.map(async n => { const i = new Image(); i.src = SRC(n); try { await i.decode() } catch { await new Promise(r => { i.onload = i.onerror = r; if (i.complete) r() }) } img[n] = i; $('pr').value = ++d / L.length }));
  size(); addEventListener('resize', size); $('wait').classList.add('off'); requestAnimationFrame(frame); setTimeout(() => { for (const n of new Set([...Object.values(PK).flatMap(q => [...q.b, ...q.f, ...(q.bow ? [q.bow] : []), ...(q.tie ? ends(q).map(n => [n]) : [])].map(l => l[0])), ...MINI.map(q => q[2]), 'st_rose_0', 'p_tjF', 'p_tjB'])) jobs.push(() => tinyOf(n)) }, 3200);
  // открываем уже начатым: маленький букет, который можно продолжать; после обновления страницы возвращаем свой
  const hot = window.claude?.hot; hot?.snapshot?.(ser);
  const start = async d => { const back = Order.saved(); if (back) { restore(back.q.state); mode = 'order'; run++; $('app').classList.add('ord'); Order.resume(back); place(); return } if (d?.i?.length) return restore(JSON.stringify(d)); for (const q of [['euc'], ['euc'], ['peo', 'pink'], ['rose', 'white'], ['rose', 'lilac'], ['peo', 'white'], ['euc'], ['rose', 'pink'], ['chr', 'white'], ['gyps'], ['rose', 'lilac'], ['rose', 'white'], ['euc'], ['rose', 'pink'], ['gyps']]) { put(q[0], q[1], { d: 1.3 }); await wait(140) } focus('peo'); ui() }; hot?.ready ? hot.ready(start) : start(hot?.data) })();
}

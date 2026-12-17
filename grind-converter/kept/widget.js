// Grind converter. Data: CupSight gear catalog (calibPoints: dial setting -> microns), 94 grinders.
// Each row: [brand, model, min, max, step, clicks per number (0 = plain), unit c|n|m, [setting, micron, ...]]
const G = [
["1Zpresso","J-Max S",0,40.5,0.1,0,"n",[10.6,250,20.8,760]],
["1Zpresso","J-Ultra",0,50,0.1,0,"n",[11.4,250,17,500,26,800,36.6,900]],
["1Zpresso","JX-Pro S",0,50,0.25,4,"n",[15.5,250,30,760]],
["1Zpresso","K-Max",0,8.9,0.1,0,"n",[3.5,700,4.5,900,5.5,1050]],
["1Zpresso","K-Plus",0,8.9,0.1,0,"n",[3.5,700,4.5,900,5.5,1050]],
["1Zpresso","K-Pro",0,8.9,0.1,0,"n",[3.5,700,4.5,900,5.5,1050]],
["1Zpresso","K-Ultra",0,10,0.1,0,"n",[6,700,7.5,850,9,980]],
["1Zpresso","Q-Air",0,40,0.3333,3,"n",[8,250,18,760]],
["1Zpresso","Q2",0,40,0.3333,3,"n",[8,250,18,760]],
["1Zpresso","Q2 S",0,40,0.3333,3,"n",[8,250,18,760]],
["1Zpresso","X-Pro S",0,27,0.1,0,"n",[5.4,250,10.7,760]],
["1Zpresso","X-Ultra",0,27,0.1,0,"n",[5.6,250,10.9,760]],
["1Zpresso","ZP6 Special",0,8.9,0.1,0,"n",[3.5,600,4.5,760,6,900]],
["Baratza","Encore",0,40,1,0,"n",[7,450,15,700,28,1090]],
["Baratza","Encore ESP",0,40,1,0,"n",[8,250,15,745,22,950,30,1270]],
["Baratza","Forte",1,10,0.1,0,"n",[2.5,250,4,450,7,800,10,1150]],
["Baratza","Sette 270",1,31,0.1111,9,"n",[4,250,15,600,22,800,30,950]],
["Baratza","Sette 30",1,31,1,0,"n",[9,250,20,650,30,950]],
["Baratza","Vario+",1,11,0.1,0,"n",[2.5,250,4,450,7,800,10,1150]],
["Baratza","Virtuoso+",1,40,1,0,"n",[9,445,20,700,32,1030]],
["Capresso","560/565",1,16,1,0,"n",[2.5,250,10.5,700,14.5,1050]],
["Comandante","C40 MK4",0,40,1,0,"c",[10,250,18,540,25,700,32,900]],
["Comandante","C40 MK4 Red Clix",0,80,1,0,"c",[20,250,36,540,50,700,64,900]],
["Comandante","C60 Baracuda",0,55,1,0,"c",[26,540,34,700,44,900]],
["Comandante","X25 Trailmaster",0,40,1,0,"c",[10,250,15,500,25,800,34,1090]],
["Cuisinart","DBM-8",1,12,1,0,"n",[2,450,7,900,12,1350]],
["De'Longhi","KG521 Dedica",1,18,1,0,"n",[3.5,250,12,800]],
["De'Longhi","KG79",1,17,1,0,"n",[4,500,12,1100]],
["DF64","SSP MP",0,90,1,0,"n",[12,250,30,607,40,741,59,996]],
["Fellow","Ode Gen 1",1,11,1,0,"n",[1,550,11,1400]],
["Fellow","Ode Gen 2",1,11,0.3333,3,"n",[2.667,500,5,700,8.333,960]],
["Fellow","Opus",1,11,0.25,4,"n",[3,440,5.5,660,8.5,880]],
["Femobook","A2",0,120,1,0,"c",[6.5,250,50,550,65,750,80,950]],
["Femobook","A3",0,300,1,0,"c",[65,250,150,650,185,800,220,1000]],
["Femobook","A4Z",0,300,1,0,"c",[100,450,155,700,220,950,280,1200]],
["Femobook","A5",0,300,1,0,"c",[95,250,150,650,200,850,260,1150]],
["Femobook","A68",0,300,1,0,"c",[82.5,250,170,650,190,900,250,1250]],
["Gaggia","MDF",1,34,1,0,"n",[6,250,20,700]],
["Hario","Mini Mill Slim+",0,12,1,0,"c",[2,250,6.5,700]],
["Hario","Skerton Plus",1,10,1,0,"c",[1,450,5,750,8,1050,10,1350]],
["Hario","Skerton Pro",0,24,1,0,"c",[4,400,9,700,16,1050,22,1350]],
["Kingrinder","K0",0,140,1,0,"c",[56,500,90,800,126,1100]],
["Kingrinder","K1",0,140,1,0,"c",[38,250,56,500,90,800,126,1100]],
["Kingrinder","K2",0,140,1,0,"c",[38,250,56,550,90,850,126,1150]],
["Kingrinder","K3",0,140,1,0,"c",[38,250,56,550,90,850,126,1150]],
["Kingrinder","K4",0,240,1,0,"c",[33,250,40,620,50,780,58,900]],
["Kingrinder","K5",0,140,1,0,"c",[38,250,56,550,90,850,126,1150]],
["Kingrinder","K6",0,240,1,0,"c",[33,250,65,760]],
["Kingrinder","K7",0,120,1,0,"c",[35,250,107,900]],
["Kinu","M47 Classic",0,425,1,0,"c",[52.5,250,150,600,200,750,260,900]],
["Knock","Aergrind",0,45,1,0,"n",[11.1,250,20,650,30,900,40,1200]],
["Knock","Feldgrind",0,72,1,0,"n",[14,250,30,700,48,1000,57,1300]],
["Krups","GX5000",1,9,1,0,"n",[2,450,5,800,8,1200]],
["Mahlkönig","X54",1,35,1,0,"n",[9.5,400,24,555,35,690]],
["Mahlkönig","X64",0,12,0.1,0,"n",[1,250,3,400,6,750,10,1100]],
["Melitta","Calibra",1,39,1,0,"n",[3,250,16,700,33,1050]],
["Melitta","Molino",1,17,1,0,"n",[2,250,8,760,15,900]],
["Niche","Duo",0,50,1,0,"n",[5,250,37,700,48,1050]],
["Niche","Zero",0,50,1,0,"n",[17.5,250,44.5,700]],
["Normcore","V3",0,24,1,0,"c",[13,250,20,700]],
["Option-O","Lagom P64",0,9,0.1,0,"n",[0.65,250,1.7,400,4,800,6.8,1245]],
["Orphan Espresso","Apex",1,19,1,0,"c",[7,500,10,650,16,1000]],
["Orphan Espresso","Lido OG",0,1400,10,0,"m",[300,250,650,650,900,950,1300,1300]],
["OXO","Brew Conical Burr",1,15,0.25,4,"n",[3,250,8,650,13,1050]],
["Porlex","Mini II",0,24,1,0,"c",[2.5,250,5,700]],
["Porlex","Tall",0,11,1,0,"c",[2.5,250,5,600,8.5,1100]],
["Rancilio","Rocky",1,55,1,0,"n",[5,250,15,500,30,750,50,1050]],
["ROK","GrinderGC",0,25,1,0,"c",[2,250,6.5,650,11,900]],
["Sage","Dose Control Pro",1,60,1,0,"n",[6.5,250,30,600,50,800]],
["Sage","Smart Grinder Pro",1,60,1,0,"n",[21,400,48,700,60,820]],
["Timemore","Chestnut C2",0,36,1,0,"c",[15,600,21,700,28,880]],
["Timemore","Chestnut C2 Max",0,36,1,0,"c",[9,250,13,500,20,750,29,950]],
["Timemore","Chestnut C3",0,25,1,0,"c",[13,600,17,700,22,850]],
["Timemore","Chestnut C3 ESP Pro",0,90,1,0,"c",[28.5,250,60,760,69,900]],
["Timemore","Chestnut C3S Pro",0,25,1,0,"c",[7.5,250,16,760,20,900]],
["Timemore","Chestnut C5 ESP Pro",0,150,1,0,"c",[42.5,250,100,760,120,900]],
["Timemore","Chestnut G1",0,30,1,0,"c",[8.5,250,19,700,27,1050]],
["Timemore","Chestnut S3",0,90,1,0,"c",[8,250,65,760,85,900]],
["Timemore","Chestnut Slim",0,30,1,0,"c",[9,250,17,700,26,1000]],
["Timemore","Chestnut X",0,24,0.2,5,"n",[5.4,250,14,700,20,1000]],
["Timemore","Nano",0,36,1,0,"c",[9,250,20,700,32,1200]],
["Timemore","Sculptor 064S",0,16,0.1,0,"n",[1.45,250,3.5,450,8,700,13.9,1035]],
["Timemore","Sculptor 078S",0,16,0.1,0,"n",[1.3,250,3.2,450,8,800,12.5,1200]],
["Turin","DF54",0,90,1,0,"n",[19,250,34,500,50,650,90,900]],
["Turin","DF64 (Gen 1)",0,90,1,0,"n",[11,250,34.5,700]],
["Turin","DF64 Gen 2",0,90,1,0,"n",[10,250,24,600,50,800,77,1000]],
["Turin","DF83",0,90,1,0,"n",[18,250,40,500,60,700,80,900]],
["Varia","VS3",0,19,0.1,0,"n",[1.75,250,4,450,8,800,12.1,1200]],
["Varia","VS6",0,60,0.1,0,"n",[2.9,250,8,500,13,800,20,1200]],
["VSSL","Java",0,49,1,0,"c",[1,250,8,600,20,900,35,1200]],
["Wacaco","Exagrind",0,60,1,0,"c",[15,250,38,760,44,900]],
["Weber Workshops","EG-1",0,25,0.1,0,"n",[5.6,250,8,450,13,800,18.6,1200]],
["Weber Workshops","Key Mk2",0,200,1,0,"c",[53,250,149,700]],
["Wilfa","Uniform",1,41,1,0,"n",[11,450,25,690,36,900]]];

// Brew methods by micron (approximate). Espresso 200-300 µm is the catalog's own window.
const METHODS = [["Turco", 0, 200], ["Espresso", 200, 300], ["Moka", 300, 500], ["AeroPress", 500, 700], ["V60 / filtro", 700, 900], ["Chemex", 900, 1100], ["Prensa francesa", 1100, 9999]];
const TABLE = [["Espresso", 250], ["Moka", 400], ["AeroPress", 600], ["V60 / filtro", 800], ["Chemex", 1000], ["Prensa", 1250]];

const keyOf = g => g[0] + "|" + g[1];
const find = k => Math.max(0, G.findIndex(g => keyOf(g) === k));
// Piecewise linear along the calibration points, extended by the nearest segment.
const lerp = (p, x, from, to) => { const n = p.length / 2; let i = 0; while (i < n - 2 && x > p[(i + 1) * 2 + from]) i++;
  const x0 = p[i * 2 + from], x1 = p[(i + 1) * 2 + from], y0 = p[i * 2 + to], y1 = p[(i + 1) * 2 + to]; return y0 + (x - x0) * (y1 - y0) / (x1 - x0); };
const micron = (g, s) => Math.max(50, lerp(g[7], s, 0, 1));
const snap = (g, v) => { const c = Math.min(g[3], Math.max(g[2], v)); return g[5] ? Math.round(c * g[5]) / g[5] : Math.round((c - g[2]) / g[4]) * g[4] + g[2]; };
// A grinder with no calibration point at espresso fineness (filter-only) gets no espresso setting: silence, not extrapolation.
const settingFor = (g, m) => { const raw = lerp(g[7], m, 1, 0); return { v: snap(g, raw), low: raw < g[2] - g[4] / 2 || (m < 300 && g[7][1] > 300), high: raw > g[3] + g[4] / 2 }; };
const fmt = (g, v) => { if (g[5]) { const n = Math.round(v * g[5]); return Math.floor(n / g[5]) + "." + (n % g[5]); }
  return g[4] < 1 ? (Math.round(v * 10) / 10).toFixed(1) : String(Math.round(v)); };
const unit = g => (g[6] === "c" ? "clics" : g[6] === "m" ? "µm" : g[5] ? "núm.clic" : "número");
const short = g => g[1].replace("Chestnut ", "");
const methodOf = m => METHODS.find(x => m >= x[1] && m < x[2]);
const share = (g, v) => (v - g[2]) / (g[3] - g[2]);

const P = (light, dark) => ({ light, dark });
const GROUND = P("#F7EEE3", "#1E140E"), WELL = P("#ECDDCA", "#2F2119"), INK = P("#2A1A10", "#F5E9DC"), GRAY = P("#2A1A10B3", "#F5E9DCB3");
const ACC = P("#9A4A10", "#EDA466"), TRACK = P("#2A1A1026", "#F5E9DC2E"), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: ACC, color: INK, design: "rounded", lineGap: 3, padding: 4, maxWidth: "infinity", maxHeight: "infinity" };

// The motif: a grinder dial, a 270° arc that fills with the setting's place on that grinder's range.
const dial = (d, sh, lw, color, label, ...inside) => ZStack({ width: d, height: d, label },
  Circle({ stroke: TRACK, lineWidth: lw, lineCap: "round", trim: [0, 0.75], rotation: 135, width: d, height: d }),
  Circle({ stroke: color, lineWidth: lw, lineCap: "round", trim: [0, Math.max(0.01, Math.min(1, sh)) * 0.75], rotation: 135, width: d, height: d, accentable: true }),
  VStack({ spacing: 0, width: d - lw * 2 - 10 }, inside));
const btn = (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, weight: "bold", color: INK, width: 32, height: 32, border: { color: { color: INK, opacity: 0.2 }, width: 1 }, cornerRadius: 10, ...o }));
const stepBtns = (c, h, w) => HStack({ spacing: 8, maxWidth: w ? "infinity" : undefined },
  Button({ action: "step", args: { d: -1 }, hidden: c.s <= c.A[2] }, Icon("minus", { label: "Más fino", font: 17, weight: "bold", color: INK, height: h, maxWidth: "infinity", border: { color: { color: INK, opacity: 0.25 }, width: 1 }, cornerRadius: 12 })),
  Button({ action: "step", args: { d: 1 }, hidden: c.s >= c.A[3] }, Icon("plus", { label: "Más grueso", font: 17, weight: "bold", color: GROUND, height: h, maxWidth: "infinity", background: INK, cornerRadius: 12 })));
const who = side => (side === "A" ? "Tu molino" : "Molino destino");
const pickers = side => HStack({ spacing: 8 },
  btn("caret-left", who(side) + ", anterior", "pick" + side, { d: -1 }), btn("caret-right", who(side) + ", siguiente", "pick" + side, { d: 1 }),
  Button({ action: "brand" + side }, t("Marca", 13, "semibold", { label: who(side) + ", siguiente marca", height: 32, padding: { horizontal: 8 }, border: { color: { color: INK, opacity: 0.2 }, width: 1 }, cornerRadius: 10 })));

function calc(st) {
  const A = G[find(st.a)], B = G[find(st.b)], s = snap(A, st.s), m = micron(A, s), r = settingFor(B, m);
  return { A, B, s, m, r, meth: methodOf(m) };
}
const edgeNote = r => (r.low ? "Su ajuste más fino" : r.high ? "Su ajuste más grueso" : null);
const micLine = c => "≈ " + Math.round(c.m / 10) * 10 + " µm · " + c.meth[0];

// Bottom ruler: the methods from fine to coarse, the current one in the accent.
const ruler = (c, w) => VStack({ spacing: 4, width: w },
  HStack({ spacing: 3, width: w, height: 8 }, METHODS.map(x => Capsule({ fill: x === c.meth ? ACC : TRACK, height: 8, maxWidth: "infinity", accentable: x === c.meth }))),
  HStack({ width: w }, second("Fino", 13), Spacer(), second("Grueso", 13)));

function side(c, isA, d, w) {
  const g = isA ? c.A : c.B, v = isA ? c.s : c.r.v, note = isA ? null : edgeNote(c.r);
  return VStack({ spacing: 8, width: w },
    dial(d, share(g, v), 9, isA ? INK : ACC, (isA ? "Tu molino en " : "Equivale a ") + fmt(g, v),
      t(fmt(g, v), 28, "bold", { color: isA ? INK : ACC, minScale: 0.6, contentTransition: "numericText" }), second(unit(g), 15, { minScale: 0.8 })),
    VStack({ spacing: 6 }, t(short(g), 15, "semibold", { minScale: 0.75 }), second(note || g[0], 15, { color: note ? ACC : GRAY, minScale: 0.75 })));
}

function largeBlock(c, W) {
  const cw = (W - 16) / 2;
  return VStack({ spacing: 0, maxWidth: "infinity" },
    HStack({ height: 32 }, t("Convertidor de molienda", 17, "semibold", { ...LEFT, minScale: 0.8 }), Button({ action: "swap" }, Icon("arrows-left-right", { label: "Intercambiar molinos", font: 17, weight: "bold", color: GRAY, width: 32, height: 32, frameAlign: "trailing" }))),
    HStack({ spacing: 16, align: "top", padding: { top: 8 } }, side(c, true, 88, cw), side(c, false, 88, cw)),
    HStack({ spacing: 16, padding: { top: 8 } }, HStack({ width: cw }, pickers("A")), HStack({ width: cw }, pickers("B"))),
    HStack({ spacing: 16, padding: { top: 8 }, height: 48 }, HStack({ width: cw }, stepBtns(c, 40, true)),
      VStack({ align: "leading", spacing: 6, width: cw }, t("≈ " + Math.round(c.m / 10) * 10 + " µm", 15, "semibold"), second(c.meth[0], 15, { minScale: 0.8 }))),
    Spacer({ minLength: 8 }), ruler(c, W));
}

function table(c, rowH) {
  const cell = (g, m) => { const r = settingFor(g, m); return r.low || r.high ? "—" : fmt(g, r.v); };
  return Grid({ hSpacing: 8, vSpacing: 0 },
    GridRow({ height: 24 }, second("Por método", 13, LEFT), second("Tu molino", 13, { width: 92, frameAlign: "trailing" }), second("Destino", 13, { width: 92, frameAlign: "trailing" })),
    TABLE.map(([name, m]) => { const on = methodOf(m) === c.meth, color = on ? ACC : INK;
      return GridRow({ height: rowH }, t(name, 15, on ? "semibold" : "regular", { color, ...LEFT }), t(cell(c.A, m), 15, "semibold", { color, monospacedDigit: true, width: 92, frameAlign: "trailing" }), t(cell(c.B, m), 15, "semibold", { color, monospacedDigit: true, width: 92, frameAlign: "trailing" })); }));
}

widget = {
  layout: 2,
  initialState: { a: "Comandante|C40 MK4", b: "1Zpresso|K-Ultra", s: 25 },
  leftOut: { small: ["pickA", "pickB", "brandA", "brandB", "swap"], medium: ["pickA", "brandA", "brandB", "swap"] },
  actions: {
    async step(ctx, args) { const A = G[find(ctx.state.a)]; ctx.state.s = snap(A, snap(A, ctx.state.s) + (args?.d ?? 1) * A[4]); },
    async pickA(ctx, args) { moveA(ctx.state, (find(ctx.state.a) + (args?.d ?? 1) + G.length) % G.length); },
    async pickB(ctx, args) { ctx.state.b = keyOf(G[(find(ctx.state.b) + (args?.d ?? 1) + G.length) % G.length]); },
    async brandA(ctx) { moveA(ctx.state, nextBrand(find(ctx.state.a))); },
    async brandB(ctx) { ctx.state.b = keyOf(G[nextBrand(find(ctx.state.b))]); },
    async swap(ctx) { const c = calc(ctx.state); ctx.state.a = keyOf(c.B); ctx.state.b = keyOf(c.A); ctx.state.s = c.r.v; },
  },
  render(ctx) {
    const c = calc(ctx.state), f = ctx.family, W = ctx.width - 40;
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0 },
      HStack({ spacing: 6, ...LEFT }, t(fmt(c.A, c.s), 15, "semibold", { fixedSize: true, contentTransition: "numericText" }), second(short(c.A), 15, { minScale: 0.7, ...LEFT })),
      second(short(c.B), 15, { minScale: 0.7, padding: { top: 6 }, ...LEFT }),
      HStack({ spacing: 4, align: "baseline", height: 41 }, t(fmt(c.B, c.r.v), 34, "bold", { color: ACC, accentable: true, contentTransition: "numericText", minScale: 0.7 }), c.B[6] === "n" ? null : second(unit(c.B), 15)),
      Spacer({ minLength: 4 }), stepBtns(c, 36, true));
    if (f === "medium") { const cw = (W - 16) / 2;
      const col = (g, v, isA) => VStack({ align: "leading", spacing: 4, width: cw },
        t(short(g), 15, "semibold", { minScale: 0.7, ...LEFT }),
        HStack({ spacing: 8, height: 36 }, dial(32, share(g, v), 5, isA ? INK : ACC, "Posición en el dial"), t(fmt(g, v), 28, "bold", { color: isA ? INK : ACC, accentable: !isA, contentTransition: "numericText", minScale: 0.7, ...LEFT })),
        second(isA ? unit(g) : edgeNote(c.r) || c.meth[0], 15, { color: !isA && edgeNote(c.r) ? ACC : GRAY, minScale: 0.8, ...LEFT }),
        Spacer({ minLength: 0 }), isA ? stepBtns(c, 36, true) : HStack({ spacing: 8 }, btn("caret-left", "Molino destino, anterior", "pickB", { d: -1 }, { height: 36, width: 40 }), btn("caret-right", "Molino destino, siguiente", "pickB", { d: 1 }, { height: 36, width: 40 })));
      return HStack({ ...root, spacing: 16, align: "top" }, col(c.A, c.s, true), col(c.B, c.r.v, false));
    }
    if (f === "extraWide") { const cw = (W - 32) / 2;
      return HStack({ ...root, spacing: 32, align: "top" }, VStack({ width: cw, maxHeight: "infinity" }, largeBlock(c, cw)),
        VStack({ align: "leading", spacing: 8, width: cw, maxHeight: "infinity" }, table(c, 44), Spacer({ minLength: 0 })));
    }
    if (f === "extraLarge") return VStack({ ...root, spacing: 0 }, largeBlock(c, W), Spacer({ minLength: 16 }), table(c, 26));
    return VStack({ ...root, spacing: 0 }, largeBlock(c, W));
  },
  extraWide: ctx => widget.render(ctx),
};

function moveA(st, i) { const c = calc(st), g = G[i]; st.a = keyOf(g); st.s = settingFor(g, c.m).v; }
function nextBrand(i) { const b = G[i][0]; let j = i; do { j = (j + 1) % G.length; } while (G[j][0] === b && j !== i); return j; }

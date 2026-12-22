// ============================================================
// Subtração com blocos de base dez.
// Em cima: o relógio (esquerda) e a lista das cinco contas (direita).
// No meio: a conta grande. Embaixo: o número de cima em blocos azuis.
//   cubinho = 1      barra = 10 cubinhos      placa = 10 barras
// Quando falta, uma barra se quebra em 10 cubinhos ou uma placa se abre
// em 10 barras. O que vai sair ganha contorno amarelo e voa para fora da tela;
// o que sobra é a resposta (verde), com cada algarismo embaixo do seu grupo.
// ============================================================

// As contas do vídeo. Tempos em segundos, contados do começo da conta:
//   fala     até o relógio disparar      relogio  o ponteiro dá uma volta
//   total    duração da conta toda       tamanho  letra da conta grande
//   P        tamanho de um cubinho       texto    etiqueta embaixo da conta
//   passos   o que acontece, em ordem:
//     { tipo: "quebrar" }               1 barra vira 10 cubinhos
//     { tipo: "abrir" }                 1 placa vira 10 barras
//     { tipo: "tirar", sai: [C, D, U] } saem C placas, D barras e U cubinhos
//     { tipo: "zero" }                  destaque no zero ("Não tem dezena!")
//   Sem "em", os passos se espalham sozinhos do começo da conta até o fim do relógio.
//   Com "em" e "dur", acontecem nesse instante (o chefão é assim: primeiro o relógio,
//   depois a explicação). resultado: quando a resposta aparece (padrão: fim do relógio).
// Cada "tirar" leva PISCAR segundos a mais (os blocos piscam em amarelo duas vezes antes
// de sair); por isso os relógios têm 0,9 s a mais por retirada do que no roteiro.
const CONTAS = [
  { a: 15, b: 7, fala: 1.2, relogio: 2.9, total: 5.9, tamanho: 130, P: 30, texto: "Aquecimento",
    passos: [{ tipo: "quebrar" }, { tipo: "tirar", sai: [0, 0, 7] }] },
  { a: 43, b: 18, fala: 1.5, relogio: 3.9, total: 6.9, tamanho: 130, P: 30,
    passos: [{ tipo: "quebrar" }, { tipo: "tirar", sai: [0, 1, 8] }] },
  { a: 82, b: 47, fala: 2.0, relogio: 4.9, total: 8.9, tamanho: 130, P: 30, texto: "Agora complica",
    passos: [{ tipo: "quebrar" }, { tipo: "tirar", sai: [0, 4, 7] }] },
  { a: 134, b: 68, fala: 2.0, relogio: 5.8, total: 10.8, tamanho: 125, P: 28,
    passos: [{ tipo: "quebrar" }, { tipo: "tirar", sai: [0, 0, 8] }, { tipo: "abrir" }, { tipo: "tirar", sai: [0, 6, 0] }] },
  { a: 503, b: 278, fala: 0.1, relogio: 5, total: 14.9, tamanho: 92, P: 19, mestre: true, resultado: 13.9,
    passos: [
      { tipo: "zero", em: 5.2, dur: 2.7 },
      { tipo: "abrir", em: 8.0, dur: 1.4 },
      { tipo: "quebrar", em: 9.5, dur: 1.4 },
      { tipo: "tirar", sai: [2, 7, 8], em: 11.0, dur: 1.9 },
    ] },
];

// Todas as contas ficam mais lentas por este fator (fala, relógio, passos e resultado).
// 1 = os tempos escritos acima; 1.59 = 59% a mais de tempo em cada conta.
const RITMO = 1.59;   // 1.15 × 1.2 × 1.15
CONTAS.forEach((c) => {
  for (const campo of ["fala", "relogio", "total", "resultado"]) if (c[campo] !== undefined) c[campo] *= RITMO;
  c.passos.forEach((p) => {
    if (p.em !== undefined) p.em *= RITMO;
    if (p.dur !== undefined) p.dur *= RITMO;
  });
});

// Posições (palco 1080 x 1920). Área segura: x de ~170 a ~910, y de ~210 a ~1440.
const TOPO = { relogioX: 250, relogio: 326, raio: 72, conta: 590, selo: 712 };
const LISTA = { y0: 222, passo: 52, tamanho: 40, xDir: 910 };   // lista do canto direito, com as respostas terminando em x 910 (o relógio fica à esquerda)
const AREA = { cy: 1085 };                                       // centro da área dos blocos
const COR_A = COR.azul, COR_B = COR.amarelo;
const VERMELHO_RELOGIO = "#a3162b";   // vermelho escuro da fatia do relógio no último segundo
const PISCAR = 0.9;   // duração das duas piscadas amarelas antes de os blocos saírem

// ------------------------------------------------------------
// Relógio pequeno (desenhado grande no SVG e reduzido: raio em px na tela)
// ------------------------------------------------------------
function criarRelogio(x, y, raio = 72) {
  const R = 270, z = raio / R;
  const marcas = Array.from({ length: 12 }, (_, i) => {
    const comp = i % 3 === 0 ? 38 : 20;
    return `<line class="marca-rel" x1="0" y1="${-(R - 24)}" x2="0" y2="${-(R - 24 - comp)}" transform="rotate(${i * 30})"/>`;
  }).join("");
  const r = R - 8;
  const e = caixa(`<svg width="${560 * z}" height="${630 * z}" viewBox="-280 -350 560 630">
      <rect class="botao-rel" x="-20" y="${-R - 46}" width="40" height="50"/>
      <rect class="botao-rel" x="-46" y="${-R - 76}" width="92" height="38" rx="12"/>
      <circle class="caixa-rel" r="${R}"/>
      <circle class="tempo-rel" r="${r / 2}" stroke-width="${r}" pathLength="1000" transform="rotate(-90)"/>
      ${marcas}
      <line class="ponteiro" x1="0" y1="0" x2="0" y2="${-(R - 80)}"/>
      <circle class="eixo-rel" r="20"/></svg>`, { x, y: y - 35 * z, classe: "relogio" });
  e._tempo = e.querySelector(".tempo-rel");
  e._ponteiro = e.querySelector(".ponteiro");
  e._caixa = e.querySelector(".caixa-rel");
  gsap.set(e._tempo, { strokeDasharray: 1000, strokeDashoffset: 1000 });
  gsap.set(e._ponteiro, { svgOrigin: "0 0", rotation: 0 });
  return e;
}

// No último segundo a fatia (a parte amarela) fica vermelha e o relógio pulsa; a borda e o
// ponteiro continuam brancos. Logo depois de acabar, a fatia volta ao amarelo
function girarRelogio(tl, R, t, dur) {
  const tv = t + dur - 1;
  tl.set(R._tempo, { stroke: COR.amarelo, strokeOpacity: 0.6 }, t)
    .to(R._tempo, { stroke: VERMELHO_RELOGIO, strokeOpacity: 0.95, duration: 0.2 }, tv)
    .fromTo(R, { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 3, ease: "power1.inOut", immediateRender: false }, tv)
    // acabou: volta às cores normais
    .to(R._tempo, { stroke: COR.amarelo, strokeOpacity: 0.6, duration: 0.4 }, t + dur + 0.3);
  tl.fromTo(R._tempo, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: dur, ease: "none", immediateRender: false }, t)
    .fromTo(R._ponteiro, { rotation: 0 }, { rotation: 360, duration: dur, ease: "none", immediateRender: false }, t);
}

// Troca o que está na tela, de uma vez
function mostrar(tl, cena, novos, t) {
  if (cena.tela && cena.tela.length) tl.set(cena.tela, { autoAlpha: 0 }, t);
  tl.set(novos, { autoAlpha: 1 }, t);
  cena.tela = novos;
}

// Segura a tela parada até o instante t
function segurar(tl, t) { tl.set({}, {}, t); }

// ------------------------------------------------------------
// Peças (posicionadas pelo canto de cima à esquerda, com x/y do GSAP)
// ------------------------------------------------------------
function medidas(P) {
  const g = Math.max(3, Math.round(P * 0.14));
  return { P, g, s: P - g, H: 10 * P,
    gb: Math.round(P * 0.3),    // vão entre barras
    gp: Math.round(P * 0.5),    // vão entre placas
    gc: Math.round(P * 0.2),    // vão entre as colunas de cubinhos
    G: Math.round(P * 1.6) };   // vão entre placas | barras | cubinhos
}

// Toda peça tem a "marca" (contorno amarelo de quem vai sair), escondida
function peca(w, h, cels, q, contorno = false) {
  const e = document.createElement("div");
  e.className = "obj peca";
  e.style.width = w + "px";
  e.style.height = h + "px";
  e.innerHTML = cels.map((c) => `<i class="cel" style="left:${c.x + q.g / 2}px;top:${c.y + q.g / 2}px;` +
    `width:${q.s}px;height:${q.s}px;background:${c.cor}"></i>`).join("") +
    (contorno ? '<b class="contorno"></b>' : "") + '<b class="marca"></b>';
  palco.appendChild(e);
  gsap.set(e, { x: 0, y: 0, autoAlpha: 0 });
  gsap.set(e.querySelector(".marca"), { autoAlpha: 0 });
  return e;
}
const cubo = (q, cor = COR_A) => peca(q.P, q.P, [{ x: 0, y: 0, cor }], q);
const barra = (q, cor = COR_A) => peca(q.P, q.H, Array.from({ length: 10 }, (_, i) => ({ x: 0, y: i * q.P, cor })), q, true);
const placa = (q, cor = COR_A) => peca(q.H, q.H,
  Array.from({ length: 100 }, (_, i) => ({ x: (i % 10) * q.P, y: Math.floor(i / 10) * q.P, cor })), q, true);

// Onde cada peça fica. A linha é alinhada como na conta armada:
// cubinhos em colunas de 10 a partir de xU, barras à esquerda deles, placas mais à esquerda
// (2 por andar; 3 por andar quando são 5 ou mais). base = y do chão.
function porAndar(np) { return np >= 5 ? 3 : 2; }
function arrumar(L, base, xU, q) {
  const pos = new Map();
  L.cubos.forEach((e, i) => pos.set(e, { x: xU + Math.floor(i / 10) * (q.P + q.gc), y: base - (i % 10 + 1) * q.P }));
  let dir = xU - q.G;
  const nb = L.barras.length;
  L.barras.forEach((e, j) => {
    const k = nb - 1 - j;
    pos.set(e, { x: dir - (k + 1) * q.P - k * q.gb, y: base - q.H });
  });
  if (nb) dir -= nb * q.P + (nb - 1) * q.gb + q.G;
  const np = L.placas.length, pa = porAndar(np);
  L.placas.forEach((e, j) => {
    const k = np - 1 - j, andar = Math.floor(k / pa), col = k % pa;
    pos.set(e, { x: dir - (col + 1) * q.H - col * q.gp, y: base - (andar + 1) * q.H - andar * q.gp });
  });
  return pos;
}
function larguraEstado([C, D, U], colsU, q) {
  let w = colsU * q.P + (colsU - 1) * q.gc;
  if (D) w += q.G + D * q.P + (D - 1) * q.gb;
  const k = Math.min(C, porAndar(C));
  if (k) w += q.G + k * q.H + (k - 1) * q.gp;
  return w;
}
function alturaEstado([C], q) {
  const andares = Math.max(1, Math.ceil(C / porAndar(C)));
  return andares * q.H + (andares - 1) * q.gp;
}

const algarismos = (v) => [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10];
const largura = (e) => parseFloat(e.style.width);

// Monta os blocos de um número já arrumados. Devolve a linha, xU, a base e as posições.
// estados: todas as contagens [C, D, U] por que a linha vai passar (para caber e ficar centrada)
function montarBlocos(v, q, estados) {
  const [C, D, U] = algarismos(v);
  const L = {
    placas: Array.from({ length: C }, () => placa(q)),
    barras: Array.from({ length: D }, () => barra(q)),
    cubos: Array.from({ length: U }, () => cubo(q)),
  };
  const colsU = Math.max(...estados.map((s) => s[2])) > 10 ? 2 : 1;
  const W = Math.max(...estados.map((s) => larguraEstado(s, colsU, q)));
  const xU = Math.round(540 + W / 2 - (colsU * q.P + (colsU - 1) * q.gc));
  const base = Math.round(AREA.cy + Math.max(...estados.map((s) => alturaEstado(s, q))) / 2);
  const pos = arrumar(L, base, xU, q);
  pos.forEach((p, e) => gsap.set(e, p));
  return { L, xU, base, pos };
}

// ------------------------------------------------------------
// Lista com todas as contas, no canto de cima à direita
// ------------------------------------------------------------
function linhasLista(fim, { y0, passo, tamanho, xDir, ref }) {
  const ls = CONTAS.map((c, i) => tex(`${c.a}-${c.b}` + k("ig", "=") + fim(i), { y: y0 + i * passo, tamanho, cor: COR.suave }));
  if (ref) {
    ls.forEach((l, i) => alinharX(l, parte(l, "ig"), parte(ref[i], "ig")));
    return ls;
  }
  ls.forEach((l) => alinharX(l, parte(l, "ig"), parte(ls[0], "ig")));
  const dir = Math.max(...ls.map((l) => rect(l).right));
  ls.forEach((l) => { l.style.left = (parseFloat(l.style.left) + xDir - dir) + "px"; });
  return ls;
}
// pequena com "?" e pequena com a resposta (em verde)
function criarLista() {
  const resp = linhasLista((i) => k("r", pintar(COR.verde, CONTAS[i].a - CONTAS[i].b)), LISTA);
  const peq = linhasLista(() => k("q", "{?}"), { ...LISTA, ref: resp });
  return { peq, resp };
}

// ------------------------------------------------------------
// Os passos
// ------------------------------------------------------------
// tremidinha (a peça vai quebrar/abrir)
function tremer(tl, alvos, t, dur, forca = 3) {
  const n = Math.max(2, Math.round(dur / 0.06));
  tl.fromTo(alvos, { rotation: -forca }, { rotation: forca, duration: dur / n, yoyo: true, repeat: n - 1,
    ease: "sine.inOut", immediateRender: false }, t)
    .set(alvos, { rotation: 0 }, t + dur);
}

// Move as peças para as posições novas (e guarda onde cada uma está)
function rearrumar(tl, S, q, t, dur, stagger = 0) {
  const pos = arrumar(S.L, S.base, S.xU, q);
  [...pos].forEach(([e, p], i) => {
    const velha = S.pos.get(e);
    if (velha && velha.x === p.x && velha.y === p.y) return;
    tl.to(e, { x: p.x, y: p.y, duration: dur, ease: "power2.inOut" }, t + i * stagger);
  });
  S.pos = pos;
}

// 1 barra -> 10 cubinhos (a barra mais perto dos cubinhos)
function quebrar(tl, S, q, t, d) {
  const b = S.L.barras.pop(), p = S.pos.get(b);
  tremer(tl, b, t, d * 0.25);
  const novos = Array.from({ length: 10 }, (_, i) => {
    const e = cubo(q);
    gsap.set(e, { x: p.x, y: p.y + (9 - i) * q.P });   // i = 0 é o de baixo
    S.pos.set(e, { x: p.x, y: p.y + (9 - i) * q.P });
    S.todas.push(e);
    return e;
  });
  const t1 = t + d * 0.3;
  tl.set(novos, { autoAlpha: 1 }, t1).set(b, { autoAlpha: 0 }, t1)
    .fromTo(novos, { scale: 1 }, { scale: 0.8, duration: d * 0.1, yoyo: true, repeat: 1, immediateRender: false }, t1);
  S.L.cubos.push(...novos);
  S.pos.delete(b);
  rearrumar(tl, S, q, t1 + d * 0.15, d * 0.45, (d * 0.1) / 10);
}

// 1 placa -> 10 barras
function abrir(tl, S, q, t, d) {
  const pl = S.L.placas.pop(), p = S.pos.get(pl);
  tremer(tl, pl, t, d * 0.25, 2);
  const novas = Array.from({ length: 10 }, (_, j) => {
    const e = barra(q);
    gsap.set(e, { x: p.x + j * q.P, y: p.y });
    S.pos.set(e, { x: p.x + j * q.P, y: p.y });
    S.todas.push(e);
    return e;
  });
  const t1 = t + d * 0.3;
  tl.set(novas, { autoAlpha: 1 }, t1).set(pl, { autoAlpha: 0 }, t1)
    .fromTo(novas, { scaleY: 1 }, { scaleY: 0.92, duration: d * 0.1, yoyo: true, repeat: 1, immediateRender: false }, t1);
  S.L.barras.push(...novas);
  S.pos.delete(pl);
  rearrumar(tl, S, q, t1 + d * 0.15, d * 0.45, (d * 0.1) / 10);
}

// Saem C placas, D barras e U cubinhos: contorno amarelo, piscam em amarelo duas vezes,
// voam para fora da tela e o resto se arruma. Leva d + PISCAR segundos.
function tirar(tl, S, q, [C, D, U], t, d) {
  const sai = [...S.L.placas.splice(S.L.placas.length - C, C), ...S.L.barras.splice(S.L.barras.length - D, D),
    ...S.L.cubos.splice(S.L.cubos.length - U, U)];
  const marcas = sai.map((e) => e.querySelector(".marca"));
  tl.to(marcas, { autoAlpha: 1, duration: d * 0.15, stagger: (d * 0.15) / sai.length }, t);
  // os quadradinhos piscam em amarelo duas vezes
  const cels = sai.flatMap((e) => [...e.querySelectorAll(".cel")]);
  // (acende rápido, segura aceso, apaga rápido, segura apagado; duas vezes)
  const u = PISCAR / 2;
  tl.to(cels, { keyframes: [
    { backgroundColor: COR.amarelo, duration: u * 0.15 },
    { backgroundColor: COR.amarelo, duration: u * 0.5 },
    { backgroundColor: COR_A, duration: u * 0.15 },
    { backgroundColor: COR_A, duration: u * 0.2 },
  ], repeat: 1 }, t + d * 0.25);
  t += PISCAR;
  const t1 = t + d * 0.4, st = (d * 0.2) / sai.length;
  sai.slice().reverse().forEach((e, i) => {
    const p = S.pos.get(e);
    tl.to(e, { x: 1250 + Math.random() * 250, y: p.y - 250 - Math.random() * 500, rotation: 200 + Math.random() * 300,
      duration: d * 0.3, ease: "power2.in" }, t1 + i * st);
    S.pos.delete(e);
  });
  rearrumar(tl, S, q, t + d * 0.85, d * 0.15);
}

// ------------------------------------------------------------
// A conta de número n (1 a 5)
// ------------------------------------------------------------
function contaComBlocos(tl, cena, n) {
  const c = CONTAS[n - 1], q = medidas(c.P), res = c.a - c.b;
  const t0 = tl.duration(), ini = t0 + 0.02;

  if (!cena.relogio) cena.relogio = criarRelogio(TOPO.relogioX, TOPO.relogio, TOPO.raio);
  const R = cena.relogio;
  // cada algarismo do número de cima é marcado (d0, d1, ...) para o destaque do zero
  const aTex = [...String(c.a)].map((d, i) => k("d" + i, d)).join("");
  const eq = tex(k("a", aTex) + k("op", "-") + k("b", pintar(COR_B, c.b)) +
    k("ig", "=") + k("r", pintar(COR.verde, res)), { y: TOPO.conta, tamanho: c.tamanho });
  // (a cor vai direto em cada algarismo, para o zero poder mudar de cor depois)
  gsap.set([...String(c.a)].map((_, i) => parte(eq, "d" + i)), { color: COR_A });
  const r = parte(eq, "r");
  gsap.set(r, { autoAlpha: 0 });
  mostrar(tl, cena, [R, eq], ini);
  tl.set(R._tempo, { strokeDashoffset: 1000 }, ini).set(R._ponteiro, { rotation: 0 }, ini);

  // a lista do canto: entra na primeira conta; em cada conta, a linha dela pisca
  if (!cena.lista) {
    cena.lista = criarLista();
    entra(tl, cena.lista.peq, ini, { stagger: 0.07, duration: 0.45 });
  }
  const Lst = cena.lista;
  pisca(tl, Lst.peq[n - 1], ini + (n === 1 ? 0.6 : 0.15), { escala: 1.15 });

  const extras = [];
  if (c.mestre) {
    const rc = rect(eq);
    const mold = caixa("", { y: TOPO.conta, classe: "moldura mestre" });
    mold.style.width = rc.width + 60 + "px";
    mold.style.height = rc.height + 50 + "px";
    const selo = caixa("FINAL BOSS", { y: TOPO.selo, tamanho: 44, classe: "selo" });
    tl.set(mold, { autoAlpha: 1 }, ini);
    carimbar(tl, selo, ini, -4);
    extras.push(mold, selo);
  } else if (c.texto) {
    const et = etiqueta(c.texto, { y: TOPO.selo, tamanho: 46, giro: -3 });
    pula(tl, et, ini, { ease: "back.out(3)" });
    extras.push(et);
  }

  // ---- os blocos: simula as contagens para caber e ficar centrado ----
  const estados = [algarismos(c.a)];
  c.passos.forEach((p) => {
    const [C, D, U] = estados[estados.length - 1];
    if (p.tipo === "quebrar") estados.push([C, D - 1, U + 10]);
    if (p.tipo === "abrir") estados.push([C - 1, D + 10, U]);
    if (p.tipo === "tirar") estados.push([C - p.sai[0], D - p.sai[1], U - p.sai[2]]);
  });
  const S = montarBlocos(c.a, q, estados);
  S.todas = [...S.L.placas, ...S.L.barras, ...S.L.cubos];

  // ---- tempos ----
  const tR = t0 + (c.resultado || c.fala + c.relogio);
  const pesos = { quebrar: 1.2, abrir: 1.3, tirar: 1.4 };
  const soltos = c.passos.filter((p) => p.em === undefined);
  const tA = t0 + 0.08;
  let t = tA, folga = 0, esc = 1;
  const dAparecer = 0.6;
  if (soltos.length) {
    const janela = tR - 0.15 - tA - dAparecer - PISCAR * soltos.filter((p) => p.tipo === "tirar").length;
    const soma = soltos.reduce((s, p) => s + pesos[p.tipo], 0);
    esc = Math.min((janela * 0.85) / soma, 1.2);
    folga = (janela - soma * esc) / (soltos.length + 1);
  }

  // aparecem os blocos
  tl.fromTo(S.todas, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)",
    stagger: (dAparecer - 0.35) / Math.max(S.todas.length - 1, 1), immediateRender: false }, t);
  t += dAparecer + folga;

  c.passos.forEach((p) => {
    const ti = p.em !== undefined ? t0 + p.em : t, d = p.dur || pesos[p.tipo] * esc;
    if (p.tipo === "quebrar") quebrar(tl, S, q, ti, d);
    if (p.tipo === "abrir") abrir(tl, S, q, ti, d);
    if (p.tipo === "tirar") {
      pisca(tl, parte(eq, "b"), ti, { vezes: 1, escala: 1.25 });
      tirar(tl, S, q, p.sai, ti, d);
    }
    if (p.tipo === "zero") {
      // o zero da conta fica vermelho e aparece a etiqueta
      const zero = parte(eq, "d1");
      tl.to(zero, { color: COR.vermelho, duration: 0.3 }, ti)
        .to(zero, { scale: 1.35, duration: 0.25, yoyo: true, repeat: 3, ease: "power1.inOut" }, ti);
      const et = etiqueta("Não tem dezena! E agora?", { y: S.base + 85, tamanho: 50, giro: -3 });
      pula(tl, et, ti + 0.2, { ease: "back.out(3)" });
      tl.to(et, { autoAlpha: 0, duration: 0.3 }, ti + d - 0.3)
        .to(zero, { color: COR_A, duration: 0.4 }, ti + d - 0.3);
      extras.push(et);
    }
    if (p.em === undefined) t += d + folga + (p.tipo === "tirar" ? PISCAR : 0);
  });

  // ---- resultado: na conta e, embaixo de cada grupo, o algarismo ----
  tl.set(r, { autoAlpha: 1 }, tR)
    .fromTo(r, { scale: 1.5 }, { scale: 1, duration: 0.45, ease: "back.out(3)", immediateRender: false }, tR);
  const rotulos = [S.L.placas, S.L.barras, S.L.cubos].filter((g) => g.length).map((g) => {
    const xs = g.map((e) => S.pos.get(e).x);
    const cx = (Math.min(...xs) + Math.max(...g.map((e) => S.pos.get(e).x + largura(e)))) / 2;
    return caixa(String(g.length), { x: cx, y: S.base + 55, tamanho: 62, cor: COR.verde, classe: "negrito" });
  });
  pula(tl, rotulos, tR, { stagger: 0.08, duration: 0.45 });

  // o resultado voa para a linha dele na lista (chega antes do fim da conta)
  const tv = Math.min(tR + 0.6, t0 + c.total - 0.7), i = n - 1;
  transformar(tl, Lst.peq[i], Lst.resp[i], { pos: tv, dur: 0.6, manter: ["r"] });
  voar(tl, r, parte(Lst.resp[i], "r"), { pos: tv, dur: 0.6 });

  girarRelogio(tl, R, t0 + c.fala, c.relogio);
  cena.finais = [...S.L.placas, ...S.L.barras, ...S.L.cubos];
  cena.tela = [R, eq, ...extras, ...S.todas, ...rotulos];
  segurar(tl, t0 + c.total);
}

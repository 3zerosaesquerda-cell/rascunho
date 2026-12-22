// ============================================================
// Conta + relógio + blocos de base dez.
// Em cima: um relógio pequeno e a conta. Embaixo: as duas parcelas em blocos
// (linha de cima = 1ª parcela, azul; linha de baixo = 2ª parcela, amarela).
//   cubinho = 1      barra = 10 cubinhos      placa = 10 barras
// Enquanto o relógio gira, os cubinhos de baixo completam 10 em cima e viram
// uma barra; se der 10 barras, elas viram uma placa; no fim tudo se junta numa
// linha só e, quando o relógio termina, aparece o resultado.
//
// Tudo fica dentro da "área segura" do TikTok: longe da borda direita (ícones),
// do rodapé (legenda) e do topo (abas).
// ============================================================

// As contas do vídeo. Tempos em segundos:
//   fala     do começo até o relógio disparar (você fala a conta)
//   relogio  o ponteiro dá uma volta (os blocos se mexem até ele terminar)
//   total    duração da conta toda (o que sobra é o tempo do resultado na tela)
//   tamanho  tamanho da letra da conta
//   P        tamanho de um cubinho (menor na conta 5, que tem placas)
const CONTAS = [
  { a: 8,   b: 7,   fala: 1.0, relogio: 2.3,  total: 4,  tamanho: 130, P: 30 },
  { a: 17,  b: 9,   fala: 1.6, relogio: 3.8,  total: 7,  tamanho: 125, P: 30 },
  { a: 38,  b: 27,  fala: 2.0, relogio: 7.5,  total: 11, tamanho: 118, P: 30 },
  { a: 76,  b: 58,  fala: 2.5, relogio: 10.5, total: 15, tamanho: 100, P: 30 },
  { a: 156, b: 278, fala: 3.5, relogio: 16.5, total: 22, tamanho: 84,  P: 22, mestre: true },
];

// Posições (palco 1080 x 1920). Área segura: x de ~170 a ~910, y de ~210 a ~1440.
const TOPO = { relogioX: 830, relogio: 313, raio: 72, conta: 545, selo: 663 };
const AREA = { cy: 1050, entreLinhas: 100 };   // centro da área dos blocos e o vão entre as linhas
const COR_A = COR.azul, COR_B = COR.amarelo;

// ------------------------------------------------------------
// Relógio pequeno (desenhado grande no SVG e reduzido: raio em px na tela)
// ------------------------------------------------------------
function criarRelogio(x, y, raio = 72) {
  const R = 270, z = raio / R;
  const marcas = Array.from({ length: 12 }, (_, i) => {
    const comp = i % 3 === 0 ? 38 : 20;
    return `<line class="marca-rel" x1="0" y1="${-(R - 24)}" x2="0" y2="${-(R - 24 - comp)}" transform="rotate(${i * 30})"/>`;
  }).join("");
  const r = R - 8;   // a fatia dourada é um círculo de traço bem grosso
  // viewBox de -350 a 280 na vertical: o centro da caixa fica 35 unidades acima do centro do relógio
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
  gsap.set(e._tempo, { strokeDasharray: 1000, strokeDashoffset: 1000 });
  gsap.set(e._ponteiro, { svgOrigin: "0 0", rotation: 0 });
  return e;
}

// O relógio dá uma volta entre os instantes t e t + dur
function girarRelogio(tl, R, t, dur) {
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
// Medidas a partir do tamanho P de um cubinho
function medidas(P) {
  const g = Math.max(3, Math.round(P * 0.14));   // folga entre cubinhos
  return { P, g, s: P - g, H: 10 * P,            // s = lado do cubinho desenhado; H = altura de uma barra
    gb: Math.round(P * 0.3),                     // vão entre barras
    gp: Math.round(P * 0.5),                     // vão entre placas
    G: Math.round(P * 1.6) };                    // vão entre placas | barras | cubinhos
}

// Uma peça é uma caixa com cubinhos coloridos dentro. cels: [{ x, y, cor }]
function peca(w, h, cels, q, contorno = false) {
  const e = document.createElement("div");
  e.className = "obj peca";
  e.style.width = w + "px";
  e.style.height = h + "px";
  e.innerHTML = cels.map((c) => `<i class="cel" style="left:${c.x + q.g / 2}px;top:${c.y + q.g / 2}px;` +
    `width:${q.s}px;height:${q.s}px;background:${c.cor}"></i>`).join("") + (contorno ? '<b class="contorno"></b>' : "");
  palco.appendChild(e);
  gsap.set(e, { x: 0, y: 0, autoAlpha: 0 });
  return e;
}
function cubo(cor, q) {
  const e = peca(q.P, q.P, [{ x: 0, y: 0, cor }], q);
  e._cores = [cor];
  return e;
}
// cores[0] = cubinho de baixo
function barraDe(cores, q) {
  const e = peca(q.P, q.H, cores.map((cor, i) => ({ x: 0, y: (9 - i) * q.P, cor })), q, true);
  e._cores = cores;
  return e;
}
// colunas: as cores de cada uma das 10 barras, da esquerda para a direita
function placaDe(colunas, q) {
  return peca(q.H, q.H, colunas.flatMap((cores, j) => cores.map((cor, i) => ({ x: j * q.P, y: (9 - i) * q.P, cor }))), q, true);
}

// Onde cada peça de uma linha fica. A linha é alinhada pela direita, como na conta armada:
// cubinhos (pilha, de baixo para cima) na coluna xU, barras à esquerda, placas mais à esquerda
// (no máximo 2 por andar). base = y do chão da linha.
function arrumar(linha, base, xU, q) {
  const pos = new Map();
  linha.cubos.forEach((e, i) => pos.set(e, { x: xU, y: base - (i + 1) * q.P }));
  let dir = xU - q.G;   // borda direita das barras
  const nb = linha.barras.length;
  linha.barras.forEach((e, j) => {
    const k = nb - 1 - j;   // 0 = a mais à direita
    pos.set(e, { x: dir - (k + 1) * q.P - k * q.gb, y: base - q.H });
  });
  if (nb) dir -= nb * q.P + (nb - 1) * q.gb + q.G;
  const np = linha.placas.length;
  linha.placas.forEach((e, j) => {
    const k = np - 1 - j, andar = Math.floor(k / 2), col = k % 2;
    pos.set(e, { x: dir - (col + 1) * q.H - col * q.gp, y: base - (andar + 1) * q.H - andar * q.gp });
  });
  return pos;
}

// Largura de uma linha com np placas e nb barras (a coluna dos cubinhos sempre conta)
function larguraLinha(np, nb, q) {
  let w = q.P;
  if (nb) w += q.G + nb * q.P + (nb - 1) * q.gb;
  const k = Math.min(np, 2);
  if (k) w += q.G + k * q.H + (k - 1) * q.gp;
  return w;
}

function colocar(pos) { pos.forEach((p, e) => gsap.set(e, p)); }

function moverTodos(tl, pos, t, dur, { stagger = 0, ease = "power2.inOut" } = {}) {
  [...pos].forEach(([e, p], i) => tl.to(e, { x: p.x, y: p.y, duration: dur, ease }, t + i * stagger));
}

// As peças velhas viram uma peça nova (cubinhos -> barra, barras -> placa):
// a nova aparece no mesmo lugar, o contorno "fecha" em volta e ela dá um pulinho
function formar(tl, velhas, nova, t, d) {
  const ct = nova.querySelector(".contorno");
  tl.set(nova, { autoAlpha: 1 }, t)
    .set(velhas, { autoAlpha: 0 }, t)
    .fromTo(ct, { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: d * 0.6, ease: "back.out(2)", immediateRender: false }, t)
    .fromTo(nova, { scale: 1 }, { scale: 1.08, duration: d * 0.2, yoyo: true, repeat: 1, ease: "power1.inOut", immediateRender: false }, t + d * 0.35);
}

const algarismos = (v) => [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10];
const largura = (e) => parseFloat(e.style.width);

// ------------------------------------------------------------
// Lista com todas as contas: grande na abertura (com "?"), depois pequena
// no canto de cima à esquerda; cada resposta aparece nela quando é dada.
// ------------------------------------------------------------
const LISTA = { y0: 225, passo: 44, tamanho: 34, xEsq: 170 };   // a lista pequena (à esquerda; o relógio fica à direita)

// Uma linha: só a conta. calmo: versão discreta do canto (tudo num tom só; só a resposta em verde)
function latexLinha(c, fim, calmo) {
  return (calmo ? `${c.a}+${c.b}` : pintar(COR_A, c.a) + "+" + pintar(COR_B, c.b)) + k("ig", "=") + fim;
}
// Cria as linhas, alinhadas pelo "=". O grupo fica centrado, ou começa em xEsq,
// ou usa o mesmo "=" de outra lista (ref).
function linhasLista(fim, { y0, passo, tamanho, xEsq, ref, calmo }) {
  const ls = CONTAS.map((c, i) => tex(latexLinha(c, fim(i), calmo),
    { y: y0 + i * passo, tamanho, cor: calmo ? COR.suave : undefined }));
  if (ref) {
    ls.forEach((l, i) => alinharX(l, parte(l, "ig"), parte(ref[i], "ig")));
    return ls;
  }
  ls.forEach((l) => alinharX(l, parte(l, "ig"), parte(ls[0], "ig")));
  const rs = ls.map(rect), esq = Math.min(...rs.map((r) => r.left)), dir = Math.max(...rs.map((r) => r.right));
  const d = xEsq !== undefined ? xEsq - esq : 540 - (esq + dir) / 2;
  ls.forEach((l) => { l.style.left = (parseFloat(l.style.left) + d) + "px"; });
  return ls;
}
// As três versões: grande com "?", pequena com "?" e pequena com a resposta
function criarListas({ y0, passo, tamanho }) {
  const grandes = linhasLista(() => k("q", "{?}"), { y0, passo, tamanho });
  const resp = linhasLista((i) => k("r", pintar(COR.verde, CONTAS[i].a + CONTAS[i].b)), { ...LISTA, calmo: true });
  const peq = linhasLista(() => k("q", "{?}"), { ...LISTA, ref: resp, calmo: true });
  return { grandes, peq, resp };
}

// ------------------------------------------------------------
// A conta de número n (1 a 5)
// ------------------------------------------------------------
function contaComBlocos(tl, cena, n) {
  const c = CONTAS[n - 1], q = medidas(c.P), res = c.a + c.b;
  const t0 = tl.duration(), ini = t0 + 0.02;

  if (!cena.relogio) cena.relogio = criarRelogio(TOPO.relogioX, TOPO.relogio, TOPO.raio);
  const R = cena.relogio;
  const eq = tex(k("a", pintar(COR_A, c.a)) + k("op", "+") + k("b", pintar(COR_B, c.b)) +
    k("ig", "=") + k("r", pintar(COR.verde, res)), { y: TOPO.conta, tamanho: c.tamanho });
  const r = parte(eq, "r");
  gsap.set(r, { autoAlpha: 0 });

  // lista de contas: na primeira conta ela sai do meio da abertura e vai para o canto;
  // em cada conta, a linha dela pisca
  const L = cena.lista;
  if (L && !L.movida) {
    L.movida = true;
    const velhos = (cena.tela || []).filter((e) => !L.grandes.includes(e));
    cena.tela = [];
    sai(tl, velhos, ini);
    L.grandes.forEach((g, i) => trocar(tl, g, L.peq[i], { pos: ini + i * 0.05, dur: 0.75 }));
  }
  if (L) pisca(tl, L.peq[n - 1], ini + (n === 1 ? 0.9 : 0.15), { escala: 1.15 });

  mostrar(tl, cena, [R, eq], ini);
  tl.set(R._tempo, { strokeDashoffset: 1000 }, ini).set(R._ponteiro, { rotation: 0 }, ini);

  const extras = [];
  if (c.mestre) {
    const rc = rect(eq);
    const mold = caixa("", { y: TOPO.conta, classe: "moldura mestre" });
    mold.style.width = rc.width + 50 + "px";
    mold.style.height = rc.height + 50 + "px";
    const selo = caixa("FINAL BOSS", { y: TOPO.selo, tamanho: 40, classe: "selo" });
    tl.set([mold, selo], { autoAlpha: 1 }, ini);
    extras.push(mold, selo);
  }

  // ---- as duas linhas de blocos ----
  const [aC, aD, aU] = algarismos(c.a), [bC, bD, bU] = algarismos(c.b), [fC, fD] = algarismos(res);
  const linha = ([C, D, U], cor) => ({
    placas: Array.from({ length: C }, () => placaDe(Array(10).fill(Array(10).fill(cor)), q)),
    barras: Array.from({ length: D }, () => barraDe(Array(10).fill(cor), q)),
    cubos: Array.from({ length: U }, () => cubo(cor, q)),
  });
  const A = linha([aC, aD, aU], COR_A), B = linha([bC, bD, bU], COR_B);
  const todas = [...A.placas, ...A.barras, ...A.cubos, ...B.placas, ...B.barras, ...B.cubos];

  const vaiUm = aU + bU >= 10;
  const dCima = aD + (vaiUm ? 1 : 0);
  const vaiCem = dCima + bD >= 10;

  // a linha mais larga (em qualquer momento) fica centralizada
  const estados = [[aC, aD], [bC, bD], [aC, dCima], [fC, fD]];
  if (vaiCem) estados.push([aC, 10], [aC + 1, 0]);
  const W = Math.max(...estados.map(([p, b]) => larguraLinha(p, b, q)));
  const xU = Math.round(540 + W / 2 - q.P);

  const baseA = AREA.cy - AREA.entreLinhas / 2;
  const baseB = AREA.cy + AREA.entreLinhas / 2 + q.H;
  const alturaF = fC > 2 ? 2 * q.H + q.gp : q.H;
  const baseF = AREA.cy + alturaF / 2;
  colocar(arrumar(A, baseA, xU, q));
  colocar(arrumar(B, baseB, xU, q));

  // ---- tempos: os passos ocupam do começo da conta até o fim do relógio ----
  const passos = [["aparecer", 1]];
  if (vaiUm) passos.push(["unidades", 1], ["barra", 0.7], ["desliza", 0.6]);
  if (vaiCem) passos.push(["barras", 1.1], ["placa", 0.9], ["desliza2", 0.5]);
  passos.push(["juntar", 1]);
  const tA = t0 + 0.1, tR = t0 + c.fala + c.relogio, janela = tR - 0.15 - tA;
  const soma = passos.reduce((s, p) => s + p[1], 0);
  const esc = Math.min((janela * 0.8) / soma, 1.3);      // movimentos nunca ficam lentos demais
  const folga = (janela - soma * esc) / passos.length;   // o resto vira pausa depois de cada passo
  const D = Object.fromEntries(passos.map(([nome, w]) => [nome, w * esc]));
  let t = tA;
  const proximo = (nome) => { t += D[nome] + folga; };

  // 1. aparecem as duas parcelas
  {
    const d = D.aparecer, pop = Math.min(0.4, d * 0.6);
    tl.fromTo(todas, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: pop, ease: "back.out(2)",
      stagger: todas.length > 1 ? (d - pop) / (todas.length - 1) : 0, immediateRender: false }, t);
    proximo("aparecer");
  }

  if (vaiUm) {
    // 2. cubinhos de baixo pulam (por fora, pela direita) e completam 10 em cima
    {
      const d = D.unidades, kk = 10 - aU, jd = d * 0.65, st = kk > 1 ? (d - jd) / (kk - 1) : 0;
      const sobem = B.cubos.splice(bU - kk, kk).reverse();   // o de cima primeiro
      sobem.forEach((e, i) => {
        const ti = t + i * st;
        tl.to(e, { y: baseA - (aU + i + 1) * q.P, duration: jd, ease: "power1.inOut" }, ti)
          .to(e, { keyframes: [
            { x: xU + 2.2 * q.P, duration: jd / 2, ease: "sine.out" },
            { x: xU, duration: jd / 2, ease: "sine.in" },
          ] }, ti);
        A.cubos.push(e);
      });
      proximo("unidades");
    }
    // 3. os 10 cubinhos viram uma barra
    {
      const barra = barraDe(A.cubos.map((e) => e._cores[0]), q);
      gsap.set(barra, { x: xU, y: baseA - q.H });
      todas.push(barra);
      formar(tl, A.cubos, barra, t, D.barra);
      A.cubos = [];
      A.barras.push(barra);
      proximo("barra");
    }
    // 4. a barra vai para o lugar das barras
    moverTodos(tl, arrumar(A, baseA, xU, q), t, D.desliza);
    proximo("desliza");
  }

  if (vaiCem) {
    // 5. barras de baixo sobem e completam 10 em cima (antes, as de cima abrem espaço)
    {
      const d = D.barras, m = 10 - A.barras.length;
      const sobem = B.barras.splice(B.barras.length - m, m);
      const ficam = [...A.placas, ...A.barras];
      A.barras.push(...sobem);
      const pos = arrumar(A, baseA, xU, q);
      ficam.forEach((e) => tl.to(e, { ...pos.get(e), duration: d * 0.3, ease: "power2.inOut" }, t));
      const jd = d * 0.45, st = m > 1 ? (d * 0.7 - jd) / (m - 1) : 0;
      sobem.slice().reverse().forEach((e, i) =>
        tl.to(e, { ...pos.get(e), duration: jd, ease: "back.out(1.3)" }, t + d * 0.3 + i * st));
      moverTodos(tl, arrumar(B, baseB, xU, q), t + d * 0.75, d * 0.25);
      proximo("barras");
    }
    // 6. as 10 barras se encostam e viram uma placa
    {
      const d = D.placa, esq = xU - q.G - q.H;
      A.barras.forEach((e, j) => tl.to(e, { x: esq + j * q.P, duration: d * 0.4, ease: "power2.inOut" }, t));
      const placa = placaDe(A.barras.map((e) => e._cores), q);
      gsap.set(placa, { x: esq, y: baseA - q.H });
      todas.push(placa);
      formar(tl, A.barras, placa, t + d * 0.45, d * 0.55);
      A.barras = [];
      A.placas.push(placa);
      proximo("placa");
    }
    // 7. as placas de cima se arrumam
    moverTodos(tl, arrumar(A, baseA, xU, q), t, D.desliza2);
    proximo("desliza2");
  }

  // 8. tudo se junta numa linha só
  const F = { placas: [...A.placas, ...B.placas], barras: [...A.barras, ...B.barras], cubos: [...A.cubos, ...B.cubos] };
  const posF = arrumar(F, baseF, xU, q);
  moverTodos(tl, posF, t, D.juntar * 0.7, { stagger: (D.juntar * 0.3) / Math.max(posF.size - 1, 1) });

  // ---- resultado: aparece na conta e, embaixo de cada grupo, quantos tem ----
  tl.set(r, { autoAlpha: 1 }, tR)
    .fromTo(r, { scale: 1.5 }, { scale: 1, duration: 0.45, ease: "back.out(3)", immediateRender: false }, tR);
  const rotulos = [F.placas, F.barras, F.cubos].filter((g) => g.length).map((g) => {
    const xs = g.map((e) => posF.get(e).x);
    const cx = (Math.min(...xs) + Math.max(...g.map((e) => posF.get(e).x + largura(e)))) / 2;
    return caixa(String(g.length), { x: cx, y: baseF + 52, tamanho: 58, cor: COR.verde, classe: "negrito" });
  });
  pula(tl, rotulos, tR, { stagger: 0.08, duration: 0.45 });

  // o resultado voa para a linha dele na lista do canto (chega antes do fim da conta)
  if (L) {
    const tv = Math.min(tR + 0.6, t0 + c.total - 0.7), i = n - 1;
    transformar(tl, L.peq[i], L.resp[i], { pos: tv, dur: 0.6, manter: ["r"] });
    voar(tl, r, parte(L.resp[i], "r"), { pos: tv, dur: 0.6 });
  }

  girarRelogio(tl, R, t0 + c.fala, c.relogio);
  cena.finais = [...posF.keys()];
  cena.tela = [R, eq, ...extras, ...todas, ...rotulos];
  segurar(tl, t0 + c.total);
}

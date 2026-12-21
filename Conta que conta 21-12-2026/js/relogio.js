// ============================================================
// Lista de contas + relógio + resultado.
// Todas as contas ficam na tela, apagadas. A conta da vez fica em destaque
// (maior e colorida), o relógio dá uma volta, o resultado aparece na frente
// do "=" e a lista rola: a conta de baixo sobe para o destaque.
// ============================================================

// As contas do vídeo. Tempos em segundos:
//   fala     do começo até o relógio disparar (você fala a conta)
//   relogio  o ponteiro dá uma volta
//   total    duração da conta toda (o que sobra é o tempo do resultado na tela)
//   tamanho  tamanho da letra quando está em destaque
const CONTAS = [
  { a: "8",   b: "7",   res: "15",  fala: 1.0, relogio: 2.3,  total: 4,  tamanho: 150 },
  { a: "17",  b: "9",   res: "26",  fala: 1.6, relogio: 3.8,  total: 7,  tamanho: 150 },
  { a: "38",  b: "27",  res: "65",  fala: 2.0, relogio: 7.5,  total: 11, tamanho: 140 },
  { a: "76",  b: "58",  res: "134", fala: 2.5, relogio: 10.5, total: 15, tamanho: 130 },
  { a: "156", b: "278", res: "434", fala: 3.5, relogio: 16.5, total: 22, tamanho: 110, mestre: true },
];

const LISTA = {
  destaque: 960,              // y da conta em destaque
  abaixo: 1190, passo: 140,   // y da próxima conta e distância entre as que esperam
  acima: [750, 630],          // y das já resolvidas (a última e a penúltima)
  tamanho: 66,                // letra das contas apagadas
  igual: 610,                 // x do "=" das contas apagadas (ficam alinhadas por ele)
  rolar: 0.6,                 // duração da rolagem
};

// Cria o relógio (parado no zero). R = raio
function criarRelogio(x, y, R = 270) {
  const marcas = Array.from({ length: 12 }, (_, i) => {
    const comp = i % 3 === 0 ? 38 : 20;
    return `<line class="marca-rel" x1="0" y1="${-(R - 24)}" x2="0" y2="${-(R - 24 - comp)}" transform="rotate(${i * 30})"/>`;
  }).join("");
  const r = R - 8;   // a fatia dourada é um círculo de traço bem grosso
  const e = caixa(`<svg width="${2 * R}" height="${2 * R}" viewBox="${-R} ${-R} ${2 * R} ${2 * R}">
      <rect class="botao-rel" x="-20" y="${-R - 46}" width="40" height="50"/>
      <rect class="botao-rel" x="-46" y="${-R - 76}" width="92" height="38" rx="12"/>
      <circle class="caixa-rel" r="${R}"/>
      <circle class="tempo-rel" r="${r / 2}" stroke-width="${r}" pathLength="1000" transform="rotate(-90)"/>
      ${marcas}
      <line class="ponteiro" x1="0" y1="0" x2="0" y2="${-(R - 80)}"/>
      <circle class="eixo-rel" r="20"/></svg>`, { x, y, classe: "relogio" });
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

// Cria as linhas da lista (escondidas, com o resultado invisível mas ocupando o lugar)
function criarLista() {
  return CONTAS.map((c) => {
    const e = tex(k("a", c.a) + k("op", "+") + k("b", c.b) + k("ig", "=") + k("r", pintar(COR.verde, c.res)),
      { y: LISTA.destaque, tamanho: c.tamanho });
    gsap.set(parte(e, "r"), { autoAlpha: 0 });
    e._igual = rect(parte(e, "ig")).cx - 540;
    e._escala = LISTA.tamanho / c.tamanho;
    return e;
  });
}

// Como fica a linha que está d posições depois da conta da vez (0 = em destaque)
function estadoLinha(e, d) {
  if (d === 0) return { x: 0, y: 0, scale: 1, autoAlpha: 1, color: COR.texto };
  const n = -d - 1;   // 0 = última resolvida
  const y = d > 0 ? LISTA.abaixo + (d - 1) * LISTA.passo : LISTA.acima[n] || 540;
  const opacidade = d > 0 ? 0.45 : [0.5, 0.25][n] || 0;
  return { x: LISTA.igual - 540 - e._igual * e._escala, y: y - LISTA.destaque,
    scale: e._escala, autoAlpha: opacidade, color: COR.suave };
}

// A conta de número n (1 a 5)
function contaDaLista(tl, cena, n) {
  const c = CONTAS[n - 1], atual = n - 1, t0 = tl.duration(), ini = t0 + 0.02;
  if (n === 1) {
    cena.linhas = criarLista();
    cena.relogio = criarRelogio(540, 310, 195);
    mostrar(tl, cena, [cena.relogio], ini);
  }
  const R = cena.relogio, dur = n === 1 ? 0 : LISTA.rolar;
  tl.set(R._tempo, { strokeDashoffset: 1000 }, ini).set(R._ponteiro, { rotation: 0 }, ini);

  // a lista rola (na primeira conta ela já aparece no lugar)
  cena.linhas.forEach((e, i) => {
    const vars = { duration: dur, ease: "power2.inOut" };
    tl.to(e, { ...estadoLinha(e, i - atual), ...vars }, ini)
      .to(parte(e, "a"), { color: i === atual ? COR.azul : COR.suave, ...vars }, ini)
      .to(parte(e, "b"), { color: i === atual ? COR.amarelo : COR.suave, ...vars }, ini);
  });
  cena.tela = [R, ...cena.linhas];

  if (c.mestre) {
    const rc = rect(cena.linhas[atual]);
    const mold = caixa("", { y: LISTA.destaque, classe: "moldura mestre" });
    mold.style.width = rc.width + 60 + "px";
    mold.style.height = rc.height + 80 + "px";
    const selo = caixa("FINAL BOSS", { y: LISTA.destaque + 215, tamanho: 60, classe: "selo" });
    tl.set([mold, selo], { autoAlpha: 1 }, ini + dur);
    cena.tela.push(mold, selo);
  }

  girarRelogio(tl, R, t0 + c.fala, c.relogio);
  tl.set(parte(cena.linhas[atual], "r"), { autoAlpha: 1 }, t0 + c.fala + c.relogio);
  segurar(tl, t0 + c.total);
}

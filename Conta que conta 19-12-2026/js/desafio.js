// ============================================================
// Ferramentas do "Conta que conta": blocos, barras, chaves, check,
// legenda e o esqueleto de cada desafio (pergunta, resposta, estratégia)
// ============================================================

// Cores com função fixa
//   azul     1ª parcela (quadradinhos azuis)     amarelo  2ª parcela
//   roxo     3ª cor (desafio 7) e as barrinhas de 10 do desafio 4
//   verde    resposta certa e check              vermelho risco e eliminação
COR.roxoBarra = "#a78bfa";
COR.cinza = "#5b6d96";

const tingir = (cor, s) => `\\textcolor{${cor}}{${s}}`;
const AZ = (s) => tingir(COR.azul, s);
const AM = (s) => tingir(COR.amarelo, s);
const VD = (s) => tingir(COR.verde, s);
const RX = (s) => tingir(COR.roxoBarra, s);

// Zonas da tela (y)
const YC = { chip: 100, postit: 470, contaP: 625, conta: 860, legenda: 1580 };

// Quadradinho: 56 px, com 6 px de espaço (passo 62)
const LADO = 56, PASSO = 62;

// Guarda elementos para sumirem juntos quando o desafio acaba
function guardar(cena, ...listas) {
  cena.tela = cena.tela || [];
  for (const l of listas) cena.tela.push(...(Array.isArray(l) ? l : [l]));
}

// ------------------------------------------------------------
// Blocos
// ------------------------------------------------------------
function bloco(x, y, cor, lado = LADO) {
  const e = caixa("", { x, y, classe: "quad" });
  e.style.width = e.style.height = lado + "px";
  e.style.backgroundColor = cor;
  e._x = x; e._y = y;
  return e;
}

// Pilha vertical, de baixo para cima. (x, yBase) = centro do quadradinho de baixo.
function pilha(n, x, yBase, cor, { lado = LADO, passo = PASSO, desde = 0 } = {}) {
  return Array.from({ length: n }, (_, i) => bloco(x, yBase - (i + desde) * passo, cor, lado));
}

// Fileira horizontal, da esquerda para a direita
function fileira(n, xIni, y, cor, { lado = LADO, passo = PASSO } = {}) {
  return Array.from({ length: n }, (_, i) => bloco(xIni + i * passo, y, cor, lado));
}

// Barra de dez: 10 quadradinhos colados, na vertical. yBase = centro do quadradinho de baixo.
function barra(x, yBase, cor, { lado = LADO, passo = PASSO } = {}) {
  const h = 9 * passo + lado, yc = yBase - 4.5 * passo;
  const e = caixa("", { x, y: yc, classe: "barra" });
  Object.assign(e.style, {
    width: lado + "px", height: h + "px", backgroundColor: cor,
    backgroundImage: "linear-gradient(to bottom, transparent calc(100% - 3px), rgba(255,255,255,0.5) calc(100% - 3px))",
    backgroundSize: `100% ${h / 10}px`,
  });
  e._x = x; e._y = yc;
  return e;
}

// Barrinha de 10 deitada (desafio 4)
function barrinha(x, y, { w = 150, h = 24 } = {}) {
  const e = caixa("", { x, y, classe: "barrinha" });
  Object.assign(e.style, {
    width: w + "px", height: h + "px", backgroundColor: COR.roxoBarra,
    backgroundImage: "linear-gradient(to right, transparent calc(100% - 2px), rgba(255,255,255,0.45) calc(100% - 2px))",
    backgroundSize: `${w / 10}px 100%`,
  });
  e._x = x; e._y = y;
  return e;
}

// Um retângulo simples (contornos, faixas, divisor...), posicionado pelo centro
function retangulo(x, y, w, h, classe, estilo = {}) {
  const e = caixa("", { x, y, classe });
  Object.assign(e.style, { width: w + "px", height: h + "px", ...estilo });
  e._x = x; e._y = y;
  return e;
}

// Leva o centro do elemento para (x, y)
function mover(tl, e, x, y, pos, vars = {}) {
  return tl.to(e, { x: x - e._x, y: y - e._y, duration: 0.8, ease: "power2.inOut", ...vars }, pos);
}

// Os blocos aparecem (pulando, um depois do outro). Com `origem` (um número da conta),
// uma cópia do número voa até os blocos e "vira" eles.
function surgir(tl, alvos, pos, { origem, stagger = 0.06 } = {}) {
  const t = novoRotulo(tl, pos);
  let t0 = tl.labels[t];
  if (origem) {
    const rs = alvos.map(rect);
    const l = Math.min(...rs.map((r) => r.left)), r = Math.max(...rs.map((r) => r.right));
    const tp = Math.min(...rs.map((r) => r.top)), b = Math.max(...rs.map((r) => r.bottom));
    const ro = rect(origem), c = clonar(origem);
    tl.set(c, { autoAlpha: 1 }, t0)
      .fromTo(c, posicao(c, ro), { ...posicao(c, { cx: (l + r) / 2, cy: (tp + b) / 2, height: ro.height * 1.5 }),
        duration: 0.7, ease: "power2.inOut", immediateRender: false }, t0)
      .to(c, { autoAlpha: 0, scale: "+=0.4", duration: 0.35 }, t0 + 0.6);
    t0 += 0.6;
  }
  tl.fromTo(alvos, { autoAlpha: 0, scale: 0 },
    { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2.5)", stagger, immediateRender: false }, t0);
  return t;
}

// ------------------------------------------------------------
// Chave (desenhada em traço) com rótulo
//   lado: "baixo" (embaixo de algo, de a até b em x, na altura pos)
//         "cima", "esq", "dir" (de a até b em y, na posição x = pos)
// ------------------------------------------------------------
function chave(lado, a, b, pos, texto, { cor = COR.suave, corTexto, tamanho = 50, prof = 34 } = {}) {
  const L = b - a, r = Math.min(26, L / 4), H = prof;
  const pt = (u, v) => lado === "baixo" ? [a + u, pos + v] : lado === "cima" ? [a + u, pos - v]
    : lado === "dir" ? [pos + v, a + u] : [pos - v, a + u];
  const P = (u, v) => pt(u, v).join(",");
  const d = `M${P(0, 0)} Q${P(0, H / 2)} ${P(r, H / 2)} L${P(L / 2 - r, H / 2)} Q${P(L / 2, H / 2)} ${P(L / 2, H)}`
    + ` Q${P(L / 2, H / 2)} ${P(L / 2 + r, H / 2)} L${P(L - r, H / 2)} Q${P(L, H / 2)} ${P(L, 0)}`;
  const e = document.createElement("div");
  e.className = "obj chave";
  e.style.left = "0px"; e.style.top = "0px";
  e.innerHTML = `<svg width="${LARGURA}" height="${ALTURA}" style="overflow:visible"><path d="${d}" pathLength="1" stroke="${cor}"/></svg>`;
  palco.appendChild(e);
  gsap.set(e, { autoAlpha: 0 });
  const path = e.querySelector("path");
  gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
  let rot = null;
  if (texto) {
    const [px, py] = pt(L / 2, H + 12);
    rot = caixa(m(texto), { x: px, y: py, tamanho, cor: corTexto || cor });
    const rr = rect(rot);
    if (lado === "baixo") rot.style.top = (py + rr.height / 2) + "px";
    if (lado === "cima") rot.style.top = (py - rr.height / 2) + "px";
    if (lado === "dir") rot.style.left = (px + rr.width / 2) + "px";
    if (lado === "esq") rot.style.left = (px - rr.width / 2) + "px";
  }
  return { e, path, rot, todos: rot ? [e, rot] : [e] };
}

function mostrarChave(tl, ch, pos) {
  const t = novoRotulo(tl, pos);
  tl.set(ch.e, { autoAlpha: 1 }, t)
    .fromTo(ch.path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut", immediateRender: false }, t);
  if (ch.rot) pula(tl, ch.rot, `${t}+=0.4`);
  return t;
}

// ------------------------------------------------------------
// Check verde e X vermelho, desenhados em traço
// ------------------------------------------------------------
function check(x, y, tam = 170) {
  const e = caixa(`<svg width="${tam}" height="${tam}" viewBox="0 0 100 100">
      <path d="M16 54 L40 77 L86 26" pathLength="1"/></svg>`, { x, y, classe: "check" });
  e._traco = e.querySelector("path");
  gsap.set(e._traco, { strokeDasharray: 1, strokeDashoffset: 1 });
  return e;
}
function desenharCheck(tl, e, pos) {
  const t = novoRotulo(tl, pos);
  tl.set(e, { autoAlpha: 1 }, t)
    .fromTo(e._traco, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, t)
    .to(e, { scale: 1.2, duration: 0.18, yoyo: true, repeat: 1 }, `${t}+=0.5`);
  return t;
}

// X vermelho em cima de um elemento (ex.: o zero cortado)
function xisSobre(alvo) {
  const r = rect(alvo), s = Math.max(r.width, r.height) * 1.15;
  const e = caixa(`<svg width="${s}" height="${s}" viewBox="0 0 100 100">
      <line x1="14" y1="14" x2="86" y2="86" pathLength="1"/>
      <line x1="86" y1="14" x2="14" y2="86" pathLength="1"/></svg>`, { x: r.cx, y: r.cy, classe: "xis" });
  e._tracos = [...e.querySelectorAll("line")];
  gsap.set(e._tracos, { strokeDasharray: 1, strokeDashoffset: 1 });
  return e;
}
function desenharXis(tl, e, pos) {
  const t = novoRotulo(tl, pos);
  tl.set(e, { autoAlpha: 1 }, t)
    .fromTo(e._tracos, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, stagger: 0.25, ease: "power2.out", immediateRender: false }, t);
  return t;
}

// ------------------------------------------------------------
// Legenda (embaixo): troca a anterior pela nova
// ------------------------------------------------------------
function legenda(tl, cena, html, pos) {
  const e = caixa(html, { y: YC.legenda, tamanho: 46, largura: 940, classe: "legenda" });
  const t = novoRotulo(tl, pos);
  if (cena.legenda) sai(tl, cena.legenda, t);
  entra(tl, e, `${t}+=0.25`);
  cena.legenda = e;
  guardar(cena, e);
  return e;
}
function tirarLegenda(tl, cena, pos) {
  if (cena.legenda) sai(tl, cena.legenda, pos);
  cena.legenda = null;
}

// Tag de conta (só contorno), ex.: "8 = 7 + 1", "÷ 10"
function tag(latex, x, y, tamanho = 44) {
  return caixa(m(latex), { x, y, tamanho, classe: "tag-conta" });
}

// ------------------------------------------------------------
// Fundo de símbolos (abertura e encerramento)
// ------------------------------------------------------------
function fundoSimbolos() {
  const fundo = caixa("", { classe: "fundo-capa" });
  const simbolos = [
    ["+", 130, 250, 110], ["\\times", 920, 230, 100], ["\\div", 160, 640, 100],
    ["=", 950, 620, 110], ["7", 110, 1060, 110], ["12", 960, 1020, 96],
    ["+", 150, 1460, 90], ["\\times", 930, 1430, 90], ["5", 140, 1790, 90],
    ["\\div", 940, 1800, 90], ["8", 540, 150, 80], ["25", 560, 1850, 70],
  ];
  for (const [s, x, y, t] of simbolos) {
    const e = document.createElement("div");
    e.className = "simbolo-capa";
    e.style.left = x + "px";
    e.style.top = y + "px";
    e.style.fontSize = t + "px";
    e.innerHTML = m(s);
    fundo.appendChild(e);
    gsap.set(e, { xPercent: -50, yPercent: -50, rotation: gsap.utils.random(-15, 15) });
    gsap.to(e, { y: gsap.utils.random(-40, -20), rotation: `+=${gsap.utils.random(-8, 8)}`,
      duration: gsap.utils.random(3, 5), repeat: -1, yoyo: true, ease: "sine.inOut" });
  }
  gsap.set(fundo, { xPercent: 0, yPercent: 0, left: 0, top: 0, width: LARGURA, height: ALTURA });
  return fundo;
}

// Chuva de confete (desafio 7)
function confete(tl, pos, n = 80) {
  const t = novoRotulo(tl, pos);
  const cores = [COR.azul, COR.amarelo, COR.roxoBarra, COR.verde, COR.vermelho, "#ffffff"];
  const pecas = [];
  for (let i = 0; i < n; i++) {
    const e = retangulo(gsap.utils.random(20, 1060), -60, gsap.utils.random(12, 20), gsap.utils.random(22, 34), "confete",
      { backgroundColor: cores[i % cores.length] });
    const ti = tl.labels[t] + gsap.utils.random(0, 0.9);
    tl.set(e, { autoAlpha: 1 }, ti)
      .fromTo(e, { y: 0, x: 0, rotation: gsap.utils.random(0, 180) },
        { y: ALTURA + 160, x: gsap.utils.random(-140, 140), rotation: `+=${gsap.utils.random(360, 900)}`,
          duration: gsap.utils.random(2.4, 3.8), ease: "power1.in", immediateRender: false }, ti);
    pecas.push(e);
  }
  return pecas;
}

// ------------------------------------------------------------
// Esqueleto de um desafio
//   d = { n, nivel, a, op, b, res, aTex?, tamanho? , mestre? }
// A conta tem os pedaços: a (1º número), op, b (2º número), ig (=), q (?) ou r (resultado)
// ------------------------------------------------------------
function latexConta(d, fim) {
  const a = d.aTex || k("a", AZ(d.a));
  return a + k("op", d.op) + k("b", AM(d.b)) + k("ig", "=") + fim;
}

// Pergunta: chip "DESAFIO n DE total" e a conta grande com "?" pulsando
function pergunta(tl, cena, d) {
  if (cena.tela && cena.tela.length) sai(tl, cena.tela);
  cena.tela = []; cena.legenda = null;

  // chip à esquerda (a lista de contas fica logo embaixo dele)
  const chip = caixa(`DESAFIO ${d.n} DE ${DESAFIOS.length}`, { y: YC.chip, tamanho: 38, classe: "chip" });
  chip.style.left = (60 + rect(chip).width / 2) + "px";
  const tam = d.tamanho || 130;
  const conta = tex(latexConta(d, k("q", "{?}")), { y: YC.conta, tamanho: tam });
  // o "?" fica pulsando sozinho (fora da timeline), enquanto você pensa
  gsap.to(parte(conta, "q"), { scale: 1.25, duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" });

  cena.D = { d, chip, conta, tam };
  guardar(cena, chip, conta);

  const t = novoRotulo(tl, "+=0.1");
  entra(tl, chip, t);
  pula(tl, conta, `${t}+=0.7`, { duration: 0.7 });
  if (cena.lista) pisca(tl, cena.lista.peq[d.n - 1], `${t}+=0.3`, { escala: 1.15 });

  if (d.mestre) {
    const rc = rect(conta);
    const mold = cena.D.moldura = retangulo(540, YC.conta, rc.width + 80, rc.height + 70, "moldura");
    gsap.to(mold, { boxShadow: "0 0 80px rgba(255,210,63,0.8)", duration: 1, repeat: -1, yoyo: true, ease: "sine.inOut" });
    guardar(cena, mold);
    pula(tl, mold, `${t}+=1.1`, { ease: "back.out(1.6)" });
  }
}

// Resposta: o "?" vira o resultado em verde e o check
function resposta(tl, cena, { comConfete = false } = {}) {
  const D = cena.D, d = D.d;
  const conta2 = tex(latexConta(d, k("r", VD(d.res))), { y: YC.conta, tamanho: D.tam });
  const r = parte(conta2, "r");
  transformar(tl, D.conta, conta2, { pos: "+=0.1", manter: ["r"], dur: 0.8 });
  pula(tl, r, "-=0.15", { duration: 0.7, ease: "back.out(3)" });
  if (D.moldura) tl.to(D.moldura, { width: rect(conta2).width + 80, duration: 0.6 }, "<");

  const chk = check(540, 1150, 180);
  desenharCheck(tl, chk, "-=0.2");
  if (comConfete) guardar(cena, confete(tl, "<"));

  // a resposta voa para a lista do alto
  if (cena.lista) {
    const L = cena.lista, i = d.n - 1;
    const t2 = transformar(tl, L.peq[i], L.resp[i], { pos: "+=0.3", dur: 0.6, manter: ["r"] });
    voar(tl, parte(conta2, "r"), parte(L.resp[i], "r"), { pos: t2, dur: 1 });
  }

  Object.assign(D, { conta2, check: chk });
  guardar(cena, conta2, chk);
}

// Início da estratégia: a conta sobe e diminui (sem o resultado), e o post-it com a técnica aparece
function estrategia(tl, cena, nomeTecnica) {
  const D = cena.D, d = D.d;
  const t = novoRotulo(tl, "+=0.1");
  sai(tl, [D.check].concat(D.moldura ? [D.moldura] : []), t);
  // a conta sobe SEM o resultado: ele some logo no começo da subida
  const contaP = tex(latexConta(d, k("q", "{?}")), { y: YC.contaP, tamanho: 90 });
  tl.to(parte(D.conta2, "r"), { autoAlpha: 0, scale: 0.4, duration: 0.35, ease: "power2.in" }, t);
  transformar(tl, D.conta2, contaP, { pos: `${t}+=0.1`, dur: 1 });
  const postit = etiqueta(nomeTecnica, { y: YC.postit, tamanho: 50, giro: -3 });
  pula(tl, postit, `${t}+=0.8`, { ease: "back.out(3)" });
  Object.assign(D, { contaP, postit });
  guardar(cena, contaP, postit);
}

// ------------------------------------------------------------
// Lista com todas as contas (slide "Pensa aí") que depois fica no alto, à esquerda
// superior direito; cada resposta aparece nela quando é dada
// ------------------------------------------------------------
const DESAFIOS = [
  ["7", "+", "5", "12"],
  ["13", "+", "8", "21"],
  ["7", "\\times", "4", "28"],
  ["240", "\\div", "6", "40"],
];
// Uma linha da lista: só a conta (sem número). calmo: versão discreta do alto
// (tudo num tom só; só a resposta em verde)
function latexLinha(i, fim, calmo) {
  const [a, op, b] = DESAFIOS[i];
  return (calmo ? a + op + b : AZ(a) + op + AM(b)) + k("ig", "=") + fim;
}
// Cria as linhas, alinhadas pelo "=". O grupo fica centrado, ou começa em xEsq,
// ou usa o mesmo "=" de outra lista (ref).
function linhasLista(fim, { y0, passo, tamanho, xEsq, ref, calmo }) {
  const ls = DESAFIOS.map((_, i) => tex(latexLinha(i, fim(i), calmo),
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

// Fim da estratégia: o resultado volta (em verde) na conta pequena do alto
function revelar(tl, cena, pos) {
  const D = cena.D;
  const contaF = tex(latexConta(D.d, k("r", VD(D.d.res))), { y: YC.contaP, tamanho: 90 });
  guardar(cena, contaF);
  const t = transformar(tl, D.contaP, contaF, { pos, dur: 0.7, manter: ["r"] });
  pula(tl, parte(contaF, "r"), `${t}+=0.5`, { duration: 0.6, ease: "back.out(3)" });
  D.contaP = contaF;
  return t;
}

// ============================================================
// Ferramentas usadas por todos os slides
// ============================================================

// O palco tem tamanho fixo (vertical 9:16). Todas as posições dos slides
// usam essas coordenadas: x de 0 a 1080, y de 0 a 1920.
const LARGURA = 1080;
const ALTURA = 1920;
const palco = document.getElementById("palco");

// Esquema de cores do vídeo (cada cor tem um significado, do começo ao fim):
//   branco   contas comuns              suave    notas e legendas secundárias
//   amarelo  (dourado) destaque: títulos, a/b/c, etiquetas, piscadas
//   violeta  o m (coeficiente angular), par do n em azul
//   rosa     ponto A e os valores dele  ciano    ponto B e os valores dele
//   limão    o ponto (6, −3) da letra a (trio de impressora: rosa/magenta, ciano e amarelo-limão)
//   vermelho C (o radar), sinal de menos em evidência, erro (≠, NÃO)
//   azul     o n (coeficiente linear); também a circunferência do radar e o raio 250 (nunca aparecem juntos)
//   laranja  a reta de A e B (e o que vem dela: x = −3y, o ponto (6, −2)); na letra c, o ponto D
//   verde    as respostas (entrada/saída, raízes, tangente de baixo, check)
//   Letra c: tangente de cima em amarelo (m = −5/12) e de baixo em verde (m = 5/12)
const COR = {
  texto:    "#ffffff",
  suave:    "#c9d4f0",
  amarelo:  "#ffc23a",   // dourado (destaques)
  azul:     "#4da3ff",
  vermelho: "#ff4d5e",
  verde:    "#3ddc84",
  laranja:  "#ff9f1c",
  roxo:     "#c77dff",
  violeta:  "#b388ff",   // o m
  rosa:     "#ff7eb6",   // ponto A
  ciano:    "#5ce1e6",   // ponto B
  limao:    "#eef55c",   // ponto (6, −3)
};

// ------------------------------------------------------------
// Criar elementos
// ------------------------------------------------------------

// Cria um elemento posicionado pelo CENTRO em (x, y). Ele começa escondido.
function caixa(html, { x = LARGURA / 2, y = ALTURA / 2, tamanho = 48, cor, classe = "", largura } = {}) {
  const e = document.createElement("div");
  e.className = ("obj " + classe).trim();
  e.innerHTML = html;
  e.style.left = x + "px";
  e.style.top = y + "px";
  e.style.fontSize = tamanho + "px";
  if (cor) e.style.color = cor;
  if (largura) {
    e.style.width = largura + "px";
    e.style.whiteSpace = "normal";
  }
  palco.appendChild(e);
  gsap.set(e, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
  return e;
}

const OPCOES_KATEX = { trust: true, strict: false, throwOnError: false };

// Fórmula pequena, para usar no meio de um texto HTML
function m(latex) {
  return katex.renderToString(latex, OPCOES_KATEX);
}

// Fórmula grande, numa caixa própria (mesmas opções da caixa)
function tex(latex, opcoes) {
  return caixa(m("\\displaystyle " + latex), opcoes);
}

// Marca um pedaço da fórmula com um nome, para poder animá-lo depois.
//   k("m", "m")          -> pedaço chamado "m"
//   k("vx junta", "(-3)") -> pedaço com dois nomes
// Pedaços com o MESMO nome em duas fórmulas "voam" de uma para a outra
// quando usamos transformar().
function k(nomes, conteudo) {
  const classes = nomes.split(" ").map(n => "k-" + n).join(" ");
  return `\\htmlClass{${classes}}{${conteudo}}`;
}

// Pinta um pedaço da fórmula
function pintar(cor, conteudo) {
  return `\\textcolor{${cor}}{${conteudo}}`;
}

// Acha o pedaço marcado com k(nome, ...) dentro de uma fórmula
function parte(eq, nome) {
  return eq.querySelector(".katex-html .k-" + nome);
}
function partesTodas(eq, nome) {
  return [...eq.querySelectorAll(".katex-html .k-" + nome)];
}

// ------------------------------------------------------------
// Medidas (em coordenadas do palco, não importa o zoom da janela)
// ------------------------------------------------------------
function rect(e) {
  const p = palco.getBoundingClientRect();
  const r = e.getBoundingClientRect();
  const z = p.width / LARGURA;
  const left = (r.left - p.left) / z, top = (r.top - p.top) / z;
  const width = r.width / z, height = r.height / z;
  return { left, top, width, height, right: left + width, bottom: top + height, cx: left + width / 2, cy: top + height / 2 };
}

// Move `el` na horizontal para que `parteEl` fique alinhado com `refEl`
// (usado para alinhar os "=" de várias linhas de conta)
function alinharX(el, parteEl, refEl) {
  const d = rect(refEl).left - rect(parteEl).left;
  el.style.left = (parseFloat(el.style.left) + d) + "px";
}

// ------------------------------------------------------------
// Animações prontas. Todas recebem a timeline (tl) e a posição (pos)
// no formato do GSAP: vazio = no fim, "<" = junto com a anterior,
// "+=0.5" = meio segundo depois, "-=0.2" = um pouco antes.
// ------------------------------------------------------------
function entra(tl, alvos, pos, vars = {}) {
  return tl.fromTo(alvos, { autoAlpha: 0, y: 40 },
    { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.12, immediateRender: false, ...vars }, pos);
}

function sai(tl, alvos, pos, vars = {}) {
  // sempre sobe 30px a partir de onde está (mesmo que já tenha sido movido antes)
  return tl.to(alvos, { autoAlpha: 0, y: "-=30", duration: 0.4, ease: "power2.in", ...vars }, pos);
}

function aparece(tl, alvos, pos, vars = {}) {
  return tl.to(alvos, { autoAlpha: 1, duration: 0.5, ...vars }, pos);
}

function some(tl, alvos, pos, vars = {}) {
  return tl.to(alvos, { autoAlpha: 0, duration: 0.4, ...vars }, pos);
}

function pula(tl, alvos, pos, vars = {}) {
  return tl.fromTo(alvos, { autoAlpha: 0, scale: 0 },
    { autoAlpha: 1, scale: 1, duration: 0.6, ease: "back.out(2.5)", immediateRender: false, ...vars }, pos);
}

function pisca(tl, alvos, pos, { cor = COR.amarelo, vezes = 2, escala = 1.3 } = {}) {
  return tl.to(alvos, { scale: escala, color: cor, duration: 0.22, yoyo: true, repeat: vezes * 2 - 1, ease: "power1.inOut" }, pos);
}

// Efeito de carimbo: cai de cima, grande, e "bate" na tela
function carimbar(tl, alvo, pos, rotacao = -10) {
  return tl.fromTo(alvo, { autoAlpha: 0, scale: 2.8, rotation: rotacao - 15 },
    { autoAlpha: 1, scale: 1, rotation: rotacao, duration: 0.35, ease: "power4.in", immediateRender: false }, pos);
}

// ------------------------------------------------------------
// Transformar uma fórmula em outra
// ------------------------------------------------------------
let _contadorRotulos = 0;
function novoRotulo(tl, pos) {
  const nome = "t" + (_contadorRotulos++);
  tl.addLabel(nome, pos);
  return nome;
}

// Faz uma cópia visual de um pedaço da fórmula, que pode voar pelo palco
function clonar(original) {
  const estilo = getComputedStyle(original);
  const w = document.createElement("div");
  w.className = "obj clone";
  const kx = document.createElement("span");
  kx.className = "katex";
  kx.style.fontSize = estilo.fontSize;
  kx.style.color = estilo.color;
  kx.style.display = "inline-block";   // para poder subir/descer (voo em arco)
  const c = original.cloneNode(true);
  c.style.visibility = "visible";
  c.style.opacity = "1";
  c.style.transform = "none";
  kx.appendChild(c);
  w.appendChild(kx);
  palco.appendChild(w);
  w._caixa = rect(c); // tamanho natural da cópia
  gsap.set(w, { transformOrigin: "0 0", autoAlpha: 0 });
  return w;
}

// x, y e escala para a cópia ficar exatamente em cima de um retângulo
function posicao(clone, alvo) {
  const c = clone._caixa, s = alvo.height / c.height;
  return { x: alvo.cx - (c.left + c.width / 2) * s, y: alvo.cy - (c.top + c.height / 2) * s, scale: s };
}

// Voo de um pedaço até outro. Se o conteúdo for diferente (x₁ -> -3),
// um se transforma no outro durante o caminho.
// arco: o pedaço faz uma curva no caminho (positivo = por cima, negativo = por baixo),
// como nas trocas de lado do 3Blue1Brown.
function voo(tl, origem, destino, ro, rd, t, dur, arco = 0) {
  const igual = origem.textContent === destino.textContent;
  const curva = (c) => {
    if (!arco) return;
    const s = (posicao(c, ro).scale + posicao(c, rd).scale) / 2;
    tl.to(c.firstChild, { keyframes: [
      { y: -arco / s, duration: dur / 2, ease: "sine.out" },
      { y: 0, duration: dur / 2, ease: "sine.in" },
    ] }, t);
  };
  const ca = clonar(origem);
  tl.set(ca, { autoAlpha: 1 }, t)
    .fromTo(ca, posicao(ca, ro), { ...posicao(ca, rd), duration: dur, ease: "power2.inOut", immediateRender: false }, t);
  curva(ca);
  if (igual) return [ca];

  const cb = clonar(destino);
  tl.to(ca, { autoAlpha: 0, duration: dur * 0.5, ease: "none" }, `${t}+=${dur * 0.25}`)
    .fromTo(cb, posicao(cb, ro), { ...posicao(cb, rd), duration: dur, ease: "power2.inOut", immediateRender: false }, t)
    .to(cb, { autoAlpha: 1, duration: dur * 0.5, ease: "none" }, `${t}+=${dur * 0.25}`);
  curva(cb);
  return [ca, cb];
}

// Transforma a fórmula A (visível) na fórmula B (escondida).
// Pedaços com o mesmo nome k(...) voam de A para B; o resto some e aparece.
// `manter`: nomes de pedaços de B que devem continuar escondidos
// (porque vão chegar voando de outro lugar, com voar()).
// `copiar: true`: A continua na tela (a fórmula "duplica" e a cópia vira B).
// Devolve o nome do rótulo onde a transformação começa.
// `arco`: número (todos os pedaços fazem a mesma curva) ou função nome -> curva.
function transformar(tl, A, B, { pos, dur = 1, manter = [], copiar = false, arco = 0 } = {}) {
  const t = novoRotulo(tl, pos);
  const somemA = [], somemB = [], mantidas = [], clones = [];

  for (const pb of B.querySelectorAll('.katex-html [class*="k-"]')) {
    const nome = [...pb.classList].find(c => c.startsWith("k-"));
    if (manter.includes(nome.slice(2))) { mantidas.push(pb); continue; }
    const pas = [...A.querySelectorAll(".katex-html ." + nome)];
    if (!pas.length) continue;
    const rb = rect(pb);
    somemB.push(pb);
    for (const pa of pas) {
      somemA.push(pa);
      const a = typeof arco === "function" ? (arco(nome.slice(2)) || 0) : arco;
      clones.push(...voo(tl, pa, pb, rect(pa), rb, t, dur, a));
    }
  }

  tl.set(copiar ? [...somemB, ...mantidas] : [...somemA, ...somemB, ...mantidas], { autoAlpha: 0 }, t);
  if (!copiar) tl.to(A, { autoAlpha: 0, duration: dur * 0.6, ease: "none" }, t);
  tl.to(B, { autoAlpha: 1, duration: dur * 0.6, ease: "none" }, `${t}+=${dur * 0.4}`)
    .set(somemB, { autoAlpha: 1 }, `${t}+=${dur}`)
    .set(clones, { autoAlpha: 0 }, `${t}+=${dur}`);
  return t;
}

// Substituição direta: a animação padrão do vídeo para trocar uma variável por um valor.
// A cópia do valor sai da origem fazendo um arco e pousa direto no lugar final, enquanto
// a fórmula se reorganiza ao mesmo tempo; a letra encolhe e cai, e o valor dá um
// pulinho ao chegar. Tudo num movimento só (sem parar no ar).
//   pares: [[elementoDeOrigem, "nomeDoPedaço"], ...]
//   cor: os valores chegam com essa cor e depois ficam brancos
function substituirPorCima(tl, eq, eq2, pares, { pos, cor, dur = 1.2, arco = 90 } = {}) {
  const nomes = pares.map(([, n]) => n);
  const alvos = nomes.map((n) => parte(eq2, n));
  const t1 = novoRotulo(tl, pos);
  const chegadas = [];

  pares.forEach(([o, nome], i) => {
    const c = clonar(o), ro = rect(o), rb = rect(alvos[i]);
    const ti = tl.labels[t1] + i * 0.18;
    const de = posicao(c, ro), para = posicao(c, rb);
    tl.set(c, { autoAlpha: 1 }, ti)
      .fromTo(c, de, { ...para, duration: dur, ease: "power2.inOut", immediateRender: false }, ti)
      // arco: sobe e desce no caminho (em unidades da cópia, que está escalada)
      .to(c.firstChild, { keyframes: [
        { y: -arco / ((de.scale + para.scale) / 2), duration: dur / 2, ease: "sine.out" },
        { y: 0, duration: dur / 2, ease: "sine.in" },
      ] }, ti);
    // o valor vai ficando com a cor da fórmula durante o voo
    if (!cor) tl.to(c.firstChild, { color: getComputedStyle(alvos[i]).color, duration: dur, ease: "none" }, ti);
    // a letra encolhe e cai quando o valor está chegando
    tl.to(parte(eq, nome), { scale: 0.2, y: 30, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, ti + dur * 0.45);
    chegadas.push([c, alvos[i], ti + dur]);
  });

  // a fórmula se reorganiza junto com o voo
  transformar(tl, eq, eq2, { pos: tl.labels[t1] + dur * 0.35, dur: dur * 0.75, manter: nomes });

  chegadas.forEach(([c, alvo, tc]) => {
    tl.set(alvo, cor ? { autoAlpha: 1, color: cor } : { autoAlpha: 1 }, tc)
      .set(c, { autoAlpha: 0 }, tc)
      .fromTo(alvo, { scale: 1.3 }, { scale: 1, duration: 0.35, ease: "back.out(3)", immediateRender: false }, tc);
    if (cor) tl.to(alvo, { color: COR.texto, duration: 0.6 }, tc + 0.7);
  });
  // devolve o rótulo do momento em que o (último) valor pousa
  return novoRotulo(tl, chegadas[chegadas.length - 1][2]);
}
const substituir = substituirPorCima;

// Uma caixa (de) se transforma em outra (para): ela voa até o lugar da outra,
// mudando de tamanho, enquanto uma some e a outra aparece.
// Serve para textos que mudam de lugar e de formato (ex.: enunciado que vai para o lado do gráfico).
function trocar(tl, de, para, { pos, dur = 1 } = {}) {
  const a = rect(de), b = rect(para);
  const dx = b.cx - a.cx, dy = b.cy - a.cy, s = b.width / a.width;
  const t = novoRotulo(tl, pos);
  tl.fromTo(de, { x: 0, y: 0, scale: 1 },
      { x: dx, y: dy, scale: s, autoAlpha: 0, duration: dur, ease: "power2.inOut", immediateRender: false }, t)
    .fromTo(para, { x: -dx, y: -dy, scale: 1 / s, autoAlpha: 0 },
      { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: dur, ease: "power2.inOut", immediateRender: false }, t);
  return t;
}

// Fusão: cópias de vários pedaços (ex.: -1, -, 1) descem, se juntam num ponto
// e somem, e dali nasce o resultado (ex.: -2).
function fundir(tl, origens, destino, { pos, dur = 0.9 } = {}) {
  const t = novoRotulo(tl, pos);
  const rd = rect(destino);
  const alvo = { cx: rd.cx, cy: rd.cy, height: rd.height * 0.6 };
  tl.set(destino, { autoAlpha: 0 }, t);
  origens.forEach((o, i) => {
    const c = clonar(o), ti = `${t}+=${i * 0.08}`;
    // (a cópia só aparece quando começa a voar: antes disso ela estaria no canto do palco)
    tl.set(c, { autoAlpha: 1 }, ti)
      .fromTo(c, posicao(c, rect(o)), { ...posicao(c, alvo), duration: dur, ease: "power2.in", immediateRender: false }, ti)
      .to(c, { autoAlpha: 0, duration: 0.2 }, `${t}+=${dur - 0.1 + i * 0.08}`);
  });
  tl.fromTo(destino, { autoAlpha: 0, scale: 0.3 },
    { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(3)", immediateRender: false }, `${t}+=${dur}`);
  return t;
}

// Leva uma caixa (inteira) para um lugar: o centro dela vai para (cx, cy), com escala.
// Mede a caixa na posição original (sem as animações): use antes de qualquer tween nela,
// ou passe "de" = retângulo original já medido.
function levar(tl, el, { cx, cy, escala = 1, pos, dur = 1.2, de } = {}) {
  const r = de || rect(el);
  tl.to(el, { x: cx - r.cx, y: cy - r.cy, scale: escala, duration: dur, ease: "power2.inOut" }, pos);
  return r;
}

// Etiqueta (papel amarelo, um pouco torto), como a do "ioiô mixoxô"
function etiqueta(texto, { x, y, tamanho = 44, giro = -5 } = {}) {
  const e = caixa(texto, { x, y, tamanho, classe: "postit postit-pronto" });
  gsap.set(e, { rotation: giro });
  return e;
}

// Um texto da página (ex.: um pedaço do enunciado) brilha numa cor e fica com ela
function brilhar(tl, alvo, cor, pos) {
  gsap.set(alvo, { display: "inline-block", textShadow: "0 0 0px rgba(0,0,0,0)" });
  const t = novoRotulo(tl, pos);
  tl.to(alvo, { color: cor, duration: 0.3 }, t)
    .to(alvo, { scale: 1.15, textShadow: `0 0 22px ${cor}`, duration: 0.3, yoyo: true, repeat: 3, ease: "power1.inOut" }, t);
  return t;
}

// Enunciado no alto, à direita da imagem (layout VISTA.esquerda).
// y = centro vertical do texto (430 = meio da imagem em VISTA.esquerda).
function enunciadoAoLado(html, { y = 430, tamanho = 32 } = {}) {
  return caixa(html, { x: 840, y, largura: 440, tamanho, classe: "enunciado" });
}

// Um pedaço voa de um lugar (origem) até outro (destino).
// O destino fica escondido até a cópia chegar.
// esconderOrigem: true faz o original sumir enquanto a cópia voa.
function voar(tl, origem, destino, { pos, dur = 1, esconderOrigem = false } = {}) {
  const t = novoRotulo(tl, pos);
  const clones = voo(tl, origem, destino, rect(origem), rect(destino), t, dur);
  if (esconderOrigem) tl.set(origem, { autoAlpha: 0 }, t);
  tl.set(destino, { autoAlpha: 0 }, t)
    .set(destino, { autoAlpha: 1 }, `${t}+=${dur}`)
    .set(clones, { autoAlpha: 0 }, `${t}+=${dur}`);
  return t;
}

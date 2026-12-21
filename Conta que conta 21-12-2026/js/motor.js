// ============================================================
// Motor: junta os slides numa timeline e cuida da navegação
//
// Cada arquivo em slides/ chama slide({ nome, entrar, sair }):
//   entrar(tl, cena): animações que levam a este slide
//   sair(tl, cena):   (opcional) animações para limpar o slide antes do próximo
//
// Todas as animações ficam numa timeline só, com um marcador no fim de cada
// slide. Avançar ou voltar vai para o começo do slide e toca ele até o fim.
//
// `cena` guarda o que um slide cria e outro usa (o plano, os pontos, as fórmulas).
// ============================================================

const slides = [];
function slide(definicao) { slides.push(definicao); }

const cena = {};

// Ajusta o palco (1080 x 1920) ao tamanho da janela
function ajustarPalco() {
  const z = Math.min(document.documentElement.clientWidth / LARGURA, window.innerHeight / ALTURA);
  palco.style.transform = `translate(-50%, -50%) scale(${z})`;
}
window.addEventListener("resize", ajustarPalco);
ajustarPalco();

// As fórmulas são medidas na hora de montar as animações, então as fontes
// precisam estar carregadas antes
async function carregarFontes() {
  const fontes = [
    "1em 'Computer Modern Serif'", "bold 1em 'Computer Modern Serif'",
    "1em KaTeX_Main", "bold 1em KaTeX_Main", "italic 1em KaTeX_Math",
    "1em KaTeX_Size1", "1em KaTeX_Size2",
  ];
  await Promise.all(fontes.map(f => document.fonts.load(f).catch(() => {})));
  await document.fonts.ready;
}

// Se a tela engasgar, o tempo continua certo (o vídeo não atrasa em relação à fala)
gsap.ticker.lagSmoothing(0);

let tl = null;
let atual = 0;
let animacao = null;

async function iniciar() {
  // (se alguma fonte travar, começa mesmo assim depois de 6 s)
  await Promise.race([carregarFontes(), new Promise((r) => setTimeout(r, 6000))]);

  tl = gsap.timeline({ paused: true });
  slides.forEach((s, i) => {
    segurar(tl, tl.duration());
    tl.addLabel("i" + i, tl.duration());   // início do slide
    try {
      if (i > 0 && slides[i - 1].sair) slides[i - 1].sair(tl, cena);
      s.entrar(tl, cena);
    } catch (erro) {
      console.error(`Erro no slide ${i + 1} (${s.nome}):`, erro);
    }
    tl.addLabel("s" + i, tl.duration());
  });

  // O endereço guarda o slide atual (index.html#7). Ao recarregar a página,
  // ela volta direto para ele: prático enquanto você edita um slide.
  const n = parseInt(location.hash.slice(1), 10);
  if (n > 1 && n <= slides.length) {
    atual = n - 1;
    tl.seek("s" + atual);
  } else {
    atual = 0;
    animacao = tl.tweenTo("s0");
  }
  atualizarControles();
}

// Um slide pode travar o avanço com bloquear: (cena) => true/false (ex.: quiz não respondido)
function travado() {
  const s = slides[atual];
  return !!(s && s.bloquear && s.bloquear(cena));
}

// Enter vai direto para o começo do slide i (sem esperar o atual terminar) e toca ele
function irPara(i) {
  if (!tl || i < 0 || i >= slides.length || i === atual) return;
  if (i > atual && travado()) return;
  atual = i;
  if (animacao) animacao.kill();
  tl.pause("i" + i);
  animacao = tl.tweenTo("s" + i);
  history.replaceState(null, "", "#" + (i + 1));
  atualizarControles();
}

// Tecla P: toca o vídeo inteiro do começo, sozinho, nos tempos do roteiro (1:07)
function tocarTudo() {
  if (!tl) return;
  if (animacao) animacao.kill();
  tl.pause(0);
  atual = 0;
  atualizarControles();
  animacao = tl.tweenTo("s" + (slides.length - 1), {
    onUpdate() {
      const t = tl.time();
      let i = slides.length - 1;
      while (i > 0 && t <= tl.labels["i" + i]) i--;
      if (i !== atual) { atual = i; atualizarControles(); }
    },
  });
}

// ---------------- Controles ----------------
const btnVoltar = document.getElementById("voltar");
const btnAvancar = document.getElementById("avancar");
const contador = document.getElementById("contador");

function atualizarControles() {
  btnVoltar.disabled = atual === 0;
  btnAvancar.disabled = atual === slides.length - 1;
  btnAvancar.classList.toggle("travado", travado());
  contador.textContent = `${atual + 1} / ${slides.length} · ${slides[atual].nome}`;
}

btnVoltar.addEventListener("click", () => irPara(atual - 1));
btnAvancar.addEventListener("click", () => irPara(atual + 1));
// impede o botão de ficar "focado" (senão o Enter também clicaria nele)
[btnVoltar, btnAvancar].forEach(b => b.addEventListener("mousedown", e => e.preventDefault()));

// Enter, → ou PageDown avançam; ← ou PageUp voltam; H esconde os controles; P toca tudo sozinho
document.addEventListener("keydown", (e) => {
  if (["Enter", "ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); irPara(atual + 1); }
  else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); irPara(atual - 1); }
  else if (e.key === "p" || e.key === "P") tocarTudo();
  else if (e.key === "h" || e.key === "H") document.body.classList.toggle("limpo");
});

// Um toque na tela avança (prático no celular)
palco.addEventListener("click", (e) => { if (!e.target.closest(".opcao")) irPara(atual + 1); });

// Começa depois que todos os arquivos de slide foram carregados
window.addEventListener("load", iniciar);

// Slide 1: Capa
// Narração: "Questão da segunda fase da Fuvest 2027. Bora resolver?"
slide({
  nome: "Capa",

  entrar(tl, cena) {
    // Fundo: símbolos de matemática bem apagados, flutuando devagar
    // (o flutuar roda sozinho, fora da timeline; a timeline só mostra e esconde o fundo)
    const fundo = cena.fundoCapa = caixa("", { x: LARGURA / 2, y: ALTURA / 2, classe: "fundo-capa" });
    const simbolos = [
      ["\\pi", 120, 260, 96], ["\\sqrt{2}", 900, 230, 70], ["\\Sigma", 170, 640, 90],
      ["\\int", 950, 600, 110], ["x^2", 110, 1050, 74], ["\\Delta", 960, 1010, 84],
      ["\\theta", 150, 1450, 80], ["\\infty", 930, 1420, 84], ["f(x)", 140, 1780, 64],
      ["\\neq", 940, 1790, 76], ["\\dfrac{a}{b}", 540, 160, 64], ["y = mx + n", 560, 1840, 46],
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

    // Etiqueta da matéria + o assunto
    const materia = etiqueta(`<span class="icone-capa">${m("\\pi")}</span> MATEMÁTICA`, { y: 400, tamanho: 76, giro: -5 });
    materia.classList.add("etiqueta-capa");
    const assunto = caixa("Geometria analítica", { y: 545, tamanho: 40, classe: "chip" });

    const titulo = caixa("FUVEST 2027", { y: 760, tamanho: 116, classe: "titulo" });
    const sub    = caixa("2ª fase · Questão 1", { y: 895, tamanho: 54, cor: COR.suave });
    const tema   = caixa("Trajetória de um tornado", { y: 1045, tamanho: 74, cor: COR.amarelo });

    // Mini-desenho do problema: o radar e a reta do tornado
    const g = cena.planoCapa = new Plano({ x: 300, y: 1170, w: 480, h: 480, xmin: -200, xmax: 400, ymin: -250, ymax: 350, abre: 0 });
    const circ = g.circulo(100, 50, 250, { cor: COR.azul });
    const C = g.ponto(100, 50, { cor: COR.vermelho, raio: 10, pulsa: true });
    const reta = g.reta(-1 / 3, 0, { cor: COR.laranja, largura: 4 });

    cena.marca = titulo;     // fica no canto durante o vídeo todo
    cena.capa = [materia, assunto, sub, tema];

    tl.to(fundo, { autoAlpha: 1, duration: 0.8 });
    pula(tl, materia, "<0.1", { ease: "back.out(3)" });
    entra(tl, assunto, "-=0.3");
    entra(tl, titulo, "-=0.2", { duration: 0.8 });
    entra(tl, sub, "-=0.3");
    entra(tl, tema, "-=0.2", { ease: "back.out(1.7)" });

    tl.to(g.e, { abre: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.2");
    tl.set(circ, { feixe: 1 });
    tl.to(circ, { prog: 1, duration: 1.3, ease: "power1.inOut" }, "-=0.2");
    tl.to(circ, { feixe: 0, preench: 1, duration: 0.4 });
    tl.to(C, { s: 1, duration: 0.4, ease: "back.out(3)" }, "<");
    tl.to(reta, { prog: 1, duration: 0.9, ease: "power1.inOut" });
  },

  // FUVEST 2027 vai para o canto superior direito e o resto some
  sair(tl, cena) {
    const titulo = cena.marca, r = rect(titulo), margem = 40;
    gsap.set(titulo, { transformOrigin: "100% 0%" }); // ancora no canto superior direito
    sai(tl, cena.capa);
    tl.to([cena.fundoCapa, cena.planoCapa.svg], { autoAlpha: 0, duration: 0.5 }, "<");
    tl.to(titulo, {
      x: (LARGURA - margem) - r.right,
      y: margem - r.top,
      scale: 0.3,
      duration: 1,
      ease: "power3.inOut",
    }, "<");
  },
});

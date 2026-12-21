// Letra b, slide B1: O que a letra b pede
// Narração: "Na letra b, o tornado segue em linha reta passando por A e B.
//            Onde ele entra e sai da região do radar?"
slide({
  nome: "b) O que a letra b pede",

  entrar(tl, cena) {
    const p = cena.plano;

    // Limpa a letra a
    sai(tl, [cena.balao, cena.xis, cena.enunciadoA3, cena.eqReta]);
    tl.to([cena.V, cena.V6, cena.P, cena.O], { s: 0, rot: 0, duration: 0.4 }, "<");
    tl.to(cena.guia, { op: 0, duration: 0.4 }, "<");

    // Enunciado no alto (o desenho fica grande no centro enquanto se mexe)
    const pergunta = cena.perguntaB = caixa(
      `<b>b)</b> Supondo que o tornado, passando por ${m("A")} e ${m("B")}, tenha trajetória linear
       em todo o percurso e não perca intensidade após ${m("B")}, em que ponto(s) entraria e sairia
       da região de cobertura do radar?`,
      { y: 330, largura: 940, tamanho: 38, classe: "enunciado" });
    entra(tl, pergunta);

    // O plano volta com o radar; a reta de A e B já atravessa o plano inteiro
    tl.to(p.e, { ...VISTA.radar, duration: 1.6, ease: "power2.inOut" });
    tl.to([cena.A, cena.B], { rot: 0, s: 0.6, duration: 0.4 }, "<");
    tl.to(cena.circ, { op: 1, duration: 0.6 }, "-=0.6");
    tl.to(cena.C, { s: 1, rot: 1, duration: 0.5 }, "<");

    // Os dois cruzamentos, ainda com "?"
    cena.pEntra = p.ponto(-150, 50, { cor: COR.texto, rotulo: "?", dy: -30 });
    cena.pSai = p.ponto(300, -100, { cor: COR.texto, rotulo: "?", dy: 56 });
    pularPonto(tl, cena.pEntra);
    pularPonto(tl, cena.pSai, "-=0.3");

    // O feixe do radar dá uma volta a partir do C. Onde ele cruza a reta de A e B aparece
    // um brilho que corre pela reta; quando a ponta do feixe toca um "?", o ponto fica em evidência.
    const circ = cena.circ, volta = 4;
    // ângulo do feixe (fração de volta, medido na tela) em que a ponta passa por cada "?"
    const fSai = Math.atan2(150, 200) / (2 * Math.PI);   // (300, −100): 200 à direita e 150 abaixo do C
    const fEntra = 0.5;                                   // (−150, 50): bem à esquerda do C
    // onde o feixe cruza a reta y = −x/3, para um ângulo a (na tela) a partir do C(100, 50)
    const cruza = (f) => {
      const a = f * 2 * Math.PI, t = 250 / (3 * Math.sin(a) - Math.cos(a));
      return { x: 100 + t * Math.cos(a), y: 50 - t * Math.sin(a) };
    };
    const brilho = p.ponto(300, -100, { cor: "#fff", raio: 11 });
    const passos = 16, quadros = [];
    for (let i = 1; i <= passos; i++) {
      const c = cruza(fSai + (fEntra - fSai) * i / passos);
      quadros.push({ x: c.x, y: c.y, duration: (fEntra - fSai) * volta / passos });
    }

    const tv = novoRotulo(tl, "+=0.3");
    tl.set(circ, { ang: 0 }, tv)
      .to(circ, { feixe: 1, duration: 0.3 }, tv)
      .to(circ, { ang: 1, duration: volta, ease: "none" }, tv)
      .to(circ, { feixe: 0, duration: 0.3 })
      .set(circ, { ang: -1 });

    // brilho na reta (do ponto de saída até o de entrada, acompanhando o feixe)
    const t1 = `${tv}+=${fSai * volta}`;
    tl.to(brilho, { s: 1, duration: 0.15 }, t1)
      .to(brilho, { keyframes: quadros, ease: "none" }, t1)
      .to(brilho, { s: 0, duration: 0.15 }, `${tv}+=${fEntra * volta}`);

    // os "?" ficam em evidência quando a ponta do feixe passa por eles
    const destacar = (pt, t) => tl
      .to(pt, { s: 2.2, duration: 0.18, ease: "power2.out" }, t)
      .to(pt, { s: 1.4, duration: 0.4, ease: "power2.inOut" }, `${t}+=0.18`);
    destacar(cena.pSai, t1);
    destacar(cena.pEntra, `${tv}+=${fEntra * volta}`);
  },
});

// Letra c, slide C1: O que a letra c pede
// Narração: "Na letra c, o tornado é detectado em D e segue uma reta tangente ao radar.
//            Qual é essa trajetória?"
slide({
  nome: "c) O que a letra c pede",

  entrar(tl, cena) {
    const p = cena.plano;

    // Limpa a letra b
    sai(tl, cena.textosB7);
    tl.to([cena.pontoEntrada, cena.pontoSaida, cena.A, cena.B], { s: 0, rot: 0, duration: 0.4 }, "<");
    tl.to(cena.reta, { op: 0, duration: 0.4 }, "<");

    const pergunta = cena.perguntaC = caixa(
      `<b>c)</b> Suponha que o tornado seja detectado em ${m("D(750,\\,50)")} e, a partir daí, siga uma
       trajetória linear tangente à região do radar. Que trajetória seria essa?`,
      { y: 200, largura: 980, tamanho: 36, classe: "enunciado" });   // fica no alto até o fim da letra c
    entra(tl, pergunta);

    // Plano se abre para a direita até caber o D (grande no centro, enquanto as retas são desenhadas)
    tl.to(p.e, { ...VISTA.tangentes, duration: 1.6, ease: "power2.inOut" });

    const D = cena.D = p.ponto(750, 50, { cor: COR.laranja, rotulo: "D(750, 50)", dy: -30 });
    pularPonto(tl, D);

    // Duas retas saem de D e tocam a circunferência (inclinação ∓5/12, calculada nos próximos slides)
    const ySobe = 50 + (5 / 12) * 950, yDesce = 50 - (5 / 12) * 950;
    cena.tgCima = p.segmento(750, 50, -200, ySobe, { cor: COR.amarelo, largura: 4 });
    cena.tgBaixo = p.segmento(750, 50, -200, yDesce, { cor: COR.verde, largura: 4 });
    tl.to([cena.tgCima, cena.tgBaixo], { prog: 1, op: 1, duration: 1.2, ease: "power2.out" });

    cena.interrog = [
      p.texto(150, 300, "?", { cor: COR.amarelo, tamanho: 56, dy: -24 }),
      p.texto(150, -200, "?", { cor: COR.verde, tamanho: 56, dy: 60 }),
    ];
    tl.to(cena.interrog, { op: 1, duration: 0.4 });
  },
});

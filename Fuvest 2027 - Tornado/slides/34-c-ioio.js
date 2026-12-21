// Letra c, slide C5: Ioiô mixoxô de novo
// Narração: "Usando o ioiô mixoxô com o ponto D e cada coeficiente angular, escrevemos as duas retas."
slide({
  nome: "c) Ioiô mixoxô de novo",

  entrar(tl, cena) {
    sai(tl, cena.eqsC4);
    tl.to([cena.horizC, cena.rotHorizC], { op: 0, duration: 0.4 }, "<");
    tl.to(cena.plano.e, { ...VISTA.canto, duration: 1.2, ease: "power2.inOut" });

    // Desenho parado e contas: o plano vai para o canto e o enunciado da letra c) vai para o lado dele
    const lado = cena.enunciadoCLado = caixa(
      `<b>c)</b> Suponha que o tornado seja detectado em ${m("D(750,\\,50)")} e, a partir daí, siga uma
       trajetória linear tangente à região do radar. Que trajetória seria essa?`,
      { x: 745, y: 320, largura: 600, tamanho: 32, classe: "enunciado" });
    trocar(tl, cena.perguntaC, lado, { pos: "<", dur: 1.2 });

    // O post-it volta
    const postit = cena.postitC = caixa("ioiô mixoxô", { x: 800, y: 850, tamanho: 50, classe: "postit postit-pronto" });
    gsap.set(postit, { rotation: -6 });
    pula(tl, postit);

    // De onde vêm os valores
    const rotD = tex(String.raw`D(${k("dx", "750")},\,${k("dy", "50")})`, { x: 290, y: 700, tamanho: 60, cor: COR.laranja });
    const rotM = tex(String.raw`m = ${k("mv", String.raw`\pm\dfrac{5}{12}`)}`, { x: 780, y: 700, tamanho: 60, cor: COR.violeta });
    entra(tl, [rotD, rotM]);

    const formula = tex(
      String.raw`(y - ${k("y0", "y_0")}) ${k("ig", "{}={}")} ${k("m", pintar(COR.violeta, "m"))}(x - ${k("x0", "x_0")})`,
      { y: 1080, tamanho: 70 });
    entra(tl, formula);

    // Os valores entram na fórmula
    const eqD = cena.eqD = tex(
      String.raw`y - ${k("y0", pintar(COR.laranja, "50"))} ${k("ig", "{}={}")} ${k("m", pintar(COR.violeta, String.raw`\pm\dfrac{5}{12}`))}(x - ${k("x0", pintar(COR.laranja, "750"))})`,
      { y: 1080, tamanho: 70 });
    // (substituição por cima: cada valor para em cima da sua letra e depois entra)
    pisca(tl, [parte(rotD, "dx"), parte(rotD, "dy"), parte(rotM, "mv")], "+=0.3", { escala: 1.2 });
    substituirPorCima(tl, formula, eqD,
      [[parte(rotD, "dy"), "y0"], [parte(rotM, "mv"), "m"], [parte(rotD, "dx"), "x0"]], { pos: "+=0.2" });

    cena.coisasC5 = [postit, rotD, rotM, eqD];
  },
});

// Letra b, slide B2: A ideia
// Narração: "Entrar e sair é cruzar a circunferência. Então precisamos das interseções
//            entre a reta da letra a e essa circunferência."
slide({
  nome: "b) A ideia",

  entrar(tl, cena) {
    const p = cena.plano;

    // Com o desenho ainda grande: a reta volta e os dois "?" aparecem e piscam
    tl.to(cena.reta, { op: 1, duration: 0.5 });
    tl.to([cena.pEntra, cena.pSai], { s: 1, rot: 1, duration: 0.4 }, "-=0.2");
    tl.to([cena.pEntra, cena.pSai], { s: 1.8, duration: 0.25, yoyo: true, repeat: 3, ease: "power1.inOut" });

    // Agora vêm as contas: o desenho (parado) vai para o canto superior esquerdo
    tl.to(p.e, { ...VISTA.radar, ...VISTA.canto, duration: 1.2, ease: "power2.inOut" });

    // O enunciado da letra b) vai para o espaço ao lado do gráfico (fica até o slide da resposta)
    const lado = cena.enunciadoB = caixa(
      `<b>b)</b> Supondo que o tornado, passando por ${m("A")} e ${m("B")}, tenha trajetória linear
       em todo o percurso e não perca intensidade após <span style="white-space:nowrap">${m("B")},</span> em que ponto(s) entraria e sairia
       da região de cobertura do radar?`,
      { x: 745, y: 320, largura: 580, tamanho: 32, classe: "enunciado" });
    trocar(tl, cena.perguntaB, lado, { pos: "<", dur: 1.2 });

    // Reta e circunferência
    const legReta = caixa("equação da reta", { y: 640, tamanho: 40, cor: COR.laranja });
    const eqReta = cena.eqRetaB = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("rhs", String.raw`{-}\dfrac{1}{3}x`)}`,
      { y: 760, tamanho: 64 });
    entra(tl, [legReta, eqReta]);

    // A equação da circunferência (dos slides anteriores, já toda branca) sobe para baixo da reta
    const legCirc = cena.legCircB = caixa("equação da circunferência", { y: 940, tamanho: 40, cor: COR.azul });
    const eqCirc = cena.eqCirc = tex(
      String.raw`(${k("x", "x")} - ${k("x0", "100")})^2 ${k("mais", "{}+{}")} (${k("y", "y")} - ${k("y0", "50")})^2 ${k("ig", "{}={}")} ${k("r", "250")}^2`,
      { y: 1060, tamanho: 64 });
    trocar(tl, cena.legCircGeral, legCirc, { pos: "<" });
    transformar(tl, cena.eqCircNum, eqCirc, { pos: "<" });
    cena.legendasB = [legReta, legCirc];
  },
});

// Slide 10 do roteiro: Coeficiente linear
// Narração: "O n é o coeficiente linear: é onde a reta cruza o eixo y.
//            E isso ainda não sabemos."
slide({
  nome: "Coeficiente linear",

  entrar(tl, cena) {
    // Limpa o slide anterior
    tl.to(cena.grade.svg, { autoAlpha: 0, duration: 0.5 });

    const eq = cena.eqL = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", pintar(COR.violeta, "m"))}${k("x", "x")} ${k("mais", "{}+{}")} ${k("n", pintar(COR.azul, "n"))}`,
      { y: 1050, tamanho: 90 });

    // Legenda em cima da fórmula (como no slide do m); fica até o slide 15
    const legenda = cena.legendaN = caixa(`${m(pintar(COR.azul, "n"))} é o coeficiente linear`,
      { y: 830, tamanho: 52 });

    entra(tl, eq, "+=0.1");
    entra(tl, legenda, "-=0.3");
    pisca(tl, parte(eq, "n"), undefined, { escala: 1.6 });
  },
});

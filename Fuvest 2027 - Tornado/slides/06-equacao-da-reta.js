// Slide 5.1: Equação da reta
// Narração: "Toda reta tem uma equação: y igual a m x mais n."
slide({
  nome: "Equação da reta",

  entrar(tl, cena) {
    // Embaixo: a etiqueta "equação da reta" e a expressão y = mx + n
    const et = cena.etiquetaReta = etiqueta("equação da reta", { y: 1585, tamanho: 44 });
    const eq = cena.eqRetaGeral = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", pintar(COR.violeta, "m"))}${k("x", "x")} ${k("mais", "{}+{}")} ${k("n", pintar(COR.azul, "n"))}`,
      { y: 1735, tamanho: 84 });
    pula(tl, et);
    entra(tl, eq, "-=0.2");
  },
});

// Slide 11 do roteiro: Usando o ponto A
// Narração: "Vamos usar o ponto A pra descobrir o n."
slide({
  nome: "Usando o ponto A",

  entrar(tl, cena) {
    const am = (s) => pintar(COR.rosa, s);   // valores do ponto A (rosa, como no slide 9)
    const eqL = cena.eqL;   // y = mx + n

    const rotA = cena.rotA = tex(
      String.raw`A(${k("ax", am("-3"))},\,${k("ay", am("1"))})`,
      { y: 680, tamanho: 88, cor: COR.rosa });
    entra(tl, rotA);

    // Fórmula final:  1 = m(-3) + n
    // (os valores têm dois nomes: "y"/"x" para esta troca e "vy"/"vx" para os slides seguintes)
    const eq2 = cena.eqL2 = tex(
      String.raw`${k("y vy", am("1"))} ${k("ig", "{}={}")} ${k("m", pintar(COR.violeta, "m"))}(${k("x vx", am("-3"))}) ${k("mais", "{}+{}")} ${k("n", pintar(COR.azul, "n"))}`,
      { y: 1050, tamanho: 90 });

    // Substituição por cima: o -3 e o 1 param em cima do x e do y, as letras somem
    // e os números entram no lugar
    pisca(tl, [parte(rotA, "ax"), parte(rotA, "ay")], undefined, { cor: COR.rosa });
    substituirPorCima(tl, eqL, eq2, [[parte(rotA, "ax"), "x"], [parte(rotA, "ay"), "y"]]);
  },
});

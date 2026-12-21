// Slide 12 do roteiro: Trocando o m
// Narração: "O m a gente já sabe. Multiplicando numerador com numerador,
//            e menos com menos é sempre mais."
// (modelo de desenvolvimento de conta: só a incógnita n continua colorida)
slide({
  nome: "Trocando o m",

  entrar(tl, cena) {
    const eqL2 = cena.eqL2;   // 1 = m(-3) + n

    // As coordenadas de A já foram usadas: sai a legenda do n, e os valores rosa ficam brancos
    sai(tl, cena.legendaN);
    const coloridos = [...eqL2.querySelectorAll('[style*="color"]')]
      .filter((el) => !el.closest(".k-n") && !el.closest(".k-m"));
    tl.to(coloridos, { color: COR.texto, duration: 0.6 }, "<");

    // 1 = m(-3) + n  ->  1 = (-1/3)·(-3) + n
    // O -1 e o (-3) ganham também o nome "junta": no próximo slide eles se juntam.
    const eq3 = cena.eqL3 = tex(
      String.raw`${k("vy", "1")} ${k("ig", "{}={}")}
        ${k("m", String.raw`\dfrac{${k("junta", "-1")}}{${k("tres", "3")}}`)} ${k("vezes", "{}\\cdot{}")}
        ${k("vx junta", "(-3)")} ${k("mais", "{}+{}")} ${k("n", pintar(COR.azul, "n"))}`,
      { y: 1050, tamanho: 90 });

    // O valor do m (no bloco da letra a, ao lado do gráfico) entra no lugar do m
    // (substituição por cima); chega violeta e fica branco
    const val = parte(cena.mResposta, "val");
    pisca(tl, [parte(eqL2, "m"), val], "+=0.2", { cor: COR.violeta, escala: 1.3 });
    substituirPorCima(tl, eqL2, eq3, [[val, "m"]], { cor: COR.violeta });

    // O -1 e o (-3) piscam: menos com menos dá mais
    pisca(tl, partesTodas(eq3, "junta"), "+=0.2", { cor: COR.vermelho });
  },
});

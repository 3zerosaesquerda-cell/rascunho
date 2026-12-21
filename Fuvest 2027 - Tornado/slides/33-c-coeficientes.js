// Letra c, slide C4: Os coeficientes angulares
// Narração: "São duas tangentes, simétricas em relação à reta y igual a 50.
//            Uma com m igual a 5 sobre 12 e outra com m igual a menos 5 sobre 12."
slide({
  nome: "c) Os coeficientes angulares",

  entrar(tl, cena) {
    const p = cena.plano;

    // Limpa o triângulo e o ângulo
    sai(tl, cena.eqsC3);
    tl.to([...Object.values(cena.triangulo), ...Object.values(cena.anguloC)], { op: 0, duration: 0.4 }, "<");
    tl.to(cena.tgBaixo, { op: 1, duration: 0.4 }, "<");

    // Reta horizontal y = 50 (eixo de simetria)
    const horiz = cena.horizC = p.segmento(-200, 50, 800, 50, { cor: COR.suave, tracejado: true });
    const rotH = cena.rotHorizC = p.texto(-180, 50, "y = 50", { cor: COR.suave, tamanho: 34, dy: -14, ancora: "start" });
    tl.to(horiz, { prog: 1, op: 0.8, duration: 0.8 });
    tl.to(rotH, { op: 1, duration: 0.4 }, "<");

    // As duas tangentes brilham
    tl.to([cena.tgCima, cena.tgBaixo], { op: 0.25, duration: 0.25, yoyo: true, repeat: 3 });

    // Cada uma ganha o seu m (rótulos perto de D, um acima e um abaixo)
    const vista = VISTA.tangentes;
    const cima = Plano.tela(vista, 450, 50 + (5 / 12) * 300);
    const baixo = Plano.tela(vista, 450, 50 - (5 / 12) * 300);
    const mCima = tex(String.raw`m = -\dfrac{5}{12}`, { x: cima.x + 40, y: cima.y - 95, tamanho: 46, cor: COR.amarelo });
    const mBaixo = tex(String.raw`m = \dfrac{5}{12}`, { x: baixo.x + 40, y: baixo.y + 95, tamanho: 46, cor: COR.verde });
    pula(tl, mCima);
    pula(tl, mBaixo, "-=0.3");

    const eq = tex(
      String.raw`m = ${pintar(COR.verde, String.raw`\dfrac{5}{12}`)} \quad\text{ou}\quad m = ${pintar(COR.amarelo, String.raw`-\dfrac{5}{12}`)}`,
      { y: 420, tamanho: 56 });
    entra(tl, eq, "+=0.2");

    cena.eqsC4 = [mCima, mBaixo, eq];
  },
});

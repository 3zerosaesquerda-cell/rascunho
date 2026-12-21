// Letra c, slide C2: Triângulo retângulo
// Narração: "A tangente é perpendicular ao raio. Então C, T e D formam um triângulo retângulo,
//            com cateto 250 e hipotenusa 650."
slide({
  nome: "c) Triângulo retângulo",

  entrar(tl, cena) {
    const p = cena.plano;
    const C = [100, 50], D = [750, 50];

    tl.to(cena.interrog, { op: 0, duration: 0.4 });
    tl.to(cena.tgBaixo, { op: 0.3, duration: 0.4 }, "<");   // foca na de cima

    // Pontos de tangência (DT = 600, sen θ = 5/13, cos θ = 12/13)
    const T = cena.ptT = [2550 / 13, 3650 / 13];
    const T2 = cena.ptT2 = [2550 / 13, -2350 / 13];
    cena.T = p.ponto(...T, { cor: COR.texto, raio: 9, rotulo: "T", dx: -16, dy: -16, ancora: "end" });
    cena.T2 = p.ponto(...T2, { cor: COR.texto, raio: 9, rotulo: "T′", dx: -16, dy: 40, ancora: "end" });
    pularPonto(tl, cena.T);
    pularPonto(tl, cena.T2, "-=0.3");

    // Triângulo C–T–D
    const fundo = p.poligono([C, T, D], { cor: COR.azul, largura: 0, fechado: true, preench: 0.15 });
    const raio = p.segmento(...C, ...T, { cor: COR.azul, largura: 5 });
    const base = p.segmento(...C, ...D, { cor: COR.suave, tracejado: true });

    // Marca de ângulo reto em T
    const unit = ([x, y]) => { const n = Math.hypot(x, y); return [x / n, y / n]; };
    const u1 = unit([C[0] - T[0], C[1] - T[1]]), u2 = unit([D[0] - T[0], D[1] - T[1]]), s = 32;
    const reto = p.poligono([
      [T[0] + s * u1[0], T[1] + s * u1[1]],
      [T[0] + s * (u1[0] + u2[0]), T[1] + s * (u1[1] + u2[1])],
      [T[0] + s * u2[0], T[1] + s * u2[1]],
    ], { cor: COR.texto, largura: 3 });

    const rot250 = p.texto((C[0] + T[0]) / 2, (C[1] + T[1]) / 2, "250", { cor: COR.azul, tamanho: 40, dx: -34, ancora: "end" });
    const rot650 = p.texto(425, 50, "650", { cor: COR.suave, tamanho: 40, dy: 44 });

    tl.to(raio, { prog: 1, op: 1, duration: 0.6 })
      .to(reto, { op: 1, duration: 0.4 })
      .to(rot250, { op: 1, duration: 0.4 }, "<")
      .to(base, { prog: 1, op: 1, duration: 0.6 })
      .to(rot650, { op: 1, duration: 0.4 }, "<")
      .to(fundo, { op: 1, duration: 0.5 });

    const eqCT = tex(String.raw`CT = 250`, { y: 380, tamanho: 56, cor: COR.azul });
    const eqCD = tex(String.raw`CD = ${pintar(COR.laranja, "750")} - ${pintar(COR.vermelho, "100")} = 650`, { y: 480, tamanho: 56 });
    entra(tl, eqCT, "-=0.2");
    entra(tl, eqCD, "+=0.2");

    cena.triangulo = { fundo, raio, base, reto, rot250, rot650 };
    cena.eqsC2 = [eqCT, eqCD];
  },
});

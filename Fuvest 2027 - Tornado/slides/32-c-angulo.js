// Letra c, slide C3: O ângulo
// Narração: "O seno é 250 sobre 650, igual a 5 sobre 13. Isso é o triângulo 5, 12, 13,
//            então a tangente é 5 sobre 12."
slide({
  nome: "c) O ângulo",

  entrar(tl, cena) {
    const p = cena.plano, T = cena.ptT;

    sai(tl, cena.eqsC2);

    // Arco do ângulo θ em D (entre DC e DT)
    const theta = Math.atan2(5, 12), r = 110, pts = [];
    for (let i = 0; i <= 24; i++) {
      const a = Math.PI - theta * i / 24;
      pts.push([750 + r * Math.cos(a), 50 + r * Math.sin(a)]);
    }
    const arco = p.poligono(pts, { cor: COR.amarelo, largura: 4 });
    const a = Math.PI - theta / 2;
    const rotTheta = p.texto(750 + 165 * Math.cos(a), 50 + 165 * Math.sin(a), "θ", { cor: COR.amarelo, tamanho: 48, dy: 14, fonte: "KaTeX_Math" });
    tl.to([arco, rotTheta], { op: 1, duration: 0.4 });
    tl.to([arco, rotTheta], { op: 0.15, duration: 0.2, yoyo: true, repeat: 5 });

    // DT = 600 (o cateto que falta)
    const rot600 = p.texto((T[0] + 750) / 2, (T[1] + 50) / 2, "600", { cor: COR.amarelo, tamanho: 40, dx: 20, dy: -22 });

    const l1 = tex(String.raw`\sin\theta = \dfrac{${pintar(COR.azul, "250")}}{650} = \dfrac{5}{13}`, { x: 310, y: 420, tamanho: 50 });
    entra(tl, l1);

    // Triângulo 5–12–13 + selo
    const tri = caixa(`
      <svg width="440" height="230" viewBox="0 0 440 230">
        <polygon points="30,200 390,200 390,50"/>
        <path d="M366,200 V176 H390"/>
        <text x="210" y="228" text-anchor="middle">12</text>
        <text x="404" y="135">5</text>
        <text x="190" y="112" text-anchor="middle">13</text>
      </svg>`, { x: 330, y: 1690, classe: "tri" });
    const selo = caixa("triângulo pitagórico", { x: 800, y: 1700, tamanho: 36, classe: "selo" });
    entra(tl, tri, "+=0.2");
    tl.to(rot600, { op: 1, duration: 0.4 }, "<");
    carimbar(tl, selo, "+=0.2", -8);

    const l2 = tex(String.raw`\Rightarrow\; \tan\theta = ${pintar(COR.amarelo, String.raw`\dfrac{5}{12}`)}`, { x: 820, y: 420, tamanho: 50 });
    entra(tl, l2, "+=0.2");

    cena.anguloC = { arco, rotTheta, rot600 };
    cena.eqsC3 = [l1, l2, tri, selo];
  },
});

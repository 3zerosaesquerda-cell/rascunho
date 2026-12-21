// Letra c, slide C7 (opcional): Prova real
// Narração: "Agora vamos verificar a solução. Prova real: a distância de C até cada reta é 250, o raio.
//            Então elas realmente tangenciam."
slide({
  nome: "c) Prova real",

  entrar(tl, cena) {
    const p = cena.plano;

    sai(tl, [...cena.formaGeral, ...cena.eqsC6]);

    // Anúncio: agora vamos verificar a solução
    // (o enunciado da letra c continua no alto; o desenho fica grande porque os raios vão ser desenhados)
    const titulo = caixa("PROVA REAL", { y: 355, tamanho: 50, cor: COR.amarelo, classe: "negrito" });
    const sub = caixa("Verificando a solução: a distância de C até cada reta tem que ser igual ao raio, 250.",
      { y: 465, tamanho: 34, cor: COR.suave, largura: 960 });
    sub.style.textAlign = "center";
    pula(tl, titulo);
    entra(tl, sub, "-=0.2");

    // Os raios até os pontos de tangência
    const r1 = p.segmento(100, 50, ...cena.ptT, { cor: COR.azul, largura: 4, tracejado: true });
    const r2 = p.segmento(100, 50, ...cena.ptT2, { cor: COR.azul, largura: 4, tracejado: true });
    tl.to([r1, r2], { prog: 1, op: 1, duration: 0.7 });

    const d1 = tex(String.raw`\dfrac{|5\cdot ${pintar(COR.vermelho, "100")} - 12\cdot ${pintar(COR.vermelho, "50")} - 3150|}{13} = ${pintar(COR.azul, "250")}`, { y: 1625, tamanho: 40, cor: COR.verde });
    const d2 = tex(String.raw`\dfrac{|5\cdot ${pintar(COR.vermelho, "100")} + 12\cdot ${pintar(COR.vermelho, "50")} - 4350|}{13} = ${pintar(COR.azul, "250")}`, { y: 1795, tamanho: 40, cor: COR.amarelo });
    entra(tl, d1);
    entra(tl, d2, "+=0.3");

    const check = caixa(`
      <svg width="110" height="110" viewBox="0 0 100 100">
        <path d="M18,54 L42,76 L84,26"/>
      </svg>`, { x: 990, y: 1715, classe: "check" });
    pula(tl, check, "+=0.2", { ease: "back.out(4)" });
    tl.to(check, { scale: 1.25, duration: 0.2, yoyo: true, repeat: 3, ease: "power1.inOut" });
  },
});

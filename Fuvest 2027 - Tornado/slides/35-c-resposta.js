// Letra c, slide C6: Resposta
// Narração: "As trajetórias possíveis são essas duas retas tangentes, saindo de D."
slide({
  nome: "c) Resposta",

  entrar(tl, cena) {
    const p = cena.plano;

    sai(tl, cena.coisasC5);
    // As retas vão ser desenhadas: o plano volta grande para o centro
    tl.to(p.e, { ...VISTA.tangentes, duration: 1.4, ease: "power2.inOut" }, "<");

    // O enunciado da letra c) volta para o alto
    const topo = cena.perguntaC2 = caixa(cena.perguntaC.innerHTML,
      { y: 200, largura: 980, tamanho: 36, classe: "enunciado" });
    trocar(tl, cena.enunciadoCLado, topo, { pos: "<", dur: 1.4 });

    // As retas inteiras (no lugar dos segmentos)
    const r1 = p.reta(5 / 12, -525 / 2, { cor: COR.verde });
    const r2 = p.reta(-5 / 12, 725 / 2, { cor: COR.amarelo });
    tl.to([cena.tgCima, cena.tgBaixo], { op: 0, duration: 0.3 });
    tl.to([r1, r2], { prog: 1, duration: 1.2, ease: "power1.inOut" }, "<");

    // Cada uma toca a circunferência em um ponto
    tl.to([cena.T, cena.T2], { s: 1.9, duration: 0.25, yoyo: true, repeat: 3, ease: "power1.inOut" });

    const eq1 = tex(String.raw`y = \dfrac{5}{12}x - \dfrac{525}{2}`, { x: 290, y: 420, tamanho: 46, cor: COR.verde });
    const eq2 = tex(String.raw`y = -\dfrac{5}{12}x + \dfrac{725}{2}`, { x: 800, y: 420, tamanho: 46, cor: COR.amarelo });
    entra(tl, eq1);
    entra(tl, eq2, "-=0.3");

    const leg = caixa("forma geral", { y: 1580, tamanho: 36, cor: COR.suave });
    const g1 = tex(String.raw`5x - 12y - 3150 = 0`, { y: 1670, tamanho: 50, cor: COR.verde });
    const g2 = tex(String.raw`5x + 12y - 4350 = 0`, { y: 1780, tamanho: 50, cor: COR.amarelo });
    entra(tl, [leg, g1, g2], "+=0.3");

    cena.formaGeral = [leg, g1, g2];
    cena.eqsC6 = [eq1, eq2];
  },
});

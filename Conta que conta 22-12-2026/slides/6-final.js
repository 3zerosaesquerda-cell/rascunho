// Encerramento (1:04 a 1:07): as peças se espalham como confete e aparece "Acertou quantas?"
// Fala: "E aí, acertou quantas? Conta aqui nos comentários!"
slide({
  nome: "Final",
  entrar(tl, cena) {
    const t0 = tl.duration() + 0.02;
    const pecas = cena.finais || [];
    const resto = (cena.tela || []).filter((e) => !pecas.includes(e));
    tl.to(resto, { autoAlpha: 0, duration: 0.3 }, t0);

    // as peças da última conta voam para todos os lados, girando
    const voar = (e, cx, cy, dist) => {
      const ang = Math.random() * Math.PI * 2, d = dist * (0.6 + Math.random() * 0.6);
      tl.to(e, { x: `+=${Math.cos(ang) * d}`, y: `+=${Math.sin(ang) * d - 150}`, rotation: (Math.random() - 0.5) * 900,
        duration: 1.6, ease: "power3.out" }, t0)
        .to(e, { autoAlpha: 0, duration: 0.5 }, t0 + 1.1 + Math.random() * 0.4);
    };
    pecas.forEach((e) => voar(e, 540, 1050, 900));

    // confete
    const cores = [COR.azul, COR.amarelo, COR.verde, COR.rosa, COR.ciano];
    const confetes = Array.from({ length: 70 }, (_, i) => {
      const e = caixa("", { x: 540, y: 1050, classe: "confete" });
      e.style.width = 16 + Math.random() * 10 + "px";
      e.style.height = 26 + Math.random() * 12 + "px";
      e.style.background = cores[i % cores.length];
      tl.set(e, { autoAlpha: 1 }, t0);
      voar(e, 540, 1050, 700);
      return e;
    });

    const texto = caixa(`Acertou<br><span style="color:${COR.amarelo}">quantas?</span>`,
      { y: 900, tamanho: 125, classe: "titulo centro" });
    pula(tl, texto, t0 + 0.5, { duration: 0.7 });
    cena.tela = [texto, ...confetes, ...pecas];
    segurar(tl, t0 + 3);
  },
});

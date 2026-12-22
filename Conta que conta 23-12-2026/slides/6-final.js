// Cena 7: final (3 s, depois do chefão). Confete, "Fez 5/5? Comenta sua nota" e depois "Me segue que amanhã tem mais!".
// A lista do canto continua na tela, com as cinco respostas.
slide({
  nome: "Final",
  entrar(tl, cena) {
    const t0 = tl.duration() + 0.02;
    const pecas = cena.finais || [];
    const resto = (cena.tela || []).filter((e) => !pecas.includes(e));
    tl.to(resto, { autoAlpha: 0, duration: 0.3 }, t0);

    // as peças que sobraram e o confete voam para todos os lados
    const espalhar = (e, dist) => {
      const ang = Math.random() * Math.PI * 2, d = dist * (0.6 + Math.random() * 0.6);
      tl.to(e, { x: `+=${Math.cos(ang) * d}`, y: `+=${Math.sin(ang) * d - 150}`, rotation: (Math.random() - 0.5) * 900,
        duration: 1.6, ease: "power3.out" }, t0)
        .to(e, { autoAlpha: 0, duration: 0.5 }, t0 + 1.1 + Math.random() * 0.4);
    };
    pecas.forEach((e) => espalhar(e, 900));
    const cores = [COR.azul, COR.amarelo, COR.verde, COR.rosa, COR.ciano];
    const confetes = Array.from({ length: 70 }, (_, i) => {
      const e = caixa("", { x: 540, y: 1050, classe: "confete" });
      e.style.width = 16 + Math.random() * 10 + "px";
      e.style.height = 26 + Math.random() * 12 + "px";
      e.style.background = cores[i % cores.length];
      tl.set(e, { autoAlpha: 1 }, t0);
      espalhar(e, 700);
      return e;
    });

    const fez = caixa(`Fez <span style="color:${COR.verde}">5/5</span>?`, { y: 820, tamanho: 140, classe: "titulo" });
    const nota = caixa("Comenta sua nota", { y: 970, tamanho: 66, cor: COR.suave });
    const proximo = caixa(`<b style="color:${COR.amarelo}">Me segue</b> que amanhã tem mais!`, { y: 1180, tamanho: 40, classe: "chip" });
    pula(tl, fez, t0 + 0.3, { duration: 0.6 });
    entra(tl, nota, t0 + 0.7);
    pula(tl, proximo, t0 + 1.5, { ease: "back.out(2)" });
    cena.tela = [fez, nota, proximo, ...confetes, ...pecas];
    segurar(tl, t0 + 3);
  },
});

// Desafio 2 · estratégia: quebrar o 15
// Narração: "Quebre o quinze em dez mais cinco."
// Retângulo de 6 linhas por 15 colunas (quadradinhos de 52 px, passo 58).
slide({
  nome: "2.3 Quebrar o 15 · passo 1",
  entrar(tl, cena) {
    const D = cena.D, o = { lado: 52, passo: 58 };
    estrategia(tl, cena, "quebrar o 15");
    D.xc = (c) => 540 + (c - 7) * 58;
    D.linhas = [0, 1, 2, 3, 4, 5].map((r) => fileira(15, D.xc(0), 830 + r * 58, COR.cinza, o));
    D.r15 = tex(AM("15"), { x: 540, y: 768, tamanho: 50 });
    D.r6 = tex(AZ("6"), { x: 62, y: 830 + 2.5 * 58, tamanho: 50 });
    guardar(cena, D.linhas, D.r15, D.r6);
    D.linhas.forEach((l, r) => surgir(tl, l, r === 0 ? "+=0.1" : "-=0.45", { stagger: 0.02 }));
    entra(tl, [D.r15, D.r6], "-=0.2");
    legenda(tl, cena, `${m(AZ("6"))} linhas de ${m(AM("15"))} quadradinhos.`, "-=0.3");
  },
});

slide({
  nome: "2.3 Quebrar o 15 · passo 2",
  entrar(tl, cena) {
    const D = cena.D;
    const tg = tag(AM("15") + " = 10 + 5", 540, 760, 42);
    const div = retangulo((D.xc(9) + D.xc(10)) / 2, 830 + 2.5 * 58, 8, 6 * 58 + 30, "divisor");
    guardar(cena, tg, div);
    sai(tl, D.r15, "+=0.1");
    pula(tl, tg, "<0.2");
    tl.fromTo(div, { autoAlpha: 1, scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power2.out", immediateRender: false });
    // as 10 colunas da esquerda ficam azuis e as 5 da direita, amarelas
    const col = (c) => D.linhas.map((l) => l[c]);
    const t = novoRotulo(tl, "+=0.05");
    for (let c = 0; c < 15; c++) {
      tl.to(col(c), { backgroundColor: c < 10 ? COR.azul : COR.amarelo, duration: 0.3 }, tl.labels[t] + (c < 10 ? c : c - 10 + 0.3) * 0.06);
    }
    legenda(tl, cena, `Quebre o ${m(AM("15"))} em ${m("10 + 5")}.`, "-=0.3");
  },
});

slide({
  nome: "2.3 Quebrar o 15 · passo 3",
  entrar(tl, cena) {
    const D = cena.D;
    const xE = (D.xc(0) + D.xc(9)) / 2, xD = (D.xc(10) + D.xc(14)) / 2;
    D.p60 = tex("6 \\times 10 = " + k("v", "60"), { x: xE, y: 1220, tamanho: 54, cor: COR.azul });
    D.p30 = tex("6 \\times 5 = " + k("v", "30"), { x: xD, y: 1220, tamanho: 46, cor: COR.amarelo });
    guardar(cena, D.p60, D.p30);
    tirarLegenda(tl, cena, "+=0.1");
    entra(tl, D.p60, "<0.2");
    entra(tl, D.p30, "-=0.3");
  },
});

slide({
  nome: "2.3 Quebrar o 15 · passo 4",
  entrar(tl, cena) {
    const D = cena.D;
    // as duas legendas se juntam
    const F = tex(k("a", AZ("60")) + " + " + k("b", AM("30")) + " = " + k("r", VD("90")), { y: YC.legenda, tamanho: 76 });
    guardar(cena, F);
    const t = novoRotulo(tl, "+=0.1");
    tl.set(parte(F, "r"), { autoAlpha: 0 }, t);
    voar(tl, parte(D.p60, "v"), parte(F, "a"), { pos: t, dur: 0.9 });
    voar(tl, parte(D.p30, "v"), parte(F, "b"), { pos: `${t}+=0.1`, dur: 0.9 });
    tl.to(F, { autoAlpha: 1, duration: 0.4 }, `${t}+=0.4`);
    pula(tl, parte(F, "r"), `${t}+=1.2`, { ease: "back.out(3)" });
    revelar(tl, cena, "+=0.1");
  },
});

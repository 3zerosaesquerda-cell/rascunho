// Desafio 1 · estratégia: fechar o cinquenta
// Narração: "Tire dois do trinta e sete para fechar o cinquenta. Depois é só somar."
// Aqui os quadradinhos são um pouco menores (50 px, passo 55) para caber tudo.
slide({
  nome: "1.3 Fechar o cinquenta · passo 1",
  entrar(tl, cena) {
    const D = cena.D, o = { lado: 50, passo: 55 };
    estrategia(tl, cena, "fechar o cinquenta");
    D.o = o;
    D.barrasAz = [0, 1, 2, 3].map((i) => barra(160 + i * 55, 1330, COR.azul, o));
    D.colA = pilha(4, 415, 1330, COR.azul, o);
    D.colB = pilha(4, 470, 1330, COR.azul, o);
    D.barrasAm = [0, 1, 2].map((i) => barra(660 + i * 55, 1330, COR.amarelo, o));
    D.col1 = pilha(4, 845, 1330, COR.amarelo, o);
    D.col2 = pilha(3, 900, 1330, COR.amarelo, o);
    guardar(cena, D.barrasAz, D.colA, D.colB, D.barrasAm, D.col1, D.col2);
    surgir(tl, [...D.barrasAz, ...D.colA, ...D.colB], "+=0.1", { origem: parte(D.contaP, "a") });
    surgir(tl, [...D.barrasAm, ...D.col1, ...D.col2], "-=0.2", { origem: parte(D.contaP, "b") });
    legenda(tl, cena, `${m(AZ("48"))} = 4 dezenas e 8. ${m(AM("37"))} = 3 dezenas e 7.`, "-=0.3");
  },
});

slide({
  nome: "1.3 Fechar o cinquenta · passo 2",
  entrar(tl, cena) {
    const D = cena.D, o = D.o;
    const tg = D.tag = tag(AM("37") + " = " + AM("2") + " + " + AM("35"), 780, 760, 42);
    guardar(cena, tg);
    pula(tl, tg, "+=0.1");
    // 2 amarelos voam para completar os 10 soltos azuis
    const y1 = D.col2[1], y2 = D.col2[2];
    mover(tl, y1, 415, 1110, "+=0.2");
    mover(tl, y2, 470, 1110, "<0.15");
    // os 10 se juntam numa coluna e viram a quinta barra azul
    const dez = [...D.colA, y1, ...D.colB, y2];
    const t = novoRotulo(tl, "+=0.3");
    dez.forEach((q, i) => mover(tl, q, 380, 1330 - i * 55, tl.labels[t] + i * 0.04, { duration: 0.6 }));
    tl.to([y1, y2], { backgroundColor: COR.azul, duration: 0.5 }, t);
    const b5 = D.barra5 = barra(380, 1330, COR.azul, o);
    guardar(cena, b5);
    tl.fromTo(b5, { autoAlpha: 0, scale: 1.15 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, "+=0.05");
    tl.set(dez, { autoAlpha: 0 }, "<0.2");
    legenda(tl, cena, m(AZ("48") + " + " + AM("2") + " = 50"), "-=0.3");
  },
});

slide({
  nome: "1.3 Fechar o cinquenta · passo 3",
  entrar(tl, cena) {
    const D = cena.D;
    const ch = D.chave35 = chave("baixo", 635, 925, 1365, "35", { cor: COR.amarelo });
    guardar(cena, ch.todos);
    sai(tl, D.tag, "+=0.1");
    mostrarChave(tl, ch, "<");
    legenda(tl, cena, m(AM("37") + " - " + AM("2") + " = " + AM("35")), "-=0.3");
  },
});

slide({
  nome: "1.3 Fechar o cinquenta · passo 4",
  entrar(tl, cena) {
    const D = cena.D;
    const t = novoRotulo(tl, "+=0.1");
    sai(tl, D.chave35.todos, t);
    // 5 barras azuis + 3 amarelas lado a lado, e os 5 soltos numa coluna
    [...D.barrasAz, D.barra5].forEach((b, i) => mover(tl, b, 320 + i * 55, b._y, `${t}+=0.2`));
    D.barrasAm.forEach((b, i) => mover(tl, b, 595 + i * 55, b._y, `${t}+=0.3`));
    [...D.col1, D.col2[0]].forEach((q, i) => mover(tl, q, 775, 1330 - i * 55, `${t}+=${0.4 + i * 0.05}`));
    const ch = chave("baixo", 295, 800, 1365, "85", { cor: COR.verde });
    guardar(cena, ch.todos);
    mostrarChave(tl, ch, "+=0.1");
    legenda(tl, cena, m("50 + " + AM("35") + " = " + VD("85")), "-=0.4");
    revelar(tl, cena, "+=0.1");
  },
});

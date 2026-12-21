// Desafio 1 · estratégia: completar o dez
// Narração: "Sete mais três completa o dez. Sobram dois: doze."
slide({
  nome: "1.3 Completar o dez · passo 1",
  entrar(tl, cena) {
    const D = cena.D;
    estrategia(tl, cena, "completar o dez");
    D.azuis = pilha(7, 400, 1330, COR.azul);
    D.amarelos = pilha(5, 680, 1330, COR.amarelo);
    guardar(cena, D.azuis, D.amarelos);
    surgir(tl, D.azuis, "+=0.1", { origem: parte(D.contaP, "a") });
    surgir(tl, D.amarelos, "-=0.2", { origem: parte(D.contaP, "b") });
    legenda(tl, cena, `Temos ${m(AZ("7"))} e ${m(AM("5"))}.`, "-=0.3");
  },
});

slide({
  nome: "1.3 Completar o dez · passo 2",
  entrar(tl, cena) {
    const D = cena.D, am = D.amarelos;
    // os 3 amarelos de cima voam para o topo da torre azul
    [2, 3, 4].forEach((i, j) => mover(tl, am[i], 400, 1330 - (7 + j) * PASSO, j === 0 ? "+=0.1" : "<0.15"));
    const tr = retangulo(400, 1330 - 4.5 * PASSO, LADO + 22, 9 * PASSO + LADO + 22, "tracejado");
    const ch = chave("esq", 744, 1358, 360, "10");
    guardar(cena, tr, ch.todos);
    tl.fromTo(tr, { autoAlpha: 0, scale: 1.15 }, { autoAlpha: 1, scale: 1, duration: 0.5, immediateRender: false }, "+=0.1");
    mostrarChave(tl, ch, "-=0.2");
    legenda(tl, cena, `${m(AZ("7"))} precisa de ${m(AM("3"))} para chegar ao ${m("10")}.`, "-=0.4");
  },
});

slide({
  nome: "1.3 Completar o dez · passo 3",
  entrar(tl, cena) {
    const D = cena.D, am = D.amarelos;
    // os 2 que sobraram descem para o lado da torre de 10
    mover(tl, am[0], 490, 1330, "+=0.1");
    mover(tl, am[1], 490, 1268, "<0.1");
    legenda(tl, cena, m("10 + " + AM("2") + " = " + VD("12")), "-=0.3");
    revelar(tl, cena, "+=0.1");
  },
});

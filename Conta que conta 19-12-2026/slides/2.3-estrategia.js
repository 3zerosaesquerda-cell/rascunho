// Desafio 2 · estratégia: completar a dezena
// Narração: "Complete a dezena: treze mais sete dá vinte, e sobra um."
slide({
  nome: "2.3 Completar a dezena · passo 1",
  entrar(tl, cena) {
    const D = cena.D;
    estrategia(tl, cena, "completar a dezena");
    D.barra1 = barra(260, 1330, COR.azul);
    D.soltos = pilha(3, 340, 1330, COR.azul);
    D.amarelos = pilha(8, 760, 1330, COR.amarelo);
    guardar(cena, D.barra1, D.soltos, D.amarelos);
    surgir(tl, [D.barra1, ...D.soltos], "+=0.1", { origem: parte(D.contaP, "a") });
    surgir(tl, D.amarelos, "-=0.2", { origem: parte(D.contaP, "b") });
    legenda(tl, cena, `${m(AZ("13") + " = " + AZ("10 + 3"))} e temos ${m(AM("8"))} para somar.`, "-=0.3");
  },
});

slide({
  nome: "2.3 Completar a dezena · passo 2",
  entrar(tl, cena) {
    const D = cena.D, am = D.amarelos;
    const tg = D.tag = tag(AM("8") + " = " + AM("7") + " + " + AM("1"), 760, 795);
    guardar(cena, tg);
    pula(tl, tg, "+=0.1");
    // os 7 de cima se separam do 1 (sobem um pouco e ganham contorno laranja)
    am.slice(1).forEach((q) => mover(tl, q, 760, q._y - 30, "<", { duration: 0.5 }));
    tl.to(am.slice(1), { outlineColor: COR.laranja, duration: 0.4, stagger: 0.03 }, "-=0.2");
    legenda(tl, cena, `Quebre o ${m(AM("8"))} em ${m(AM("7") + " + " + AM("1"))}.`, "-=0.3");
  },
});

slide({
  nome: "2.3 Completar a dezena · passo 3",
  entrar(tl, cena) {
    const D = cena.D, am = D.amarelos;
    // os 7 sobem para cima dos 3 azuis: forma uma segunda dezena
    am.slice(1).forEach((q, j) => mover(tl, q, 340, 1330 - (3 + j) * PASSO, j === 0 ? "+=0.1" : "<0.08"));
    tl.to(am.slice(1), { outlineColor: "rgba(255,159,28,0)", duration: 0.3 });
    const cont = retangulo(340, 1330 - 4.5 * PASSO, LADO + 14, 9 * PASSO + LADO + 14, "contorno-barra");
    const ch = chave("baixo", 232, 368, 1370, "20");
    D.chave20 = ch;
    guardar(cena, cont, ch.todos);
    tl.fromTo(cont, { autoAlpha: 0, scaleY: 0 }, { autoAlpha: 1, scaleY: 1, duration: 0.5, ease: "power2.out", immediateRender: false });
    sai(tl, D.tag, "<");
    mostrarChave(tl, ch, "-=0.1");
    legenda(tl, cena, `${m(AZ("3") + " + " + AM("7"))} completa outra dezena.`, "-=0.4");
  },
});

slide({
  nome: "2.3 Completar a dezena · passo 4",
  entrar(tl, cena) {
    const D = cena.D;
    mover(tl, D.amarelos[0], 430, 1330, "+=0.1");
    legenda(tl, cena, m("20 + " + AM("1") + " = " + VD("21")), "-=0.3");
    revelar(tl, cena, "+=0.1");
  },
});

// Desafio 3 · estratégia: dobrar duas vezes
// Narração: "Vezes quatro é dobrar duas vezes: sete, catorze, vinte e oito."
// As 4 fileiras de 7 ficam à esquerda; à direita, a escadinha 7 → 14 → 28.
slide({
  nome: "3.3 Dobrar duas vezes · passo 1",
  entrar(tl, cena) {
    const D = cena.D;
    estrategia(tl, cena, "dobrar duas vezes");
    const xi = 400 - 3 * PASSO;
    D.ys = [820, 882, 964, 1026];
    D.fil = [fileira(7, xi, D.ys[0], COR.azul)];
    D.e7 = tex(AZ("7"), { x: 860, y: 820, tamanho: 76 });
    guardar(cena, D.fil[0], D.e7);
    surgir(tl, D.fil[0], "+=0.1", { origem: parte(D.contaP, "a") });
    entra(tl, D.e7, "-=0.2");
    legenda(tl, cena, m(AZ("7") + " \\times 1 = " + AZ("7")), "-=0.3");
  },
});

slide({
  nome: "3.3 Dobrar duas vezes · passo 2",
  entrar(tl, cena) {
    const D = cena.D, xi = 400 - 3 * PASSO;
    const f = fileira(7, xi, D.ys[1], COR.azul);
    D.fil.push(f);
    const tg = tag("\\times 2", 860, 925, 40), e14 = D.e14 = tex(AZ("14"), { x: 860, y: 1030, tamanho: 76 });
    guardar(cena, f, tg, e14);
    // a fileira se copia e desce
    tl.fromTo(f, { autoAlpha: 1, y: D.ys[0] - D.ys[1] }, { y: 0, duration: 0.7, ease: "power2.out", stagger: 0.03, immediateRender: false }, "+=0.1");
    pula(tl, tg, "-=0.3");
    entra(tl, e14, "-=0.2");
    legenda(tl, cena, "Dobrando: " + m(AZ("7") + " \\times 2 = " + AZ("14")), "-=0.4");
  },
});

slide({
  nome: "3.3 Dobrar duas vezes · passo 3",
  entrar(tl, cena) {
    const D = cena.D, xi = 400 - 3 * PASSO;
    const f3 = fileira(7, xi, D.ys[2], COR.amarelo), f4 = fileira(7, xi, D.ys[3], COR.amarelo);
    const tg = tag("\\times 2", 860, 1135, 40), e28 = D.e28 = tex("28", { x: 860, y: 1240, tamanho: 76 });
    guardar(cena, f3, f4, tg, e28);
    // o bloco de 14 se copia (em amarelo) e desce
    const t = novoRotulo(tl, "+=0.1");
    tl.fromTo([...f3, ...f4], { autoAlpha: 1, y: D.ys[0] - D.ys[2], backgroundColor: COR.azul },
      { y: 0, backgroundColor: COR.amarelo, duration: 0.8, ease: "power2.out", stagger: 0.02, immediateRender: false }, t);
    pula(tl, tg, "-=0.3");
    entra(tl, e28, "-=0.2");
    legenda(tl, cena, "Dobrando de novo: " + m(AZ("14") + " \\times 2 = 28"), "-=0.4");
  },
});

slide({
  nome: "3.3 Dobrar duas vezes · passo 4",
  entrar(tl, cena) {
    const D = cena.D;
    const ch = chave("baixo", 400 - 3 * PASSO - 28, 400 + 3 * PASSO + 28, 1070, "28", { cor: COR.verde });
    guardar(cena, ch.todos);
    mostrarChave(tl, ch, "+=0.1");
    tl.to(D.e28, { color: COR.verde, duration: 0.4 }, "<");
    pisca(tl, D.e28, "<0.3", { cor: COR.verde });
    legenda(tl, cena, `${m("\\times 4")} é dobrar duas vezes: ${m(AZ("7") + " \\to " + AZ("14") + " \\to " + VD("28"))}`, "-=0.6");
    revelar(tl, cena, "+=0.1");
  },
});

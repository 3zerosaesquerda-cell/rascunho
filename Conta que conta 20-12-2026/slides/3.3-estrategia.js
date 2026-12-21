// Desafio 3 · estratégia: 12 = 4 × 3
// Narração: "Doze é quatro vezes três. Vinte e cinco vezes quatro dá cem, vezes três dá trezentos."
// Retângulo 25 × 12 com grade fina (células de 32 px: 800 × 384).
slide({
  nome: "3.3 12 = 4 × 3 · passo 1",
  entrar(tl, cena) {
    const D = cena.D;
    estrategia(tl, cena, `${m("12 = 4 \\times 3")}`);
    D.ret = retangulo(540, 1020, 800, 384, "ret-grade");
    D.r25 = tex(AZ("25"), { x: 540, y: 790, tamanho: 50 });
    D.r12 = tex(AM("12"), { x: 92, y: 1020, tamanho: 50 });
    guardar(cena, D.ret, D.r25, D.r12);
    tl.fromTo(D.ret, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)", immediateRender: false }, "+=0.1");
    entra(tl, [D.r25, D.r12], "-=0.2");
    legenda(tl, cena, `Um retângulo de ${m(AZ("25"))} por ${m(AM("12"))}.`, "-=0.3");
  },
});

slide({
  nome: "3.3 12 = 4 × 3 · passo 2",
  entrar(tl, cena) {
    const D = cena.D;
    const cores = ["rgba(77,163,255,0.5)", "rgba(255,194,58,0.5)", "rgba(167,139,250,0.55)"];
    D.ys = [892, 1020, 1148];
    D.faixas = D.ys.map((y, i) => retangulo(540, y, 794, 128, "faixa", { backgroundColor: cores[i] }));
    const linhas = [956, 1084].map((y) => retangulo(540, y, 800, 6, "linha-faixa"));
    guardar(cena, D.faixas, linhas);
    tl.fromTo(linhas, { autoAlpha: 1, scaleX: 0 }, { scaleX: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", immediateRender: false }, "+=0.1");
    tl.fromTo(D.faixas, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.2, immediateRender: false }, "-=0.3");
    legenda(tl, cena, `Divida o ${m(AM("12"))} em 3 faixas de ${m("4")}.`, "-=0.3");
  },
});

slide({
  nome: "3.3 12 = 4 × 3 · passo 3",
  entrar(tl, cena) {
    const D = cena.D;
    D.rot = D.ys.map((y) => tex("25 \\times 4 = " + k("v", "100"), { y, tamanho: 58, classe: "rotulo-faixa" }));
    guardar(cena, D.rot);
    entra(tl, D.rot, "+=0.1", { stagger: 0.25 });
    legenda(tl, cena, `4 moedas de ${m("25")} dão ${m("100")}.`, "-=0.3");
  },
});

slide({
  nome: "3.3 12 = 4 × 3 · passo 4",
  entrar(tl, cena) {
    const D = cena.D;
    const ch = chave("baixo", 140, 940, 1228);
    const F = tex(k("a", "100") + " + " + k("b", "100") + " + " + k("c", "100") + " = " + k("r", VD("300")), { y: 1345, tamanho: 72 });
    guardar(cena, ch.todos, F);
    mostrarChave(tl, ch, "+=0.1");
    const t = novoRotulo(tl, "-=0.1");
    tl.set(parte(F, "r"), { autoAlpha: 0 }, t);
    ["a", "b", "c"].forEach((n, i) => voar(tl, parte(D.rot[i], "v"), parte(F, n), { pos: `${t}+=${i * 0.15}`, dur: 0.9 }));
    tl.to(F, { autoAlpha: 1, duration: 0.4 }, `${t}+=0.5`);
    pula(tl, parte(F, "r"), `${t}+=1.4`, { ease: "back.out(3)" });
    legenda(tl, cena, m(AZ("25") + " \\times " + AM("12") + " = " + VD("300")), "-=0.2");
    revelar(tl, cena, "+=0.1");
  },
});

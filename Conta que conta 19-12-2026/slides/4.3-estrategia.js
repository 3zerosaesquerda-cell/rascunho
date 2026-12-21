// Desafio 4 · estratégia: cortar o zero
// Narração: "Corte o zero, divida vinte e quatro por seis, e devolva o zero."
slide({
  nome: "4.3 Cortar o zero · passo 1",
  entrar(tl, cena) {
    const D = cena.D;
    estrategia(tl, cena, "cortar o zero");
    // o zero do 240 é riscado e a conta vira 24 ÷ 6
    const zero = parte(D.contaP, "a0");
    const x = D.xis = xisSobre(zero);
    const tg = D.tag = tag("\\div 10", 900, YC.contaP, 42);
    const c24 = D.c24 = tex(k("a24", AZ("24")) + k("op", "\\div") + k("b", AM("6")) + k("ig", "=") + k("q", "{?}"), { y: YC.contaP, tamanho: 90 });
    guardar(cena, x, tg, c24);
    desenharXis(tl, x, "+=0.2");
    tl.to(zero.querySelector("[style*=color]") || zero, { color: COR.vermelho, duration: 0.3 }, "<");
    pula(tl, tg, "+=0.1");
    transformar(tl, D.contaP, c24, { pos: "+=0.4", dur: 0.9 });
    some(tl, x, "<");
    legenda(tl, cena, `${m(AZ("240"))} = ${m(AZ("24"))} barras de ${m("10")}.`, "-=0.4");
  },
});

slide({
  nome: "4.3 Cortar o zero · passo 2",
  entrar(tl, cena) {
    const D = cena.D;
    // 24 barrinhas roxas (grade 4 × 6) e 6 pratos (3 colunas, 2 linhas)
    D.barras = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) D.barras.push(barrinha(540 + (c - 1.5) * 170, 770 + r * 36));
    D.pratos = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) D.pratos.push(retangulo(240 + c * 300, 1110 + r * 215, 200, 200, "prato"));
    guardar(cena, D.barras, D.pratos);
    surgir(tl, D.barras, "+=0.1", { origem: parte(D.c24, "a24"), stagger: 0.03 });
    surgir(tl, D.pratos, "-=0.2", { origem: parte(D.c24, "b"), stagger: 0.08 });
    legenda(tl, cena, `Repartir ${m(AZ("24"))} barras em ${m(AM("6"))} pratos.`, "-=0.3");
  },
});

slide({
  nome: "4.3 Cortar o zero · passo 3",
  entrar(tl, cena) {
    const D = cena.D;
    // em rodízio: uma barra para cada prato, até cada um ter 4
    const t = novoRotulo(tl, "+=0.1");
    D.barras.forEach((b, i) => {
      const p = D.pratos[i % 6], vaga = Math.floor(i / 6);
      mover(tl, b, p._x, p._y - 45 + vaga * 30, tl.labels[t] + i * 0.12, { duration: 0.6 });
    });
    legenda(tl, cena, `Cada prato fica com ${m("4")} barras.`, "-=0.3");
  },
});

slide({
  nome: "4.3 Cortar o zero · passo 4",
  entrar(tl, cena) {
    const D = cena.D, p = D.pratos[3];
    const mold = retangulo(p._x, p._y, 236, 236, "moldura");
    const txt = caixa(`4 barras de 10 = ${m(VD("40"))}`, { x: 250, y: 1468, tamanho: 38 });
    // a conta volta para 240 ÷ 6 = 40 (devolve o zero)
    const cF = tex(k("a24", AZ("24")) + k("a0", AZ("0")) + k("op", "\\div") + k("b", AM("6")) + k("ig", "=") + k("r", VD("40")), { y: YC.contaP, tamanho: 90 });
    guardar(cena, mold, txt, cF);
    pula(tl, mold, "+=0.1", { ease: "back.out(1.8)" });
    entra(tl, txt, "-=0.2");
    legenda(tl, cena, `${m("24 \\div 6 = 4")}, então ${m(AZ("240") + " \\div " + AM("6") + " = " + VD("40"))}.`, "-=0.3");
    transformar(tl, D.c24, cF, { pos: "+=0.2", dur: 0.8, manter: ["a0", "r"] });
    sai(tl, D.tag, "<");
    pula(tl, parte(cF, "a0"), "-=0.2", { ease: "back.out(3)" });
    pula(tl, parte(cF, "r"), "-=0.3", { ease: "back.out(3)" });
  },
});

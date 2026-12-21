// Slide 0.1: Todas as contas, sem resposta
// Narração: "Pensa aí, que eu já venho conferir se tá tudo certinho!"
// Ao avançar, a lista encolhe e vai para o alto, à esquerda (embaixo do chip);
// em cada resposta (x.2) o resultado voa para a linha dela.
slide({
  nome: "0.1 Pensa aí",
  entrar(tl, cena) {
    if (cena.tela && cena.tela.length) sai(tl, cena.tela);
    cena.tela = [];

    const titulo = caixa("Pensa aí!", { y: 270, tamanho: 110, classe: "titulo" });
    const sub = caixa("que eu já venho conferir", { y: 400, tamanho: 50, cor: COR.suave });
    const grandes = linhasLista(() => k("q", "{?}"), { y0: 560, passo: 140, tamanho: 76 });

    // a lista pequena (embaixo do chip "DESAFIO n DE total") (com e sem resposta), alinhada pelo "="
    const resp = linhasLista((i) => k("r", VD(DESAFIOS[i][3])), { y0: 170, passo: 38, tamanho: 27, xEsq: 66, calmo: true });
    const peq = linhasLista(() => k("q", "{?}"), { y0: 170, passo: 38, tamanho: 27, ref: resp, calmo: true });
    cena.lista = { grandes, peq, resp, titulo, sub };

    entra(tl, titulo, "+=0.3", { ease: "back.out(2)" });
    entra(tl, sub, "-=0.3");
    entra(tl, grandes, "-=0.1", { stagger: 0.15 });
  },

  // a lista encolhe e vai para baixo do chip, à esquerda
  sair(tl, cena) {
    const L = cena.lista;
    sai(tl, [L.titulo, L.sub]);
    L.grandes.forEach((g, i) => trocar(tl, g, L.peq[i], { pos: i === 0 ? "<" : "<0.06", dur: 1 }));
  },
});

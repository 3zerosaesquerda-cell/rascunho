// Tela final (1:04 a 1:07)
slide({
  nome: "Final",
  entrar(tl, cena) {
    const t0 = tl.duration();
    const pronto = caixa("PRONTO", { y: 860, tamanho: 175, classe: "titulo", cor: COR.verde });
    const texto = caixa("tá liberado", { y: 1060, tamanho: 100 });
    mostrar(tl, cena, [pronto, texto], t0 + 0.02);
    segurar(tl, t0 + 3);
  },
});

// Slide final: Encerramento
// Narração: "Quantas você acertou? Comenta!"
slide({
  nome: "4 Encerramento",
  entrar(tl, cena) {
    sai(tl, cena.tela);
    cena.tela = [];
    const fundo = fundoSimbolos();
    const titulo = caixa("Quantas você<br>acertou?", { y: 860, tamanho: 110, classe: "titulo centro" });
    const cta = caixa("Comenta!", { y: 1140, tamanho: 70, classe: "cta" });
    tl.to(fundo, { autoAlpha: 1, duration: 0.8 }, "+=0.2");
    entra(tl, titulo, "<0.2", { duration: 0.8 });
    pula(tl, cta, "-=0.1", { ease: "back.out(3)" });
    tl.to(cta, { scale: 1.08, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" });
  },
});

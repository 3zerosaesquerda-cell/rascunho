// Encerramento (1:04 a 1:07)
// Fala: "Quantas você acertou? Comenta!"
slide({
  nome: "Encerramento",
  entrar(tl, cena) {
    const t0 = tl.duration();
    const texto = caixa("Quantas você<br>acertou?", { y: 820, tamanho: 110, classe: "titulo centro" });
    const cta = caixa("Comenta!", { y: 1110, tamanho: 76, classe: "cta" });
    mostrar(tl, cena, [texto, cta], t0 + 0.02);
    segurar(tl, t0 + 3);
  },
});

// Abertura (0:00 a 0:05)
// Fala: "Eu não vou deixar seu cérebro derreter aí! Eu mostro uma conta,
//        o relógio passa, e eu já dou a resposta."
slide({
  nome: "Abertura",
  entrar(tl, cena) {
    const titulo = caixa("CONTA<br>QUE CONTA", { y: 360, tamanho: 140, classe: "titulo centro" });
    const texto = caixa("Seu cérebro não vai derreter", { y: 600, tamanho: 62, cor: COR.suave });
    const relogio = criarRelogio(540, 1130);
    mostrar(tl, cena, [titulo, texto, relogio], 0);
    girarRelogio(tl, relogio, 0.2, 4.6);
    segurar(tl, 5);
  },
});

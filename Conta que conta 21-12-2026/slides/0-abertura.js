// Abertura (0:00 a 0:05): só o GIF, em tela cheia, sem texto
// Fala: "Eu não vou deixar seu cérebro derreter aí! Eu mostro uma conta,
//        o relógio passa, e eu já dou a resposta."
// Para trocar o GIF, substitua o arquivo abertura.gif na pasta deste vídeo.
slide({
  nome: "Abertura",
  entrar(tl, cena) {
    const gif = caixa('<img src="abertura.gif" alt="">', { classe: "gif-abertura" });
    mostrar(tl, cena, [gif], 0);
    segurar(tl, 5);
  },
});

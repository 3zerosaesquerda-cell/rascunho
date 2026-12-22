// Conta 3: 38 + 27 (0:16 a 0:27)
// Fala: "Trinta e oito mais vinte e sete." -> relógio 7,5 s -> "Sessenta e cinco!"
slide({
  nome: "Conta 3: 38 + 27",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 3);   // os números e os tempos ficam em CONTAS, no js/blocos.js
  },
});

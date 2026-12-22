// Conta 1: 8 + 7 (0:05 a 0:09)
// Fala: "Oito mais sete." -> relógio 2,3 s -> "Quinze!"
slide({
  nome: "Conta 1: 8 + 7",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 1);   // os números e os tempos ficam em CONTAS, no js/blocos.js
  },
});

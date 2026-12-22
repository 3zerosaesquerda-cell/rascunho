// Conta 2: 17 + 9 (0:09 a 0:16)
// Fala: "Dezessete mais nove." -> relógio 3,8 s -> "Vinte e seis!"
slide({
  nome: "Conta 2: 17 + 9",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 2);   // os números e os tempos ficam em CONTAS, no js/blocos.js
  },
});

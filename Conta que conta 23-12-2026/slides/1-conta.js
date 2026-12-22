// Conta 1: 15 − 7 (3 a 8 s)
// Texto "Aquecimento". Relógio 2 s. A dezena se quebra, ficam 15 unidades e saem 7. Resposta: 8 (plim).
slide({
  nome: "Conta 1: 15 − 7",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 1);   // os números, os passos e os tempos ficam em CONTAS, no js/subtracao.js
  },
});

// Conta 4: 134 − 68 (22 a 31 s)
// Relógio 4 s. Uma dezena se quebra (14 unidades), saem 8. Depois a centena se abre (12 dezenas), saem 6. Resposta: 66.
slide({
  nome: "Conta 4: 134 − 68",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 4);   // os números, os passos e os tempos ficam em CONTAS, no js/subtracao.js
  },
});

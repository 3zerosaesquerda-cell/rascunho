// Conta 5: 503 − 278 (31 a 45 s)
// FINAL BOSS. 31-36 relógio de 5 s; 36-39 "Não tem dezena! E agora?"; 39-42 centena vira 10 dezenas e dezena vira 10 unidades; 42-45 saem 2 centenas, 7 dezenas e 8 unidades. Resposta: 225.
slide({
  nome: "Conta 5: 503 − 278",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 5);   // os números, os passos e os tempos ficam em CONTAS, no js/subtracao.js
  },
});

// Desafio 4 · pergunta
// Narração: "Duzentos e quarenta dividido por seis. Consegue?"
// (grave, congele o tempo para a pausa de pensar e só depois avance)
slide({
  nome: "4.1 Pergunta: 240 ÷ 6",
  entrar(tl, cena) {
    pergunta(tl, cena, { n: 4, a: "240", op: "\\div", b: "6", res: "40", aTex: k("a24", AZ("24")) + k("a0", AZ("0")) });
  },
});

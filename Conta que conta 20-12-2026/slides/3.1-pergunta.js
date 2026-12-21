// Desafio 3 · pergunta
// Narração: "Última! Vinte e cinco vezes doze. Quem acerta?"
// (grave, congele o tempo para a pausa de pensar e só depois avance)
slide({
  nome: "3.1 Pergunta: 25 × 12",
  entrar(tl, cena) {
    pergunta(tl, cena, { n: 3, a: "25", op: "\\times", b: "12", res: "300", tamanho: 135, mestre: true });
  },
});

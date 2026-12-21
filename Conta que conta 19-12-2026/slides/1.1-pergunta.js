// Desafio 1 · pergunta
// Narração: "Use a cabeça! Quanto é sete mais cinco?"
// (grave, congele o tempo para a pausa de pensar e só depois avance)
slide({
  nome: "1.1 Pergunta: 7 + 5",
  entrar(tl, cena) {
    pergunta(tl, cena, { n: 1, a: "7", op: "+", b: "5", res: "12" });
  },
});

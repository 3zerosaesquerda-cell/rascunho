// Desafio 2 · pergunta
// Narração: "Treze mais oito. Pensou?"
// (grave, congele o tempo para a pausa de pensar e só depois avance)
slide({
  nome: "2.1 Pergunta: 13 + 8",
  entrar(tl, cena) {
    pergunta(tl, cena, { n: 2, a: "13", op: "+", b: "8", res: "21" });
  },
});

// Desafio 1 · pergunta
// Narração: "Quarenta e oito mais trinta e sete. Pensa rápido!"
// (grave, congele o tempo para a pausa de pensar e só depois avance)
slide({
  nome: "1.1 Pergunta: 48 + 37",
  entrar(tl, cena) {
    pergunta(tl, cena, { n: 1, a: "48", op: "+", b: "37", res: "85" });
  },
});

// Conta 4: 76 + 58 (0:27 a 0:42)
// Fala: "Setenta e seis mais cinquenta e oito." -> relógio 10,5 s -> "Cento e trinta e quatro."
slide({
  nome: "Conta 4: 76 + 58",
  entrar(tl, cena) {
    contaDaLista(tl, cena, 4);   // os números e os tempos ficam em CONTAS, no js/relogio.js
  },
});

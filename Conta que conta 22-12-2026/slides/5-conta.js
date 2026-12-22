// Conta 5: 156 + 278 (0:42 a 1:04)
// Fala: "Agora é pra valer: cento e cinquenta e seis mais duzentos e setenta e oito." -> relógio 16,5 s -> "Quatrocentos e trinta e quatro!"
slide({
  nome: "Conta 5: 156 + 278",
  entrar(tl, cena) {
    contaComBlocos(tl, cena, 5);   // os números e os tempos ficam em CONTAS, no js/blocos.js
  },
});

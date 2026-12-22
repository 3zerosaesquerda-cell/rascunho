// Abertura (0:00 a 0:05): cubinhos dourados caem e formam a palavra "SOMA";
// embaixo aparecem as cinco contas com "?". Na conta 1 a lista vai para o canto de cima à esquerda.
// Fala: "Para um minutinho! Relaxa que eu não vou deixar seu cérebro derreter. Bora somar!"
const LETRAS_SOMA = {
  S: [" ####", "#    ", "#    ", " ### ", "    #", "    #", "#### "],
  O: [" ### ", "#   #", "#   #", "#   #", "#   #", "#   #", " ### "],
  M: ["#   #", "## ##", "# # #", "# # #", "#   #", "#   #", "#   #"],
  A: [" ### ", "#   #", "#   #", "#####", "#   #", "#   #", "#   #"],
};

slide({
  nome: "Abertura",
  entrar(tl, cena) {
    const q = medidas(32), colunas = 4 * 5 + 3;
    const x0 = 540 - (colunas * q.P) / 2, y0 = 560 - (7 * q.P) / 2;
    const cubos = [];
    [..."SOMA"].forEach((letra, l) => LETRAS_SOMA[letra].forEach((linha, lin) => [...linha].forEach((ch, col) => {
      if (ch !== "#") return;
      const e = cubo(COR.amarelo, q);
      const x = x0 + (l * 6 + col) * q.P, y = y0 + lin * q.P;
      gsap.set(e, { x, y });
      // as linhas de baixo caem primeiro, como se a palavra fosse empilhada
      const t = 0.1 + (6 - lin) * 0.17 + Math.random() * 0.45;
      tl.set(e, { autoAlpha: 1 }, t)
        .fromTo(e, { y: -80 - Math.random() * 400 }, { y, duration: 0.95, ease: "bounce.out", immediateRender: false }, t);
      cubos.push({ e, col: l * 6 + col });
    })));
    cena.tela = cubos.map((c) => c.e);
    // um brilho passa pela palavra, da esquerda para a direita
    cubos.forEach(({ e, col }) =>
      tl.to(e, { scale: 1.25, duration: 0.18, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3.0 + col * 0.03));
    // as contas que vêm por aí, com "?"
    cena.lista = criarListas({ y0: 830, passo: 120, tamanho: 76 });
    entra(tl, cena.lista.grandes, 2.4, { stagger: 0.15 });
    segurar(tl, 5);
  },
});

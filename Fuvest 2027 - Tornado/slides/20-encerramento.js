// Slide 17 do roteiro: Encerramento
// Narração: "Resposta da letra a: o ponto 6, menos 3 não pertence à reta
//            y = -1/3 x, formada pelos pontos A e B."
slide({
  nome: "Encerramento",

  entrar(tl, cena) {
    // Fica só o resumo: plano, reta e o ponto fora dela
    sai(tl, [cena.neq, cena.nao, cena.perguntaA2]);
    tl.to(cena.gapA, { op: 0, duration: 0.4 }, "<");

    // O zoom volta para a reta inteira (o X acompanha o ponto)
    const antes = Plano.tela(cena.vistaZoomA, 6, -3), depois = Plano.tela(VISTA.reta, 6, -3);
    tl.to(cena.plano.e, { ...VISTA.reta, duration: 1.2, ease: "power2.inOut" }, "<0.2")
      .to(cena.xis, { x: depois.x - antes.x, y: depois.y - antes.y, duration: 1.2, ease: "power2.inOut" }, "<");

    // Resposta completa, embaixo do gráfico
    const balao = cena.balao = caixa(
      `<b style="color:inherit">Resposta:</b> o ponto ${m("(6,\\,-3)")} <b>não</b> pertence à reta ${m("y = -\\tfrac{1}{3}x")}, formada pelos pontos A e B.`,
      { y: 1700, tamanho: 50, classe: "balao cima", largura: 920 });
    balao.style.textAlign = "center";
    pula(tl, balao);
  },
});

// Slide 6: Precisamos de m e n
// Narração: "Precisamos então descobrir por onde anda esse tornado:
//            quem são o m e o n dessa reta. E nós temos dois pontos dela, A e B."
slide({
  nome: "Precisamos de m e n",

  entrar(tl, cena) {
    const p = cena.plano, V = cena.V;

    // Desenho parado a partir daqui: o plano encolhe para o canto.
    // A reta de exemplo e o (6, −3) somem (o ponto fica guardado no lugar certo para o slide 17).
    // Tudo começa junto (rótulo t0): o gráfico encolhe enquanto o texto vai para o lado dele
    const t0 = novoRotulo(tl);
    tl.to(cena.retaAB, { op: 0, duration: 0.4 }, t0);
    tl.to(V, { s: 0, rot: 0, duration: 0.3 }, t0);
    tl.set(V, { x: 6, y: -3 }, `${t0}+=0.35`);
    tl.to(p.e, { ...VISTA.canto, duration: 1.2, ease: "power2.inOut" }, t0);

    // O enunciado da letra a) vai para o espaço ao lado do gráfico (fica até o slide 16)
    const lado = cena.enunciadoA = caixa(
      `<b>a)</b> Segundo a trajetória linear do tornado, o ponto
       <span style="color:${COR.limao}">${m("(6,\\,-3)")}</span> seria atingido?`,
      { x: 745, y: 255, largura: 580, tamanho: 40, classe: "enunciado" });
    trocar(tl, cena.perguntaA, lado, { pos: t0, dur: 1.2 });

    // A etiqueta e a equação da reta sobem para o meio da tela
    const eq = cena.eqRetaGeral, et = cena.etiquetaReta;
    tl.to(eq, { y: 850 - 1735, duration: 1.2, ease: "power2.inOut" }, t0);
    tl.to(et, { y: 715 - 1585, duration: 1.2, ease: "power2.inOut" }, t0);

    // O m e o n piscam: são eles que faltam
    pisca(tl, parte(eq, "m"), "+=0.2", { cor: COR.violeta, escala: 1.5 });
    pisca(tl, parte(eq, "n"), "<0.25", { cor: COR.azul, escala: 1.5 });

    const texto = cena.textoMN = caixa(
      `Precisamos descobrir o ${m(pintar(COR.violeta, "m"))} e o ${m(pintar(COR.azul, "n"))} dessa reta.
       E temos dois pontos dela: ${m(pintar(COR.rosa, "A"))} e ${m(pintar(COR.ciano, "B"))}.`,
      { y: 1110, largura: 900, tamanho: 50, classe: "quiz-texto" });
    entra(tl, texto, "+=0.1");

    // A e B piscam no gráfico do canto
    tl.to([cena.A, cena.B], { s: 1.8, duration: 0.25, yoyo: true, repeat: 3, ease: "power1.inOut" }, "+=0.1");
  },
});

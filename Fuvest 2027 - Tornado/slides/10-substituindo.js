// Slide 7 do roteiro: Substituindo A e B
// Narração: "Substituímos os pontos A e B do enunciado."
slide({
  nome: "Substituindo A e B",

  entrar(tl, cena) {
    // Cada ponto tem a sua cor, a mesma dos pontos no plano: A rosa e B ciano
    const corA = (s) => pintar(COR.rosa, s);
    const corB = (s) => pintar(COR.ciano, s);

    // Saem o post-it, a fórmula do ioiô, a legenda e o quadriculado
    sai(tl, [cena.postit, cena.eqIoio, cena.legendaM]);
    tl.to(cena.gradeM.svg, { autoAlpha: 0, duration: 0.5 }, "<");

    // 1) Primeiro a fórmula do m sobe e ocupa o seu lugar...
    const yM = 1000, subida = yM - 1170;
    tl.to(cena.eqM, { y: subida, duration: 1, ease: "power2.inOut" });

    // Os pontos saem do gráfico do canto: cada um pulsa e o seu rótulo voa até aqui
    const pts = cena.pontosAB = tex(
      String.raw`${k("pA", corA(String.raw`A(${k("ax", "-3")},\,${k("ay", "1")})`))} \qquad ${k("pB", corB(String.raw`B(${k("bx", "3")},\,${k("by", "-1")})`))}`,
      { y: 610, tamanho: 64 });
    const canto = { ...VISTA.inicial, ...VISTA.canto };
    const tp = novoRotulo(tl, "+=0.1");
    tl.set(pts, { autoAlpha: 1 }, tp);
    [["pA", cena.A, [-3, 1]], ["pB", cena.B, [3, -1]]].forEach(([nome, ponto, [x, y]], i) => {
      const alvo = parte(pts, nome), c = clonar(alvo), o = Plano.tela(canto, x, y);
      const t = `${tp}+=${i * 0.35}`;
      tl.set(alvo, { autoAlpha: 0 }, tp)
        .to(ponto, { s: 2, duration: 0.2, yoyo: true, repeat: 1 }, t)
        .set(c, { autoAlpha: 1 }, `${t}+=0.15`)
        .fromTo(c, posicao(c, { cx: o.x, cy: o.y, height: 12 }),
          { ...posicao(c, rect(alvo)), duration: 0.9, ease: "power2.out", immediateRender: false }, `${t}+=0.15`)
        .set(alvo, { autoAlpha: 1 }, `${t}+=1.05`)
        .set(c, { autoAlpha: 0 }, `${t}+=1.05`);
    });

    // Ponto A: x₁ vira -3 e y₁ vira 1
    // 2) ...só depois os valores são substituídos
    const eqA = tex(cena.fracM("y_2", corA("1"), "x_2", corA("(-3)")), { y: yM, tamanho: 80 });
    pisca(tl, [parte(pts, "ax"), parte(pts, "ay")], "+=0.2", { cor: COR.rosa });
    gsap.set(cena.eqM, { y: subida });          // (mede a fórmula já no lugar novo)
    substituirPorCima(tl, cena.eqM, eqA, [[parte(pts, "ay"), "y1"], [parte(pts, "ax"), "x1"]]);
    gsap.set(cena.eqM, { y: 0 });

    // Ponto B: x₂ vira 3 e y₂ vira -1
    const eqB = cena.eqSub = tex(cena.fracM(corB("-1"), corA("1"), corB("3"), corA("(-3)")), { y: yM, tamanho: 80 });
    pisca(tl, [parte(pts, "bx"), parte(pts, "by")], "+=0.4", { cor: COR.ciano });
    substituirPorCima(tl, eqA, eqB, [[parte(pts, "by"), "y2"], [parte(pts, "bx"), "x2"]], { pos: "+=0.2" });
  },
});

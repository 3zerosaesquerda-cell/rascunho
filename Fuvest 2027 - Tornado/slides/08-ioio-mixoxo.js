// Slide 7: Fórmula do ioiô mixoxô
// Narração: "Com dois pontos, usamos a famosa fórmula do ioiô mixoxô!"
slide({
  nome: "Fórmula do ioiô mixoxô",

  entrar(tl, cena) {
    // Sai o texto do slide anterior
    sai(tl, cena.textoMN);

    // A etiqueta "ioiô mixoxô" chega grande embaixo, girando, e dá uma balançadinha
    const post = cena.postit = caixa("ioiô mixoxô", { y: 1300, tamanho: 100, classe: "postit postit-pronto" });
    tl.fromTo(post, { autoAlpha: 0, scale: 0.4, rotation: -25, y: 160 },
      { autoAlpha: 1, scale: 1, rotation: 4, y: 0, duration: 0.7, ease: "back.out(1.8)", immediateRender: false });
    tl.to(post, { keyframes: { rotation: [4, -5, 3, -2, 0] }, duration: 0.8, ease: "sine.inOut" });

    // A equação da reta  y = mx + n  vira a fórmula do ioiô  (y - y₀) = m(x - x₀)
    const eq = cena.eqIoio = tex(
      String.raw`(${k("y", "y")} - y_0) ${k("ig", "{}={}")} ${k("m", pintar(COR.violeta, "m"))}(${k("x", "x")} - x_0)`,
      { y: 850, tamanho: 80 });
    gsap.set(cena.eqRetaGeral, { y: 850 - 1735 });          // (mede onde ela está agora)
    const t = transformar(tl, cena.eqRetaGeral, eq, { dur: 1.2 });
    gsap.set(cena.eqRetaGeral, { y: 0 });

    // ...e o "ioiô mixoxô" vira um post-it no lugar da etiqueta "equação da reta"
    sai(tl, cena.etiquetaReta, t);
    tl.to(post, {
      rotation: -6,
      scale: 0.55,
      x: 240,
      y: 715 - 1300,
      duration: 0.9,
      ease: "power3.inOut",
    }, `${t}+=0.2`);
  },
});

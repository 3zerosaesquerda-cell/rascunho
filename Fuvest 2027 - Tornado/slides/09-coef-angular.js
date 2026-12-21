// Slide 6 do roteiro: Coeficiente angular
// Narração: "Com ela achamos o coeficiente angular, o nosso m."
slide({
  nome: "Coeficiente angular",

  entrar(tl, cena) {
    // Monta  m = (y2 - y1) / (x2 - x1)  com qualquer valor em cada lugar.
    // Os slides seguintes usam isso para substituir os valores. O m fica violeta.
    cena.fracM = (y2, y1, x2, x1) => String.raw`
      ${k("m", pintar(COR.violeta, "m"))} ${k("ig", "{}={}")}
      \dfrac{${k("y2", y2)} ${k("mn", "{}-{}")} ${k("y1", y1)}}
            {${k("x2", x2)} ${k("md", "{}-{}")} ${k("x1", x1)}}`;

    const eq1 = cena.eqIoio;
    const m1 = parte(eq1, "m");

    // O m pisca e fica violeta (o post-it do ioiô mixoxô continua na tela)...
    pisca(tl, m1, undefined, { escala: 1.6 });
    tl.to(m1, { color: COR.violeta, duration: 0.2 });

    // ...e a fórmula duplica: a cópia desce para a linha de baixo e vira m = (y₂ - y₁)/(x₂ - x₁).
    // (o m é pintado de violeta só enquanto a cópia que voa é criada, para ela já sair violeta)
    const eq2 = cena.eqM = tex(cena.fracM("y_2", "y_1", "x_2", "x_1"), { y: 1170, tamanho: 80 });
    m1.style.color = COR.violeta;
    transformar(tl, eq1, eq2, { dur: 1.2, copiar: true });
    m1.style.color = "";

    // Legenda em cima da fórmula de baixo
    const legenda = cena.legendaM = caixa(`${m(pintar(COR.violeta, "m"))} é o coeficiente angular`,
      { y: 1010, tamanho: 52 });
    entra(tl, legenda);

    // Todas as contas sobem um pouco, abrindo espaço embaixo...
    cena.subidaM = -120;
    tl.to([eq1, cena.postit, legenda, eq2], { y: `+=${cena.subidaM}`, duration: 0.9, ease: "power2.inOut" }, "+=0.3");

    // ...para um quadriculado onde uma reta passeia mudando a inclinação (o m)
    const g = cena.gradeM = new Plano({ x: 140, y: 1225, w: 800, h: 560, xmin: -8, xmax: 8, ymin: -5.6, ymax: 5.6, grade: 1, abre: 0 });
    gsap.set(g.svg, { autoAlpha: 0 });
    tl.to(g.svg, { autoAlpha: 1, duration: 0.6 }, "-=0.3");
    const r = g.reta(0.5, 0, { cor: COR.violeta });
    tl.to(r, { prog: 1, duration: 1, ease: "power1.inOut" });
    tl.to(r, {
      keyframes: [
        { m: 2,    n: 1,    duration: 1.2 },
        { m: -1,   n: -1.5, duration: 1.4 },
        { m: -0.3, n: 2,    duration: 1.2 },
        { m: 1.2,  n: -2,   duration: 1.3 },
        { m: -2.2, n: 0.5,  duration: 1.3 },
      ],
      ease: "sine.inOut",
    });
  },
});

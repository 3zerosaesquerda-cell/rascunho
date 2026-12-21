// Letra b, slide B1.1: Equação da circunferência
// Narração: "Primeiro, a equação da circunferência do radar.
//            A fórmula geral é x menos x zero ao quadrado, mais y menos y zero ao quadrado, igual a r ao quadrado."
slide({
  nome: "b) Equação da circunferência",

  entrar(tl, cena) {
    const p = cena.plano;

    // Zoom na figura, centrado no radar (grande no centro: o raio ainda vai piscar no próximo slide)
    const vista = cena.vistaCirc = { x: 60, y: 520, w: 960, h: 960, xmin: -170, xmax: 370, ymin: -220, ymax: 320 };
    tl.to(p.e, { ...vista, duration: 1.4, ease: "power2.inOut" });
    tl.to([cena.pEntra, cena.pSai], { s: 0, rot: 0, duration: 0.3 }, "<");
    tl.to(cena.reta, { op: 0.25, duration: 0.5 }, "<");

    // Embaixo: a etiqueta "equação da circunferência" e a fórmula geral
    cena.yEqCirc = 1720;   // altura da fórmula (usada também no slide seguinte)
    const leg = cena.legCircGeral = etiqueta("equação da circunferência", { y: 1530, tamanho: 40 });
    const eq = cena.eqCircGeral = tex(
      String.raw`(${k("x", "x")} - ${k("x0", "x_0")})^2 ${k("mais", "{}+{}")} (${k("y", "y")} - ${k("y0", "y_0")})^2 ${k("ig", "{}={}")} ${k("r", "r")}^2`,
      { y: cena.yEqCirc, tamanho: 66 });
    pula(tl, leg, "-=0.3");
    entra(tl, eq, "-=0.2");
  },
});

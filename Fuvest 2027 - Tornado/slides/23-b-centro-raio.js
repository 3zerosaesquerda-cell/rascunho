// Letra b, slide B1.2: Substituindo o centro e o raio
// Narração: "O centro é C, 100 e 50: o x zero é 100 e o y zero é 50.
//            E o raio é 250. Essa é a equação da circunferência do radar."
slide({
  nome: "b) Centro e raio na equação",

  entrar(tl, cena) {
    const p = cena.plano, vista = cena.vistaCirc;
    const vermelho = COR.vermelho, azul = COR.azul;
    const esc = vista.w / 960;   // os rótulos acompanham o tamanho do desenho

    // Como no slide 13 (ponto A): o rótulo do C cresce e vira um texto grande,
    // quase do tamanho da fórmula, de onde os valores são copiados
    const pc = Plano.tela(vista, 100, 50);
    const rotC = tex(String.raw`C(${k("cx", "100")},\,${k("cy", "50")})`,
      { x: pc.x, y: pc.y - 70 * esc, tamanho: 60, cor: vermelho });
    tl.to(cena.C, { rot: 0, duration: 0.3 })
      .fromTo(rotC, { autoAlpha: 0, scale: 0.45 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, "<");

    // 1) O 100 e o 50 se copiam, param em cima do x₀ e do y₀ e entram no lugar
    const eq1 = cena.eqCircGeral;
    const eq2 = tex(
      String.raw`(${k("x", "x")} - ${k("x0", "100")})^2 ${k("mais", "{}+{}")} (${k("y", "y")} - ${k("y0", "50")})^2 ${k("ig", "{}={}")} ${k("r", "r")}^2`,
      { y: cena.yEqCirc, tamanho: 66 });
    pisca(tl, [parte(rotC, "cx"), parte(rotC, "cy")], "+=0.1", { cor: COR.amarelo });
    substituirPorCima(tl, eq1, eq2, [[parte(rotC, "cx"), "x0"], [parte(rotC, "cy"), "y0"]]);

    // O rótulo grande do C sai antes do raio entrar (para os números não se cruzarem)
    tl.to(rotC, { autoAlpha: 0, duration: 0.3 }, "+=0.2")
      .to(cena.C, { rot: 1, duration: 0.3 }, "<");

    // 2) O raio fica em evidência
    const raio = cena.raio, pr = Plano.tela(vista, 225, 50);
    const rotR = tex(String.raw`${k("rv", "250")}\text{ km}`, { x: pr.x, y: pr.y + 48 * esc, tamanho: 56, cor: azul });
    tl.to(raio, { op: 1, prog: 1, duration: 0.4 }, "+=0.3")
      .fromTo(rotR, { autoAlpha: 0, scale: 0.45 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, "<")
      .to(raio, { op: 0.2, duration: 0.25, yoyo: true, repeat: 3 })
      .to(rotR, { color: COR.amarelo, duration: 0.25, yoyo: true, repeat: 3 }, "<");

    // 3) ...e o 250 também é copiado para o lugar do r
    const eq3 = cena.eqCircNum = tex(
      String.raw`(${k("x", "x")} - ${k("x0", "100")})^2 ${k("mais", "{}+{}")} (${k("y", "y")} - ${k("y0", "50")})^2 ${k("ig", "{}={}")} ${k("r", "250")}^2`,
      { y: cena.yEqCirc, tamanho: 66 });
    substituirPorCima(tl, eq2, eq3, [[parte(rotR, "rv"), "r"]], { pos: "+=0.2" });

    // Os rótulos HTML voltam a ser os do plano (no próximo slide o desenho volta para o canto)
    tl.to(rotR, { autoAlpha: 0, duration: 0.3 }, "+=0.3")
      .to(raio, { op: 0, duration: 0.3 }, "<");
  },
});

// Letra b, slide B5: Bhaskara
// Narração: "O delta dá 22500, que é 150 ao quadrado. Então y vale 50 ou menos 100."
slide({
  nome: "b) Bhaskara",

  entrar(tl, cena) {
    sai(tl, cena.contasB4);

    // A equação do 2º grau sobe
    const eq = tex(String.raw`${k("eq", "y^2 + 50y - 5000 = 0")}`, { y: 680, tamanho: 64, cor: COR.amarelo });
    transformar(tl, cena.eqSegundoGrau, eq, { pos: "<", dur: 1.1 });

    const coefs = tex(String.raw`a = ${k("va", "1")},\quad b = ${k("vb", "50")},\quad c = ${k("vc", "-5000")}`,
      { y: 800, tamanho: 42, cor: COR.suave });
    entra(tl, coefs);

    // Δ = b² − 4ac  e  b, a, c entram por cima, um de cada vez (substituição por cima)
    const dl = (b, a, c) => tex(
      String.raw`${k("D", "\\Delta")} ${k("ig", "{}={}")} ${k("b", b)}^2 - 4 \cdot ${k("a", a)} \cdot ${k("c", c)}`,
      { y: 960, tamanho: 50 });
    const d0 = dl("b", "a", "c");
    entra(tl, d0, "+=0.2");
    const dB = dl("50", "a", "c"), dA = dl("50", "1", "c"), d1 = dl("50", "1", "(-5000)");
    substituirPorCima(tl, d0, dB, [[parte(coefs, "vb"), "b"]], { pos: "+=0.3" });
    substituirPorCima(tl, dB, dA, [[parte(coefs, "va"), "a"]], { pos: "+=0.1" });
    substituirPorCima(tl, dA, d1, [[parte(coefs, "vc"), "c"]], { pos: "+=0.1" });

    // ...e a conta sai
    const delta = tex(
      String.raw`${k("D", "\\Delta")} ${k("ig", "{}={}")} ${k("b", "50")}^2 + 4\cdot 5000 = 22500 = ${pintar(COR.amarelo, `${k("q", "150")}^2`)}`,
      { y: 960, tamanho: 50 });
    transformar(tl, d1, delta, { pos: "+=0.4" });
    pisca(tl, parte(delta, "q"), "+=0.1", { escala: 1.4 });

    // A fórmula aparece primeiro com o √Δ...
    const ys0 = tex(String.raw`${k("y", "y")} ${k("ig", "{}={}")} \dfrac{${k("b", "-50")} ${k("pm", "{}\\pm{}")} ${k("r", "\\sqrt{\\Delta}")}}{${k("d", "2")}}`,
      { y: 1160, tamanho: 64 });
    entra(tl, ys0, "+=0.2");

    // Etiqueta "Bhaskara" ao lado da fórmula
    const et = cena.etiquetaBhaskara = etiqueta("Bhaskara", { x: 935, y: 1165, tamanho: 44, giro: 6 });
    pula(tl, et, "-=0.2");
    pisca(tl, parte(ys0, "r"), "+=0.2", { escala: 1.3 });

    // ...e o 150 do delta (√22500 = 150) vem por cima e entra no lugar do √Δ
    const ys = tex(String.raw`${k("y", "y")} ${k("ig", "{}={}")} \dfrac{${k("b", "-50")} ${k("pm", "{}\\pm{}")} ${k("r", pintar(COR.amarelo, "150"))}}{${k("d", "2")}}`,
      { y: 1160, tamanho: 64 });
    substituirPorCima(tl, ys0, ys, [[parte(delta, "q"), "r"]]);

    const raizes = cena.raizes = tex(
      String.raw`y = ${k("v1", "50")} \quad\text{ou}\quad y = ${k("v2", "-100")}`,
      { y: 1380, tamanho: 64, cor: COR.verde });
    entra(tl, raizes, "+=0.2");

    cena.contasB5 = [eq, coefs, d0, dB, dA, d1, delta, ys0, ys, et];
  },
});

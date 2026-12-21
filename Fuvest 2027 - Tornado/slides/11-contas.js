// Slide 10: Fazendo as contas  (MODELO DE DESENVOLVIMENTO DE CONTA)
// - o que não é mais necessário (os pontos A e B) sai da tela;
// - a incógnita (m) continua violeta, o resto da conta volta a ficar branco;
// - as linhas do desenvolvimento têm fonte menor (60), bem espaçadas, e alinham pelo "=";
// - simplificações ("÷2") aparecem numa tag só de contorno;
// - a resposta final (m = −1/3) fica toda na cor da incógnita e vai para o bloco do
//   enunciado (logo abaixo dele), onde fica até o enunciado sair.
// Narração: "Menos 1 menos 1 é menos 2. 3 menos menos 3 é 6.
//            Simplificando por 2, o m é menos 1 sobre 3."
slide({
  nome: "Fazendo as contas",

  entrar(tl, cena) {
    const eq = cena.eqSub;             // m = (-1 - 1) / (3 - (-3))
    const igual = parte(eq, "ig");     // as linhas de baixo alinham pelo "="
    const tam = 60;

    // Os pontos A e B saem; os valores coloridos voltam a ficar brancos (o m continua violeta)
    const coloridos = (raiz) => [...raiz.querySelectorAll('[style*="color"]')].filter((el) => !el.closest(".k-m"));
    sai(tl, cena.pontosAB);
    tl.to(coloridos(eq), { color: COR.texto, duration: 0.6 }, "<");

    // Linha 2:  = -2/6  (só o "=" e o traço aparecem; os números nascem da fusão)
    const l2 = cena.linha2 = tex(
      String.raw`${k("ig", "{}={}")} \dfrac{${k("n2", "-2")}}{${k("d6", "6")}}`,
      { y: 1255, tamanho: tam });
    alinharX(l2, parte(l2, "ig"), igual);
    gsap.set([parte(l2, "n2"), parte(l2, "d6")], { autoAlpha: 0 });
    entra(tl, l2, "+=0.1");

    // Fusão (as cópias já saem brancas, como a conta ficou)
    const fundirBranco = (origens, destino, pos) => {
      const antes = palco.children.length;
      fundir(tl, origens, destino, { pos });
      [...palco.children].slice(antes).forEach((c) => {
        c.querySelectorAll('[style*="color"]').forEach((el) => { el.style.color = COR.texto; });
      });
    };

    // Os três pedaços do numerador descem, se juntam e viram -2...
    const num = [parte(eq, "y2"), parte(eq, "mn"), parte(eq, "y1")];
    pisca(tl, num, "+=0.1", { vezes: 1, escala: 1.15 });
    fundirBranco(num, parte(l2, "n2"));

    // ...e os do denominador viram 6
    const den = [parte(eq, "x2"), parte(eq, "md"), parte(eq, "x1")];
    pisca(tl, den, "+=0.3", { vezes: 1, escala: 1.15 });
    fundirBranco(den, parte(l2, "d6"));

    // Simplificando: a tag "÷2" (só contorno) aparece em cima e embaixo
    const rn = rect(parte(l2, "n2")), rd = rect(parte(l2, "d6"));
    const xDiv = Math.max(rn.right, rd.right) + 80;
    const div = cena.div2 = [
      caixa("÷2", { x: xDiv, y: rn.cy, tamanho: 44, classe: "tag-conta" }),
      caixa("÷2", { x: xDiv, y: rd.cy, tamanho: 44, classe: "tag-conta" }),
    ];
    pula(tl, div, "+=0.4", { stagger: 0.15 });

    // Linha 3:  = -1/3  (o -2 vira -1 e o 6 vira 3 no caminho)
    const l3 = cena.linha3 = tex(
      String.raw`${k("ig", "{}={}")} \dfrac{${k("n2", `${k("sinal", "-")}${k("um", "1")}`)}}{${k("d6", k("tres", "3"))}}`,
      { y: 1470, tamanho: tam });
    alinharX(l3, parte(l3, "ig"), igual);
    transformar(tl, l2, l3, { pos: "+=0.3", copiar: true, dur: 1.1 });
    some(tl, div, "-=0.3");

    // Resposta final: m = -1/3, tudo violeta (o m desce da fórmula de cima)
    // (a fração tem também o nome "val": no slide 15 ela é usada na substituição)
    const roxo = (s) => pintar(COR.violeta, s);
    const fim = cena.mResposta = tex(
      String.raw`${k("m", roxo("m"))} ${k("ig", roxo("{}={}"))} ${k("val", String.raw`\dfrac{${k("sinal", roxo("-"))}${k("um", roxo("1"))}}{${k("tres", roxo("3"))}}`)}`,
      { y: 1690, tamanho: 70 });
    alinharX(fim, parte(fim, "ig"), igual);
    const tf = transformar(tl, l3, fim, { pos: "+=0.4", copiar: true, dur: 1, manter: ["m"] });
    voar(tl, parte(eq, "m"), parte(fim, "m"), { pos: tf });
    pisca(tl, fim, "+=0.1", { cor: COR.violeta, vezes: 1, escala: 1.08 });

    // O m passa a fazer parte do bloco da letra a): sobe para logo abaixo do enunciado
    // (alinhado à esquerda com o texto) e fica lá enquanto o enunciado estiver na tela
    const rf = rect(fim), re = rect(cena.enunciadoA), esc = 0.62;
    const w = rf.width * esc, h = rf.height * esc;
    cena.blocoA = { left: re.left, top: re.bottom + 30, cy: re.bottom + 30 + h / 2, right: re.left + w };
    tl.to(fim, {
      x: re.left + w / 2 - rf.cx,
      y: cena.blocoA.cy - rf.cy,
      scale: esc, duration: 1.2, ease: "power2.inOut",
    }, "+=0.4");
  },
});

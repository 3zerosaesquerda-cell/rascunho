// Letra b, slide B3: Isolando o x e substituindo
// Narração: "Vamos isolar o x na reta, na linha de baixo: o 3 passa multiplicando o y, o menos muda de lado,
//            e fica x igual a menos 3y. Trocando o x da circunferência por menos 3y,
//            temos uma equação só com y."
slide({
  nome: "b) Isolando o x e substituindo",

  entrar(tl, cena) {
    // A circunferência desce um pouco para abrir uma linha nova embaixo da reta
    tl.to([cena.legCircB, cena.eqCirc], { y: 150, duration: 0.6, ease: "power2.inOut" });

    // A reta y = -1/3 x fica; as mudanças acontecem na linha de baixo
    const reta = (latex) => tex(latex, { y: 925, tamanho: 64 });

    // y = -1/3 x  ->  (linha de baixo)  y = -x/3
    const r1 = reta(String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("me", "{-}")}\dfrac{${k("x", "x")}}{${k("tres", "3")}}`);
    transformar(tl, cena.eqRetaB, r1, { dur: 1, copiar: true });

    // Estilo 3Blue1Brown: o pedaço que vai mudar de lado acende em amarelo
    // e pula por cima do "=" fazendo um arco; o resto só desliza para abrir espaço.

    // O 3 sai de baixo do x e pula por cima do "=" para multiplicar o y:  3y = -x
    const r2 = reta(String.raw`${k("tres", "3")}${k("y", "y")} ${k("ig", "{}={}")} ${k("me", "{-}")}${k("x", "x")}`);
    pisca(tl, parte(r1, "tres"), "+=0.4", { vezes: 1, escala: 1.4 });
    transformar(tl, r1, r2, { dur: 1.2, arco: (n) => n === "tres" ? 150 : 0 });

    // O menos também pula para o outro lado:  -3y = x
    const r3 = reta(String.raw`${k("me", "{-}")}${k("tres", "3")}${k("y", "y")} ${k("ig", "{}={}")} ${k("x", "x")}`);
    pisca(tl, parte(r2, "me"), "+=0.3", { vezes: 1, escala: 1.6 });
    transformar(tl, r2, r3, { dur: 1.1, arco: (n) => n === "me" ? 130 : 0 });

    // Os dois lados trocam de lugar (um passa por cima, o outro por baixo):  x = -3y
    const r4 = cena.eqRetaB2 = reta(
      String.raw`${k("x", "x")} ${k("ig", "{}={}")} ${k("rhs", String.raw`${k("me", "{-}")}${k("tres", "3")}${k("y", "y")}`)}`);
    transformar(tl, r3, r4, { pos: "+=0.4", dur: 1.3,
      arco: (n) => (n === "x" ? -110 : ["me", "tres", "y"].includes(n) ? 110 : 0) });

    // Agora a circunferência, uma mudança de cada vez.
    // (mede a circunferência já na posição de baixo, para onde ela desceu no começo)
    // (sem pedaços dentro de pedaços até o fim; só a última ganha p1/p2, usados no slide seguinte)
    const circ = (x, rr, { nomeRR = "rr", blocos = false } = {}) => {
      const q1 = String.raw`(${k("x", x)} - ${k("x0", "100")})^2`, q2 = String.raw`(${k("y", "y")} - ${k("y0", "50")})^2`;
      return tex(
        String.raw`${blocos ? k("p1", q1) : q1} ${k("mais", "{}+{}")} ${blocos ? k("p2", q2) : q2} ${k("ig", "{}={}")} ${k(nomeRR, rr)}`,
        { y: 1210, tamanho: 50 });
    };

    // 1) Só encolhe um pouco, para caber o que vai entrar
    const c1 = circ("x", String.raw`${k("r", "250")}^2`);
    gsap.set(cena.eqCirc, { y: 150 });
    transformar(tl, cena.eqCirc, c1, { pos: "+=0.3", dur: 0.8 });
    gsap.set(cena.eqCirc, { y: 0 });

    // 2) O x vira -3y (substituição por cima: o -3y vem da reta, para em cima do x e entra)
    const c2 = circ("-3y", "250^2");
    pisca(tl, parte(r4, "rhs"), "+=0.3", { cor: COR.laranja, escala: 1.2 });
    pisca(tl, parte(c1, "x"), "<", { cor: COR.laranja, escala: 1.5 });
    substituirPorCima(tl, c1, c2, [[parte(r4, "rhs"), "x"]]);

    // 3) Por último o 250² vira 62500 (a conta aparece do lado e o resultado vai para o lugar)
    const nota = cena.notaB = tex(String.raw`${pintar(COR.azul, "250")}^2 = ${k("v", "62500")}`,
      { y: 1370, tamanho: 40, cor: COR.suave });
    entra(tl, nota, "+=0.3");
    pisca(tl, parte(c2, "rr"), "<", { escala: 1.3 });
    const c3 = cena.eqCirc2 = circ("-3y", "62500", { nomeRR: "rr r2", blocos: true });
    const t3 = transformar(tl, c2, c3, { pos: "+=0.3", manter: ["rr"] });
    voar(tl, parte(nota, "v"), parte(c3, "rr"), { pos: t3 });
  },
});

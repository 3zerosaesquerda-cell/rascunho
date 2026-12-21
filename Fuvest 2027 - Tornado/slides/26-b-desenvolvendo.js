// Letra b, slide B4: Desenvolvendo
// Narração: "Abrindo o primeiro quadrado: menos 3y ao quadrado é 9y², duas vezes menos 3y vezes
//            menos 100 dá 600y, e 100 ao quadrado é 10000. O segundo: y², menos 100y, mais 2500.
//            Juntando os parecidos: 10y², 500y e 12500. O 62500 passa para o outro lado,
//            fica menos 50000, e dividindo tudo por 10 chegamos à equação do segundo grau."
// (modelo de desenvolvimento de conta: linhas alinhadas pelo "=", um passo de cada vez)
slide({
  nome: "b) Desenvolvendo",

  entrar(tl, cena) {
    sai(tl, [cena.eqRetaB, cena.eqRetaB2, ...cena.legendasB, cena.notaB]);

    // A equação sobe para abrir espaço para as contas
    const P1 = "(-3y - 100)^2", P2 = "(y - 50)^2";
    const topo = tex(
      String.raw`${k("p1", P1)} ${k("mais", "{}+{}")} ${k("p2", P2)} ${k("ig", "{}={}")} ${k("r2", "62500")}`,
      { y: 640, tamanho: 50 });
    transformar(tl, cena.eqCirc2, topo, { pos: "<" });

    // 1) Abrindo cada quadrado: ele desce e os termos aparecem um de cada vez,
    //    com os pedaços que os formam piscando
    const abrir = (nome, ua, ub, termos, y) => {
      const [t2, s1, t1, s2, t0] = termos;
      const e = tex(String.raw`${k(nome, String.raw`(${k("ua", ua)} ${k("ub", ub)})^2`)} ${k("ig", "{}={}")}
          ${k("t2", t2)} ${k("s1", s1)} ${k("t1", t1)} ${k("s2", s2)} ${k("t0", t0)}`, { y, tamanho: 46 });
      return e;
    };
    const la = abrir("p1", "-3y", "- 100", ["9y^2", "{}+{}", "600y", "{}+{}", "10000"], 800);
    const lb = abrir("p2", "y", "- 50", ["y^2", "{}-{}", "100y", "{}+{}", "2500"], 920);
    alinharX(lb, parte(lb, "ig"), parte(la, "ig"));

    for (const [linha, nome] of [[la, "p1"], [lb, "p2"]]) {
      const termos = ["ig", "t2", "s1", "t1", "s2", "t0"].map((n) => parte(linha, n));
      gsap.set(termos, { autoAlpha: 0 });
      tl.set(linha, { autoAlpha: 1 }, "+=0.3");
      voar(tl, parte(topo, nome), parte(linha, nome), { dur: 0.9 });
      entra(tl, parte(linha, "ig"), "+=0.05");
      const ua = parte(linha, "ua"), ub = parte(linha, "ub");
      // primeiro² ...
      pisca(tl, ua, "+=0.2", { vezes: 1, escala: 1.3 });
      pula(tl, parte(linha, "t2"), "-=0.15");
      // ... 2 · primeiro · segundo ...
      pisca(tl, [ua, ub], "+=0.25", { vezes: 1, escala: 1.3 });
      pula(tl, [parte(linha, "s1"), parte(linha, "t1")], "-=0.15");
      // ... segundo²
      pisca(tl, ub, "+=0.25", { vezes: 1, escala: 1.3 });
      pula(tl, [parte(linha, "s2"), parte(linha, "t0")], "-=0.15");
    }

    // 2) Somando os termos parecidos (fusão), um grupo de cada vez
    // (as linhas de baixo alinham pelo "=" e o grupo todo fica centralizado)
    const Z1 = String.raw`${k("a2", "10y^2")} ${k("s1", "{}+{}")} ${k("a1", "500y")} ${k("s2", "{}+{}")} ${k("a0", "12500")}
        ${k("r2", "{}-62500")} ${k("ig", "{}={}")} ${k("zero", "0")}`;
    const z1 = tex(Z1, { y: 1240, tamanho: 50 });
    const igSoma = parte(z1, "ig");
    const linha = (latex, y, tamanho = 50) => {
      const e = tex(latex, { y, tamanho });
      alinharX(e, parte(e, "ig"), igSoma);
      return e;
    };
    const soma = linha(String.raw`${k("a2", "10y^2")} ${k("s1", "{}+{}")} ${k("a1", "500y")} ${k("s2", "{}+{}")} ${k("a0", "12500")}
        ${k("ig", "{}={}")} ${k("r2", "62500")}`, 1090);
    const z2 = linha(String.raw`${k("a2", "10y^2")} ${k("s1", "{}+{}")} ${k("a1", "500y")} ${k("c", "{}-50000")}
        ${k("ig", "{}={}")} ${k("zero", "0")}`, 1240);
    const final = cena.eqSegundoGrau = linha(String.raw`${k("eq",
      String.raw`${k("a2", "y^2")} ${k("s1", "{}+{}")} ${k("a1", "50y")} ${k("c", "{}-5000")} ${k("ig", "{}={}")} ${k("zero", "0")}`)}`, 1400, 60);
    final.style.color = COR.amarelo;
    // o grupo de linhas (alinhadas pelo "=") fica centralizado na tela
    {
      const linhas = [soma, z1, z2, final], rs = linhas.map(rect);
      const d = 540 - (Math.min(...rs.map((r) => r.left)) + Math.max(...rs.map((r) => r.right))) / 2;
      linhas.forEach((e) => { e.style.left = (parseFloat(e.style.left) + d) + "px"; });
    }
    const grupos = [
      [[parte(la, "t2"), parte(lb, "t2")], "a2"],
      [[parte(la, "s1"), parte(la, "t1"), parte(lb, "s1"), parte(lb, "t1")], "a1"],
      [[parte(la, "t0"), parte(lb, "s2"), parte(lb, "t0")], "a0"],
    ];
    gsap.set([...grupos.map(([, n]) => parte(soma, n)), parte(soma, "s1"), parte(soma, "s2"), parte(soma, "r2")], { autoAlpha: 0 });
    entra(tl, soma, "+=0.4");
    voar(tl, parte(topo, "r2"), parte(soma, "r2"), { pos: "<", dur: 1 });
    grupos.forEach(([origens, nome], i) => {
      pisca(tl, origens, "+=0.3", { vezes: 1, escala: 1.25 });
      fundir(tl, origens, parte(soma, nome));
      if (i > 0) pula(tl, parte(soma, i === 1 ? "s1" : "s2"), "<");
    });

    // 3) O 62500 pula para o outro lado do "=" (em arco) e vira -62500
    pisca(tl, parte(soma, "r2"), "+=0.4", { vezes: 1, escala: 1.3 });
    transformar(tl, soma, z1, { copiar: true, dur: 1.2, arco: (n) => (n === "r2" ? 130 : 0) });

    // ... e 12500 - 62500 se juntam: -50000 (na mesma linha)
    const fz = [parte(z1, "s2"), parte(z1, "a0"), parte(z1, "r2")];
    pisca(tl, fz, "+=0.3", { vezes: 1, escala: 1.25 });
    const tz = transformar(tl, z1, z2, { manter: ["c"], dur: 0.9 });
    fundir(tl, fz, parte(z2, "c"), { pos: tz });

    // 4) Tudo dividido por 10 (tag de contorno) e a equação do segundo grau
    const rz = rect(z2);
    const selo10 = caixa("÷ 10", { x: Math.min(rz.right + 85, 1010), y: rz.cy, tamanho: 36, classe: "tag-conta" });
    pula(tl, selo10, "+=0.3");
    transformar(tl, z2, final, { pos: "+=0.3", copiar: true, dur: 1.1 });

    cena.contasB4 = [topo, la, lb, soma, z1, z2, selo10];
  },
});

// Slide 13 do roteiro: Achando o n
// Narração: "Três sobre três é 1. Então 1 igual a 1 mais n, e n vale zero."
// (modelo de desenvolvimento de conta: linhas menores, brancas, alinhadas pelo "=";
//  a resposta n = 0 fica toda azul e vai para o bloco da letra a, ao lado do m)
slide({
  nome: "Achando o n",

  entrar(tl, cena) {
    const n = k("n", pintar(COR.azul, "n"));

    // Cada passo ganha uma linha nova embaixo (alinhada pelo "="),
    // para dar para acompanhar a conta inteira.
    const igual = parte(cena.eqL3, "ig");
    const linha = (latex, y, tamanho = 60) => {
      const e = tex(latex, { y, tamanho });
      alinharX(e, parte(e, "ig"), igual);
      return e;
    };

    // O -1 e o (-3) se juntam e viram 3:   1 = 3/3 + n
    const eq4 = linha(String.raw`${k("vy", "1")} ${k("ig", "{}={}")}
        ${k("fr", String.raw`\dfrac{${k("junta", "3")}}{${k("tres", "3")}}`)} ${k("mais", "{}+{}")} ${n}`, 1300);
    transformar(tl, cena.eqL3, eq4, { dur: 1.2, copiar: true });

    // 1 = 1 + n
    const eq5 = linha(String.raw`${k("vy", "1")} ${k("ig", "{}={}")} ${k("fr", "1")} ${k("mais", "{}+{}")} ${n}`, 1500);
    transformar(tl, eq4, eq5, { pos: "+=0.6", copiar: true });

    // n = 0, tudo azul (a cor da incógnita)
    const az = (s) => pintar(COR.azul, s);
    const eq6 = cena.nResposta = linha(String.raw`${n} ${k("ig", az("{}={}"))} ${k("zero", az("0"))}`, 1690, 70);
    transformar(tl, eq5, eq6, { pos: "+=0.6", copiar: true });
    pisca(tl, eq6, "+=0.1", { cor: COR.azul, vezes: 1, escala: 1.08 });
    cena.contasN = [cena.eqL3, eq4, eq5];

    // O n = 0 vai para o bloco da letra a, ao lado do m = -1/3
    const b = cena.blocoA, esc = 0.62, r = rect(eq6);
    const w = r.width * esc;
    levar(tl, eq6, { cx: b.right + 60 + w / 2, cy: b.cy, escala: esc, pos: "+=0.4", de: r });
  },
});

// Letra b, slide B6: Achando os x
// Narração: "Voltando em x igual a menos 3y: com y igual a 50, x é menos 150.
//            Com y igual a menos 100, x é 300."
slide({
  nome: "b) Achando os x",

  entrar(tl, cena) {
    sai(tl, cena.contasB5);

    const pedacos = (y) => String.raw`${k("x", "x")} ${k("ig", "{}={}")} ${k("m3", "{-}3")}${y}`;
    const reta = tex(pedacos(k("y", "y")), { y: 680, tamanho: 64, cor: COR.laranja });
    entra(tl, reta);

    // As raízes sobem e se separam em duas colunas, uma para cada y
    const ys = tex(
      String.raw`${k("c1", String.raw`y = ${k("v1", "50")}`)} \qquad\quad ${k("c2", String.raw`y = ${k("v2", "-100")}`)}`,
      { y: 880, tamanho: 60, cor: COR.verde });
    const t = transformar(tl, cena.raizes, ys, { pos: "+=0.2" });

    // Embaixo de cada y: x = -3y desce (uma cópia da reta), o y é trocado pelo valor
    // (substituição por cima) e aparece o resultado
    const coluna = (nomeC, nomeV, valor, resultado) => {
      const cx = rect(parte(ys, nomeC)).cx, op = { x: cx, y: 1030, tamanho: 44, cor: COR.laranja };
      const l0 = tex(pedacos(k("y", "y")), op);
      transformar(tl, reta, l0, { pos: "+=0.2", copiar: true });
      const l1 = tex(pedacos(String.raw`\cdot ${k("y", pintar(COR.verde, valor))}`), op);
      substituirPorCima(tl, l0, l1, [[parte(ys, nomeV), "y"]], { pos: "+=0.2" });
      // o resultado aparece na linha de baixo, embaixo da conta
      const l2 = tex(String.raw`${resultado}`, { ...op, y: op.y + 75 });
      pula(tl, l2, "+=0.3");
      return [l0, l1, l2];
    };
    const l1 = coluna("c1", "v1", "50", "x = -150");
    const l2 = coluna("c2", "v2", "(-100)", "x = 300");

    cena.contasB6 = [reta, ys, ...l1, ...l2, cena.raizes];
  },
});

// Slide 16 do roteiro: Conclusão
// Narração: "Mas o ponto tem y igual a menos 3. Logo, ele não pertence à trajetória do tornado.
//            O ponto 6, menos 3 é atingido? Não!"
slide({
  nome: "Conclusão",

  entrar(tl, cena) {
    // −2 ≠ −3 logo abaixo da conta
    const rr = rect(cena.resTeste);
    const neq = cena.neq = tex(String.raw`${pintar(COR.laranja, "-2")} \neq ${pintar(COR.limao, "-3")}`, { y: rr.bottom + 110, tamanho: 64, cor: COR.vermelho });
    pula(tl, neq);
    pisca(tl, neq, undefined, { cor: "#ffffff", vezes: 2, escala: 1.2 });

    // As contas saem; o −2 ≠ −3 sobe e o desenho volta grande, com zoom onde aparece
    // a diferença entre (6, −2), na reta, e (6, −3), o ponto
    const p = cena.plano;
    const zoom = cena.vistaZoomA = { ...VISTA.reta, xmin: 3, xmax: 9, ymin: -5.6, ymax: 0.4 };
    const tz = novoRotulo(tl, "+=0.3");
    sai(tl, cena.contasTeste, tz);
    levar(tl, neq, { cx: 235, cy: 330, pos: tz, de: rect(neq) });   // (onde ficava o desenho do canto)
    tl.to(p.e, { ...zoom, duration: 1.4, ease: "power2.inOut" }, tz);
    const depois = Plano.tela(zoom, 6, -3);

    // A distância entre os dois: 1 unidade (vermelho = erro)
    const gap = p.segmento(6, -2, 6, -3, { cor: COR.vermelho, largura: 6 });
    const rotGap = p.texto(6, -2.5, "1", { cor: COR.vermelho, tamanho: 44, dx: -26, dy: 14, ancora: "end" });
    cena.gapA = [gap, rotGap];
    tl.to(gap, { prog: 1, op: 1, duration: 0.5 })
      .to(rotGap, { op: 1, duration: 0.3 }, "<0.2");

    // X vermelho em cima do ponto
    const onde = depois;
    const xis = cena.xis = caixa(`
      <svg viewBox="-50 -50 100 100" width="90" height="90">
        <line x1="-34" y1="-34" x2="34" y2="34"/>
        <line x1="34" y1="-34" x2="-34" y2="34"/>
      </svg>`, { x: onde.x, y: onde.y, classe: "xis" });
    pula(tl, xis, undefined, { ease: "back.out(4)" });

    // A pergunta da letra a) volta...
    const pergunta = cena.perguntaA2 = caixa(
      `O ponto <span style="color:${COR.limao}">${m("(6,\\,-3)")}</span> é atingido?`,
      { y: 1590, tamanho: 56 });
    entra(tl, pergunta, "+=0.3");

    // ...e leva o carimbo NÃO
    const nao = cena.nao = caixa("NÃO", { x: 640, y: 1745, tamanho: 110, classe: "carimbo" });
    carimbar(tl, nao, "+=0.2", -12);
  },
});

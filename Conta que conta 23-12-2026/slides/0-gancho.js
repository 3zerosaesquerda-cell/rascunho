// Cena 1: gancho (0 a 3 s). Tudo já aparece no primeiro quadro; as 5 placas e os 3 cubinhos tremem.
// Texto: "503 − 278 de cabeça. Consegue?"   (som: impacto e tique-taque, na edição)
slide({
  nome: "Gancho",
  entrar(tl, cena) {
    const conta = tex(pintar(COR_A, "503") + "-" + pintar(COR_B, "278"), { y: 520, tamanho: 160 });
    const sub = caixa("de cabeça.", { y: 690, tamanho: 72, cor: COR.suave });
    const q = medidas(22);
    const S = montarBlocos(503, q, [[5, 0, 3]]);
    const pecas = [...S.L.placas, ...S.L.barras, ...S.L.cubos];
    const pergunta = caixa("Consegue?", { y: S.base + 95, tamanho: 96, cor: COR.amarelo, classe: "titulo" });
    mostrar(tl, cena, [conta, sub, pergunta, ...pecas], 0);
    // as placas e os 3 cubinhos tremem o tempo todo (cada um num ritmo)
    S.L.placas.forEach((p, i) => tremer(tl, p, 0.05 + i * 0.03, 2.85 - i * 0.03, 1.6 + (i % 2)));
    // (os cubinhos são pequenos: além de girar, eles sacodem de lado e para cima)
    S.L.cubos.forEach((e, i) => {
      const p = S.pos.get(e), t = 0.05 + i * 0.02, dur = 2.9 - i * 0.02;
      tremer(tl, e, t, dur, 14);
      const nx = Math.round(dur / 0.05), ny = Math.round(dur / 0.07);
      tl.fromTo(e, { x: p.x - 4 }, { x: p.x + 4, duration: dur / nx, yoyo: true, repeat: nx - 1, ease: "sine.inOut", immediateRender: false }, t)
        .fromTo(e, { y: p.y + 3 }, { y: p.y - 3, duration: dur / ny, yoyo: true, repeat: ny - 1, ease: "sine.inOut", immediateRender: false }, t)
        .set(e, { x: p.x, y: p.y }, t + dur);
    });
    segurar(tl, 3);
  },
});

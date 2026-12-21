// Letra b, slide B7: Resposta
// Narração: "Como o tornado vai de A para B, ele entra em menos 150 e 50,
//            e sai em 300 e menos 100."
slide({
  nome: "b) Resposta",

  entrar(tl, cena) {
    const p = cena.plano;

    sai(tl, [...cena.contasB6, cena.enunciadoB]);
    tl.to(p.e, { ...VISTA.radar, duration: 1.4, ease: "power2.inOut" }, "<");
    tl.to([cena.pEntra, cena.pSai], { s: 0, rot: 0, duration: 0.3 });

    const entrada = cena.pontoEntrada = p.ponto(-150, 50, { cor: COR.verde, rotulo: "(−150, 50)", dy: -30 });
    const saida = cena.pontoSaida = p.ponto(300, -100, { cor: COR.verde, rotulo: "(300, −100)", dy: 56 });

    const txtEntra = caixa(`entra em ${m("(-150,\\,50)")}`, { y: 300, tamanho: 54, cor: COR.verde });
    const txtSai = caixa(`sai em ${m("(300,\\,-100)")}`, { y: 410, tamanho: 54, cor: COR.verde });

    // O tornado percorre a reta da esquerda para a direita (de A para B).
    // Ele vai de x = -200 a x = 400 em 4 s: passa por x = -150 em 0,33 s e por x = 300 em 3,33 s.
    const tornado = cena.tornado = p.ponto(-200, 200 / 3, { cor: "#e6ecff", raio: 14, pulsa: true });
    tl.to(tornado, { s: 1, duration: 0.3 });
    const t = novoRotulo(tl);
    tl.to(tornado, { x: 400, y: -400 / 3, duration: 4, ease: "none" }, t);
    pularPonto(tl, entrada, `${t}+=0.33`);
    entra(tl, txtEntra, `${t}+=0.5`);
    pularPonto(tl, saida, `${t}+=3.33`);
    entra(tl, txtSai, `${t}+=3.5`);
    tl.to(tornado, { s: 0, duration: 0.3 });

    cena.textosB7 = [txtEntra, txtSai];
  },
});

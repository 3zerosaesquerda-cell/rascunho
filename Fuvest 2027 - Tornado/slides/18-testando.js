// Slide 15 do roteiro: Testando (6, -3)
// Narração: "Se o ponto estiver na reta, quando x for 6, o y deveria valer...
//            menos 6 sobre 3, que é menos 2."
// (desenho parado: volta para o canto; a conta é desenvolvida nas linhas de baixo)
slide({
  nome: "Testando (6, −3)",

  entrar(tl, cena) {
    const p = cena.plano;
    const roxo = (s) => pintar(COR.violeta, s);
    const eqF = cena.eqReta;           // y = -1/3 x (no bloco, embaixo do enunciado)

    // O plano vai para o canto e o enunciado volta para o lado dele
    // (agora o 6 e o -3 do ponto são pedaços que podem voar)
    const t0 = novoRotulo(tl);
    tl.to(p.e, { ...VISTA.canto, duration: 1.2, ease: "power2.inOut" }, t0);
    const lado = cena.enunciadoA3 = caixa(
      `<b>a)</b> Segundo a trajetória linear do tornado, o ponto
       <span style="color:${COR.limao}">${m(String.raw`(${k("v6", "6")},\,${k("v3", "-3")})`)}</span> seria atingido?`,
      { x: 745, y: 255, largura: 580, tamanho: 40, classe: "enunciado" });
    trocar(tl, cena.enunciadoATopo, lado, { pos: t0, dur: 1.2 });

    // A equação do bloco desce junto, para logo abaixo do enunciado
    const rs = rect(lado), rf = rect(eqF), esc = cena.blocoTopo.escala;
    const bloco = { cx: rs.left + (rf.width * esc) / 2, cy: rs.bottom + 30 + (rf.height * esc) / 2 };
    levar(tl, eqF, { ...bloco, escala: esc, pos: t0, de: rf });

    // O ponto (6, -3) aparece no desenho do canto
    const V6 = cena.V6 = p.ponto(6, -3, { cor: COR.limao, raio: 12 });
    const v6 = parte(lado, "v6");
    pisca(tl, v6, "+=0.3", { cor: COR.limao, escala: 1.6 });
    tl.to(V6, { s: 1, duration: 0.4, ease: "back.out(3)" }, "<");

    // Linha 1: a equação desce do bloco (cópia)
    const l1 = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", roxo(String.raw`\dfrac{-1}{3}`))}${k("x", "x")}`,
      { y: 730, tamanho: 80 });
    gsap.set(eqF, { x: bloco.cx - rf.cx, y: bloco.cy - rf.cy, scale: esc });   // (mede no lugar novo)
    transformar(tl, eqF, l1, { pos: "+=0.3", copiar: true });
    gsap.set(eqF, { x: 0, y: 0, scale: 1 });

    // Substituição por cima: o 6 sai do enunciado, para em cima do x e entra
    const l2 = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", roxo(String.raw`\dfrac{-1}{3}`))} \cdot ${k("x", "6")}`,
      { y: 730, tamanho: 80 });
    substituirPorCima(tl, l1, l2, [[v6, "x"]], { pos: "+=0.2", cor: COR.limao });

    // Linha 2 (embaixo):  = -6/3   (o -1/3 e o 6 se juntam)
    const igual = parte(l2, "ig");
    const linha = (latex, y) => {
      const e = tex(latex, { y, tamanho: 60 });
      alinharX(e, parte(e, "ig"), igual);
      return e;
    };
    const l3 = linha(String.raw`${k("ig", "{}={}")} ${k("fr", String.raw`\dfrac{-6}{3}`)}`, 975);
    gsap.set(parte(l3, "fr"), { autoAlpha: 0 });
    entra(tl, l3, "+=0.4");
    fundir(tl, [parte(l2, "m"), parte(l2, "x")], parte(l3, "fr"));

    // Linha 3:  = -2   (o y da reta quando x = 6)
    const l4 = cena.resTeste = linha(String.raw`${k("ig", "{}={}")} ${k("fr", pintar(COR.laranja, "-2"))}`, 1170);
    transformar(tl, l3, l4, { pos: "+=0.5", copiar: true });
    cena.contasTeste = [l2, l3, l4];

    // No plano: onde a reta passa quando x = 6
    const guia = cena.guia = p.segmento(6, 0, 6, -2, { cor: COR.laranja, tracejado: true });
    const P = cena.P = p.ponto(6, -2, { cor: COR.laranja, raio: 10 });
    tl.to(guia, { prog: 1, op: 1, duration: 0.6 }, "+=0.2");
    pularPonto(tl, P);
  },
});

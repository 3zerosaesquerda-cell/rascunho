// Slide 4 do roteiro: O que a letra a pede
// Narração: "Letra a: segundo a trajetória linear do tornado, o ponto 6, menos 3 seria atingido?"
slide({
  nome: "O que a letra a pede",

  entrar(tl, cena) {
    const p = cena.plano;

    // Sai o título, o texto principal do enunciado e o radar
    sai(tl, [cena.tituloEnunciado, cena.enunciadoPrincipal]);
    tl.to(cena.C, { s: 0, rot: 0, duration: 0.4 }, "<");
    tl.to([cena.circ, cena.raio, cena.rotuloRaio], { op: 0, duration: 0.4 }, "<");

    // O plano volta à mesma escala do slide 3 (grande no centro, enquanto o ponto passeia)
    const vista = VISTA.inicial;
    tl.to(p.e, { ...vista, duration: 1.4, ease: "power2.inOut" });
    tl.to([cena.A, cena.B], { s: 1, rot: 1, duration: 0.5 }, "-=0.4");

    // Enunciado da letra a) completo
    const tam = 44;
    const ponto6 = m("(6,\\,-3)");
    const pergunta = cena.perguntaA = caixa(
      `<b>a)</b> Segundo a trajetória linear do tornado, o ponto
       <span class="p6" style="color:${COR.limao}">${ponto6}</span> seria atingido?`,
      { y: 330, largura: 940, tamanho: tam, classe: "enunciado" });
    entra(tl, pergunta);

    // Movimento suave: o caminho é uma curva contínua (somas de senos) que vai
    // "acalmando" até parar no lugar final; vira uma lista de keyframes lineares
    const passeio = (n, total, f) => Array.from({ length: n }, (_, i) => ({
      ...f((i + 1) / n), duration: total / n, ease: "none",
    }));
    const calma = (t) => Math.pow(1 - t, 1.6);

    // Uma reta qualquer aparece "sambando" pela tela (ela NÃO é a reta de A e B:
    // é só um exemplo de reta, mudando devagar de inclinação e de altura)
    const fm = (t) => 0.8 + calma(t) * 1.9 * Math.sin(2 * Math.PI * 1.3 * t + 2.6);
    const fn = (t) => -1.6 + calma(t) * 3.4 * Math.sin(2 * Math.PI * 1.0 * t + 1.3);
    const reta = cena.retaAB = p.reta(fm(0), fn(0), { cor: COR.laranja });
    const tr = novoRotulo(tl, "+=0.3");
    tl.to(reta, { prog: 1, duration: 1.4, ease: "power1.inOut" }, tr)
      .to(reta, {
        keyframes: passeio(60, 7.5, (t) => ({ m: fm(t), n: fn(t) })),
        ease: "sine.inOut",
      }, `${tr}+=0.6`);

    // Enquanto a reta ainda samba, surge o ponto (na cor do (6, −3) do enunciado,
    // mas sem coordenadas), também passeando devagar, e para num lugar qualquer
    const fx = (t) => -1.8 + calma(t) * 4.2 * Math.sin(2 * Math.PI * 1.0 * t + 2.2);
    const fy = (t) => 2.6 + calma(t) * 3.6 * Math.sin(2 * Math.PI * 1.2 * t + 4.4);
    const V = cena.V = p.ponto(fx(0), fy(0), { cor: COR.limao });
    const tp = `${tr}+=2.4`;
    brilhar(tl, pergunta.querySelector(".p6"), COR.limao, tp);
    tl.to(V, { s: 1, duration: 0.6, ease: "back.out(2)" }, tp)
      .to(V, {
        keyframes: passeio(50, 6.5, (t) => ({ x: fx(t), y: fy(t) })),
        ease: "sine.inOut",
      }, `${tp}+=0.2`);
  },
});

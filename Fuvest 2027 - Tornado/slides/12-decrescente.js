// Slide 9 do roteiro: Reta decrescente
// Narração: "O m é negativo, então a reta é decrescente:
//            a cada 3 unidades no eixo x, descemos 1 no eixo y.
//            Mas onde exatamente fica essa reta? Isso ainda não sabemos."
slide({
  nome: "Reta decrescente",

  entrar(tl, cena) {
    // O sinal de menos pisca (pisca a cor de dentro, que é violeta)
    const sinal = parte(cena.mResposta, "sinal");
    pisca(tl, sinal.querySelector('[style*="color"]') || sinal, undefined, { cor: COR.vermelho, vezes: 3, escala: 1.7 });

    // As contas somem (o m = -1/3 fica no bloco da letra a, ao lado do gráfico)
    sai(tl, [cena.eqSub, cena.linha2, cena.linha3], "+=0.1");

    // Só os quadradinhos (sem eixos)
    const g = cena.grade = new Plano({ x: 90, y: 700, w: 900, h: 600, xmin: -1, xmax: 8, ymin: -4, ymax: 2, grade: 1, abre: 0 });
    gsap.set(g.svg, { autoAlpha: 0 });
    tl.to(g.svg, { autoAlpha: 1, duration: 0.6 });

    const pousos = [[0, 0], [3, -1], [6, -2]].map(([x, y]) => g.ponto(x, y, { cor: COR.laranja, raio: 7 }));
    const bola = g.ponto(0, 0, { cor: COR.laranja, raio: 16 });
    tl.to(bola, { s: 1, duration: 0.4, ease: "back.out(3)" });
    tl.to(pousos[0], { s: 1, duration: 0.2 });

    // Um passo: a bola ANDA pelas casinhas, 3 para o lado e 1 para baixo,
    // deixando o rastro (tracejado) por onde passa, e pisca quando chega
    const andar = (x0, y0, i) => {
      const lado  = g.segmento(x0, y0, x0 + 3, y0, { cor: COR.suave, tracejado: true });
      const baixo = g.segmento(x0 + 3, y0, x0 + 3, y0 - 1, { cor: COR.vermelho, tracejado: true });
      const t3 = g.texto(x0 + 1.5, y0, "3", { dy: -16, cor: COR.suave });
      const t1 = g.texto(x0 + 3, y0 - 0.5, "1", { dx: 18, dy: 10, ancora: "start", cor: COR.vermelho });
      const ta = novoRotulo(tl, "+=0.3");
      tl.set([lado, baixo], { op: 1 }, ta)
        .to(bola, { x: x0 + 3, duration: 1.5, ease: "none" }, ta)
        .to(lado, { prog: 1, duration: 1.5, ease: "none" }, ta)
        .to(t3, { op: 1, duration: 0.4 }, `${ta}+=1.1`);
      const tb = `${ta}+=1.6`;
      tl.to(bola, { y: y0 - 1, duration: 0.7, ease: "none" }, tb)
        .to(baixo, { prog: 1, duration: 0.7, ease: "none" }, tb)
        .to(t1, { op: 1, duration: 0.3 }, `${tb}+=0.4`);
      // chegou: pisca e marca o ponto
      tl.to(bola, { s: 1.5, duration: 0.18, yoyo: true, repeat: 3, ease: "power1.inOut" }, `${tb}+=0.75`)
        .to(pousos[i], { s: 1, duration: 0.2 }, `${tb}+=0.75`);
      return [lado, baixo, t3, t1];
    };
    const anotacoes = [...andar(0, 0, 1), ...andar(3, -1, 2)];

    // No último pouso a bola encolhe e fica do tamanho das outras bolinhas
    tl.to(bola, { s: 7 / 16, duration: 0.3, ease: "power2.out" }, "+=0.1");

    // Zoom out: os pousos formam uma reta
    tl.to(anotacoes, { op: 0, duration: 0.4 }, "+=0.4");
    tl.to(g.e, { xmin: -6, xmax: 12, ymin: -8, ymax: 4, duration: 1.4, ease: "power2.inOut" }, "<");
    const r = g.reta(-1 / 3, 0, { cor: COR.laranja });
    tl.to(r, { prog: 1, duration: 1.2, ease: "power1.inOut" });

    // A reta passeia pelos quadradinhos: a inclinação já sabemos,
    // mas ainda não sabemos onde ela fica (sobe e desce sem parar num lugar)
    tl.to([bola, ...pousos], { s: 0, duration: 0.3 }, "+=0.3");
    tl.to(r, {
      keyframes: [
        { n: 3, duration: 1.1 },
        { n: -4, duration: 1.6 },
        { n: 1.5, duration: 1.2 },
        { n: -2, duration: 1 },
      ],
      ease: "sine.inOut",
    });
  },
});

// Slide 3 do roteiro: O radar em C
// Narração: "Um radar em C, 100 e 50, monitora uma região de 250 km."
slide({
  nome: "O radar em C",

  entrar(tl, cena) {
    const p = cena.plano;

    // A e B ficam pequenos (na nova escala, eles quase encostam na origem)
    tl.to([cena.A, cena.B], { rot: 0, s: 0.6, duration: 0.4 });

    // Câmera desliza para a direita e o plano se estica.
    // O C aparece antes do zoom acabar: nessa hora o zoom fica em câmera lenta
    // e depois volta a andar na mesma velocidade de antes.
    const zoom = gsap.to(p.e, { ...VISTA.radar, duration: 1, ease: "none", paused: true });
    const tz = novoRotulo(tl);
    tl.to(zoom, { progress: 0.55, duration: 1.1, ease: "power1.in" }, tz)
      .to(zoom, { progress: 0.66, duration: 1.4, ease: "none" })      // câmera lenta
      .to(zoom, { progress: 1, duration: 0.7, ease: "power1.out" });

    // C aparece pulsando em vermelho, bem no começo da câmera lenta
    const C = cena.C = p.ponto(100, 50, { cor: COR.vermelho, rotulo: "C(100, 50)", dy: -34, pulsa: true });
    pularPonto(tl, C, `${tz}+=1.1`);

    // ...e, junto, o C(100, 50) pisca em vermelho no enunciado
    const [, , mC] = cena.enunciadoPrincipal.querySelectorAll(".katex");
    const m250 = cena.enunciadoPrincipal.querySelector(".raio250");   // "250 km" inteiro
    brilhar(tl, mC, COR.vermelho, `${tz}+=1.1`);

    // Laser azul desenha a circunferência de raio 250
    const circ = cena.circ = p.circulo(100, 50, 250, { cor: COR.azul });
    tl.set(circ, { feixe: 1 });
    tl.to(circ, { prog: 1, duration: 2.2, ease: "power1.inOut" });
    tl.to(circ, { feixe: 0, preench: 1, duration: 0.5 });

    // Raio
    const raio = cena.raio = p.segmento(100, 50, 350, 50, { cor: COR.azul, tracejado: true });
    const txt = cena.rotuloRaio = p.texto(225, 50, "250 km", { cor: COR.azul, dy: -16 });
    tl.to(raio, { prog: 1, op: 1, duration: 0.6 });

    // O "250 km" brilha em azul no enunciado, se copia e vai se encaixar no rótulo do raio
    const t250 = brilhar(tl, m250, COR.azul, "+=0.1");
    const pr = Plano.tela(VISTA.radar, 225, 50), kr = VISTA.radar.w / 960;
    const c250 = clonar(m250);
    c250.firstChild.style.color = COR.azul;
    const destino = { cx: pr.x, cy: pr.y - 27 * kr, height: 44 * kr };
    // (mede o 250 com o texto já lá em cima, onde ele está nesse momento)
    gsap.set(cena.enunciadoPrincipal, { y: cena.subidaPrincipal });
    const r250 = rect(m250);
    gsap.set(cena.enunciadoPrincipal, { y: 0 });
    tl.set(c250, { autoAlpha: 1 }, `${t250}+=0.9`)
      .fromTo(c250, posicao(c250, r250),
        { ...posicao(c250, destino), duration: 1, ease: "power2.inOut", immediateRender: false }, `${t250}+=0.9`)
      .to(txt, { op: 1, duration: 0.3 }, `${t250}+=1.75`)
      .to(c250, { autoAlpha: 0, duration: 0.3 }, `${t250}+=1.8`);
  },
});

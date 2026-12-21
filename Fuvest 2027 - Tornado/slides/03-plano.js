// Slide 2 do roteiro: Plano e pontos A e B
// Narração: "Um trecho da trajetória de um tornado é delimitado pelos pontos A e B, em quilômetros."
slide({
  nome: "Plano e pontos A e B",

  entrar(tl, cena) {
    // O plano é criado aqui e usado até o fim do vídeo
    // (enquanto o desenho se mexe, ele fica grande no centro; o enunciado fica no alto)
    const p = cena.plano = new Plano({ ...VISTA.inicial, abre: 0 });

    const [h2, principal, ...itens] = cena.enunciado;

    // As letras a), b) e c) somem
    sai(tl, itens, undefined, { stagger: 0.05 });

    cena.enunciadoPrincipal = principal;

    // O texto principal sobe e fica no alto
    const topoTexto = 250;
    cena.subidaPrincipal = topoTexto - rect(principal).top;   // usado no slide 4 para medir o texto já em cima
    tl.to(principal, { y: cena.subidaPrincipal, duration: 1, ease: "power2.inOut" }, "<");

    // "Trajetória de um tornado" se transforma em "Entendendo o enunciado"
    // (fica também no slide seguinte, do radar)
    const titulo = cena.tituloEnunciado = caixa("Entendendo o enunciado",
      { y: 175, tamanho: 60, cor: COR.amarelo, classe: "negrito" });
    trocar(tl, h2, titulo, { pos: "<" });

    // Eixos se desenrolam do centro para fora
    tl.to(p.e, { abre: 1, duration: 1.4, ease: "power2.inOut" }, "-=0.2");

    // Cada ponto tem a sua cor (a mesma das contas do coeficiente angular)
    cena.A = p.ponto(-3, 1, { cor: COR.rosa, rotulo: "A(−3, 1)", dy: -30 });
    cena.B = p.ponto(3, -1, { cor: COR.ciano, rotulo: "B(3, −1)", dy: 56 });

    // Os pontos caem e quicam
    pularPonto(tl, cena.A, "-=0.2", { queda: 2.5 });
    pularPonto(tl, cena.B, "-=0.5", { queda: 2.5 });

    // Depois: o A(−3, 1) brilha em rosa no enunciado (e o ponto pulsa junto), depois o B em azul
    const [mA, mB] = principal.querySelectorAll(".katex");
    const tA = brilhar(tl, mA, COR.rosa, "+=0.3");
    tl.to(cena.A, { s: 1.7, duration: 0.3, yoyo: true, repeat: 3, ease: "power1.inOut" }, tA);
    const tB = brilhar(tl, mB, COR.ciano, "+=0.2");
    tl.to(cena.B, { s: 1.7, duration: 0.3, yoyo: true, repeat: 3, ease: "power1.inOut" }, tB);
  },
});

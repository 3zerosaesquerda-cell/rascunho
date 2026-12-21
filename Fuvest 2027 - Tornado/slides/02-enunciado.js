// Slide extra: enunciado completo (não está no roteiro; para tirar,
// apague a linha deste arquivo no index.html)
slide({
  nome: "Enunciado",

  entrar(tl, cena) {
    const box = caixa(`
      <h2>Trajetória de um tornado</h2>
      <p>Um trecho da trajetória de um tornado é delimitado pelos pontos $A(-3,\\,1)$ e $B(3,\\,-1)$
         no plano cartesiano (unidade: km). Um radar em $C(100,\\,50)$ monitora uma região circular
         de raio <span class="raio250">$250$ km</span>.</p>
      <p><b>a)</b> Segundo a trajetória linear do tornado, o ponto $(6,\\,-3)$ seria atingido?</p>
      <p><b>b)</b> Supondo que o tornado, passando por $A$ e $B$, tenha trajetória linear em todo
         o percurso e não perca intensidade após $B$, em que ponto(s) entraria e sairia da região de
         cobertura do radar?</p>
      <p><b>c)</b> Suponha que o tornado seja detectado em $D(750,\\,50)$ e, a partir daí, siga uma
         trajetória linear tangente à região do radar. Que trajetória seria essa?</p>
    `, { y: 980, largura: 920, tamanho: 38, classe: "enunciado" });

    renderMathInElement(box, { delimiters: [{ left: "$", right: "$", display: false }] });

    // a caixa fica visível; quem aparece um por um são os parágrafos
    gsap.set(box, { autoAlpha: 1 });
    const itens = [...box.children];
    gsap.set(itens, { autoAlpha: 0 });
    entra(tl, itens, undefined, { stagger: 0.15 });

    cena.enunciado = itens;   // [título, texto principal, a), b), c)]
    // Não some no fim: no próximo slide o texto principal sobe e fica
  },
});

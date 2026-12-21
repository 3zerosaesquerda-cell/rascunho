// Slide 0: Abertura
// Narração: "Bem-vindo ao Conta que conta, onde as contas vão ficando cada vez mais fáceis!"
slide({
  nome: "0 Abertura",
  entrar(tl, cena) {
    const fundo = fundoSimbolos();
    const materia = etiqueta(`<span class="icone-capa">${m("\\pi")}</span> MATEMÁTICA`, { y: 470, tamanho: 70, giro: -5 });
    materia.classList.add("etiqueta-capa");
    const titulo = caixa("CONTA<br>QUE CONTA", { y: 790, tamanho: 140, classe: "titulo centro" });
    const sub = caixa("onde as contas vão ficando<br>cada vez mais fáceis", { y: 1060, tamanho: 52, cor: COR.suave, classe: "centro" });
    sub.style.lineHeight = "1.3";
    const chip = caixa("USE A CABEÇA", { y: 1235, tamanho: 44, classe: "chip" });
    // mini-conta com os quadradinhos, como marca do quadro
    const az = fileira(3, 540 - 3.5 * PASSO, 1430, COR.azul);
    const am = fileira(2, 540 + 1.5 * PASSO, 1430, COR.amarelo);
    const mais = caixa(m("+"), { x: 540, y: 1430, tamanho: 70 });

    guardar(cena, fundo, materia, titulo, sub, chip, az, am, mais);

    tl.to(fundo, { autoAlpha: 1, duration: 0.8 });
    pula(tl, materia, "<0.1", { ease: "back.out(3)" });
    entra(tl, titulo, "-=0.2", { duration: 0.8 });
    entra(tl, sub, "-=0.3");
    entra(tl, chip, "-=0.2", { ease: "back.out(1.7)" });
    surgir(tl, [...az, mais, ...am], "-=0.1", { stagger: 0.08 });
  },
});

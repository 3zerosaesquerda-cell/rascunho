// Slide 14 do roteiro: Equação da reta (montando y = mx + n)
// Narração: "Agora é só montar a equação. Com o m igual a menos um terço, a reta para de girar;
//            com o n igual a zero, ela passa pela origem. A equação é y igual a menos x sobre 3."
slide({
  nome: "Equação da reta",

  entrar(tl, cena) {
    const p = cena.plano;
    const roxo = (s) => pintar(COR.violeta, s), az = (s) => pintar(COR.azul, s);
    const mRes = cena.mResposta, nRes = cena.nResposta;

    // Limpa as contas e o radar
    sai(tl, [...cena.contasN, cena.rotA]);

    // O enunciado da letra a) vai para o alto (o desenho volta a se mexer, grande no centro)...
    const topo = cena.enunciadoATopo = caixa(cena.enunciadoA.innerHTML,
      { y: 150, largura: 980, tamanho: 36, classe: "enunciado" });
    const t0 = trocar(tl, cena.enunciadoA, topo, { pos: "<", dur: 1.2 });
    tl.to(cena.C, { s: 0, rot: 0, duration: 0.4 }, t0);
    tl.to([cena.circ, cena.raio], { op: 0, duration: 0.4 }, t0);

    // ...e o bloco com m = -1/3 e n = 0 vai junto, logo abaixo dele
    const rt = rect(topo), esc = 0.55;
    const rm = rect(mRes), rn = rect(nRes);
    const linhaY = rt.bottom + 22 + (rm.height * esc) / 2;
    const wm = rm.width * esc, wn = rn.width * esc;
    const destM = { cx: rt.left + wm / 2, cy: linhaY }, destN = { cx: rt.left + wm + 60 + wn / 2, cy: linhaY };
    levar(tl, mRes, { ...destM, escala: esc, pos: t0, de: rm });
    levar(tl, nRes, { ...destN, escala: esc, pos: t0, de: rn });

    // O plano volta grande
    tl.to(p.e, { ...VISTA.reta, duration: 1.6, ease: "power2.inOut" }, t0);
    tl.to([cena.A, cena.B], { s: 1, rot: 1, duration: 0.5 }, "-=0.3");

    // A equação geral, entre o bloco e o desenho
    const yEq = 470;
    const eq0 = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", roxo("m"))}${k("x", "x")} ${k("mais", "{}+{}")} ${k("n", az("n"))}`,
      { y: yEq, tamanho: 84 });
    // o y, o "=", o x e o "+" aparecem; o m e o n descem do bloco lá de cima
    gsap.set([parte(eq0, "m"), parte(eq0, "n")], { autoAlpha: 0 });
    entra(tl, eq0, "-=0.2");
    gsap.set(mRes, { x: destM.cx - rm.cx, y: destM.cy - rm.cy, scale: esc });   // (mede o bloco já no lugar novo)
    gsap.set(nRes, { x: destN.cx - rn.cx, y: destN.cy - rn.cy, scale: esc });
    const tmn = novoRotulo(tl, "+=0.1");
    pisca(tl, [parte(mRes, "m"), parte(nRes, "n")], tmn, { escala: 1.4, vezes: 1, cor: COR.texto });
    voar(tl, parte(mRes, "m"), parte(eq0, "m"), { pos: `${tmn}+=0.35`, dur: 1.1 });
    voar(tl, parte(nRes, "n"), parte(eq0, "n"), { pos: `${tmn}+=0.55`, dur: 1.1 });
    gsap.set([mRes, nRes], { x: 0, y: 0, scale: 1 });

    // A reta entra passeando: muda de inclinação (m) e de altura (n)
    const calma = (t) => Math.pow(1 - t, 1.2);
    const passeio = (qtd, total, f) => Array.from({ length: qtd }, (_, i) => ({
      ...f((i + 1) / qtd), duration: total / qtd, ease: "none",
    }));
    const fm = (t) => 0.4 + calma(t) * 1.3 * Math.sin(2 * Math.PI * 1.2 * t + 1.1);
    const fn = (t) => 1 + calma(t) * 3 * Math.sin(2 * Math.PI * 0.9 * t + 0.3);
    const reta = cena.reta = p.reta(fm(0), fn(0), { cor: COR.laranja });
    const tDanca = tl.duration();
    tl.to(reta, { prog: 1, duration: 1.2, ease: "power1.inOut" }, tDanca);

    // 1) O m vira -1/3 (vem do bloco, violeta, e fica violeta)
    const eqM = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", roxo(String.raw`\dfrac{-1}{3}`))}${k("x", "x")} ${k("mais", "{}+{}")} ${k("n", az("n"))}`,
      { y: yEq, tamanho: 84 });
    const val = parte(mRes, "val");
    pisca(tl, [parte(eq0, "m"), val], "+=1.6", { cor: COR.violeta, escala: 1.3 });
    const tM = substituirPorCima(tl, eq0, eqM, [[val, "m"]]);
    const chegaM = tl.labels[tM];

    // Até o m chegar a reta passeia; quando ele chega, ela fica violeta e para de girar
    tl.to(reta, { keyframes: passeio(50, chegaM - tDanca - 0.4, (t) => ({ m: fm(t), n: fn(t) })) }, tDanca + 0.4);
    tl.to(reta, { m: -1 / 3, duration: 0.7, ease: "power2.out" }, chegaM)
      .to(reta, { cor: COR.violeta, duration: 0.5 }, chegaM);

    // 2) Agora ela só sobe e desce, até o n virar 0
    const eqMN = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", roxo(String.raw`\dfrac{-1}{3}`))}${k("x", "x")} ${k("mais", "{}+{}")} ${k("n", az("0"))}`,
      { y: yEq, tamanho: 84 });
    const zero = parte(nRes, "zero");
    pisca(tl, [parte(eqM, "n"), zero], "+=1.8", { cor: COR.azul, escala: 1.3 });
    const tN = substituirPorCima(tl, eqM, eqMN, [[zero, "n"]]);
    const chegaN = tl.labels[tN];
    const n1 = fn(1);
    const fsobe = (t) => n1 + 3.2 * Math.sin(2 * Math.PI * 1.25 * t) * Math.pow(1 - t, 0.5);
    tl.to(reta, { keyframes: passeio(40, chegaN - chegaM - 0.2, (t) => ({ n: fsobe(t) })) }, chegaM + 0.2);

    // Quando o n chega, a reta para no lugar dela: passa pela origem, que pisca
    tl.to(reta, { n: 0, duration: 0.8, ease: "power2.out" }, chegaN);
    const O = cena.O = p.ponto(0, 0, { cor: COR.azul, raio: 10 });
    tl.to(O, { s: 1, duration: 0.4, ease: "back.out(3)" }, chegaN + 0.6)
      .to(O, { s: 2, duration: 0.2, yoyo: true, repeat: 5, ease: "power1.inOut" }, chegaN + 1);
    // ...e volta a ser a reta de A e B (laranja); A e B pulsam em cima dela
    tl.to(reta, { cor: COR.laranja, duration: 0.6 }, chegaN + 2.2)
      .to([cena.A, cena.B], { s: 1.7, duration: 0.2, yoyo: true, repeat: 1 }, chegaN + 2.3);

    // + 0 some:  y = -1/3 x
    const eqF = cena.eqReta = tex(
      String.raw`${k("y", "y")} ${k("ig", "{}={}")} ${k("m", roxo(String.raw`\dfrac{-1}{3}`))}${k("x", "x")}`,
      { y: yEq, tamanho: 84 });
    transformar(tl, eqMN, eqF, { pos: chegaN + 2.9 });

    // No enunciado, onde ficava o m = -1/3 (e o n = 0), agora fica y = -1/3 x
    const rf = rect(eqF), escF = (rm.height * esc) / rf.height * 1.05;
    const tb = novoRotulo(tl, "+=0.4");
    levar(tl, eqF, { cx: rt.left + (rf.width * escF) / 2, cy: linhaY, escala: escF, pos: tb, de: rf });
    tl.to([mRes, nRes], { autoAlpha: 0, duration: 0.5 }, tb);
    cena.blocoTopo = { left: rt.left, cy: linhaY, escala: escF };
  },
});

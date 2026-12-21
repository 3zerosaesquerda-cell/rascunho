// ============================================================
// Plano cartesiano animável (SVG)
//
// Tudo no plano é guardado como números (limites dos eixos, posição dos
// pontos, quanto do círculo já foi desenhado...). O GSAP anima esses
// números e o plano se redesenha sozinho a cada quadro. Por isso dá para
// "andar com a câmera", dar zoom ou mover pontos com um simples tl.to().
//
//   const p = new Plano({ ...VISTA.inicial });
//   tl.to(p.e, { xmin: -10, xmax: 10, duration: 1 });   // zoom
//   const A = p.ponto(-3, 1, { rotulo: "A" });
//   tl.to(A, { s: 1 });                                  // ponto aparece
// ============================================================

// Enquadramentos usados nos slides (posição no palco + limites dos eixos)
const VISTA = {
  inicial: { x: 60, y: 520, w: 960, h: 960, xmin: -4.6, xmax: 4.6, ymin: -4.6, ymax: 4.6 },
  radar:   { x: 60, y: 520, w: 960, h: 960, xmin: -200, xmax: 400, ymin: -250, ymax: 350 },
  canto:   { x: 40, y: 130, w: 380, h: 380 },  // plano pequeno no canto (mantém os limites)
  // Layout "imagem à esquerda + enunciado à direita", no alto da tela (mantém os limites)
  esquerda:       { x: 20, y: 140, w: 580, h: 580 },
  esquerdaTitulo: { x: 20, y: 250, w: 580, h: 580 },  // idem, abaixo do título "Entendendo o enunciado"
  reta:    { x: 60, y: 610, w: 960, h: 960, xmin: -8, xmax: 8, ymin: -8, ymax: 8 },
  tangentes: { x: 60, y: 560, w: 960, h: 960, xmin: -200, xmax: 800, ymin: -450, ymax: 550 },
};

const SVGNS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs = {}, pai) {
  const e = document.createElementNS(SVGNS, tag);
  for (const nome in attrs) e.setAttribute(nome, attrs[nome]);
  if (pai) pai.appendChild(e);
  return e;
}

// Espaço "bonito" entre as marcações dos eixos (1, 2, 5, 10, 20, 50...)
function passoBonito(intervalo) {
  const alvo = intervalo / 8;
  const base = Math.pow(10, Math.floor(Math.log10(alvo)));
  let melhor = base;
  for (const mult of [1, 2, 5, 10]) {
    if (Math.abs(Math.log(mult * base / alvo)) < Math.abs(Math.log(melhor / alvo))) melhor = mult * base;
  }
  return melhor;
}

// Número com o sinal de menos tipográfico (−)
function fmt(v) {
  const r = Math.round(v * 1e6) / 1e6;
  return (r < 0 ? "−" : "") + Math.abs(r);
}

let _idPlano = 0;

class Plano {
  constructor(opcoes = {}) {
    // e = estado animável. abre: 0 = eixos fechados, 1 = abertos. grade: opacidade da grade.
    this.e = Object.assign({ x: 60, y: 520, w: 960, h: 960, xmin: -5, xmax: 5, ymin: -5, ymax: 5, abre: 1, grade: 0 }, opcoes);

    const id = "corte" + (_idPlano++);
    this.svg = svgEl("svg", { class: "plano", width: LARGURA, height: ALTURA, viewBox: `0 0 ${LARGURA} ${ALTURA}` }, palco);
    const clip = svgEl("clipPath", { id }, svgEl("defs", {}, this.svg));
    this.corte = svgEl("rect", {}, clip);
    this.gGrade = svgEl("g", { class: "grade" }, this.svg);
    this.gEixos = svgEl("g", {}, this.svg);
    this.gCortado = svgEl("g", { "clip-path": `url(#${id})` }, this.svg); // retas ficam só dentro do plano
    this.gObjetos = svgEl("g", {}, this.svg);

    this.objs = [];
    Plano.todos.push(this);
    this.desenhar();
  }

  // Escala dos textos e pontos (1 = plano de 960 px de largura)
  get k() { return this.e.w / 960; }

  // Converte coordenadas do plano em pixels do palco
  px(x) { const e = this.e; return e.x + (x - e.xmin) / (e.xmax - e.xmin) * e.w; }
  py(y) { const e = this.e; return e.y + (e.ymax - y) / (e.ymax - e.ymin) * e.h; }
  tamX(d) { return d / (this.e.xmax - this.e.xmin) * this.e.w; }
  tamY(d) { return d / (this.e.ymax - this.e.ymin) * this.e.h; }

  desenhar() {
    const e = this.e;
    const chave = [e.x, e.y, e.w, e.h, e.xmin, e.xmax, e.ymin, e.ymax, e.abre, e.grade].join();
    if (chave !== this._chave) {   // só redesenha os eixos se algo mudou
      this._chave = chave;
      this.desenharEixos();
    }
    for (const o of this.objs) o.desenhar();
  }

  desenharEixos() {
    const e = this.e, k = this.k, a = e.abre;
    const sx = passoBonito(e.xmax - e.xmin), sy = passoBonito(e.ymax - e.ymin);
    for (const [n, v] of Object.entries({ x: e.x, y: e.y, width: e.w, height: e.h })) this.corte.setAttribute(n, v);

    // Grade
    let grade = "";
    if (e.grade > 0) {
      for (let i = Math.ceil(e.xmin / sx); i * sx <= e.xmax; i++) {
        const X = this.px(i * sx);
        grade += `<line x1="${X}" y1="${e.y}" x2="${X}" y2="${e.y + e.h}"/>`;
      }
      for (let i = Math.ceil(e.ymin / sy); i * sy <= e.ymax; i++) {
        const Y = this.py(i * sy);
        grade += `<line x1="${e.x}" y1="${Y}" x2="${e.x + e.w}" y2="${Y}"/>`;
      }
    }
    this.gGrade.innerHTML = grade;
    this.gGrade.setAttribute("opacity", e.grade);

    // Eixos: abrem do centro para fora conforme `abre` vai de 0 a 1
    let s = "";
    if (a > 0) {
      const limitar = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
      const ox = limitar(this.px(0), e.x, e.x + e.w), oy = limitar(this.py(0), e.y, e.y + e.h);
      const xa = ox - (ox - e.x) * a, xb = ox + (e.x + e.w - ox) * a;
      const ya = oy - (oy - e.y) * a, yb = oy + (e.y + e.h - oy) * a;
      const lw = 3 * Math.max(k, 0.5), seta = 16 * k, fs = 26 * k, tk = 8 * k, margem = 40 * k;

      s += `<line class="eixo" x1="${xa}" y1="${oy}" x2="${xb}" y2="${oy}" stroke-width="${lw}"/>`;
      s += `<line class="eixo" x1="${ox}" y1="${ya}" x2="${ox}" y2="${yb}" stroke-width="${lw}"/>`;
      s += `<polygon class="seta" points="${xb + 2},${oy} ${xb - seta},${oy - seta * 0.55} ${xb - seta},${oy + seta * 0.55}"/>`;
      s += `<polygon class="seta" points="${ox},${ya - 2} ${ox - seta * 0.55},${ya + seta} ${ox + seta * 0.55},${ya + seta}"/>`;
      s += `<text class="nome-eixo" x="${xb - 6 * k}" y="${oy - 20 * k}" font-size="${34 * k}" text-anchor="end">x</text>`;
      s += `<text class="nome-eixo" x="${ox + 18 * k}" y="${ya + 30 * k}" font-size="${34 * k}">y</text>`;

      for (let i = Math.ceil(e.xmin / sx); i * sx <= e.xmax; i++) {
        const v = i * sx, X = this.px(v);
        if (i === 0 || X < xa || X > xb || X > e.x + e.w - margem || X < e.x + margem * 0.3) continue;
        s += `<line class="eixo" x1="${X}" y1="${oy - tk}" x2="${X}" y2="${oy + tk}" stroke-width="${lw * 0.7}"/>`;
        s += `<text class="marca" x="${X}" y="${oy + tk + fs}" font-size="${fs}" text-anchor="middle">${fmt(v)}</text>`;
      }
      for (let i = Math.ceil(e.ymin / sy); i * sy <= e.ymax; i++) {
        const v = i * sy, Y = this.py(v);
        if (i === 0 || Y < ya || Y > yb || Y < e.y + margem || Y > e.y + e.h - margem * 0.3) continue;
        s += `<line class="eixo" x1="${ox - tk}" y1="${Y}" x2="${ox + tk}" y2="${Y}" stroke-width="${lw * 0.7}"/>`;
        s += `<text class="marca" x="${ox - tk - 6 * k}" y="${Y + fs * 0.35}" font-size="${fs}" text-anchor="end">${fmt(v)}</text>`;
      }
    }
    this.gEixos.innerHTML = s;
    this.gEixos.setAttribute("opacity", Math.min(1, a * 1.5));
  }

  // ---------------- Objetos do plano ----------------
  // Cada objeto é um conjunto de números que o GSAP pode animar.

  // Ponto. Animáveis: x, y, s (tamanho, 0 = escondido), rot (rótulo, 0 a 1)
  ponto(x, y, { cor = COR.amarelo, raio = 12, rotulo = "", dx = 0, dy = -28, ancora = "middle", pulsa = false } = {}) {
    const p = this;
    const g = svgEl("g", {}, this.gObjetos);
    const anel = svgEl("circle", { fill: "none", stroke: cor }, g);
    const bola = svgEl("circle", { fill: cor, style: `filter: drop-shadow(0 0 6px ${cor})` }, g);
    const txt = svgEl("text", { fill: cor, "text-anchor": ancora }, g);
    txt.textContent = rotulo;
    const obj = {
      x, y, s: 0, rot: 0, raio, dx, dy, pulsa,
      desenhar() {
        const kk = Math.max(p.k, 0.45);
        g.setAttribute("transform", `translate(${p.px(this.x)},${p.py(this.y)})`);
        bola.setAttribute("r", Math.max(0, this.raio * kk * this.s));
        if (this.pulsa && this.s > 0) {          // anel que pulsa sem parar
          const f = (performance.now() / 1300) % 1;
          anel.setAttribute("r", this.raio * kk * (1 + 2.2 * f));
          anel.setAttribute("stroke-width", 3 * kk);
          anel.setAttribute("opacity", (1 - f) * Math.min(1, this.s));
        } else {
          anel.setAttribute("opacity", 0);
        }
        txt.setAttribute("x", this.dx * p.k);
        txt.setAttribute("y", this.dy * p.k);
        txt.setAttribute("font-size", 34 * p.k);
        txt.setAttribute("opacity", this.rot);
      },
    };
    this.objs.push(obj);
    return obj;
  }

  // Circunferência desenhada por um "laser".
  // Animáveis: prog (0 a 1, quanto já foi desenhado), feixe (laser), preench (fundo), op
  circulo(cx, cy, r, { cor = COR.azul } = {}) {
    const p = this;
    const g = svgEl("g", {}, this.gObjetos);
    const fundo = svgEl("ellipse", { fill: cor }, g);
    const arco = svgEl("ellipse", { fill: "none", stroke: cor, pathLength: 1, "stroke-linecap": "butt", style: `filter: drop-shadow(0 0 8px ${cor})` }, g);
    const feixe = svgEl("line", { stroke: cor, style: `filter: drop-shadow(0 0 6px ${cor})` }, g);
    const ponta = svgEl("circle", { fill: "#fff", style: `filter: drop-shadow(0 0 10px ${cor})` }, g);
    const obj = {
      // ang: posição do feixe (0 a 1 = uma volta). Negativo = o feixe acompanha o desenho (prog).
      cx, cy, r, prog: 0, feixe: 0, preench: 0, op: 1, ang: -1,
      desenhar() {
        const X = p.px(this.cx), Y = p.py(this.cy), rx = p.tamX(this.r), ry = p.tamY(this.r), kk = Math.max(p.k, 0.45);
        for (const el of [fundo, arco]) {
          el.setAttribute("cx", X); el.setAttribute("cy", Y);
          el.setAttribute("rx", rx); el.setAttribute("ry", ry);
        }
        fundo.setAttribute("fill-opacity", 0.12 * this.preench * this.op);
        arco.setAttribute("stroke-width", 5 * kk);
        arco.setAttribute("stroke-dasharray", `${this.prog} 1`);
        arco.setAttribute("opacity", this.prog > 0 ? this.op : 0);
        const ang = (this.ang >= 0 ? this.ang : this.prog) * 2 * Math.PI, tx = X + rx * Math.cos(ang), ty = Y + ry * Math.sin(ang);
        feixe.setAttribute("x1", X); feixe.setAttribute("y1", Y);
        feixe.setAttribute("x2", tx); feixe.setAttribute("y2", ty);
        feixe.setAttribute("stroke-width", 3 * kk);
        feixe.setAttribute("opacity", this.feixe * this.op);
        ponta.setAttribute("cx", tx); ponta.setAttribute("cy", ty);
        ponta.setAttribute("r", 8 * kk);
        ponta.setAttribute("opacity", this.feixe * this.op);
      },
    };
    this.objs.push(obj);
    return obj;
  }

  // Reta y = m·x + n, desenhada da esquerda para a direita. Animáveis: prog, op, m, n
  reta(m, n, { cor = COR.laranja, largura = 5 } = {}) {
    const p = this;
    const linha = svgEl("line", { stroke: cor, "stroke-linecap": "round", style: `filter: drop-shadow(0 0 6px ${cor})` }, this.gCortado);
    const obj = {
      m, n, prog: 0, op: 1, cor,   // cor também é animável (ex.: laranja -> violeta)
      desenhar() {
        if (this.cor !== this._cor) {
          this._cor = this.cor;
          linha.setAttribute("stroke", this.cor);
          linha.setAttribute("style", `filter: drop-shadow(0 0 6px ${this.cor})`);
        }
        const e = p.e, xa = e.xmin, xb = e.xmin + (e.xmax - e.xmin) * this.prog;
        linha.setAttribute("x1", p.px(xa)); linha.setAttribute("y1", p.py(this.m * xa + this.n));
        linha.setAttribute("x2", p.px(xb)); linha.setAttribute("y2", p.py(this.m * xb + this.n));
        linha.setAttribute("stroke-width", largura * Math.max(p.k, 0.45));
        linha.setAttribute("opacity", this.prog > 0 ? this.op : 0);
      },
    };
    this.objs.push(obj);
    return obj;
  }

  // Segmento de (x1, y1) até (x2, y2). Animáveis: prog, op
  segmento(x1, y1, x2, y2, { cor = COR.suave, largura = 4, tracejado = false } = {}) {
    const p = this;
    const linha = svgEl("line", { stroke: cor, "stroke-linecap": "round" }, this.gObjetos);
    const obj = {
      x1, y1, x2, y2, prog: 0, op: 0,
      desenhar() {
        const kk = Math.max(p.k, 0.45);
        const xf = this.x1 + (this.x2 - this.x1) * this.prog, yf = this.y1 + (this.y2 - this.y1) * this.prog;
        linha.setAttribute("x1", p.px(this.x1)); linha.setAttribute("y1", p.py(this.y1));
        linha.setAttribute("x2", p.px(xf)); linha.setAttribute("y2", p.py(yf));
        linha.setAttribute("stroke-width", largura * kk);
        if (tracejado) linha.setAttribute("stroke-dasharray", `${12 * kk} ${10 * kk}`);
        linha.setAttribute("opacity", this.op);
      },
    };
    this.objs.push(obj);
    return obj;
  }

  // Linha por vários pontos [[x, y], ...] (triângulos, ângulo reto, arcos).
  // fechado: liga o último ao primeiro. preench: opacidade do fundo (0 = sem fundo). Animável: op
  poligono(pts, { cor = COR.azul, largura = 4, fechado = false, preench = 0 } = {}) {
    const p = this;
    const el = svgEl(fechado ? "polygon" : "polyline", {
      stroke: largura ? cor : "none", fill: preench ? cor : "none", "stroke-linejoin": "round", "stroke-linecap": "round",
    }, this.gObjetos);
    const obj = {
      pts, op: 0,
      desenhar() {
        el.setAttribute("points", this.pts.map(([x, y]) => `${p.px(x)},${p.py(y)}`).join(" "));
        el.setAttribute("stroke-width", largura * Math.max(p.k, 0.45));
        if (preench) el.setAttribute("fill-opacity", preench);
        el.setAttribute("opacity", this.op);
      },
    };
    this.objs.push(obj);
    return obj;
  }

  // Texto preso a uma coordenada do plano. Animáveis: op, x, y
  // fonte: outra família de fonte, por exemplo "KaTeX_Math" para letras gregas iguais às das fórmulas
  texto(x, y, conteudo, { cor = COR.suave, tamanho = 32, dx = 0, dy = 0, ancora = "middle", fonte } = {}) {
    const p = this;
    const t = svgEl("text", { fill: cor, "text-anchor": ancora }, this.gObjetos);
    if (fonte) t.style.fontFamily = fonte;
    t.textContent = conteudo;
    const obj = {
      x, y, op: 0,
      desenhar() {
        t.setAttribute("x", p.px(this.x) + dx * p.k);
        t.setAttribute("y", p.py(this.y) + dy * p.k);
        t.setAttribute("font-size", tamanho * p.k);
        t.setAttribute("opacity", this.op);
      },
    };
    this.objs.push(obj);
    return obj;
  }
}

Plano.todos = [];

// Posição no palco de um ponto (x, y) do plano, para um enquadramento dado.
// Serve para colocar textos HTML ao lado de pontos.
Plano.tela = (v, x, y) => ({
  x: v.x + (x - v.xmin) / (v.xmax - v.xmin) * v.w,
  y: v.y + (v.ymax - y) / (v.ymax - v.ymin) * v.h,
});

// Redesenha todos os planos a cada quadro
gsap.ticker.add(() => Plano.todos.forEach(p => p.desenhar()));

// ---------------- Animações prontas para o plano ----------------

// Ponto aparece. queda > 0: cai de cima e quica (em unidades do plano)
function pularPonto(tl, pt, pos, { queda = 0 } = {}) {
  const t = novoRotulo(tl, pos);
  if (queda) {
    tl.fromTo(pt, { y: pt.y + queda }, { y: pt.y, duration: 0.9, ease: "bounce.out", immediateRender: false }, t);
    tl.to(pt, { s: 1, duration: 0.25, ease: "power2.out" }, t);
  } else {
    tl.to(pt, { s: 1, duration: 0.6, ease: "back.out(3)" }, t);
  }
  tl.to(pt, { rot: 1, duration: 0.4 }, `${t}+=0.4`);
  return t;
}

// Bolinha quica de (x1, y1) até (x2, y2)
function quicar(tl, bola, [x1, y1], [x2, y2], { altura = 1.2, dur = 0.9, pos } = {}) {
  const t = novoRotulo(tl, pos);
  const topo = Math.max(y1, y2) + altura;
  tl.to(bola, { x: x2, duration: dur, ease: "none" }, t)
    .to(bola, { keyframes: [
      { y: topo, duration: dur / 2, ease: "power2.out" },
      { y: y2,   duration: dur / 2, ease: "power2.in" },
    ] }, t);
  return t;
}

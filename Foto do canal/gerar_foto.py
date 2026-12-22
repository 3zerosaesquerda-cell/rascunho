# Foto do canal: nó de trevo em malha amarela sobre o fundo azul dos vídeos.
# Uso: python no_trevo.py saida.png
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

LADO = 1080          # tamanho final
SS = 3               # superamostragem (antisserrilhado)
W = LADO * SS
NU, NV = 150, 18     # divisões ao longo do nó e em volta do tubo
RAIO = 0.62          # grossura do tubo
AMARELO = np.array([255, 194, 58])

# ---- curva do nó de trevo e um referencial que não torce (transporte paralelo) ----
t = np.linspace(0, 2 * np.pi, NU, endpoint=False)
C = np.stack([np.sin(t) + 2 * np.sin(2 * t), np.cos(t) - 2 * np.cos(2 * t), -np.sin(3 * t)], 1)
T = np.roll(C, -1, 0) - np.roll(C, 1, 0)
T /= np.linalg.norm(T, axis=1, keepdims=True)
N = np.zeros_like(C)
n = np.cross(T[0], [0, 0, 1.0]); n /= np.linalg.norm(n); N[0] = n
for i in range(1, NU):
    n = N[i - 1] - np.dot(N[i - 1], T[i]) * T[i]
    N[i] = n / np.linalg.norm(n)
# corrige a torção que sobra ao fechar a volta
nf = N[-1] - np.dot(N[-1], T[0]) * T[0]; nf /= np.linalg.norm(nf)
ang = np.arctan2(np.dot(np.cross(nf, N[0]), T[0]), np.dot(nf, N[0]))
B = np.cross(T, N)
rot = ang * np.arange(NU) / NU
N, B = N * np.cos(rot)[:, None] + B * np.sin(rot)[:, None], -N * np.sin(rot)[:, None] + B * np.cos(rot)[:, None]

v = np.linspace(0, 2 * np.pi, NV, endpoint=False)
P = C[:, None, :] + RAIO * (np.cos(v)[None, :, None] * N[:, None, :] + np.sin(v)[None, :, None] * B[:, None, :])

# ---- vista: gira para um lóbulo ficar embaixo e inclina um pouco ----
def girar(eixo, a):
    c, s = np.cos(a), np.sin(a)
    if eixo == "z": return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
    if eixo == "x": return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
R = girar("x", np.radians(-18)) @ girar("z", np.radians(0))
P = P @ R.T

# perspectiva leve; z positivo = mais perto
dist = 14.0
esc = (P[..., 2] * 0 + dist) / (dist - P[..., 2])
X, Y = P[..., 0] * esc, P[..., 1] * esc
cx, cy = (X.max() + X.min()) / 2, (Y.max() + Y.min()) / 2
ext = max(X.max() - X.min(), Y.max() - Y.min())
k = W * 0.70 / ext   # o nó cabe no círculo da foto de perfil
SX = (X - cx) * k + W / 2
SY = -(Y - cy) * k + W / 2

# ---- fundo: o mesmo degradê azul dos vídeos ----
yy, xx = np.mgrid[0:W, 0:W]
d = np.sqrt(((xx - W * 0.5) / W) ** 2 + ((yy - W * 0.42) / W) ** 2) / 0.62
d = np.clip(d, 0, 1)[..., None]
fundo = (np.array([0x1a, 0x2d, 0x5e]) * (1 - d) + np.array([0x0b, 0x16, 0x30]) * d).astype(np.uint8)
img = Image.fromarray(fundo, "RGB")
linhas = Image.new("RGB", (W, W), (0, 0, 0))
dl, di = ImageDraw.Draw(linhas), ImageDraw.Draw(img)

# ---- quadradinhos do fundo para a frente (os da frente escondem os de trás) ----
quads = []
for i in range(NU):
    for j in range(NV):
        a, b, c, e = (i, j), ((i + 1) % NU, j), ((i + 1) % NU, (j + 1) % NV), (i, (j + 1) % NV)
        z = np.mean([P[p][2] for p in (a, b, c, e)])
        # quanto o quadradinho está virado para a câmera (para dar volume)
        u1 = P[b] - P[a]; u2 = P[e] - P[a]
        nrm = np.cross(u1, u2); nrm /= np.linalg.norm(nrm) + 1e-9
        quads.append((z, [a, b, c, e], abs(nrm[2])))
quads.sort(key=lambda q: q[0])
larg = int(3.4 * SS)
for z, pts, luz in quads:
    poly = [(SX[p], SY[p]) for p in pts]
    # recheio escuro (esconde o que está atrás), um pouco mais claro quando de frente
    tom = (0x0c + int(14 * luz), 0x18 + int(18 * luz), 0x38 + int(26 * luz))
    di.polygon(poly, fill=tom)
    dl.polygon(poly, fill=(0, 0, 0))
    cor = tuple((AMARELO * (0.45 + 0.55 * luz)).astype(int))
    dl.line(poly + [poly[0]], fill=cor, width=larg, joint="curve")
    di.line(poly + [poly[0]], fill=cor, width=larg, joint="curve")

# ---- brilho em volta das linhas ----
brilho = linhas.filter(ImageFilter.GaussianBlur(9 * SS))
arr = np.clip(np.asarray(img, dtype=np.float32) + 0.55 * np.asarray(brilho, dtype=np.float32), 0, 255).astype(np.uint8)
Image.fromarray(arr).resize((LADO, LADO), Image.LANCZOS).save(sys.argv[1])
print("ok")

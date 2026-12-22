# Gera o nó de trevo como modelo 3D (o mesmo tubo da foto do canal).
#   no-trevo.stl  sólido fechado, para impressora 3D (medidas em milímetros)
#   no-trevo.obj  para Blender, Visualizador 3D do Windows etc.
# Uso: python gerar_modelo_3d.py
import struct
from pathlib import Path
import numpy as np

NU, NV = 240, 32       # divisões ao longo do nó e em volta do tubo (mais = mais liso)
RAIO = 0.57            # grossura do tubo (0.57: sobra ~1 mm entre os trechos nos cruzamentos; 0.607 já encosta)
LARGURA_MM = 100       # largura final do modelo, em mm

# curva do nó de trevo + referencial sem torção (transporte paralelo)
t = np.linspace(0, 2 * np.pi, NU, endpoint=False)
C = np.stack([np.sin(t) + 2 * np.sin(2 * t), np.cos(t) - 2 * np.cos(2 * t), -np.sin(3 * t)], 1)
T = np.roll(C, -1, 0) - np.roll(C, 1, 0)
T /= np.linalg.norm(T, axis=1, keepdims=True)
N = np.zeros_like(C)
n = np.cross(T[0], [0, 0, 1.0]); N[0] = n / np.linalg.norm(n)
for i in range(1, NU):
    n = N[i - 1] - np.dot(N[i - 1], T[i]) * T[i]
    N[i] = n / np.linalg.norm(n)
nf = N[-1] - np.dot(N[-1], T[0]) * T[0]; nf /= np.linalg.norm(nf)
ang = np.arctan2(np.dot(np.cross(nf, N[0]), T[0]), np.dot(nf, N[0]))
B = np.cross(T, N)
rot = ang * np.arange(NU) / NU
N, B = N * np.cos(rot)[:, None] + B * np.sin(rot)[:, None], -N * np.sin(rot)[:, None] + B * np.cos(rot)[:, None]

v = np.linspace(0, 2 * np.pi, NV, endpoint=False)
P = C[:, None, :] + RAIO * (np.cos(v)[None, :, None] * N[:, None, :] + np.sin(v)[None, :, None] * B[:, None, :])
P = P.reshape(-1, 3)
P -= (P.max(0) + P.min(0)) / 2
P *= LARGURA_MM / (P[:, 0].max() - P[:, 0].min())
P[:, 2] -= P[:, 2].min()        # apoiado no z = 0 (mesa da impressora)

# triângulos (dois por quadradinho), virados para fora
idx = lambda i, j: (i % NU) * NV + (j % NV)
tris = []
for i in range(NU):
    for j in range(NV):
        a, b, c, d = idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)
        tris += [(a, b, c), (a, c, d)]
tris = np.array(tris)
# confere a orientação: com as normais para fora, o volume calculado dá positivo
def volume(tr):
    a, b, c = P[tr[:, 0]], P[tr[:, 1]], P[tr[:, 2]]
    return np.einsum("ij,ij->i", a, np.cross(b, c)).sum() / 6
if volume(tris) < 0:
    tris = tris[:, ::-1]

pasta = Path(__file__).parent
# STL binário
with open(pasta / "no-trevo.stl", "wb") as f:
    f.write(b"No de trevo - Conta que conta".ljust(80, b" "))
    f.write(struct.pack("<I", len(tris)))
    for tri in tris:
        a, b, c = P[tri]
        nn = np.cross(b - a, c - a); nn /= np.linalg.norm(nn) + 1e-12
        f.write(struct.pack("<12fH", *nn, *a, *b, *c, 0))
# OBJ
with open(pasta / "no-trevo.obj", "w") as f:
    f.write("# No de trevo (medidas em mm)\n")
    f.writelines(f"v {x:.4f} {y:.4f} {z:.4f}\n" for x, y, z in P)
    f.writelines(f"f {a + 1} {b + 1} {c + 1}\n" for a, b, c in tris)

ext = P.max(0) - P.min(0)
print(f"{len(P)} vértices, {len(tris)} triângulos; tamanho {ext[0]:.1f} x {ext[1]:.1f} x {ext[2]:.1f} mm")

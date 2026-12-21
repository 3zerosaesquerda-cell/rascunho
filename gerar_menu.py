# Cria o index.html e o README.md da pasta yt: a lista com todos os vídeos, do mais novo para o mais antigo.
# Cada pasta com um index.html dentro vira um item. Se o nome termina em dia-mês-ano, a data vai para a lista.
import html, re
from pathlib import Path
from urllib.parse import quote

raiz = Path(__file__).parent
videos = []
for pasta in raiz.iterdir():
    if not (pasta / "index.html").exists():
        continue
    m = re.search(r"^(.*?)\s*(\d{2})-(\d{2})-(\d{4})$", pasta.name)
    nome = m[1] if m else pasta.name
    data = f"{m[2]}/{m[3]}/{m[4]}" if m else ""
    ordem = m[4] + m[3] + m[2] if m else ""
    contas = []
    for js in sorted((pasta / "slides").glob("*.js")):
        contas += re.findall(r'nome: "(?:[\d.]+ Pergunta|Conta \d+): ([^"]+)"', js.read_text(encoding="utf-8"))
    videos.append((ordem, pasta.name, nome, data, " · ".join(contas)))

videos.sort(reverse=True)
itens = "\n".join(
    f'<a href="{quote(p)}/index.html"><b>{html.escape(d or n)}</b>'
    + (f"<span>{html.escape(n)}</span>" if d else "")
    + (f"<small>{html.escape(c)}</small>" if c else "") + "</a>"
    for _, p, n, d, c in videos)

(raiz / "index.html").write_text(f"""<!DOCTYPE html>
<html lang="pt-br"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Meus vídeos</title>
<style>
*{{box-sizing:border-box}}
body{{margin:0;min-height:100vh;background:#0b1630;color:#fff;font:18px/1.4 Georgia,serif}}
main{{max-width:620px;margin:auto;padding:36px 18px 60px}}
h1{{font-size:34px;margin:0 0 22px}}
a{{display:block;color:#fff;text-decoration:none;padding:18px 20px;margin-bottom:14px;background:#182750;border-radius:16px}}
a:active,a:focus-visible{{background:#24386e;outline:3px solid #ffc23a}}
b{{display:block;font-size:25px;color:#ffc23a}}
span{{display:block}}
small{{display:block;margin-top:4px;color:#c9d4f0;font-size:16px}}
</style></head><body><main><h1>Meus vídeos</h1>
{itens}
</main></body></html>
""", encoding="utf-8")
# README.md: os links clicáveis na página do repositório no GitHub
site = "https://3zerosaesquerda-cell.github.io/rascunho/"
linhas = "\n".join(
    f"- [{n}{' · ' + d if d else ''}]({site}{quote(p)}/index.html)" + (f": {c}" if c else "")
    for _, p, n, d, c in videos)
(raiz / "README.md").write_text(f"# Meus vídeos\n\n## [▶ Abrir o site]({site})\n\n{linhas}\n", encoding="utf-8")

print(len(videos), "videos na lista")

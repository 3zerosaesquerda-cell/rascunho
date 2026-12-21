@echo off
rem Dois cliques: atualiza a lista e manda tudo para o site.
cd /d "%~dp0"
python gerar_menu.py || goto erro
git add -A || goto erro
git diff --cached --quiet || git commit -q -m "Atualiza os videos" || goto erro
git push origin main || goto erro
echo.
echo Pronto! O site atualiza em 1 ou 2 minutos.
pause
exit /b
:erro
echo.
echo Algo deu errado. Copie a mensagem acima e mande para o Claude.
pause

---
# ====== MODELO DE JOGO ======
# 1. Copie esta pasta para src/content/jogos/<semestre>/ (ex.: src/content/jogos/2027-1/)
# 2. Renomeie a pasta com o nome do jogo em minúsculas e com hífens (vira a URL).
# 3. Coloque capa.jpg (16:9, ex.: 1280x720) e as capturas em screenshots/.
# 4. Preencha os campos abaixo e apague os que forem opcionais e não usados.

titulo: "Nome do Jogo"
resumo: "Uma frase curta que aparece nos cards (máx. 160 caracteres)."
equipe: ["Integrante 1", "Integrante 2"]
generos: ["Ação"]                 # livre: Ação, Puzzle, Plataforma, Aventura…
engine: "Godot"                   # opcional: Godot, Unity, GameMaker…
capa: ./capa.jpg
screenshots:                      # opcional
  - ./screenshots/1.jpg
youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"   # opcional (link ou só o ID)
downloads:                        # link para onde o jogo está hospedado
  - url: "https://drive.google.com/file/d/XXXXXXXX/view"   # Drive, itch.io, OneDrive…
    # observacao: "Texto opcional exibido abaixo do botão."
controles: |                      # opcional, uma linha por comando
  WASD: mover
  Espaço: pular
requisitos: "Windows 10+, 4 GB de RAM"   # opcional
destaque: false                   # true = aparece no topo da página inicial
---

Descrição completa do jogo, em Markdown. Pode ter **negrito**, listas,
subtítulos (### Título) e links.

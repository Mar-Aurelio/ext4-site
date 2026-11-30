# Como adicionar os jogos de um novo semestre

Este guia é para quem for atualizar o site nos próximos semestres.
Não é preciso saber programar: tudo é feito copiando pastas e editando um arquivo de texto.

## Visão geral

Cada jogo é uma pasta em `src/content/jogos/<semestre>/<jogo>/` com as informações,
a capa e as capturas de tela. **O executável não fica no site:** o botão de download
leva para um link externo onde o jogo está hospedado (Google Drive, itch.io, OneDrive…).

O semestre vem do **nome da pasta**, sempre no formato `AAAA-1` ou `AAAA-2` (ex.: `2027-1`).
O site cria sozinho a página do semestre, os filtros e o arquivo de semestres.

## Passo a passo

### 1. Prepare os arquivos de cada grupo

Peça a cada grupo:

- **Link de download** do executável para Windows (ex.: `.zip` no Google Drive ou página
  no itch.io). O link precisa estar **público** ("Qualquer pessoa com o link").
  Antes de enviar, o grupo deve testar o jogo num computador **sem a engine instalada**.
- **Capa** em proporção 16:9 (ex.: 1280×720), `.jpg` ou `.png`.
- **Capturas de tela** (de 2 a 6 é o ideal).
- **Link do vídeo no YouTube** (pode ser "Não listado").
- Título, resumo de uma frase, nomes dos integrantes, gêneros, engine e controles.

Use nomes de imagem **sem espaços nem acentos** (ex.: `capa.jpg`).

### 2. Crie a pasta do jogo

1. Copie a pasta `modelos/nome-do-jogo/` para `src/content/jogos/2027-1/`.
2. Renomeie a pasta com o nome do jogo (minúsculas e hífens). Esse nome vira o endereço:
   `src/content/jogos/2027-1/cozinha-caotica/` → `site/jogos/2027-1/cozinha-caotica/`
3. Coloque `capa.jpg` e as capturas em `screenshots/`.
4. Edite o `index.md` seguindo os comentários do modelo.

### 3. Confira os links de download

No campo `downloads:` do `index.md`, coloque o link completo (começando com `https://`):

```yaml
downloads:
  - url: "https://drive.google.com/file/d/XXXXXXXX/view"
```

O botão mostra para qual site o link leva (ex.: "via Google Drive") e abre em uma nova aba.
Abra cada link numa **janela anônima** para garantir que ele não pede login nem permissão.

> Dica: guardar os jogos de todos os semestres numa mesma conta/pasta da disciplina
> (e não na conta pessoal dos alunos) evita que os links parem de funcionar no futuro.

### 4. Confira localmente

```bash
npm install      # só na primeira vez
npm run dev      # abre o site em http://localhost:4321
```

Se algum campo estiver errado (capa faltando, resumo longo demais, link do YouTube
inválido, link de download sem `https://`…), o terminal mostra uma mensagem dizendo
**qual arquivo e qual campo** corrigir.

### 5. Publique

```bash
npm run build
```

Envie a pasta `dist/` para o servidor, conforme o processo definido pelo administrador.

## Tarefas comuns

- **Destacar um jogo na página inicial:** `destaque: true` no `index.md`.
  Se nenhum jogo tiver destaque, a página inicial mostra os jogos do semestre mais recente.
- **Remover um jogo:** apague a pasta dele em `src/content/jogos/`.
- **Trocar o nome da disciplina/universidade:** edite `src/site.config.ts`.
- **Editar a página "Sobre":** edite `src/pages/sobre.md`.
- **Trocar cores do site:** variáveis no topo de `src/styles/global.css`.

## Aviso do Windows (SmartScreen)

Os jogos não têm assinatura digital, então o Windows pode mostrar "O Windows protegeu o
computador". A página de cada jogo já explica como executar mesmo assim
(*Mais informações → Executar assim mesmo*).

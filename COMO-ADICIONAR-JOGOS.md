# Como adicionar os jogos de um novo semestre

Este guia é para quem for atualizar o site nos próximos semestres.
Não é preciso saber programar: tudo é feito copiando pastas e editando um arquivo de texto.

## Visão geral

Cada jogo tem duas partes:

| O quê | Onde fica | Vai para o git? |
|---|---|---|
| Informações, capa e capturas de tela | `src/content/jogos/<semestre>/<jogo>/` | ✅ Sim |
| Arquivo do jogo (`.zip`) | `downloads/<semestre>/` (servida em `/downloads/` no site) | ❌ Não |

O semestre vem do **nome da pasta**, sempre no formato `AAAA-1` ou `AAAA-2` (ex.: `2027-1`).
O site cria sozinho a página do semestre, os filtros e o arquivo de semestres.

## Passo a passo

### 1. Prepare os arquivos de cada grupo

Peça a cada grupo:

- **Executável para Windows em `.zip`** (ex.: `nome-do-jogo.zip`).
  Antes de enviar, o grupo deve testar o zip num computador **sem a engine instalada**.
- **Capa** em proporção 16:9 (ex.: 1280×720), `.jpg` ou `.png`.
- **Capturas de tela** (de 2 a 6 é o ideal).
- **Link do vídeo no YouTube** (pode ser "Não listado").
- Título, resumo de uma frase, nomes dos integrantes, gêneros, engine e controles.

Use nomes de arquivo **sem espaços nem acentos** (ex.: `cozinha-caotica-windows.zip`).

### 2. Crie a pasta do jogo

1. Copie a pasta `modelos/nome-do-jogo/` para `src/content/jogos/2027-1/`.
2. Renomeie a pasta com o nome do jogo (minúsculas e hífens). Esse nome vira o endereço:
   `src/content/jogos/2027-1/cozinha-caotica/` → `site/jogos/2027-1/cozinha-caotica/`
3. Coloque `capa.jpg` e as capturas em `screenshots/`.
4. Edite o `index.md` seguindo os comentários do modelo.

### 3. Coloque os executáveis na pasta de downloads

Copie os `.zip` para `downloads/2027-1/`. O caminho usado no campo `arquivo:` do `index.md`
é relativo a essa pasta (ex.: `arquivo: "2027-1/cozinha-caotica-windows.zip"`).

> O tamanho do arquivo mostrado no botão de download é lido da pasta `downloads/` na hora
> do build. Se os zips não estiverem no computador que gera o site, o site funciona
> normalmente, só não mostra o tamanho. Também é possível apontar para outra pasta:
> `DOWNLOADS_DIR=/caminho/para/downloads npm run build`.

### 4. Confira localmente

```bash
npm install      # só na primeira vez
npm run dev      # abre o site em http://localhost:4321
```

Se algum campo estiver errado (capa faltando, resumo longo demais, link do YouTube
inválido…), o terminal mostra uma mensagem dizendo **qual arquivo e qual campo** corrigir.
Avisos `[downloads] Arquivo não encontrado` indicam um `.zip` que não está na pasta `downloads/`.

### 5. Publique

```bash
npm run build
```

Envie a pasta `dist/` (o site) e os novos zips de `downloads/` para o servidor,
conforme o processo definido pelo administrador.

## Tarefas comuns

- **Destacar um jogo na página inicial:** `destaque: true` no `index.md`.
  Se nenhum jogo tiver destaque, a página inicial mostra os jogos do semestre mais recente.
- **Remover um jogo:** apague a pasta dele em `src/content/jogos/` (e o zip no servidor).
- **Trocar o nome da disciplina/universidade:** edite `src/site.config.ts`.
- **Editar a página "Sobre":** edite `src/pages/sobre.md`.
- **Trocar cores do site:** variáveis no topo de `src/styles/global.css`.

## Aviso do Windows (SmartScreen)

Os jogos não têm assinatura digital, então o Windows pode mostrar "O Windows protegeu o
computador". A página de cada jogo já explica como executar mesmo assim
(*Mais informações → Executar assim mesmo*).

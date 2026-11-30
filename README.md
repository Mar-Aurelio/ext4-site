# Mostra de Jogos

Site estático (feito com [Astro](https://astro.build)) que exibe os jogos criados pelos alunos
da disciplina, com vídeos do YouTube e downloads dos executáveis.

**Para adicionar jogos de um novo semestre, leia [COMO-ADICIONAR-JOGOS.md](COMO-ADICIONAR-JOGOS.md).**

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (primeira vez) |
| `npm run dev` | Site local em `http://localhost:4321` (atualiza ao salvar) |
| `npm run build` | Gera o site final na pasta `dist/` |
| `npm run preview` | Mostra o resultado do build localmente |
| `npm run check` | Verifica erros de tipos/código |

Requer Node.js 22 ou mais recente.

## Estrutura

```
src/
  content/jogos/<semestre>/<jogo>/   ← dados de cada jogo (index.md + imagens)
  content.config.ts                  ← campos aceitos no index.md (validação)
  site.config.ts                     ← nome do site, disciplina, instituição
  pages/                             ← páginas (Início, Catálogo, Jogo, Semestres, Sobre)
  components/                        ← card, player do YouTube, galeria, destaques
  styles/global.css                  ← cores e estilos gerais
downloads/                           ← zips dos jogos (fora do git)
modelos/nome-do-jogo/                ← modelo para copiar ao adicionar um jogo
```

## Publicação

`npm run build` gera o site estático em `dist/`. Para funcionar, o servidor precisa:

- servir o conteúdo de `dist/` na raiz do domínio;
- servir os zips dos jogos em `/downloads/` (mesma estrutura da pasta `downloads/`,
  mantida fora do git e fora de `dist/`).

Antes do primeiro build de produção, ajuste `site` em `astro.config.mjs` com o domínio real.

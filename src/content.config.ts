import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Cada jogo é uma pasta em src/content/jogos/<semestre>/<nome-do-jogo>/
 * contendo um index.md (dados + descrição) e as imagens.
 * O semestre vem do nome da pasta (ex.: "2026-2"), não precisa repetir no arquivo.
 * Este esquema valida os dados: se algo estiver errado, o build mostra o erro.
 */

const PLATAFORMAS = ['Windows', 'Linux', 'macOS', 'Android', 'Outro'] as const;

/** Aceita só o ID ("dQw4w9WgXcQ") ou qualquer link do YouTube e devolve o ID. */
const youtube = z
  .string()
  .transform((valor, ctx) => {
    const v = valor.trim();
    if (/^[\w-]{11}$/.test(v)) return v;
    const m = v.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
    if (m) return m[1];
    ctx.addIssue({ code: 'custom', message: `Link/ID do YouTube inválido: "${valor}"` });
    return z.NEVER;
  });

const jogos = defineCollection({
  loader: glob({
    pattern: '*/*/index.md',
    base: './src/content/jogos',
    // ID = "<semestre>/<pasta-do-jogo>", usado também na URL da página.
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string().min(1),
      resumo: z.string().max(160, 'O resumo deve ter no máximo 160 caracteres.'),
      equipe: z.array(z.string()).min(1, 'Informe pelo menos um integrante.'),
      generos: z.array(z.string()).default([]),
      engine: z.string().optional(),
      capa: image(),
      screenshots: z.array(image()).default([]),
      youtube: youtube.optional(),
      downloads: z
        .array(
          z.object({
            plataforma: z.enum(PLATAFORMAS).default('Windows'),
            url: z.url({
              protocol: /^https?$/,
              error: 'Use o link completo para a página de download, começando com https://',
            }),
            observacao: z.string().optional(),
          }),
        )
        .default([]),
      controles: z.string().optional(),
      requisitos: z.string().optional(),
      destaque: z.boolean().default(false),
    }),
});

export const collections = { jogos };

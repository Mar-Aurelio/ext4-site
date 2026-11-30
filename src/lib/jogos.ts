import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site.config';

export type Jogo = CollectionEntry<'jogos'> & {
  semestre: string;
  slug: string;
};

const PASTA_DOWNLOADS = path.resolve(process.env.DOWNLOADS_DIR ?? 'downloads');

/** Todos os jogos, do semestre mais recente para o mais antigo e em ordem alfabética. */
export async function getJogos(): Promise<Jogo[]> {
  const entradas = await getCollection('jogos');
  return entradas
    .map((entrada) => {
      const [semestre, slug] = entrada.id.split('/');
      if (!/^\d{4}-[12]$/.test(semestre)) {
        throw new Error(
          `Pasta de semestre inválida: "src/content/jogos/${semestre}". Use o formato AAAA-1 ou AAAA-2, ex.: "2026-2".`,
        );
      }
      return { ...entrada, semestre, slug };
    })
    .sort((a, b) => b.semestre.localeCompare(a.semestre) || a.data.titulo.localeCompare(b.data.titulo, 'pt-BR'));
}

/** Lista de semestres existentes, do mais recente para o mais antigo. */
export function getSemestres(jogos: Jogo[]): string[] {
  return [...new Set(jogos.map((j) => j.semestre))].sort().reverse();
}

/** "2026-2" -> "2026/2" */
export function nomeSemestre(semestre: string): string {
  return semestre.replace('-', '/');
}

/** "2026-2" -> "2º semestre de 2026" */
export function nomeSemestreLongo(semestre: string): string {
  const [ano, s] = semestre.split('-');
  return `${s}º semestre de ${ano}`;
}

export function urlJogo(jogo: Jogo): string {
  return `/jogos/${jogo.semestre}/${jogo.slug}/`;
}

export function urlSemestre(semestre: string): string {
  return `/semestres/${semestre}/`;
}

export type Download = {
  plataforma: string;
  url: string;
  nomeArquivo: string;
  tamanho?: string;
  observacao?: string;
};

const avisados = new Set<string>();

/** Resolve os downloads do jogo e lê o tamanho de cada arquivo, se ele existir nesta máquina. */
export function getDownloads(jogo: Jogo): Download[] {
  return jogo.data.downloads.map((d) => {
    const caminho = path.join(PASTA_DOWNLOADS, d.arquivo);
    let tamanho: string | undefined;
    try {
      tamanho = formatarBytes(fs.statSync(caminho).size);
    } catch {
      if (!avisados.has(caminho)) {
        avisados.add(caminho);
        console.warn(`\n[downloads] Arquivo não encontrado (o tamanho não será exibido): ${caminho}`);
      }
    }
    return {
      plataforma: d.plataforma,
      url: `${SITE.urlDownloads}/${d.arquivo.split('/').map(encodeURIComponent).join('/')}`,
      nomeArquivo: path.basename(d.arquivo),
      tamanho,
      observacao: d.observacao,
    };
  });
}

function formatarBytes(bytes: number): string {
  const unidades = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  let valor = bytes;
  while (valor >= 1024 && i < unidades.length - 1) {
    valor /= 1024;
    i++;
  }
  return `${valor.toLocaleString('pt-BR', { maximumFractionDigits: i >= 2 ? 1 : 0 })} ${unidades[i]}`;
}

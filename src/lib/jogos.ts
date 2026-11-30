import { getCollection, type CollectionEntry } from 'astro:content';

export type Jogo = CollectionEntry<'jogos'> & {
  semestre: string;
  slug: string;
};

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
  /** Nome amigável do site para onde o link leva (ex.: "Google Drive"). */
  destino: string;
  observacao?: string;
};

const SITES_CONHECIDOS: [RegExp, string][] = [
  [/(^|\.)drive\.google\.com$|(^|\.)docs\.google\.com$/, 'Google Drive'],
  [/(^|\.)itch\.io$/, 'itch.io'],
  [/(^|\.)github\.com$/, 'GitHub'],
  [/(^|\.)onedrive\.live\.com$|^1drv\.ms$|(^|\.)sharepoint\.com$/, 'OneDrive'],
  [/(^|\.)dropbox\.com$/, 'Dropbox'],
  [/(^|\.)mega\.nz$/, 'MEGA'],
  [/(^|\.)gamejolt\.com$/, 'Game Jolt'],
  [/(^|\.)mediafire\.com$/, 'MediaFire'],
];

function nomeDestino(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return SITES_CONHECIDOS.find(([re]) => re.test(host))?.[1] ?? host;
}

/** Links de download do jogo, com o nome do site de destino. */
export function getDownloads(jogo: Jogo): Download[] {
  return jogo.data.downloads.map((d) => ({
    plataforma: d.plataforma,
    url: d.url,
    destino: nomeDestino(d.url),
    observacao: d.observacao,
  }));
}

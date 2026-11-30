// Durante o desenvolvimento (`npm run dev`), serve a pasta de downloads em
// /downloads/ para que os botões de download funcionem localmente.
// Em produção quem serve essa pasta é o servidor web.
import fs from 'node:fs';
import path from 'node:path';

export default function servirDownloads() {
  return {
    name: 'servir-downloads',
    hooks: {
      'astro:server:setup': ({ server }) => {
        const raiz = path.resolve(process.env.DOWNLOADS_DIR ?? 'downloads');
        server.middlewares.use('/downloads', (req, res, next) => {
          const relativo = decodeURIComponent((req.url ?? '/').split('?')[0]);
          const arquivo = path.join(raiz, relativo);
          if (!arquivo.startsWith(raiz + path.sep)) return next();
          fs.stat(arquivo, (erro, info) => {
            if (erro || !info.isFile()) return next();
            res.setHeader('Content-Length', info.size);
            res.setHeader('Content-Disposition', `attachment; filename="${path.basename(arquivo)}"`);
            fs.createReadStream(arquivo).pipe(res);
          });
        });
      },
    },
  };
}

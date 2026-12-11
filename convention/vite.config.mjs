import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const repo=fileURLToPath(new URL('../',import.meta.url));
const preserved={'/privacy':'privacy.html','/privacy.html':'privacy.html','/app-ads.txt':'app-ads.txt','/sudoku/':'sudoku/index.html','/dailyverse':'dailyverse/index.html','/dailyverse/':'dailyverse/index.html','/styles.css':'styles.css','/about.html':'about.html'};
export default defineConfig({
  root: fileURLToPath(new URL('./', import.meta.url)),
  publicDir: fileURLToPath(new URL('../public', import.meta.url)),
  plugins:[{name:'protected-preview-routes',configureServer(server){server.middlewares.use(async(req,res,next)=>{
    const path=new URL(req.url,'http://localhost').pathname;
    const file=preserved[path]||(/^\/assets\/[a-z0-9-]+\.png$/i.test(path)?path.slice(1):null);
    if(!file)return next();
    try{const bytes=await readFile(resolve(repo,file));res.setHeader('Content-Type',file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':file.endsWith('.txt')?'text/plain':'text/html; charset=utf-8');res.end(bytes);}catch(error){next(error);}
  });}}],
  build: { outDir: '../dist-convention', emptyOutDir: true, target: 'es2022' },
});

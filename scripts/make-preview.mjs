// Gera preview/idata-preview.html: uma página única, sem dependências externas
// (exceto fontes), juntando todas as páginas de dist/ com navegação por "#rota".
// Uso: npm run build && npm run preview-artifact
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  if (p === join(DIST, 'admin')) return [];
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('index.html') ? [p] : [];
});

const routeOf = (urlPath) => {
  const clean = urlPath.replace(/^\/|\/$/g, '');
  if (!clean) return 'inicio';
  if (clean.startsWith('noticias/')) return 'n-' + clean.slice('noticias/'.length);
  return clean.replace(/\//g, '-');
};

const dataUri = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const logo = dataUri('public/images/logo-idata.webp', 'image/webp');
const logoDark = dataUri('public/images/logo-idata-dark.webp', 'image/webp');

const fixLinks = (html) => html
  .replace(/src="\/images\/logo-idata-dark\.webp"/g, `src="${logoDark}"`)
  .replace(/src="\/images\/logo-idata\.webp"/g, `src="${logo}"`)
  .replace(/href="(\/[^"]*)"/g, (m, p) => (p.startsWith('//') ? m : `href="#${routeOf(p.split('#')[0])}"`));

const styles = new Set();
const scripts = new Set();
const sections = [];
let shellTop = '', shellBottom = '';
const titles = {};

for (const file of walk(DIST).sort()) {
  const html = readFileSync(file, 'utf8');
  const urlPath = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const route = routeOf(urlPath);
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) styles.add(m[1]);
  for (const m of html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)) scripts.add(m[1]);
  titles[route] = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || 'IDATA';
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1].replace(/<script[\s\S]*?<\/script>/g, '');
  const [before, rest] = body.split(/<main[^>]*>/);
  const [main, after] = rest.split('</main>');
  if (route === 'inicio') {
    shellTop = before.replace(/ class="active"/g, '').replace(/ aria-current="page"/g, '');
    shellBottom = after;
  }
  sections.push(`<section class="route" data-route="${route}"${route === 'inicio' ? '' : ' hidden'}>${main}</section>`);
}

const router = `
(function () {
  var titles = ${JSON.stringify(titles)};
  var routes = document.querySelectorAll('.route');
  var show = function () {
    var r = (location.hash || '#inicio').slice(1);
    if (!document.querySelector('.route[data-route="' + r + '"]')) r = 'inicio';
    routes.forEach(function (s) { s.hidden = s.dataset.route !== r; });
    var top = r.indexOf('n-') === 0 ? 'noticias' : r;
    var groups = { historico: 'o-idata', missao: 'o-idata', coordenacao: 'o-idata', secretaria: 'o-idata' };
    document.querySelectorAll('.main-nav > ul > li > a').forEach(function (a) {
      var h = a.getAttribute('href').slice(1);
      var on = h === top || h === groups[top];
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = titles[r] || 'IDATA';
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resize'));
  };
  window.addEventListener('hashchange', show);
  show();
})();`;

const out = `<title>Site IDATA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@500;600;700&display=swap">
<style>
${[...styles].join('\n')}
.proto-note { font: 500 .72rem/1.3 var(--font-mono); background: var(--lime); color: #0c140d; text-align: center; padding: .4rem max(16px, env(safe-area-inset-right, 0px)) .4rem max(16px, env(safe-area-inset-left, 0px)); }
</style>
${fixLinks(shellTop)}
<main id="conteudo">
${fixLinks(sections.join('\n'))}
</main>
${fixLinks(shellBottom)}
<script>
${[...scripts].join('\n')}
${router}
</script>
`;

mkdirSync('preview', { recursive: true });
writeFileSync('preview/idata-preview.html', out);
console.log('preview/idata-preview.html', (out.length / 1024).toFixed(0) + ' KB', sections.length + ' páginas');

// Gera src/content/knowledge.generated.ts a partir de content/conhecimento/*.md
// (fichas Markdown + YAML). Roda no build: "npm run knowledge".
// Campos internos (status, fonte, confianca, pendente) NÃO vão para o site.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'content', 'conhecimento')
const out = join(root, 'src', 'content', 'knowledge.generated.ts')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inline = (s) =>
  esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')

function parseYaml(block) {
  const data = {}
  for (const line of block.split('\n')) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/)
    if (!m) continue
    let v = m[2].trim()
    if (v.startsWith('[')) {
      v = v.slice(1, -1).split(',').map((x) => x.trim().replace(/^"|"$/g, '')).filter(Boolean)
    } else v = v.replace(/^"|"$/g, '')
    data[m[1]] = v
  }
  return data
}

function mdToHtml(md) {
  const lines = md.split('\n')
  const html = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    if (/^# /.test(line)) { i++; continue } // H1 vem do título
    if (/^\*Atualizado em/.test(line.trim())) { i++; continue } // data vem do YAML
    const h = line.match(/^(#{2,3}) (.*)$/)
    if (h) { html.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue }
    if (/^\|/.test(line)) {
      const rows = []
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++])
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
      const head = cells(rows[0])
      const body = rows.slice(2).map(cells)
      html.push(
        `<div class="kb-table"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>` +
          body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('') +
          '</tbody></table></div>',
      )
      continue
    }
    if (/^- /.test(line)) {
      const items = []
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2))
      html.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`)
      continue
    }
    if (/^\d+\. /.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ''))
      html.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>`)
      continue
    }
    const para = []
    while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. )/.test(lines[i])) para.push(lines[i++].trim())
    html.push(`<p>${inline(para.join(' '))}</p>`)
  }
  return html.join('\n')
}

const entries = readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((f) => {
    const raw = readFileSync(join(dir, f), 'utf-8')
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    if (!m) throw new Error(`${f}: sem cabeçalho YAML`)
    const y = parseYaml(m[1])
    for (const k of ['slug', 'url_sugerida', 'tipo', 'titulo', 'resumo', 'atualizado_em'])
      if (!y[k]) throw new Error(`${f}: falta ${k}`)
    return {
      slug: y.slug,
      path: y.url_sugerida,
      type: y.tipo,
      title: y.titulo,
      description: y.resumo,
      updated: y.atualizado_em,
      related: Array.isArray(y.relacionados) ? y.relacionados : [],
      html: mdToHtml(m[2]),
    }
  })

const slugs = new Set(entries.map((e) => e.slug))
for (const e of entries) for (const r of e.related) if (!slugs.has(r)) throw new Error(`${e.slug}: relacionado inexistente ${r}`)

writeFileSync(
  out,
  `// GERADO por scripts/build-knowledge.mjs a partir de content/conhecimento/*.md. Não editar à mão.\n` +
    `export interface KnowledgeEntry { slug: string; path: string; type: string; title: string; description: string; updated: string; related: string[]; html: string }\n` +
    `export const knowledge: KnowledgeEntry[] = ${JSON.stringify(entries, null, 2)}\n`,
)
// llms.txt: a seção "## Conteúdos" é regenerada a partir das fichas.
const llmsPath = join(root, 'public', 'llms.txt')
const llms = readFileSync(llmsPath, 'utf-8')
const marker = '## Conteúdos\n'
if (!llms.includes(marker)) throw new Error('public/llms.txt sem a seção "## Conteúdos"')
writeFileSync(
  llmsPath,
  llms.slice(0, llms.indexOf(marker) + marker.length) +
    entries.map((e) => `- [${e.title}](https://www.arkaisolutions.com.br${e.path}): ${e.description}`).join('\n') +
    '\n',
)
// sitemap.xml: bloco entre os marcadores é regenerado.
const smPath = join(root, 'public', 'sitemap.xml')
const sm = readFileSync(smPath, 'utf-8')
const ini = sm.indexOf('<!-- conteudos:inicio')
const fim = sm.indexOf('  <!-- conteudos:fim -->')
if (ini < 0 || fim < 0) throw new Error('public/sitemap.xml sem os marcadores de conteúdos')
const lastmod = entries.map((e) => e.updated).sort().at(-1)
const urls = [{ path: '/conhecimento', updated: lastmod }, ...entries]
  .map((e) => `  <url>\n    <loc>https://www.arkaisolutions.com.br${e.path}</loc>\n    <lastmod>${e.updated}</lastmod>\n    <priority>0.7</priority>\n  </url>`)
  .join('\n')
writeFileSync(smPath, sm.slice(0, sm.indexOf('\n', ini) + 1) + urls + '\n' + sm.slice(fim))
console.log(`knowledge: ${entries.length} páginas -> src/content/knowledge.generated.ts`)

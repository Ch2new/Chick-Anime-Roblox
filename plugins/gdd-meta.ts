import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import GithubSlugger from 'github-slugger'
import type { Plugin } from 'vite'
import { assetGroups, type AssetGroup } from '../src/asset-list'
import { glossaryMarkdown, isGlossary } from './glossary'

/**
 * Exposes `virtual:gdd-meta`: per content file, its last-changed date
 * (git commit date, falling back to file mtime) and a plain-text,
 * per-heading search index.
 */
const VIRTUAL_ID = 'virtual:gdd-meta'
const RESOLVED_ID = '\0' + VIRTUAL_ID

interface Section {
  heading: string
  slug: string
  text: string
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return walk(full)
    return name.endsWith('.mdx') || name.endsWith('.md') ? [full] : []
  })
}

function lastChanged(file: string): string {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (out) return out
  } catch {
    // not a git repo or git missing
  }
  return statSync(file).mtime.toISOString()
}

function plain(md: string): string {
  return md
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_~>#|]/g, ' ')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/-{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Some components render text that is not in the page file: the glossary (from
 * GLOSSARY.md) and the asset gallery (from asset-list.ts). Put that text where
 * the component is used, so search sees what the reader sees.
 */
function expand(file: string): { source: string; files: string[] } {
  let source = readFileSync(file, 'utf8')
  const files = [file]
  for (const [, name, path] of source.matchAll(/^import\s+(\w+)\s+from\s+['"](.+\.md)['"]/gm)) {
    const target = resolve(dirname(file), path)
    if (!isGlossary(target)) continue
    files.push(target)
    const body = glossaryMarkdown(readFileSync(target, 'utf8'))
    source = source.replace(new RegExp(`<${name}\\s*/>`), () => body)
  }
  source = source.replace(/<AssetGallery\s+group="(\w+)"\s*\/>/g, (_, group: AssetGroup) =>
    assetGroups[group].map(({ name, label }) => `${label} ${name}.png`).join('\n'),
  )
  return { source, files }
}

function index(source: string): Section[] {
  const body = source
    .replace(/^---[\s\S]*?\n---\s*\n/, '')
    .replace(/^(import|export)\s.*$/gm, '')
    .replace(/```[\s\S]*?```/g, '')
  const slugger = new GithubSlugger()
  const sections: Section[] = [{ heading: '', slug: '', text: '' }]
  for (const line of body.split('\n')) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (m) {
      const heading = plain(m[2])
      sections.push({ heading, slug: slugger.slug(heading), text: '' })
    } else {
      sections[sections.length - 1].text += line + '\n'
    }
  }
  return sections
    .map((s) => ({ ...s, text: plain(s.text) }))
    .filter((s) => s.heading || s.text)
}

export function gddMeta(contentDir = 'content'): Plugin {
  let root = process.cwd()
  return {
    name: 'gdd-meta',
    configResolved(config) {
      root = config.root
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id !== RESOLVED_ID) return
      const dir = resolve(root, contentDir)
      const meta: Record<string, { updated: string; sections: Section[] }> = {}
      for (const file of walk(dir)) {
        const { source, files } = expand(file)
        files.forEach((f) => this.addWatchFile(f))
        const key = '/' + relative(root, file).split('\\').join('/')
        const updated = files.map(lastChanged).sort((a, b) => Date.parse(b) - Date.parse(a))[0]
        meta[key] = { updated, sections: index(source) }
      }
      return `export default ${JSON.stringify(meta)}`
    },
    handleHotUpdate({ file, server }) {
      if (!/\.mdx?$/.test(file)) return
      const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
      if (mod) server.moduleGraph.invalidateModule(mod)
    },
  }
}

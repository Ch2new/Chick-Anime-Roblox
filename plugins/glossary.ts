import type { Plugin } from 'vite'

export const isGlossary = (file: string) => /[\\/]GLOSSARY\.md$/.test(file)

/**
 * GLOSSARY.md defines terms as `**Term**:` lines. Turn each into a heading so
 * the page contents and search can reach it. The file's own title is dropped
 * because the page that shows it has one.
 */
export const glossaryMarkdown = (source: string) =>
  source
    .replace(/\r\n/g, '\n')
    .replace(/^# .*\n/, '')
    .replace(/^\*\*(.+)\*\*:[ \t]*$/gm, '### $1\n')
    .replace(/^_Avoid_:/gm, '\n_Avoid_:')

/** Applies the transform when GLOSSARY.md is imported as a page component. */
export function glossary(): Plugin {
  return {
    name: 'glossary',
    enforce: 'pre',
    transform(code, id) {
      if (isGlossary(id)) return { code: glossaryMarkdown(code), map: null }
    },
  }
}

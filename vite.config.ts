import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypeSlug from 'rehype-slug'
import rehypeShiki from '@shikijs/rehype'
import { gddMeta } from './plugins/gdd-meta'
import { glossary } from './plugins/glossary'

export default defineConfig({
  // Agent worktrees hold their own copies of the tests.
  test: { exclude: ['**/node_modules/**', '**/.claude/**'] },
  plugins: [
    glossary(),
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [remarkGfm, remarkFrontmatter, [remarkMdxFrontmatter, { name: 'frontmatter' }]],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeShiki,
            {
              themes: { light: 'github-light', dark: 'github-dark-dimmed' },
              defaultColor: false,
              langs: ['luau', 'lua', 'json', 'ts', 'bash', 'yaml', 'mdx', 'text'],
              defaultLanguage: 'text',
              addLanguageClass: true,
            },
          ],
        ],
      }),
    },
    react({ include: /\.(mdx|tsx?)$/ }),
    gddMeta(),
  ],
})

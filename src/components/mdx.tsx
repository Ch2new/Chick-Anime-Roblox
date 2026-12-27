import { isValidElement, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { MDXComponents } from 'mdx/types'
import { Check, CircleDashed, Copy, Info, Lightbulb, Link2, TriangleAlert } from 'lucide-react'
import { groups, type Status } from '../content'
import { StatusBadge, StatusDot } from './StatusBadge'
import { AssetGallery } from './AssetGallery'
import { t } from '../strings'

/* ---------- Headings with anchor links ---------- */

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

function heading(Tag: 'h2' | 'h3') {
  return function Heading({ id, children, ...rest }: ComponentProps<'h2'>) {
    return (
      <Tag id={id} data-title={textOf(children)} {...rest}>
        {children}
        {id && (
          <a className="anchor" href={`#${id}`} aria-label={t.page.linkTo(textOf(children))}>
            <Link2 size={15} aria-hidden />
          </a>
        )}
      </Tag>
    )
  }
}

/* ---------- Links ---------- */

function A({ href = '', children, ...rest }: ComponentProps<'a'>) {
  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    )
  }
  if (href.startsWith('#')) return <a href={href} {...rest}>{children}</a>
  return (
    <a href={href} target="_blank" rel="noreferrer" {...rest}>
      {children}
    </a>
  )
}

/* ---------- Code blocks ---------- */

const langNames: Record<string, string> = { luau: 'Luau', lua: 'Lua', ts: 'TypeScript', json: 'JSON', bash: 'Shell', yaml: 'YAML', mdx: 'MDX', text: t.code.plainText }

function Pre({ children, ...rest }: ComponentProps<'pre'>) {
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const className = isValidElement<{ className?: string }>(children) ? children.props.className ?? '' : ''
  const lang = /language-(\S+)/.exec(className)?.[1] ?? 'text'

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? '')
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // clipboard blocked; leave the button as is
    }
  }

  return (
    <figure className="code">
      <figcaption className="code-head">
        <span>{langNames[lang] ?? lang}</span>
        <button className="code-copy" onClick={copy} aria-label={copied ? t.code.copied : t.code.copyCode}>
          {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
          <span>{copied ? t.code.copied : t.code.copy}</span>
        </button>
      </figcaption>
      <pre ref={ref} {...rest}>
        {children}
      </pre>
    </figure>
  )
}

/* ---------- Tables ---------- */

/** Tables of three or more columns restack into one block per row on phones (see styles.css). */
function Table(props: ComponentProps<'table'>) {
  const ref = useRef<HTMLTableElement>(null)

  useEffect(() => {
    const table = ref.current
    if (!table) return
    const heads = Array.from(table.querySelectorAll('thead th'), (th) => th.textContent?.trim() ?? '')
    if (heads.length < 3) return
    table.dataset.stack = ''
    // Explicit roles: browsers drop table semantics once cells are display: block.
    table.setAttribute('role', 'table')
    table.querySelectorAll('tr').forEach((tr) => tr.setAttribute('role', 'row'))
    table.querySelectorAll('th').forEach((th) => th.setAttribute('role', 'columnheader'))
    table.querySelectorAll('tbody tr').forEach((tr) => {
      Array.from(tr.children).forEach((td, i) => {
        td.setAttribute('role', 'cell')
        td.setAttribute('data-label', heads[i] ?? '')
      })
    })
  }, [props.children])

  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={t.table}>
      <table {...props} ref={ref} />
    </div>
  )
}

/* ---------- Callouts ---------- */

type CalloutType = 'note' | 'tip' | 'warning' | 'todo'

const calloutMeta: Record<CalloutType, { label: string; Icon: typeof Info }> = {
  note: { label: t.callout.note, Icon: Info },
  tip: { label: t.callout.tip, Icon: Lightbulb },
  warning: { label: t.callout.warning, Icon: TriangleAlert },
  todo: { label: t.callout.todo, Icon: CircleDashed },
}

export function Callout({ type = 'note', title, children }: { type?: CalloutType; title?: string; children: ReactNode }) {
  const { label, Icon } = calloutMeta[type]
  return (
    <aside className={`callout callout-${type}`}>
      <Icon className="callout-icon" size={17} aria-hidden />
      <div className="callout-body">
        <p className="callout-title">{title ?? label}</p>
        <div className="callout-content">{children}</div>
      </div>
    </aside>
  )
}

/* ---------- Inline status ---------- */

function Status({ is }: { is: Status }) {
  return <StatusBadge status={is} />
}

/* ---------- Section index (for the overview page) ---------- */

function SectionIndex() {
  return (
    <div className="section-index">
      {groups
        .filter((g) => g.title)
        .map((group) => (
          <section key={group.title}>
            <h3 className="section-index-title">{group.title}</h3>
            <ul>
              {group.pages.map((p) => (
                <li key={p.path}>
                  <Link to={p.path}>
                    <span className="section-index-name">
                      {p.title}
                      <StatusDot status={p.status} />
                    </span>
                    {p.description && <span className="section-index-desc">{p.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  )
}

export const mdxComponents: MDXComponents = {
  h2: heading('h2'),
  h3: heading('h3'),
  a: A,
  pre: Pre,
  table: Table,
  Callout,
  Note: (p: { title?: string; children: ReactNode }) => <Callout type="note" {...p} />,
  Tip: (p: { title?: string; children: ReactNode }) => <Callout type="tip" {...p} />,
  Warning: (p: { title?: string; children: ReactNode }) => <Callout type="warning" {...p} />,
  Todo: (p: { title?: string; children: ReactNode }) => <Callout type="todo" {...p} />,
  Status,
  SectionIndex,
  AssetGallery,
}

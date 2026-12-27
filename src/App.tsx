import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { site } from '../site.config'
import { t } from './strings'
import { findPage, pages } from './content'
import { TopBar } from './components/TopBar'
import { Sidebar } from './components/Sidebar'
import { MobileBar } from './components/MobileBar'
import { InlineToc, Toc } from './components/Toc'
import { SearchDialog } from './components/SearchDialog'
import { PageHeader } from './components/PageHeader'
import { Pager } from './components/Pager'
import { NotFound } from './components/NotFound'
import { mdxComponents } from './components/mdx'

export function App() {
  const location = useLocation()
  const page = findPage(location.pathname)
  const articleRef = useRef<HTMLElement>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    document.title = page ? `${page.path === '/' ? site.docLabel : page.title} · ${site.gameName}` : `${t.notFound.documentTitle} · ${site.gameName}`
  }, [page])

  // Scroll to the hash target on navigation, else to the top.
  useEffect(() => {
    setNavOpen(false)
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) {
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const index = page ? pages.indexOf(page) : -1

  return (
    <MDXProvider components={mdxComponents}>
      <a className="skip-link" href="#content">
        {t.skipLink}
      </a>
      <TopBar onSearch={() => setSearchOpen(true)} onMenu={() => setNavOpen(true)} />
      <div className="frame">
        <Sidebar current={page?.path} open={navOpen} onClose={() => setNavOpen(false)} />
        <main className="main" id="content">
          <article className="doc" ref={articleRef} key={page?.path ?? 'missing'}>
            {page ? (
              <>
                <PageHeader page={page} />
                <InlineToc articleRef={articleRef} pageKey={page.path} />
                <div className="prose">
                  <page.Component />
                </div>
                <Pager prev={pages[index - 1]} next={pages[index + 1]} page={page} />
              </>
            ) : (
              <NotFound />
            )}
          </article>
          {page && <Toc articleRef={articleRef} pageKey={page.path} />}
        </main>
      </div>
      <MobileBar
        articleRef={articleRef}
        pageKey={page?.path ?? 'missing'}
        onMenu={() => setNavOpen(true)}
        onSearch={() => setSearchOpen(true)}
      />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </MDXProvider>
  )
}

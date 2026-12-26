import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'

type Mode = 'system' | 'light' | 'dark'
const order: Mode[] = ['system', 'light', 'dark']
const label: Record<Mode, string> = { system: 'System theme', light: 'Light theme', dark: 'Dark theme' }

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

function apply(mode: Mode) {
  const dark = mode === 'dark' || (mode === 'system' && media().matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem('gdd-theme') as Mode) || 'system')

  useEffect(() => {
    apply(mode)
    if (mode === 'system') localStorage.removeItem('gdd-theme')
    else localStorage.setItem('gdd-theme', mode)
    if (mode !== 'system') return
    const m = media()
    const onChange = () => apply('system')
    m.addEventListener('change', onChange)
    return () => m.removeEventListener('change', onChange)
  }, [mode])

  const next = order[(order.indexOf(mode) + 1) % order.length]
  const Icon = mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor

  return (
    <button
      className="icon-btn"
      onClick={() => setMode(next)}
      aria-label={`${label[mode]}. Switch to ${label[next].toLowerCase()}`}
      title={label[mode]}
    >
      <Icon size={17} aria-hidden />
    </button>
  )
}

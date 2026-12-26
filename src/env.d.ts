/// <reference types="vite/client" />

declare module 'virtual:gdd-meta' {
  export interface MetaSection {
    heading: string
    slug: string
    text: string
  }
  const meta: Record<string, { updated: string; sections: MetaSection[] }>
  export default meta
}

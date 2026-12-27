import { useEffect, useRef } from 'react'

/** Opens and closes a modal <dialog> to match `open`. `onOpen` runs right after it opens. */
export function useModalDialog(open: boolean, onOpen?: (dialog: HTMLDialogElement) => void) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      onOpen?.(d)
    }
    if (!open && d.open) d.close()
  }, [open])

  return ref
}

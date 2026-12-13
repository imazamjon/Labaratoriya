import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Makes a whole list card open `to` on click (mouse / touch), while the card's own button link stays the keyboard and
 * screen-reader target. Clicks on links, buttons and form fields inside, and text selections, are left alone.
 * Ctrl/⌘ or middle-style new-tab clicks open the page in a new tab (HashRouter URL).
 */
export function useCardLink(to: string) {
  const navigate = useNavigate()
  return {
    onClick(e: MouseEvent<HTMLElement>) {
      if (e.defaultPrevented || e.button !== 0) return
      if ((e.target as HTMLElement).closest('a, button, input, select, textarea, label, [role="button"]')) return
      if (window.getSelection()?.toString()) return
      if (e.ctrlKey || e.metaKey || e.shiftKey) { window.open(`#${to}`, '_blank', 'noopener'); return }
      navigate(to)
    },
    className: 'cursor-pointer',
  }
}

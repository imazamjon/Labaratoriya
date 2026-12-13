/**
 * <LabBench lesson={…}/> = the whole lesson workspace: stage (left) + side panel (right).
 * Owns the engine lifecycle: init store per lesson, one requestAnimationFrame tick loop, toast bridge.
 */
import { useEffect, useRef } from 'react'
import type { Lesson } from '../contracts/types'
import { useLang, useT } from '../i18n'
import { toast, Toaster } from '../ui'
import { useLab } from './engine/store'
import { gateLesson } from './engine/ppe'
import { isDevReaction, setDevReaction } from './devReaction'
import SidePanel from './SidePanel'
import ReactionPanel from './ReactionPanel'
import SpillCard from './SpillCard'
import Stage from './Stage'
import { entryText } from './text'
import { useWideLayout } from './useWide'

function useEngineLoop() {
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const frame = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      useLab.getState().tick(dt)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])
}

/** Engine toasts (journal entries flagged for toast) → design-system toast(). */
function useToastBridge() {
  const { lang } = useLang()
  const langRef = useRef(lang)
  langRef.current = lang
  useEffect(() => {
    let seen = new Set(useLab.getState().toasts.map(x => x.id))
    return useLab.subscribe((s, prev) => {
      if (s.toasts === prev.toasts) return
      for (const e of s.toasts) {
        if (seen.has(e.id)) continue
        const text = entryText(e, langRef.current)
        if (text) toast(text, e.kind)
      }
      seen = new Set(s.toasts.map(x => x.id))
    })
  }, [])
}

/**
 * Undo while the lab is open: Ctrl/Cmd+Z (Shift = redo, Ctrl+Y = redo; not inside text fields) and the mouse
 * side back button (button 3). Button 3 is always swallowed here so the browser does not go back in the hash router.
 */
function useUndoShortcuts() {
  useEffect(() => {
    const isTextField = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || isTextField(e.target)) return
      const k = e.key.toLowerCase()
      if (k === 'z') {
        e.preventDefault()
        if (e.shiftKey) useLab.getState().redo()
        else useLab.getState().undo()
      } else if (k === 'y' && e.ctrlKey) {
        e.preventDefault()
        useLab.getState().redo()
      }
    }
    const onMouse = (ev: Event) => {
      const e = ev as MouseEvent
      if (e.button !== 3) return
      e.preventDefault()
      if (e.type === 'mousedown') useLab.getState().undo()
    }
    window.addEventListener('keydown', onKey)
    for (const type of ['mousedown', 'mouseup', 'auxclick']) window.addEventListener(type, onMouse, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      for (const type of ['mousedown', 'mouseup', 'auxclick']) window.removeEventListener(type, onMouse, true)
    }
  }, [])
}

/** Dev test mode toggle for the reaction panel: Ctrl/Cmd+Shift+R (see devReaction.ts). Rendering only. */
function useDevReactionShortcut() {
  const t = useT()
  const tRef = useRef(t)
  tRef.current = t
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.key.toLowerCase() !== 'r') return
      e.preventDefault()
      const on = !isDevReaction()
      setDevReaction(on)
      toast(tRef.current(on ? 'lab.rx.devOn' : 'lab.rx.devOff'), 'info')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}

export default function LabBench({ lesson }: { lesson: Lesson }) {
  const ready = useLab(s => s.lesson?.id === lesson.id)
  useEffect(() => {
    useLab.getState().init(lesson)
    return () => useLab.getState().dispose()
  }, [lesson])
  useEngineLoop()
  useToastBridge()
  useUndoShortcuts()
  useDevReactionShortcut()

  const warning = useLab(s => s.heatingWarning)
  const broken = useLab(s => s.crackedVessel)
  const { lang } = useLang()
  const text = (uz:string,ru:string,en:string) => ({uz,ru,en})[lang]
  const wide = useWideLayout()
  return (
    <div className={wide ? 'flex min-h-0 flex-1 flex-row' : 'flex flex-col'}>
      <section className={wide ? 'relative h-full min-w-0 flex-1 bg-bench' : 'relative aspect-[4/3] w-full shrink-0 bg-bench sm:aspect-[3/2]'}>
        <div className="absolute inset-0" inert={!!broken}>{ready && <Stage />}</div>
        {ready && warning && !broken && <div role="alert" className="absolute inset-x-3 top-12 z-30 mx-auto max-w-lg rounded-xl border bg-white p-4 text-sm text-slate-900 shadow-lg">
          <strong>{text('Isitishni to‘xtating — gorelkani o‘chiring.','Прекратите нагрев — выключите горелку.','Stop heating — turn off the burner.')}</strong>
          <p className="my-2">{text('Ortiqcha qizdirish shishani sindirishi mumkin. Ochiq alanga yong‘in xavfini tug‘diradi. Yonuvchan gaz to‘planishi yoki yopiq idishda bosim ortishi portlashga olib kelishi mumkin.','Перегрев может повредить стекло. Открытое пламя создаёт риск пожара. Скопление горючего газа или рост давления в закрытом сосуде могут привести к взрыву.','Overheating can crack glass. Open flames pose a fire risk. Accumulated flammable gas or pressure in a closed vessel can cause an explosion.')}</p>
        </div>}
        {ready && <ReactionPanel />}
        {ready && broken && <SpillCard key={broken} />}
      </section>
      <aside inert={!!broken} className={wide
        ? 'flex h-full min-h-0 w-[min(34%,440px)] min-w-[340px] flex-col border-l border-line'
        : 'flex h-[min(46rem,100dvh)] w-full flex-col border-t border-line'}
      >
        {ready && <SidePanel lesson={gateLesson(lesson)} />}
      </aside>
      <Toaster />
    </div>
  )
}

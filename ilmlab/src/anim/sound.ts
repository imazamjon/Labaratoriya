/**
 * ZehnUp — synthesized lab sounds (owner: animator). WebAudio only, no audio files.
 *
 *  sound.play('clink' | 'pop' | 'ignite' | 'drip' | 'pour' | 'click' | 'success' | 'warning' | 'sizzle' | …, { volume?, pitch? })
 *  sound.loop('gasHiss' | 'boil', level 0..1)   level 0 stops the loop (with a short fade)
 *  sound.setEnabled(on) · sound.enabled         persisted in localStorage 'zehnup-sound' ('1' / '0')
 *  sound.setVolume(0..1) · sound.volume         master volume, persisted in 'zehnup-sound-volume'
 *  useSound()                                   React hook: { enabled, volume, setEnabled, setVolume }
 *
 * The AudioContext is created lazily on the first user gesture (pointerdown / keydown / touchend),
 * as browsers require. Calls before that are ignored (loops remember their level and start on unlock).
 * The context is suspended while the tab is hidden.
 */
import { useSyncExternalStore } from 'react'
import type { SoundApi, SoundName } from '../contracts/anim'

type LoopName = 'gasHiss' | 'boil'
const ENABLED_KEY = 'zehnup-sound'
const VOLUME_KEY = 'zehnup-sound-volume'

function readStore(key: string): string | null {
  try { return localStorage.getItem(key) } catch { return null }
}
function writeStore(key: string, v: string) {
  try { localStorage.setItem(key, v) } catch { /* storage unavailable */ }
}

let enabled = readStore(ENABLED_KEY) !== '0'
let volume = (() => {
  const v = Number(readStore(VOLUME_KEY))
  return readStore(VOLUME_KEY) !== null && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.7
})()

let ctx: AudioContext | null = null
let master: GainNode | null = null
let noiseBuf: AudioBuffer | null = null
const loopLevels: Record<LoopName, number> = { gasHiss: 0, boil: 0 }
const loops: Partial<Record<LoopName, { gain: GainNode; stop: () => void }>> = {}
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())

// ───────────────────────── context ─────────────────────────
function ensureCtx(): AudioContext | null {
  if (ctx) return ctx
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  try { ctx = new AC() } catch { return null }
  master = ctx.createGain()
  master.gain.value = volume
  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = -12
  comp.knee.value = 10
  comp.ratio.value = 4
  comp.attack.value = 0.003
  comp.release.value = 0.15
  master.connect(comp)
  comp.connect(ctx.destination)
  // 2 s of white noise, shared by every noisy sound
  const len = Math.floor(ctx.sampleRate * 2)
  noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = noiseBuf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  return ctx
}

function unlock() {
  const c = ensureCtx()
  if (!c) return
  if (c.state === 'suspended' && !document.hidden) void c.resume().catch(() => {})
  syncLoops()
  if (c.state === 'running') removeUnlockListeners()
}

const UNLOCK_EVENTS = ['pointerdown', 'keydown', 'touchend'] as const
function removeUnlockListeners() {
  UNLOCK_EVENTS.forEach(e => window.removeEventListener(e, unlock, true))
}
if (typeof window !== 'undefined') {
  UNLOCK_EVENTS.forEach(e => window.addEventListener(e, unlock, { capture: true, passive: true }))
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return
    if (document.hidden) void ctx.suspend().catch(() => {})
    else void ctx.resume().catch(() => {})
  })
}

/** The context if sound may play right now (enabled, unlocked, visible), else null. */
function live(): AudioContext | null {
  if (!enabled || (typeof document !== 'undefined' && document.hidden)) return null
  if (!ctx) {
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
    if (!ua?.hasBeenActive) return null
    unlock()
  }
  if (!ctx || ctx.state === 'closed') return null
  if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
  return ctx
}

// ───────────────────────── building blocks ─────────────────────────
/** Attack/decay envelope on a gain param (exponential decay to silence). */
function env(p: AudioParam, t: number, attack: number, peak: number, decay: number) {
  p.cancelScheduledValues(t)
  p.setValueAtTime(0.0001, t)
  p.linearRampToValueAtTime(Math.max(0.0002, peak), t + attack)
  p.exponentialRampToValueAtTime(0.0001, t + attack + decay)
}

function gainNode(c: AudioContext, dest: AudioNode, value = 0): GainNode {
  const g = c.createGain()
  g.gain.value = value
  g.connect(dest)
  return g
}

function tone(c: AudioContext, dest: AudioNode, type: OscillatorType, freq: number, t: number, attack: number, peak: number, decay: number, freqTo?: number, glide?: number) {
  const o = c.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (freqTo) o.frequency.exponentialRampToValueAtTime(freqTo, t + (glide ?? attack + decay))
  const g = gainNode(c, dest)
  env(g.gain, t, attack, peak, decay)
  o.connect(g)
  o.start(t)
  o.stop(t + attack + decay + 0.05)
}

function noise(c: AudioContext, t: number, dur: number, loop = false): AudioBufferSourceNode {
  const s = c.createBufferSource()
  s.buffer = noiseBuf
  s.loop = loop
  const offset = Math.random() * 1.5
  s.start(t, offset)
  if (!loop) s.stop(t + dur + 0.05)
  return s
}

function filter(c: AudioContext, type: BiquadFilterType, freq: number, q = 0.7): BiquadFilterNode {
  const f = c.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  f.Q.value = q
  return f
}

/** noise → filter → envelope → dest */
function noiseHit(c: AudioContext, dest: AudioNode, t: number, type: BiquadFilterType, freq: number, q: number, attack: number, peak: number, decay: number) {
  const n = noise(c, t, attack + decay)
  const f = filter(c, type, freq, q)
  const g = gainNode(c, dest)
  env(g.gain, t, attack, peak, decay)
  n.connect(f)
  f.connect(g)
}

const rnd = (a: number, b: number) => a + (b - a) * Math.random()

// ───────────────────────── one-shot sounds ─────────────────────────
type Synth = (c: AudioContext, out: AudioNode, t: number, pitch: number) => void

const SYNTHS: Record<Exclude<SoundName, LoopName>, Synth> = {
  // Glass: a few inharmonic high partials, very short attack, quick decay + a tiny contact tick.
  clink(c, out, t, p) {
    const f = 2350 * p
    const partials: [number, number, number][] = [[1, 1, 0.55], [2.32, 0.5, 0.38], [4.25, 0.28, 0.22], [6.63, 0.14, 0.12]]
    partials.forEach(([m, a, d]) => tone(c, out, 'sine', f * m, t, 0.002, 0.22 * a, d))
    noiseHit(c, out, t, 'bandpass', 6500, 1.2, 0.001, 0.12, 0.015)
  },
  // H₂ pop: sharp broadband crack + short low thump, ~120 ms.
  pop(c, out, t, p) {
    noiseHit(c, out, t, 'lowpass', 2600 * p, 0.6, 0.001, 0.9, 0.09)
    noiseHit(c, out, t, 'highpass', 3200, 0.7, 0.0005, 0.45, 0.025)
    tone(c, out, 'sine', 170 * p, t, 0.002, 0.8, 0.13, 48, 0.1)
  },
  // Piezo: dry click, then the gas catching with a soft whoosh.
  ignite(c, out, t, p) {
    noiseHit(c, out, t, 'highpass', 2200, 0.7, 0.0005, 0.55, 0.012)
    tone(c, out, 'square', 3100 * p, t, 0.0005, 0.05, 0.012)
    const t2 = t + 0.035
    const n = noise(c, t2, 0.65)
    const bp = filter(c, 'bandpass', 380 * p, 0.8)
    bp.frequency.setValueAtTime(380 * p, t2)
    bp.frequency.exponentialRampToValueAtTime(1500 * p, t2 + 0.22)
    const g = gainNode(c, out)
    env(g.gain, t2, 0.11, 0.38, 0.5)
    n.connect(bp)
    bp.connect(g)
    noiseHit(c, out, t2, 'lowpass', 280, 0.7, 0.1, 0.3, 0.5)
  },
  // Water drop: short sine "plink" with a fast upward pitch sweep (bubble resonance).
  drip(c, out, t, p) {
    tone(c, out, 'sine', 650 * p, t, 0.002, 0.32, 0.11, 1500 * p, 0.05)
    noiseHit(c, out, t, 'highpass', 4000, 0.7, 0.0005, 0.06, 0.01)
  },
  // Pouring: band-passed noise with a gurgling amplitude wobble and a few low glugs (~1.1 s).
  pour(c, out, t, p) {
    const dur = 1.1
    const n = noise(c, t, dur)
    const bp = filter(c, 'bandpass', 750 * p, 0.9)
    const g = gainNode(c, out)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.22, t + 0.15)
    g.gain.setValueAtTime(0.22, t + dur - 0.35)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    const lfo = c.createOscillator()
    lfo.frequency.value = 7
    const depth = c.createGain()
    depth.gain.value = 0.08
    lfo.connect(depth)
    depth.connect(g.gain)
    lfo.start(t)
    lfo.stop(t + dur + 0.05)
    n.connect(bp)
    bp.connect(g)
    for (let i = 0; i < 7; i++) {
      const tt = t + 0.1 + Math.random() * (dur - 0.4)
      tone(c, out, 'sine', rnd(180, 360) * p, tt, 0.004, rnd(0.05, 0.1), 0.06, rnd(380, 600) * p, 0.05)
    }
  },
  // UI click: tiny tick + short high sine.
  click(c, out, t, p) {
    tone(c, out, 'sine', 1800 * p, t, 0.001, 0.14, 0.03)
    noiseHit(c, out, t, 'highpass', 3000, 0.7, 0.0005, 0.08, 0.008)
  },
  // Success: soft rising two-tone (E5 → B5) with a faint octave shimmer.
  success(c, out, t, p) {
    const lp = filter(c, 'lowpass', 3200, 0.5)
    lp.connect(out)
    tone(c, lp, 'triangle', 659.25 * p, t, 0.015, 0.2, 0.28)
    tone(c, lp, 'sine', 1318.5 * p, t, 0.015, 0.04, 0.2)
    tone(c, lp, 'triangle', 987.77 * p, t + 0.12, 0.015, 0.22, 0.42)
    tone(c, lp, 'sine', 1975.5 * p, t + 0.12, 0.015, 0.045, 0.3)
  },
  // Warning: two descending, slightly buzzy tones — noticeable, not harsh.
  warning(c, out, t, p) {
    const lp = filter(c, 'lowpass', 1600, 0.6)
    lp.connect(out)
    tone(c, lp, 'sawtooth', 466 * p, t, 0.01, 0.13, 0.16)
    tone(c, lp, 'triangle', 466 * p, t, 0.01, 0.12, 0.16)
    tone(c, lp, 'sawtooth', 370 * p, t + 0.19, 0.01, 0.13, 0.22)
    tone(c, lp, 'triangle', 370 * p, t + 0.19, 0.01, 0.12, 0.22)
  },
  // Sizzle: water on hot metal — bright hiss with random crackles, ~0.9 s.
  sizzle(c, out, t, p) {
    noiseHit(c, out, t, 'bandpass', 5200 * p, 0.5, 0.02, 0.26, 0.85)
    for (let i = 0; i < 26; i++) {
      const tt = t + Math.pow(Math.random(), 1.6) * 0.8
      noiseHit(c, out, tt, 'highpass', 2800, 0.7, 0.0005, rnd(0.08, 0.3), rnd(0.004, 0.012))
    }
  },
}

// ───────────────────────── loops ─────────────────────────
function startLoop(name: LoopName) {
  const c = ctx
  if (!c || !master || loops[name]) return
  const gain = gainNode(c, master, 0.0001)
  if (name === 'gasHiss') {
    const n = noise(c, c.currentTime, 0, true)
    const hp = filter(c, 'highpass', 1800, 0.6)
    const lp = filter(c, 'lowpass', 8500, 0.5)
    n.connect(hp)
    hp.connect(lp)
    lp.connect(gain)
    loops[name] = { gain, stop: () => { try { n.stop() } catch { /* already stopped */ } gain.disconnect() } }
  } else {
    // boil: low rumble + randomly scheduled bubble blips (rate follows the level)
    const n = noise(c, c.currentTime, 0, true)
    const lp = filter(c, 'lowpass', 420, 0.7)
    const rumble = c.createGain()
    rumble.gain.value = 0.5
    n.connect(lp)
    lp.connect(rumble)
    rumble.connect(gain)
    const blipBus = c.createGain()
    blipBus.gain.value = 1
    blipBus.connect(gain)
    const tick = window.setInterval(() => {
      if (!ctx || ctx.state !== 'running') return
      const level = loopLevels.boil
      const expected = (3 + 34 * level) * 0.07
      let k = Math.floor(expected) + (Math.random() < expected % 1 ? 1 : 0)
      while (k-- > 0) {
        const tt = ctx.currentTime + 0.02 + Math.random() * 0.07
        const f = rnd(260, 820) * (1.15 - 0.3 * level)
        tone(ctx, blipBus, 'sine', f, tt, 0.003, rnd(0.25, 0.6), rnd(0.03, 0.07), f * rnd(1.4, 1.9), 0.04)
      }
    }, 70)
    loops[name] = {
      gain,
      stop: () => { window.clearInterval(tick); try { n.stop() } catch { /* already stopped */ } gain.disconnect() },
    }
  }
}

function applyLoop(name: LoopName) {
  const level = enabled ? loopLevels[name] : 0
  if (level <= 0) {
    const l = loops[name]
    if (!l || !ctx) return
    delete loops[name]
    l.gain.gain.cancelScheduledValues(ctx.currentTime)
    l.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08)
    window.setTimeout(l.stop, 450)
    return
  }
  if (!ctx || (typeof document !== 'undefined' && document.hidden && !loops[name])) return
  startLoop(name)
  const l = loops[name]
  if (!l) return
  const target = name === 'gasHiss' ? 0.09 * level : 0.16 * Math.sqrt(level)
  l.gain.gain.cancelScheduledValues(ctx.currentTime)
  l.gain.gain.setTargetAtTime(target, ctx.currentTime, 0.12)
}

function syncLoops() {
  applyLoop('gasHiss')
  applyLoop('boil')
}

// ───────────────────────── public API ─────────────────────────
export interface ZehnSoundApi extends SoundApi {
  readonly volume: number
  setVolume(v: number): void
  /** Listen to enabled/volume changes (returns unsubscribe). */
  subscribe(fn: () => void): () => void
}

export const sound: ZehnSoundApi = {
  play(name, opts) {
    if (name === 'gasHiss' || name === 'boil') {
      // one-shot request for a loop sound: play it briefly
      sound.loop(name, opts?.volume ?? 0.6)
      window.setTimeout(() => sound.loop(name, 0), 900)
      return
    }
    const c = live()
    if (!c || !master) return
    const synth = SYNTHS[name]
    if (!synth) return
    const out = c.createGain()
    out.gain.value = Math.max(0, Math.min(2, opts?.volume ?? 1))
    out.connect(master)
    const pitch = Math.max(0.25, Math.min(4, opts?.pitch ?? 1))
    try { synth(c, out, c.currentTime + 0.005, pitch) } catch (err) { console.warn('[sound] failed', name, err) }
    window.setTimeout(() => out.disconnect(), 2500)
  },
  loop(name, level) {
    loopLevels[name] = Math.min(1, Math.max(0, Number.isFinite(level) ? level : 0))
    if (loopLevels[name] > 0 && enabled) live()
    applyLoop(name)
  },
  setEnabled(on) {
    enabled = !!on
    writeStore(ENABLED_KEY, enabled ? '1' : '0')
    if (enabled) live()
    syncLoops()
    emit()
  },
  get enabled() { return enabled },
  get volume() { return volume },
  setVolume(v) {
    volume = Math.min(1, Math.max(0, Number.isFinite(v) ? v : 0.7))
    writeStore(VOLUME_KEY, String(volume))
    if (ctx && master) master.gain.setTargetAtTime(volume, ctx.currentTime, 0.03)
    emit()
  },
  subscribe(fn) {
    listeners.add(fn)
    return () => { listeners.delete(fn) }
  },
}

/** React hook for sound settings (re-renders when enabled/volume change). */
export function useSound() {
  const en = useSyncExternalStore(sound.subscribe, () => enabled, () => true)
  const vol = useSyncExternalStore(sound.subscribe, () => volume, () => 0.7)
  return { enabled: en, volume: vol, setEnabled: sound.setEnabled, setVolume: sound.setVolume }
}

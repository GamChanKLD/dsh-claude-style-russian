import { motionReduced } from '../../core/prefs'

/** How long the crab is held still before Deepy comes over. */
export const DUO_HOLD_MS = 600
/** How long the press lasts, from its start, before the flattened crab snaps. */
export const DUO_RAGE_MS = 1400
/** How long the crab stays sore after Deepy's landing before it heals. */
export const DUO_INJURY_MS = 4000

/**
 * The duo's shared trick. A still press brings Deepy over in an arc to flatten
 * the crab, then leaves the crab sore and bandaged until it heals. Holding on
 * through the landing makes the crab furious instead: he leaps at Deepy and
 * beats him before hopping back. Every animation is one WAAPI run on the
 * characters' roots (the sprite strips keep their own frame loops), so a
 * cancelled or unmounted pair leaves no inline transform behind.
 */
export interface DuoRoutine {
  play(crab: HTMLElement, whale: HTMLElement): boolean
  /** The crab's answer, started once the landing is over. */
  fight(crab: HTMLElement, whale: HTMLElement): boolean
  /** Whether the whale's landing currently owns the pair. */
  crushing(): boolean
  cancel(): void
}

export interface DuoCrushHooks {
  /** The full leap finished by itself, so the crab is left sore where it landed. */
  after?(crab: HTMLElement, whale: HTMLElement): void
}

function findHit(root: HTMLElement, selector: string) {
  return root.querySelector<HTMLElement>(selector)
}

export function createDuoRoutine(hooks: DuoCrushHooks = {}): DuoRoutine {
  let running: { kind: 'crush' | 'fight', animations: Animation[], restore(): void } | null = null

  function stop() {
    const current = running
    if (current === null) return
    running = null
    for (const animation of current.animations) animation.cancel()
    current.restore()
  }

  function play(crab: HTMLElement, whale: HTMLElement) {
    if (running !== null) return false
    const crabHit = findHit(crab, '.dsh-claude-crab-hit')
    const whaleHit = findHit(whale, '.dsh-claude-deepy-hit')
    if (crabHit === null || whaleHit === null) return false

    const crabBox = crabHit.getBoundingClientRect()
    const whaleBox = whaleHit.getBoundingClientRect()
    const animations: Animation[] = []
    const origin = crab.style.transformOrigin
    // The crab's sheet carries 48px of empty margin on its left: 72px, the
    // body's centre in the 104px root, keeps the squash on the same spot.
    crab.style.transformOrigin = '72px 100%'

    if (motionReduced()) {
      animations.push(crab.animate([
        { transform: 'scale(1, 1)' },
        { transform: 'scale(1.35, 0.22)', offset: 0.36 },
        { transform: 'scale(1.35, 0.22)', offset: 0.62 },
        { transform: 'scale(0.94, 1.06)', offset: 0.82 },
        { transform: 'scale(1, 1)' },
      ], { duration: 720, fill: 'none' }))
    } else {
      const dx = crabBox.left + crabBox.width / 2 - (whaleBox.left + whaleBox.width / 2)
      const dy = crabBox.top + crabBox.height / 2 - whaleBox.bottom + 2
      const arc = Math.max(52, Math.abs(dx) * 0.28)

      animations.push(whale.animate([
        { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)' },
        { transform: 'translate(0px, 7px) rotate(0deg) scale(1.04, 0.92)', offset: 0.08 },
        { transform: `translate(${dx * 0.42}px, ${-arc}px) rotate(-8deg) scale(1.02, 1.04)`, offset: 0.22 },
        { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(1.1, 0.86)`, offset: 0.37 },
        { transform: `translate(${dx}px, ${dy + 3}px) rotate(0deg) scale(1.04, 0.94)`, offset: 0.43 },
        { transform: `translate(${dx}px, ${dy + 3}px) rotate(0deg) scale(1.04, 0.94)`, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy - 8}px) rotate(3deg) scale(0.98, 1.03)`, offset: 0.63 },
        { transform: `translate(${dx * 0.5}px, ${-arc}px) rotate(7deg) scale(1, 1)`, offset: 0.78 },
        { transform: 'translate(0px, 4px) rotate(0deg) scale(1.04, 0.93)', offset: 0.92 },
        { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)' },
      ], { duration: 1450, easing: 'linear', fill: 'none' }))

      animations.push(crab.animate([
        { transform: 'scale(1, 1)' },
        { transform: 'scale(1, 1)', offset: 0.36 },
        { transform: 'scale(1.45, 0.14)', offset: 0.385 },
        { transform: 'scale(1.35, 0.22)', offset: 0.46 },
        { transform: 'scale(1.35, 0.22)', offset: 0.6 },
        { transform: 'scale(1.14, 0.88)', offset: 0.73 },
        { transform: 'scale(0.93, 1.08)', offset: 0.81 },
        { transform: 'scale(1.02, 0.97)', offset: 0.9 },
        { transform: 'scale(1, 1)' },
      ], { duration: 1450, fill: 'none' }))
    }

    const current = {
      kind: 'crush' as const,
      animations,
      restore() { crab.style.transformOrigin = origin },
    }
    running = current
    const total = animations[0]
    let finished = false
    const end = (completed: boolean) => {
      if (finished) return
      finished = true
      if (running !== current) return
      running = null
      current.restore()
      if (completed) hooks.after?.(crab, whale)
    }
    total.finished.then(() => end(true), () => end(false))
    return true
  }

  function fight(crab: HTMLElement, whale: HTMLElement) {
    if (running !== null) return false
    const crabHit = findHit(crab, '.dsh-claude-crab-hit')
    const whaleHit = findHit(whale, '.dsh-claude-deepy-hit')
    if (crabHit === null || whaleHit === null) return false
    // A reaction sheet still swings its claws and shows the anger; the big
    // cross-card leap is the part reduced motion leaves out.
    if (motionReduced()) return true

    const crabBox = crabHit.getBoundingClientRect()
    const whaleBox = whaleHit.getBoundingClientRect()
    const animations: Animation[] = []
    const origin = crab.style.transformOrigin
    crab.style.transformOrigin = '72px 100%'
    const dx = whaleBox.left - crabBox.right + 6
    const dy = whaleBox.top + whaleBox.height / 2 - (crabBox.top + crabBox.height / 2) - 3
    const arc = Math.max(36, Math.min(64, Math.abs(dx) * 0.12))
    // These fall where the fury sheet's swings do: frame 11 and every fourth
    // frame after it, at the character's 80ms pace.
    const hits = [0.12, 0.29, 0.46, 0.63, 0.8]
    const crabFrames: Keyframe[] = [
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)' },
      { transform: 'translate(-5px, 0px) rotate(-4deg) scale(1.08, 0.9)', offset: 0.03 },
      { transform: `translate(${dx * 0.55}px, ${-arc}px) rotate(-12deg) scale(1.02, 1.02)`, offset: 0.065 },
    ]
    const whaleFrames: Keyframe[] = [
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)' },
      { transform: 'translate(0px, -2px) rotate(-3deg) scale(1.02, 0.98)', offset: 0.05 },
      { transform: 'translate(0px, 0px) rotate(-1deg) scale(1, 1)', offset: 0.085 },
    ]
    for (const [i, hit] of hits.entries()) {
      const push = 8 + i * 9
      crabFrames.push(
        { transform: `translate(${dx - 7}px, ${dy}px) rotate(-8deg) scale(1.03, 1)`, offset: hit - 0.03 },
        { transform: `translate(${dx + push}px, ${dy - (i % 2 ? 0 : 2)}px) rotate(${4 + i * 2}deg) scale(1.05, 0.96)`, offset: hit },
        { transform: `translate(${dx - 2}px, ${dy}px) rotate(0deg) scale(1, 1)`, offset: hit + 0.04 },
      )
      whaleFrames.push(
        { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)', offset: hit - 0.025 },
        { transform: `translate(${push}px, -1px) rotate(${5 + i * 2}deg) scale(1.05, 0.94)`, offset: hit },
        { transform: `translate(${push * 0.45}px, 0px) rotate(${-3 - i}deg) scale(0.99, 1.01)`, offset: hit + 0.035 },
      )
    }
    crabFrames.push(
      { transform: `translate(${dx * 0.5}px, ${-arc * 0.9}px) rotate(11deg) scale(1.02, 1)`, offset: 0.89 },
      { transform: 'translate(0px, 5px) rotate(0deg) scale(1.04, 0.92)', offset: 0.96 },
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)' },
    )
    whaleFrames.push(
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)', offset: 0.91 },
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)' },
    )
    animations.push(
      crab.animate(crabFrames, { duration: 1900, easing: 'linear', fill: 'none' }),
      whale.animate(whaleFrames, { duration: 1900, easing: 'linear', fill: 'none' }),
    )

    const current = {
      kind: 'fight' as const,
      animations,
      restore() { crab.style.transformOrigin = origin },
    }
    running = current
    const total = animations[0]
    let finished = false
    const end = () => {
      if (finished) return
      finished = true
      if (running !== current) return
      running = null
      current.restore()
    }
    total.finished.then(end, end)
    return true
  }

  return { play, fight, crushing: () => running?.kind === 'crush', cancel: stop }
}

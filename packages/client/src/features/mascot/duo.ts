import { motionReduced } from '../../core/prefs'

/** How long the crab is held still before Deepy comes over. */
export const DUO_HOLD_MS = 600
/** How long the crab stays sore after Deepy's landing before it heals. */
export const DUO_INJURY_MS = 4000

/**
 * The two mascots' one shared trick: a long press on the crab sends Deepy
 * over in an arc, flattens the crab under it, and hops Deepy back while the
 * crab springs up again — sore and bandaged for a while, then healing. Every
 * animation is one WAAPI run on the characters' roots (the sprite strips keep
 * their own frame loops), so a cancelled or unmounted pair leaves no inline
 * transform behind.
 */
export interface DuoCrush {
  play(crab: HTMLElement, whale: HTMLElement): void
  cancel(): void
}

export interface DuoCrushHooks {
  /** The full leap finished by itself, so the crab is left sore where it landed. */
  after?(crab: HTMLElement, whale: HTMLElement): void
}

function findHit(root: HTMLElement, selector: string) {
  return root.querySelector<HTMLElement>(selector)
}

export function createDuoCrush(hooks: DuoCrushHooks = {}): DuoCrush {
  let running: { animations: Animation[], restore(): void } | null = null

  function stop() {
    const current = running
    if (current === null) return
    running = null
    for (const animation of current.animations) animation.cancel()
    current.restore()
  }

  function play(crab: HTMLElement, whale: HTMLElement) {
    if (running !== null) return
    const crabHit = findHit(crab, '.dsh-claude-crab-hit')
    const whaleHit = findHit(whale, '.dsh-claude-deepy-hit')
    if (crabHit === null || whaleHit === null) return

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
  }

  return { play, cancel: stop }
}

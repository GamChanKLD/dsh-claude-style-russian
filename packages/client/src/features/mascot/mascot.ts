import { MASCOT_CRAB, MASCOT_DEEPY, MASCOT_DUO, MASCOT_SCOPE_ALL, MASCOT_WHALEGIRL } from '../../constants'
import { readPrefs, resolveMascot } from '../../core/prefs'
import { createMascotCrab } from './crab'
import { createMascotWhaleGirl } from './whale-girl'
import { createMascotWhale } from './whale'
import { DUO_HOLD_MS, DUO_INJURY_MS, createDuoCrush } from './duo'
import type { HostContext } from '@dsh-claude-style/engine/host'
import type { FeatureUi } from '../../core/feature'
import type manifest from './mascot.manifest'

/**
 * The mascot on the composer: Claude Code's pixel crab
 * (packages/client/src/features/mascot/crab.ts), Deepy, the DeepSeek brand's pixel whale
 * (packages/client/src/features/mascot/whale.ts), or the pixel whale girl of the shipped
 * emoji set (packages/client/src/features/mascot/whale-girl.ts), all played by the agent's
 * state (packages/client/src/features/mascot/mascot-player.ts).
 *
 * Which one is out is the mascot preference, resolved onto <body> as
 * MASCOT_ATTR: "follow the brand" puts the crab under Claude and Deepy
 * under DeepSeek, and the reader may pick any of the three, the duo, or none.
 * The duo keeps Deepy on the right and sets the crab on the left, where a
 * long press on the crab sends the whale over to flatten it. Where a mascot
 * stands is the "where it appears" preference: the home page alone, or the
 * home page and the conversation. The other characters are released, so only
 * the chosen one (or the duo's two) is ever on the page.
 */
export function install(ctx: HostContext, ui: FeatureUi<typeof manifest>) {
  const crush = createDuoCrush({
    after() { crab.injure(DUO_INJURY_MS) },
  })
  const crab = createMascotCrab(ctx, ui, {
    holdMs: DUO_HOLD_MS,
    run(target) {
      const crabRoot = target.closest<HTMLElement>('.dsh-claude-crab')
      const whaleRoot = crabRoot?.parentElement?.querySelector<HTMLElement>(':scope > .dsh-claude-deepy') ?? null
      if (crabRoot === null || whaleRoot === null) return false
      crush.play(crabRoot, whaleRoot)
      return true
    },
  })
  const whale = createMascotWhale(ctx, ui)
  const whaleGirl = createMascotWhaleGirl(ctx, ui)

  function sync() {
    const prefs = readPrefs()
    const mascot = resolveMascot(prefs)
    const conversation = prefs.mascotScope === MASCOT_SCOPE_ALL
    const duo = mascot === MASCOT_DUO
    const crabOn = mascot === MASCOT_CRAB || duo
    const whaleOn = mascot === MASCOT_DEEPY || duo
    if (!crabOn) crab.release()
    if (!whaleOn) whale.release()
    if (mascot !== MASCOT_WHALEGIRL) whaleGirl.release()
    if (crabOn) crab.sync(conversation)
    if (whaleOn) whale.sync(conversation)
    if (mascot === MASCOT_WHALEGIRL) whaleGirl.sync(conversation)
    if (!duo) crush.cancel()
  }

  function onActivity() {
    crab.onActivity()
    whale.onActivity()
    whaleGirl.onActivity()
  }

  ui.mascot = { sync, onActivity, skipOnContentOnly: true }

  return () => {
    crush.cancel()
    crab.dispose()
    whale.dispose()
    whaleGirl.dispose()
    delete ui.mascot
  }
}

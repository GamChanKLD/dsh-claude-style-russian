/**
 * The duo puts the crab on the left and keeps Deepy on the right. A still
 * press on the crab for the hold turns into Deepy's leap across the card:
 * the whale lands over the crab, flattens it, and comes back while the crab
 * springs up again sore and bandaged, then heals back to its usual state.
 * Releasing the press after that never pokes the crab.
 *
 * @capability mascot
 * @features mascot
 * @risk The duo leaves the crab on the right, the hold does nothing, the release pokes it instead, or the characters do not return to their places.
 */
import { spec } from '../../fixtures/behaviour.mjs'

export default spec({ page: 'automode-hero' }, ({ test }) => {
  test('the duo sets the crab left of Deepy, and a long press brings Deepy over to flatten the crab, which then hurts and heals', async t => {
    const CRAB = t.surface('mascot.crab')
    const DEEPY = t.surface('mascot.deepy')
    const CRAB_HIT = t.surface('mascot.crab-hit')
    const DEEPY_HIT = t.surface('mascot.deepy-hit')
    const ANIMATION = t.surface.attribute('mascot.animation')

    await t.prefs({ brand: 'deepseek', mascot: 'duo', homeLayout: 'studio' })
    await t.page.evaluate(([crabSelector, deepySelector, crabHitSelector, deepyHitSelector]) => {
      window.__duoParts = () => {
        const crab = document.querySelector(crabSelector)
        const whale = document.querySelector(deepySelector)
        const crabHit = document.querySelector(crabHitSelector)
        const whaleHit = document.querySelector(deepyHitSelector)
        return crab === null || whale === null || crabHit === null || whaleHit === null ? null : { crab, whale, crabHit, whaleHit }
      }
    }, [CRAB, DEEPY, CRAB_HIT, DEEPY_HIT])
    const before = await t.page.evaluate(() => {
      const parts = window.__duoParts()
      if (parts === null) return null
      const c = parts.crabHit.getBoundingClientRect()
      const w = parts.whaleHit.getBoundingClientRect()
      return {
        crabCenter: c.left + c.width / 2,
        whaleCenter: w.left + w.width / 2,
        press: { x: c.left + c.width / 2, y: c.top + c.height / 2 },
      }
    })
    t.expectThat.equal(before !== null, true, 'the duo stands both the crab and Deepy on the composer card')
    if (before === null) return
    t.expectThat.equal(before.crabCenter < before.whaleCenter, true, 'the crab stands to the left of Deepy')

    // Catch the two root animations as the hold raises them and hold them at
    // their start: the runner's frame time can skip the whole landing window.
    await t.page.evaluate(([crabSelector, deepySelector]) => {
      const proto = Element.prototype
      window.__duoOriginalAnimate = proto.animate
      window.__duoCatch = []
      proto.animate = function (keyframes, options) {
        const animation = window.__duoOriginalAnimate.call(this, keyframes, options)
        const role = this.matches(crabSelector) ? 'crab' : this.matches(deepySelector) ? 'deepy' : null
        if (role !== null) {
          animation.pause()
          window.__duoCatch.push({ role, animation })
        }
        return animation
      }
    }, [CRAB, DEEPY])
    await t.page.mouse.move(before.press.x, before.press.y)
    await t.page.mouse.down()
    await t.page.waitForFunction(() => (window.__duoCatch?.length ?? 0) >= 2, undefined, { timeout: 5000, polling: 50 })

    const landing = await t.page.evaluate(() => {
      const entries = window.__duoCatch
      const crabEntry = entries.find(entry => entry.role === 'crab')
      const whaleEntry = entries.find(entry => entry.role === 'deepy')
      if (crabEntry === undefined || whaleEntry === undefined) return null
      for (const entry of entries) entry.animation.currentTime = 600
      const parts = window.__duoParts()
      if (parts === null) return null
      const crabValues = getComputedStyle(parts.crab).transform.slice(7, -1).split(',').map(Number)
      const whaleValues = getComputedStyle(parts.whale).transform.slice(7, -1).split(',').map(Number)
      const c = parts.crabHit.getBoundingClientRect()
      const w = parts.whaleHit.getBoundingClientRect()
      return {
        crabScaleY: crabValues[3],
        whaleTranslateX: whaleValues[4],
        whaleCenter: w.left + w.width / 2,
        crabCenter: c.left + c.width / 2,
        whaleBottom: w.bottom,
        crabTop: c.top,
      }
    })
    t.expectThat.equal(landing !== null && landing.crabScaleY < 0.5, true, 'the crab is flattened while Deepy is over it')
    t.expectThat.equal(landing !== null && landing.whaleTranslateX < -100, true, 'Deepy has left its right-hand place for the crab')
    t.expectThat.equal(landing !== null && Math.abs(landing.whaleCenter - landing.crabCenter) < 8, true, `Deepy lands squarely over the crab ${JSON.stringify(landing)}`)
    t.expectThat.equal(landing !== null && landing.whaleBottom < landing.crabTop, true, 'Deepy rests on the crab as it flattens')

    await t.page.evaluate(async () => {
      for (const entry of window.__duoCatch) entry.animation.finish()
      await new Promise(resolve => setTimeout(resolve, 0))
    })
    await t.page.mouse.up()
    const after = await t.page.evaluate((animationAttribute) => {
      const parts = window.__duoParts()
      if (parts === null) return null
      return {
        animation: parts.crab.getAttribute(animationAttribute),
        crabTransform: getComputedStyle(parts.crab).transform,
        whaleTransform: getComputedStyle(parts.whale).transform,
      }
    }, ANIMATION)
    t.expectThat.equal(after !== null && after.animation !== null && after.animation.startsWith('poke') === false, true, 'letting go after the hold does not poke the crab')
    t.expectThat.equal(after !== null && after.crabTransform === 'none' && after.whaleTransform === 'none', true, 'both characters settle back into their places')
    t.expectThat.equal(after !== null && after.animation === 'hurt', true, 'the crab is left sore after the landing')

    const hurtAt = Date.now()
    await t.page.waitForFunction(([crabSelector, animationAttribute]) => {
      return document.querySelector(crabSelector)?.getAttribute(animationAttribute) === 'heal'
    }, [CRAB, ANIMATION], { timeout: 10000, polling: 50 })
    t.expectThat.equal(Date.now() - hurtAt >= 3000, true, 'the crab stays sore for a while before it heals')

    await t.page.waitForFunction(([crabSelector, animationAttribute]) => {
      const animation = document.querySelector(crabSelector)?.getAttribute(animationAttribute)
      return animation !== null && animation !== 'hurt' && animation !== 'heal'
    }, [CRAB, ANIMATION], { timeout: 5000, polling: 50 })
    const recovered = await t.page.evaluate(([crabSelector, animationAttribute]) => {
      const animation = document.querySelector(crabSelector)?.getAttribute(animationAttribute)
      return animation !== null && animation !== 'hurt' && animation !== 'heal'
    }, [CRAB, ANIMATION])
    t.expectThat.equal(recovered, true, 'the healed crab goes back to its ordinary animation')
  })
})

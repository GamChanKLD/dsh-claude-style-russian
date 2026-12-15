/**
 * The duo's second hold stage: keep the crab pressed through the landing and
 * he snaps. Its fury sheet starts while Deepy is still on top, then the crab
 * leaps across, swats Deepy five times and hops back. Releasing after the
 * second stage is claimed does not turn the anger off, and because the crab
 * chose anger over hurt, no sore spell follows.
 *
 * @capability mascot
 * @features mascot
 * @risk A long hold neither raises the angry crab nor reaches Deepy, the release cancels it, or the crab is left sore afterward.
 */
import { spec } from '../../fixtures/behaviour.mjs'

export default spec({ page: 'automode-hero' }, ({ test }) => {
  test('holding the crab through the landing makes it leap at Deepy, swat him, and return without a sore spell', async t => {
    const CRAB = t.surface('mascot.crab')
    const DEEPY = t.surface('mascot.deepy')
    const CRAB_HIT = t.surface('mascot.crab-hit')
    const ANIMATION = t.surface.attribute('mascot.animation')

    await t.prefs({ brand: 'deepseek', mascot: 'duo', homeLayout: 'studio' })
    const readPair = () => t.page.evaluate(([crabSelector, deepySelector, attribute]) => {
      const crab = document.querySelector(crabSelector)
      const whale = document.querySelector(deepySelector)
      return crab === null || whale === null ? null : {
        crab: crab.getAttribute(attribute),
        whale: whale.getAttribute(attribute),
        crabTransform: getComputedStyle(crab).transform,
        whaleTransform: getComputedStyle(whale).transform,
      }
    }, [CRAB, DEEPY, ANIMATION])

    const press = await t.page.evaluate(([crabSelector, deepySelector, hitSelector]) => {
      const crab = document.querySelector(crabSelector)
      const whale = document.querySelector(deepySelector)
      const hit = document.querySelector(hitSelector)
      if (crab === null || whale === null || hit === null) return null
      const box = hit.getBoundingClientRect()
      return {
        x: box.left + box.width / 2,
        y: box.top + box.height / 2,
        crabLeft: crab.getBoundingClientRect().left,
        whaleLeft: whale.getBoundingClientRect().left,
      }
    }, [CRAB, DEEPY, CRAB_HIT])
    t.expectThat.equal(press !== null, true, 'the duo stands both the crab and Deepy on the composer card')
    if (press === null) return
    t.expectThat.equal(press.crabLeft < press.whaleLeft, true, 'the crab starts to Deepy\'s left')

    await t.page.mouse.move(press.x, press.y)
    await t.page.mouse.down()
    await t.page.waitForFunction(([crabSelector, attribute]) => {
      return document.querySelector(crabSelector)?.getAttribute(attribute) === 'fury'
    }, [CRAB, ANIMATION], { timeout: 4500, polling: 40 })
    const angry = await readPair()
    t.expectThat.equal(angry !== null && angry.crab, 'fury', 'keeping the press through the landing shows the crab\'s angry glare')
    // Let go after the second stage has claimed the hold: the anger owns the rest of the routine.
    await t.page.mouse.up()

    await t.page.waitForFunction(([crabSelector, deepySelector, attribute]) => {
      const crab = document.querySelector(crabSelector)
      const whale = document.querySelector(deepySelector)
      if (crab === null || whale === null) return false
      const c = crab.getBoundingClientRect()
      const w = whale.getBoundingClientRect()
      return crab.getAttribute(attribute) === 'fury' && whale.getAttribute(attribute) === 'error' &&
        Math.abs((c.left + c.width / 2) - (w.left + w.width / 2)) < 110
    }, [CRAB, DEEPY, ANIMATION], { timeout: 5000, polling: 30 })
    const fight = await t.page.evaluate(([crabSelector, deepySelector, attribute]) => {
      const crab = document.querySelector(crabSelector)
      const whale = document.querySelector(deepySelector)
      if (crab === null || whale === null) return null
      const c = crab.getBoundingClientRect()
      const w = whale.getBoundingClientRect()
      return {
        crab: crab.getAttribute(attribute),
        whale: whale.getAttribute(attribute),
        gap: Math.abs((c.left + c.width / 2) - (w.left + w.width / 2)),
      }
    }, [CRAB, DEEPY, ANIMATION])
    t.expectThat.equal(fight !== null && fight.crab, 'fury', 'the release did not cut the crab\'s anger short')
    t.expectThat.equal(fight !== null && fight.whale, 'error', 'Deepy reacts to the beating')
    t.expectThat.equal(fight !== null && fight.gap < 110, true, `the crab reaches Deepy for the beating ${JSON.stringify(fight)}`)

    await t.page.waitForFunction(([crabSelector, deepySelector, attribute]) => {
      const crab = document.querySelector(crabSelector)
      const whale = document.querySelector(deepySelector)
      if (crab === null || whale === null) return false
      return crab.getAttribute(attribute) !== 'fury' && whale.getAttribute(attribute) !== 'error' &&
        getComputedStyle(crab).transform === 'none' && getComputedStyle(whale).transform === 'none'
    }, [CRAB, DEEPY, ANIMATION], { timeout: 6500, polling: 40 })
    const settled = await readPair()
    t.expectThat.equal(settled !== null && settled.crab !== 'hurt' && settled.crab !== 'heal', true, 'anger replaces the sore spell, so no hurt or heal follows')
    t.expectThat.equal(settled !== null && settled.crabTransform === 'none' && settled.whaleTransform === 'none', true, 'both characters settle back into their places')
  })
})

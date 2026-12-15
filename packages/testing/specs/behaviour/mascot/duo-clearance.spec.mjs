/**
 * The duo puts the crab at the left of the studio hero card. The context row
 * above the card normally reserves its right end for a right-hand mascot; with
 * the crab reaching 72px above the card at the left, the row rises out of its
 * way and paints above the characters, so the workspace and mode buttons are
 * both readable and clickable.
 *
 * @capability mascot
 * @features mascot,home
 * @risk In the duo's studio hero the crab covers the left-hand workspace and mode buttons.
 */
import { spec } from '../../fixtures/behaviour.mjs'
import { mountDuoRowControl, readDuoClearance } from '../../fixtures/hero-clearance.mjs'

export default spec({ page: 'automode-hero' }, ({ test }) => {
  test('the duo lifts the hero context row clear of the crab and keeps its buttons above the art', async t => {
    await t.prefs({ brand: 'deepseek', mascot: 'duo', homeLayout: 'studio' })
    await mountDuoRowControl(t)
    const reading = await readDuoClearance(t)
    t.expectThat.equal(reading !== null, true, 'the duo stands beside a hero context row')
    t.expectThat.equal(reading !== null && reading.gap >= 0, true, `the row leaves no overlap with the crab's height ${JSON.stringify(reading)}`)
    t.expectThat.equal(reading !== null && reading.layer >= 2, true, 'the context row paints above the mascots')
    t.expectThat.equal(reading !== null && reading.onTop, true, 'a pointer over the row\'s button lands on the button, not the crab')
  })
})

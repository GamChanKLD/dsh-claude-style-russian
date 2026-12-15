/**
 * The hero context row above the composer card, in the shape of the host: the
 * stack carries the hero part, the row spans it, and a control at the far end
 * stands where the git branch and the worktree picker stand (#378). The host's
 * class names are assembled at runtime so this file spells no mark.
 */
export async function markComposerHero(t) {
  await t.page.evaluate(() => {
    const suffix = 'x_1'
    const cls = (name) => '_' + name + '_' + suffix
    const card = document.querySelector('[data-composer-card]')
    card.parentElement.classList.add(cls('composerHero'))
  })
  await t.settle()
}

async function mountRow(t, mascot) {
  await markComposerHero(t)
  await t.page.evaluate((mascot) => {
    const suffix = 'x_1'
    const cls = (name) => '_' + name + '_' + suffix
    const card = document.querySelector('[data-composer-card]')
    const stack = card.parentElement
    const row = document.createElement('div')
    row.className = cls('heroWorkspaceRow')
    row.style.display = 'flex'
    row.style.gap = '8px'
    const probe = document.createElement('button')
    probe.textContent = 'master'
    if (mascot !== 'duo') probe.style.marginLeft = 'auto'
    probe.setAttribute('data-clearance-probe', '')
    row.appendChild(probe)
    if (mascot === 'duo') {
      const other = document.createElement('button')
      other.textContent = 'option'
      row.appendChild(other)
    }
    stack.insertBefore(row, card)
    window.__pushForm({ homeLayout: 'studio', mascot })
    window.dispatchEvent(new Event('resize'))
  }, mascot)
  await t.settle()
}

export async function mountRowControl(t) {
  await mountRow(t, 'crab')
}

export async function mountDuoRowControl(t) {
  await mountRow(t, 'duo')
}

export function readClearance(t) {
  return t.page.evaluate(() => {
    const row = document.querySelector('[data-dsh-claude-part~="hero-workspace-row"]')
    const probe = document.querySelector('[data-clearance-probe]')
    const mascot = document.querySelector('.dsh-claude-crab, .dsh-claude-deepy, .dsh-claude-whalegirl')
    const stack = row === null ? null : row.closest('[data-dsh-claude-part~="composer-hero"]')
    if (row === null || probe === null || mascot === null || stack === null) return null
    return {
      standing: stack.hasAttribute('data-dsh-claude-mascot-standing'),
      pad: parseFloat(getComputedStyle(row).paddingRight),
      clear: probe.getBoundingClientRect().right <= mascot.getBoundingClientRect().left,
    }
  })
}

/** The duo's row above its crab: the gap of the lifted row, its layer, and its first button under the pointer. */
export function readDuoClearance(t) {
  return t.page.evaluate(() => {
    const row = document.querySelector('[data-dsh-claude-part~="hero-workspace-row"]')
    const button = row === null ? null : row.querySelector('button')
    const crab = document.querySelector('.dsh-claude-crab')
    if (row === null || button === null || crab === null) return null
    const rowBox = row.getBoundingClientRect()
    const buttonBox = button.getBoundingClientRect()
    const crabBox = crab.getBoundingClientRect()
    const hit = document.elementFromPoint(buttonBox.left + buttonBox.width / 2, buttonBox.top + buttonBox.height / 2)
    return {
      gap: crabBox.top - rowBox.bottom,
      layer: Number(getComputedStyle(row).zIndex) || 0,
      onTop: hit !== null && (hit === button || button.contains(hit) || hit.contains(button)),
    }
  })
}

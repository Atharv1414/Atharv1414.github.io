import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

for (const scheme of ['light', 'dark']) {
  test(`page is accessible and never scrolls sideways: ${scheme}`, async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('h1')).toHaveText('Atharv Patil')
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    const axe = await new AxeBuilder({ page }).analyze()
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('a saved theme applies before the page draws', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
  await page.goto('/')
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(bg).toBe('rgb(11, 12, 14)')
})

test('every screenshot loads', async ({ page }) => {
  await page.goto('/')
  const imgs = page.locator('#work img')
  const n = await imgs.count()
  expect(n).toBeGreaterThan(0)
  for (let i = 0; i < n; i++) {
    await imgs.nth(i).scrollIntoViewIfNeeded()
    await expect.poll(() => imgs.nth(i).evaluate((img) => img.complete && img.naturalWidth)).toBeGreaterThan(0)
  }
})

test('the role filter and search work in the browser', async ({ page }) => {
  await page.goto('/#projects')
  const status = page.getByRole('status')
  const all = await status.textContent()
  await page.getByRole('button', { name: /^AI/ }).click()
  await expect(status).not.toHaveText(all)
  await page.getByRole('searchbox', { name: 'Search' }).fill('React')
  await expect(page.locator('.row').first()).toContainText(/React/)
})

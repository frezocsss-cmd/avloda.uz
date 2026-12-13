/* Real-browser checks at 360 / 768 / 1440px.
   Run after npm run build: node tests/browser.cjs
   Font CDN failures in an offline environment are ignored; app errors are not. */
const path = require('node:path')
const { chromium } = require('playwright')

const url = 'file://' + path.resolve(__dirname, '../dist/index.html')
const routes = [
  '/', '/stories', '/stories/uch-xato', '/ideas', '/ideas/ovozli', '/mentors',
  '/tech', '/ai', '/lessons', '/modules', '/profile/rustam', '/dashboard',
  '/create', '/about', '/login', '/register', '/privacy', '/terms',
]
const viewports = [360, 768, 1440]
const appErrors = []
let failures = 0

function ok(condition, message) {
  if (condition) console.log(`ok   ${message}`)
  else {
    failures += 1
    console.error(`FAIL ${message}`)
  }
}
const ignorable = (text) => /Failed to load resource|ERR_|net::|fonts\.g|favicon/i.test(text)

let browser
;(async () => {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  // The demo is offline: don't let font CDN requests stall navigation.
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort())
  page.setDefaultTimeout(8000)
  page.on('pageerror', (e) => appErrors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error' && !ignorable(m.text())) appErrors.push(`console: ${m.text()}`)
  })

  await page.goto(url, { waitUntil: 'domcontentloaded' })
  const go = async (hash) => {
    await page.evaluate((h) => { window.location.hash = h }, hash)
    await page.waitForTimeout(120)
  }

  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of routes) {
      await go(route)
      const sizes = await page.evaluate(() => ({
        html: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }))
      ok(sizes.html <= width + 1 && sizes.body <= width + 1, `${width}px ${route} no horizontal overflow (${sizes.html}/${sizes.body})`)
      ok(await page.locator('h1, h2').count() > 0, `${width}px ${route} renders a heading`)
    }
  }

  await page.setViewportSize({ width: 1440, height: 900 })
  await go('/')
  const home = await page.locator('body').innerText()
  ok(home.includes('Every generation has something to teach.'), 'home headline present')
  ok(home.includes('Men o‘rganmoqchiman') || home.includes('I want to learn'), 'learn path present')
  ok(home.includes('Raqamli ko‘nikmalar') || home.includes('Digital skills'), 'digital path present')

  // Language switch: RU then EN, back to UZ. Open the settings panel first.
  await page.locator('summary').first().evaluate((el) => { el.parentElement.open = true })
  await page.getByRole('button', { name: 'RU', exact: true }).first().click()
  await page.waitForTimeout(100)
  ok((await page.locator('body').innerText()).includes('У каждого поколения'), 'RU translation switches')
  await page.getByRole('button', { name: 'EN', exact: true }).first().click()
  await page.waitForTimeout(100)
  ok((await page.locator('body').innerText()).includes('Every generation has something to teach.'), 'EN translation switches')
  await page.getByRole('button', { name: 'UZ', exact: true }).first().click()

  // Simple view is optional and reversible.
  await go('/lessons')
  await page.locator('summary').first().evaluate((el) => { el.parentElement.open = true })
  await page.getByTestId('simple-view').first().click()
  await page.waitForTimeout(100)
  ok(await page.evaluate(() => document.documentElement.dataset.simple === 'on'), 'Simple view can be enabled')
  ok(await page.evaluate(() => document.documentElement.dataset.animations === 'off'), 'Simple view turns animations off')
  await page.getByTestId('simple-view').first().click()
  await page.waitForTimeout(100)
  ok(await page.evaluate(() => document.documentElement.dataset.simple === 'off'), 'Simple view can be disabled')

  // Video lessons module: no invented links, "Video coming soon".
  ok((await page.locator('body').innerText()).includes('Video tez orada'), 'video-lesson page shows coming-soon message')
  await page.locator('button:has-text("Oilaviy byudjet")').first().click()
  await page.waitForTimeout(150)
  ok((await page.locator('body').innerText()).includes('Hayot va kasb ko‘nikmalari'), 'life direction lesson selectable')

  // Guest publishing works from the Home "share" path.
  await go('/create')
  await page.fill('#title', 'Sinov hikoyasi')
  await page.fill('#excerpt', 'Qisqa tavsif matni')
  await page.fill('#body', 'Bu sinov uchun yozilgan hikoya matni. U kamida ellikta belgidan iborat bo‘lishi kerak.')
  await page.getByRole('button', { name: 'E’lon qilish' }).click()
  await page.waitForTimeout(200)
  ok((await page.locator('body').innerText()).includes('Sinov hikoyasi'), 'guest can publish from the share path')

  ok(appErrors.length === 0, `no application console errors (${appErrors.length})`)
  if (appErrors.length) console.error(appErrors.join('\n'))
  await browser.close()
  console.log(`\n${failures === 0 ? 'All browser checks passed.' : `${failures} browser check(s) failed.`}`)
  if (failures > 0) process.exitCode = 1
})().catch(async (error) => {
  console.error(error)
  if (browser) await browser.close()
  process.exitCode = 1
})

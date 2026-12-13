/* Lightweight checks without extra dependencies.
   Run after npm run build: node tests/e2e.cjs */
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const root = path.resolve(__dirname, '..')
const asUrl = (file) => pathToFileURL(file).href
let failures = 0

function check(condition, message) {
  if (condition) console.log(`ok   ${message}`)
  else {
    failures += 1
    console.error(`FAIL ${message}`)
  }
}

function sourceFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    // The original folder is deliberately ignored: it can be deleted after the merge.
    if (entry.name === 'avloda-original') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) sourceFiles(full, out)
    else if (/\.(js|jsx|css|html)$/.test(entry.name)) out.push(full)
  }
  return out
}

async function main() {
  const { lessons, tracks } = await import(asUrl(path.join(root, 'src/data/videos.js')))
  const { LANGS, pick } = await import(asUrl(path.join(root, 'src/lib/i18n.js')))

  check(tracks.length === 2, 'two equal learning tracks')
  check(tracks.map((t) => t.id).join(',') === 'digital,life', 'tracks are Digital skills and Life and career skills')
  check(lessons.length === 24, 'twenty-four lessons in total')
  for (const track of tracks) {
    check(lessons.filter((lesson) => lesson.track === track.id).length === 12, `track ${track.id} has twelve lessons`)
  }
  check(lessons.every((lesson) => lesson.youtubeId === '' && lesson.src === ''), 'no invented video IDs or links')
  check(
    lessons.every((lesson) => ['uz', 'ru', 'en'].every((code) =>
      lesson.title[code] && lesson.summary[code] && lesson.steps.length >= 3 && lesson.steps.every((step) => step[code]))),
    'every lesson has UZ/RU/EN title, summary and steps',
  )
  check(
    tracks.every((track) => ['uz', 'ru', 'en'].every((code) => track.title[code] && track.desc[code])),
    'both track names and descriptions are in UZ/RU/EN',
  )
  check(LANGS.map((l) => l.code).join(',') === 'uz,ru,en', 'UZ / RU / EN available')
  check(pick('en', 'O‘rganish', 'Учиться', 'Learn') === 'Learn', 'translation helper selects the active language')

  const files = sourceFiles(path.join(root, 'src')).concat([path.join(root, 'index.html')])
  const text = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n')
  const lower = text.toLowerCase()
  const forbidden = ['for adults only', 'for the elderly', 'only for adults', 'для пожилых', 'только для взрослых', 'kattalar uchun', 'keksalar uchun']
  check(forbidden.every((phrase) => !lower.includes(phrase)), 'no "adults only" / "elderly" positioning')
  for (const phrase of [
    'Every generation has something to teach.',
    'I want to learn',
    'I want to share',
    'Digital skills',
    'Life and career skills',
    'Video coming soon',
  ]) {
    check(lower.includes(phrase.toLowerCase()), `required copy present: ${phrase}`)
  }
  for (const phrase of ['Bilim ikki tomonga oqadi', 'Знания идут в обе стороны', 'Men o‘rganmoqchiman', 'Я хочу учиться', 'Oddiy ko‘rinish', 'Простой вид']) {
    check(text.includes(phrase), `translated copy present: ${phrase}`)
  }

  const app = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8')
  for (const route of ['/stories', '/ideas', '/mentors', '/tech', '/ai', '/lessons', '/modules', '/profile/:id', '/dashboard', '/create', '/login', '/register', '/privacy', '/terms']) {
    check(app.includes(`path="${route}"`), `route ${route} preserved`)
  }

  const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8')
  check(/sm:|@media|\bmd\b/.test(css), 'responsive CSS present')
  check(!/\bwidth:\s*(?:1440|1920)px/.test(css), 'no fixed desktop-only widths')

  const main = fs.readFileSync(path.join(root, 'src/main.jsx'), 'utf8')
  check(main.includes('HashRouter'), 'HashRouter preserved in main.jsx')

  const html = path.join(root, 'dist/index.html')
  if (fs.existsSync(html)) {
    const content = fs.readFileSync(html, 'utf8')
    check(content.includes('<script') && content.length > 10000, 'single-file build contains inlined application')
    check(!/<script[^>]+src=/.test(content), 'no external script tags in single-file build')
  } else {
    console.log('skip build check (run npm run build first)')
  }

  if (failures > 0) process.exitCode = 1
  console.log(`\n${failures === 0 ? 'All checks passed.' : `${failures} check(s) failed.`}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})

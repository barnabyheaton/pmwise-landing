// Bring RAY's short guides to the website: the ones Barnaby has CHECKED, Headline and Guide only.
//
//   node scripts/bring-ray-across.mjs ../pmwise-app          write content/ray.json
//   node scripts/bring-ray-across.mjs ../pmwise-app --check  change nothing; exit 1 if the website is behind
//
// ⚑ His ruling, 30 Dec 2026 (pmwise-core docs/workflow/complete-ray-brief.md): the short guides once he has checked them; the deeper
// dives stay in the app. ⚠️ A draft must never come across: `checked` is the only way through. To add a guide: mark its page checked in
// pmwise-core, run the app's scripts/bring-guides-across.py, then this. Never edit content/ray.json.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [app] = process.argv.slice(2).map((p) => resolve(p))
const check = process.argv.includes('--check')
const root = resolve(import.meta.dirname, '..')

const files = {}
const guides = JSON.parse(readFileSync(join(app, 'content/guides/guides.json'), 'utf8'))
  .filter((g) => g.checked === true)
  .map(({ slug, title, part, headline, guide }) => ({ slug, title, part, headline, guide }))

files['content/ray.json'] = JSON.stringify({ guides }, null, 1) + '\n'

const behind = Object.entries(files).filter(([f, s]) => !existsSync(join(root, f)) || readFileSync(join(root, f), 'utf8') !== s)
if (check) {
  console.log(behind.length ? `Behind: ${behind.map(([f]) => f).join(', ')}` : 'Up to date.')
  process.exit(behind.length ? 1 : 0)
}
for (const [f, s] of behind) {
  mkdirSync(join(root, f, '..'), { recursive: true })
  writeFileSync(join(root, f), s)
}
console.log(`${guides.length} checked guide${guides.length === 1 ? '' : 's'}; ${behind.length} file(s) changed.`)

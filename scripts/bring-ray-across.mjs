// Bring RAY's sampler to the website: three how-to videos' words, and the short guides Barnaby has CHECKED.
//
//   node scripts/bring-ray-across.mjs ../pmwise-core ../pmwise-app          write content/ray.json and the captions
//   node scripts/bring-ray-across.mjs ../pmwise-core ../pmwise-app --check  change nothing; exit 1 if the website is behind
//
// ⚑ His rulings, 30 Dec 2026 (pmwise-core docs/workflow/complete-ray-brief.md): a sampler of three videos on the website, and
// the short guides, Headline and Guide only, once he has checked them. The deeper dives stay in the app. ⚠️ A draft must never
// come across: `checked` is the only way through. To add a guide: mark its page checked in pmwise-core, run the app's
// scripts/bring-guides-across.py, then this. No page is written by hand. Never edit content/ray.json.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const SAMPLER = [3, 10, 13]
const [core, app] = process.argv.slice(2).map((p) => resolve(p))
const check = process.argv.includes('--check')
const root = resolve(import.meta.dirname, '..')

const { HOW_TO } = await import(pathToFileURL(join(app, 'lib/pmwise/how-to-videos.ts')).href)
const seconds = (t) => t.split(':').reduce((sum, x) => sum * 60 + Number(x), 0)

const files = {}
const videos = SAMPLER.map((n) => {
  const v = HOW_TO.find((x) => x.n === n)
  if (v.skips?.length) throw new Error(`${v.title} has a skipped passage, and this player plays the whole file.`)
  const name = `${String(n).padStart(2, '0')}-${v.slug}.vtt`
  const vtt = readFileSync(join(core, 'docs/library/videos/02-joan', name), 'utf8')
  files[`public/media/ray/${v.slug}.vtt`] = vtt
  const cues = [...vtt.matchAll(/^([\d:.]+) --> [\d:.]+.*\n([\s\S]*?)(?=\n\s*\n|\s*$(?![\s\S]))/gm)].map((m) => [
    Math.floor(seconds(m[1])),
    m[2].replace(/\s+/g, ' ').trim(),
  ])
  const starts = [[-1, null], ...v.chapters]
  const parts = starts
    .map(([at, title], i) => ({
      title,
      text: cues.filter(([t]) => t >= at && t < (starts[i + 1]?.[0] ?? Infinity)).map((c) => c[1]).join(' '),
    }))
    .filter((p) => p.text)
  return { slug: v.slug, title: v.title, stage: v.stage, minutes: Math.round(v.seconds / 60), file: v.file, parts }
})

const guides = JSON.parse(readFileSync(join(app, 'content/guides/guides.json'), 'utf8'))
  .filter((g) => g.checked === true)
  .map(({ slug, title, part, headline, guide }) => ({ slug, title, part, headline, guide }))

files['content/ray.json'] = JSON.stringify({ videos, guides }, null, 1) + '\n'

const behind = Object.entries(files).filter(([f, s]) => !existsSync(join(root, f)) || readFileSync(join(root, f), 'utf8') !== s)
if (check) {
  console.log(behind.length ? `Behind: ${behind.map(([f]) => f).join(', ')}` : 'Up to date.')
  process.exit(behind.length ? 1 : 0)
}
for (const [f, s] of behind) {
  mkdirSync(join(root, f, '..'), { recursive: true })
  writeFileSync(join(root, f), s)
}
console.log(`${videos.length} videos, ${guides.length} checked guide${guides.length === 1 ? '' : 's'}; ${behind.length} file(s) changed.`)

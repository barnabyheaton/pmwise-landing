import Link from 'next/link'
import { Fragment } from 'react'

// A guide's words exactly as Barnaby wrote them. The wiki's small Markdown, read the way the app reads it
// (pmwise-app lib/pmwise/guides.ts): paragraphs, both kinds of list, a ### heading, a table, **bold**, *italic*, [[links]].
// `titles` holds the guides on this site: a link to one that isn't here stays as plain words, never a dead end.
const MARKS = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\*\*(.+?)\*\*|(?<![\w*])\*(?![\s*])(.+?)(?<![\s*])\*(?![\w*])/g

function words(s, titles) {
  const out = []
  let from = 0
  for (const m of s.matchAll(MARKS)) {
    if (m.index > from) out.push(s.slice(from, m.index))
    if (m[1]) {
      const label = m[2] ?? titles[m[1]] ?? m[1].replace(/-/g, ' ')
      out.push(titles[m[1]] ? <Link href={`/ray/${m[1]}`} className="text-brand-700 underline underline-offset-[3px] hover:text-brand-800">{label}</Link> : label)
    } else if (m[3]) out.push(<strong className="font-semibold">{words(m[3], titles)}</strong>)
    else out.push(<em>{words(m[4], titles)}</em>)
    from = m.index + m[0].length
  }
  if (from < s.length) out.push(s.slice(from))
  return out.map((x, i) => <Fragment key={i}>{x}</Fragment>)
}

export const plain = (s) => s.replace(MARKS, (_, slug, label, b, i) => label ?? b ?? i ?? slug.replace(/-/g, ' ')).replace(/\s+/g, ' ').trim()

export function GuideLine({ text, titles }) {
  return words(text, titles)
}

export default function GuideWords({ md, titles }) {
  const w = (s) => words(s, titles)
  return md.split(/\n\s*\n/).map((para, i) => {
    const lines = para.split('\n').map((l) => l.trim()).filter(Boolean)
    if (!lines.length) return null
    const n = lines[0].match(/^(\d+)\. /)
    if (lines.every((l) => l.startsWith('- ')))
      return <ul key={i} className="mt-5 list-disc space-y-2 pl-6">{lines.map((l, j) => <li key={j}>{w(l.slice(2))}</li>)}</ul>
    if (n && lines.every((l) => /^\d+\. /.test(l)))
      return <ol key={i} start={Number(n[1])} className="mt-5 list-decimal space-y-3 pl-7">{lines.map((l, j) => <li key={j}>{w(l.replace(/^\d+\. /, ''))}</li>)}</ol>
    if (lines.length === 1 && lines[0].startsWith('### '))
      return <h2 key={i} className="mt-10 font-display text-[24px] font-bold tracking-tight">{w(lines[0].slice(4))}</h2>
    if (lines.length > 2 && lines.every((l) => l.startsWith('|')) && /^\|[-:| ]+\|$/.test(lines[1])) {
      const cells = (l) => l.slice(1, -1).split('|').map((c) => c.trim())
      return (
        <div key={i} className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table, scrolls sideways">
          <table className="w-full border-collapse text-left text-[17px]">
            <thead><tr>{cells(lines[0]).map((c, j) => <th key={j} scope="col" className="border-b border-brand-dark/55 py-2 pr-4 font-display font-semibold">{w(c)}</th>)}</tr></thead>
            <tbody>{lines.slice(2).map((r, j) => <tr key={j}>{cells(r).map((c, k) => <td key={k} className="border-b border-brand-dark/15 py-2 pr-4 align-top">{w(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )
    }
    return <p key={i} className="mt-5 first:mt-0 [text-wrap:pretty]">{w(lines.join(' '))}</p>
  })
}

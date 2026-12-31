'use client'

import { useRef, useState } from 'react'

// Barnaby's six-part introduction (31 Dec 2026), one player and the list. ⚑ His ask: *"can each one have an end card that links
// to the next in the chain?"* The card is drawn into each video's last five seconds; a video can't hold a link, so the button
// over the card is here, and the same button sits under the player for phones and for anybody who doesn't wait for the card.
// It never plays the next one by itself. Captions on, transcript beside it, nothing downloaded until play is pressed.
// The files are in PRODUCTION Supabase, bucket `public-media`, folder `videos`: pmwise-app docs/procedures/walk-meet-ray.md.
const BUCKET = 'https://bmvpxqhuqurazsuufgdk.supabase.co/storage/v1/object/public/public-media/videos/'
const END_CARD = 5
const time = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function IntroSeries({ videos }) {
  const [at, setAt] = useState(0)
  const [ending, setEnding] = useState(false)
  const player = useRef(null)
  const v = videos[at]
  const next = videos[at + 1]

  const go = (i) => {
    setAt(i)
    setEnding(false)
    // The new video is in place after this render: play it, and move the keyboard to it, since the button pressed may be gone.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      player.current?.focus()
      player.current?.play()?.catch(() => {})
    }))
  }

  return (
    <div className="mt-9 grid gap-8 lg:grid-cols-[1.55fr_0.65fr]">
      <div>
        <div className="relative">
          <video
            key={v.slug}
            ref={player}
            controls
            preload="none"
            playsInline
            poster={`/media/intro/${v.slug}.png`}
            aria-label={`${v.title}: part ${at + 1} of ${videos.length}, Barnaby Heaton introducing PMWISE`}
            onTimeUpdate={(e) => setEnding(e.currentTarget.duration - e.currentTarget.currentTime <= END_CARD)}
            className="aspect-video w-full rounded-lg bg-brand-dark"
          >
            <source src={BUCKET + encodeURIComponent(v.file)} type="video/mp4" />
            <track kind="captions" src={`/media/intro/${v.slug}.vtt`} srcLang="en-AU" label="English captions" default />
            Your browser cannot play this video. The transcript below has every word of it.
          </video>
          {ending && next && (
            <button
              type="button"
              onClick={() => go(at + 1)}
              className="on-dark absolute right-6 top-6 hidden min-h-[48px] items-center rounded-full bg-brand-500 px-6 font-display text-[17px] font-semibold text-white transition-colors hover:bg-brand-600 sm:inline-flex"
            >
              Play {next.title}
            </button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="font-display text-[17px] font-semibold">
            {v.title} <span className="font-normal text-brand-dark/75">· part {at + 1} of {videos.length}</span>
          </p>
          {next && (
            <button
              type="button"
              onClick={() => go(at + 1)}
              className="inline-flex min-h-[44px] items-center rounded-full bg-brand-700 px-5 font-display text-[16px] font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Next: {next.title}
            </button>
          )}
        </div>
        <details key={`words-${v.slug}`} className="mt-4 rounded-lg border border-brand-dark/55 px-4 py-3">
          <summary className="min-h-[28px] cursor-pointer font-display text-[16px] font-semibold text-brand-700 hover:text-brand-800">
            Read the transcript<span className="sr-only"> of {v.title}</span>
          </summary>
          <div className="mt-3 space-y-4 text-[17px] leading-[1.6] text-brand-dark/85">
            {v.paras.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </details>
      </div>
      <ol className="list-none space-y-2">
        {videos.map((x, i) => (
          <li key={x.slug}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === at ? 'true' : undefined}
              className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left font-display text-[17px] font-semibold transition-colors ${
                i === at ? 'border-brand-700 bg-brand-50 text-brand-800' : 'border-brand-dark/55 hover:bg-brand-50'
              }`}
            >
              <span>
                {i + 1}. {x.title}
                {i === at && <span className="block text-[14px] font-normal">Showing now</span>}
              </span>
              <span className="text-[15px] font-normal text-brand-dark/80">{time(x.seconds)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

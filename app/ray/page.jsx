import Link from 'next/link'
import SiteHeader, { FOUNDER_MAILTO } from '../_components/SiteHeader'
import SiteFooter from '../_components/SiteFooter'
import RayMark from '../_components/RayMark'
import HowToVideo from '../_components/HowToVideo'
import { plain } from '../_components/GuideWords'
import content from '../../content/ray.json'

export const metadata = {
  title: 'Meet RAY — PMWISE.AI',
  description: 'RAY is your guide to PMWISE. Watch three how-to videos following one project, from a problem to delivery.',
}

// ⚑ HIS WORDS, ARRANGED (CLAUDE.md, "Website copy is Barnaby's words"). Where each line came from:
//   HIS    "People want to solve…", "RAY is your guide…", the stingray, "can only offer choices…", the recipe and the chef,
//          "I am an AI guide…": pmwise-core docs/wiki/pages/ray.md (his answers of 13 Nov 2026)
//   HIS    "None of this is scripted…" and the line under each video: what he says in videos 3, 10 and 13, cut
//   HIS    Joan's line: videos 1 and 3, joined up
//   SESSION'S, his to strike: every heading and label except the h1, the three cards in CAN, "Twelve more…", and the last line of his recipe section is his, moved from "I am" to "RAY is"
// ⚠️ CAN must be true of app.pmwise.ai: don't merge this page until RAY is promoted to production.
const CAN = [
  { title: 'Watch', body: 'The how-to video for the screen you’re on opens beside you, so you can follow along as you watch.' },
  { title: 'Read', body: 'A short guide to the screen, and a deeper dive when you want one.' },
  { title: 'Ask', body: 'Put a question in plain words. RAY answers from our guides and videos, and says so when the answer isn’t there.' },
]

const LINES = {
  'from-a-problem-to-issues-and-rewards': 'The more information you can feed into the project at the start, the better the plan will be as you go forward.',
  plan: 'It’s not just a picture of the plan. It’s a way to actually fine tune the plan.',
  delivery: 'Hopefully this seems like a bit of a game, where the idea is to move all the boxes over to the green ticks on the other side.',
}

const eyebrow = 'mb-3.5 font-display text-sm font-semibold uppercase tracking-[0.1em]'
const h2 = 'font-display text-[clamp(28px,3.8vw,42px)] font-bold leading-[1.08] tracking-[-0.02em]'

export default function RayPage() {
  return (
    <div className="overflow-x-hidden font-body text-brand-dark">
      <SiteHeader current="/ray" />

      <main id="main">
        <section className="on-dark bg-brand-dark">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className={`${eyebrow} text-brand-200`}>Meet RAY</p>
              <h1 className="max-w-[17ch] font-display text-[clamp(36px,5.2vw,62px)] font-bold leading-[1.03] tracking-[-0.03em] text-white [text-wrap:balance]">
                People want to solve their problems, not learn theories.
              </h1>
              <p className="mt-6 max-w-[48ch] text-[clamp(19px,2.1vw,23px)] leading-[1.5] text-white/90 [text-wrap:pretty]">
                RAY is your guide. RAY translates what&rsquo;s going on under the bonnet so you can
                concentrate on getting to your destination.
              </p>
              <a
                href="#watch"
                className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-brand-500 px-7 font-display text-[17px] font-semibold text-white transition-colors hover:bg-brand-600"
              >
                Watch RAY&rsquo;s videos
              </a>
            </div>
            <RayMark onDark className="mx-auto h-40 w-40 sm:h-52 sm:w-52 md:h-72 md:w-72" />
          </div>
        </section>

        <section aria-labelledby="can-h" className="mx-auto max-w-[1120px] px-4 pt-20 sm:px-6">
          <h2 id="can-h" className={h2}>Look for the stingray</h2>
          <p className="mt-5 max-w-[60ch] text-[19px] leading-[1.6] text-brand-dark/85 [text-wrap:pretty]">
            The name comes from stingrays, which like sharks have detectors in their skin. PMWISE is a
            series of radars showing users where the pitfalls and reefs are around them, but like a
            metal detector or a treasure map, where the gold might be.
          </p>
          <ul className="mt-9 grid list-none gap-4 md:grid-cols-3">
            {CAN.map((c) => (
              <li key={c.title} className="rounded-[18px] border border-brand-dark/10 p-6">
                <h3 className="flex items-center gap-2.5 font-display text-[21px] font-bold tracking-tight">
                  <RayMark className="h-7 w-7" />
                  {c.title}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-brand-dark/80">{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="watch" className="mx-auto max-w-[1120px] px-4 pt-20 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[0.62fr_1.38fr]">
            <div className="lg:sticky lg:top-[100px] lg:self-start">
              <p className={`${eyebrow} text-brand-700`}>Three of RAY&rsquo;s videos</p>
              <h2 id="watch" className={`${h2} scroll-mt-[100px]`}>Joan wants to sell a song</h2>
              <p className="mt-5 text-[19px] leading-[1.6] text-brand-dark/85 [text-wrap:pretty]">
                Joan is an amateur musician. What she&rsquo;d like to do is create a song and have
                somebody pay for it. $1 for one recording, that is fine.
              </p>
              <p className="mt-4 text-[19px] leading-[1.6] text-brand-dark/85 [text-wrap:pretty]">
                None of this is scripted. You&rsquo;re seeing this at the same time I&rsquo;m seeing this.
              </p>
              <p className="mt-3 font-display text-[16px] font-semibold">Barnaby Heaton, founder</p>
              <p className="mt-6 text-[17px] leading-[1.55] text-brand-dark/80">
                Twelve more are inside PMWISE.
              </p>
            </div>
            <ol className="list-none space-y-14">
              {content.videos.map((v) => (
                <HowToVideo key={v.slug} video={v} line={LINES[v.slug]} />
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="choose-h" className="mt-20 border-y border-brand-dark/[0.08] bg-brand-50">
          <div className="mx-auto max-w-[760px] px-4 py-16 sm:px-6">
            <h2 id="choose-h" className={h2}>RAY is the recipe, you are the chef.</h2>
            <p className="mt-5 text-[20px] leading-[1.6] text-brand-dark/85 [text-wrap:pretty]">
              RAY and PMWISE can only offer choices. The person using the tool and their team make the
              choices, and RAY moves forward accordingly.
            </p>
            <p className="mt-4 text-[20px] leading-[1.6] text-brand-dark/85">
              RAY is an AI guide built to help you to use and get the most out of PMWISE.
            </p>
          </div>
        </section>

        {content.guides.length > 0 && (
          <section aria-labelledby="read-h" className="mx-auto max-w-[1120px] px-4 pt-20 sm:px-6">
            <p className={`${eyebrow} text-brand-700`}>Rather read?</p>
            <h2 id="read-h" className={h2}>RAY&rsquo;s short guides</h2>
            <ul className="mt-8 grid list-none gap-4 md:grid-cols-2">
              {content.guides.map((g) => (
                <li key={g.slug} className="rounded-[18px] border border-brand-dark/10 p-6">
                  <h3 className="font-display text-[21px] font-bold tracking-tight">
                    <Link href={`/ray/${g.slug}`} className="inline-flex min-h-[28px] items-center text-brand-700 underline underline-offset-[4px] hover:text-brand-800">
                      {g.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[17px] leading-[1.5] text-brand-dark/80">{plain(g.headline)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="cta-h" className="on-dark mx-auto max-w-[1120px] px-4 py-20 sm:px-6">
          <div className="rounded-[28px] bg-brand-dark px-6 py-14 text-center sm:px-8">
            <h2 id="cta-h" className="mx-auto max-w-[20ch] font-display text-[clamp(30px,4.6vw,50px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]">
              Got a change you want to manage like a pro?
            </h2>
            <a
              href={FOUNDER_MAILTO}
              className="mt-8 inline-flex min-h-[56px] items-center rounded-full bg-brand-500 px-9 font-display text-[18px] font-bold text-white transition-colors hover:bg-brand-600"
            >
              Talk to Barnaby
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

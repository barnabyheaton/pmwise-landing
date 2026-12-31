import Link from 'next/link'
import SiteHeader, { FOUNDER_MAILTO } from './_components/SiteHeader'
import SiteFooter from './_components/SiteFooter'
import ProductGlimpse from './_components/ProductGlimpse'
import IntroSeries from './_components/IntroSeries'
import intro from '../content/intro.json'

export const metadata = {
  title: 'PMWISE.AI — A project management tool written by a project manager',
  description:
    'PMWISE starts with the problem and pulls it apart, builds a plan that takes you from where you are to where you want to go, and then delivers on that plan.',
}

// ⚑ REDONE 31 Dec 2026 (his word on the top of the page: *"this is all out of date as well"*), from what he says in his six videos.
//   HIS, cut or joined up: the headline and the line under it (videos 1 and 2), steps 2 and 5 below (videos 3 and 5), the video's heading
//   SESSION'S, his to strike: the pill's *all working today*, step 3's list, "Meet Barnaby"
//   GONE: the sushi roll (the price isn't settled, and the working one is dearer), *Do → Done is next*, *Black Box*
// The five steps as they work in pmwise-app today. All five are built, so none carries a badge any more.
const JOURNEY = [
  {
    title: 'Name the problem',
    body: 'Say what hurts, in your own words. PMWISE helps you pin down where you are and where you would rather be — before anyone mentions money.',
  },
  {
    title: 'Flip it on its head',
    body: 'We take those issues and say, if this wasn’t here, what would it look like? We talk about that as the reward.',
  },
  {
    title: 'Walk the radars',
    body: 'Deliverables, integrations, exclusions, resources, time and risk. PMWISE makes suggestions from what you have told it — you decide what stays.',
  },
  {
    title: 'One plan, traced',
    body: 'Everything lands in a single plan where every piece traces back to the benefit it serves. Export it to share.',
  },
  {
    title: 'Get everything to green',
    body: 'Small steps, each with somebody’s name on it, turning the empty boxes green. Once everything is green, your project is done.',
  },
]

const PEOPLE = [
  {
    title: 'Bring your people — free',
    body: 'Anyone you invite can see the live project at no cost. Only the people who change things need a paid seat.',
  },
  {
    title: 'You decide who sees what',
    body: 'Access is set project by project. Sensitive documents stay with the people you trust with them.',
  },
  {
    title: 'A shared report opens a door',
    body: 'Send someone a report and they can ask to see the project behind it. You say yes or no — nobody gets in just by asking.',
  },
]

export default function Home() {
  return (
    <div className="overflow-x-hidden font-body text-brand-dark">
      <SiteHeader current="/" />

      <main id="main">
        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden pb-16 pt-12 sm:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/2 top-[40%] mr-[-760px] h-[1000px] w-[1000px] -translate-y-1/2"
          >
            <div className="absolute inset-0 rounded-full" style={{ border: '1px solid rgba(236,0,63,0.14)' }} />
            <div className="absolute inset-[16%] rounded-full" style={{ border: '1px solid rgba(236,0,63,0.11)' }} />
            <div className="absolute inset-[33%] rounded-full" style={{ border: '1px solid rgba(236,0,63,0.09)' }} />
            <div
              className="absolute inset-0 rounded-full motion-safe:animate-[radarSweep_8s_linear_infinite]"
              style={{ background: 'conic-gradient(from 0deg, rgba(236,0,63,0.08), rgba(236,0,63,0) 45%)' }}
            />
          </div>
          <div className="relative mx-auto grid max-w-[1120px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 font-display text-[13.5px] font-semibold tracking-wide text-brand-800">
                <span className="h-2 w-2 flex-none rounded-full bg-brand-600" aria-hidden="true" />
                Define → Plan → Solve, all working today
              </p>

              <h1 className="max-w-[16ch] font-display text-[clamp(38px,5.6vw,68px)] font-bold leading-[1] tracking-[-0.03em] text-brand-dark [text-wrap:balance]">
                A project management tool written by a project manager.
              </h1>

              <p className="mt-6 max-w-[44ch] text-[clamp(18px,2vw,22px)] leading-[1.5] text-brand-dark/80 [text-wrap:pretty]">
                We start with the problem, and pull that apart. Then we build a plan that takes you from
                where you are to where you want to go, and then we deliver on that plan.
              </p>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href={FOUNDER_MAILTO}
                  className="inline-flex min-h-[52px] items-center whitespace-nowrap rounded-full bg-brand-700 px-[28px] font-display text-[17px] font-semibold text-white shadow-sm transition hover:bg-brand-800"
                >
                  Ask for early access
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[52px] items-center whitespace-nowrap rounded-full border-[1.5px] border-brand-dark/55 bg-white px-[26px] font-display text-[17px] font-semibold text-brand-dark transition hover:border-brand-700 hover:text-brand-800"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-4 text-[15px] text-brand-dark/70">
                Early access is a conversation, not a sign-up — it opens an email to Barnaby.
              </p>
            </div>

            <ProductGlimpse />
          </div>
        </section>

        {/* ============ INTRO VIDEO ============
            His yes, 31 Dec 2026: the first of his six on the homepage. The heading is his, from that video; the eyebrow is a session's. */}
        <section aria-labelledby="intro-h" className="mx-auto max-w-[1120px] px-4 pb-[88px] pt-6 sm:px-6">
          <p className="mb-3.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-700">Meet Barnaby</p>
          <h2
            id="intro-h"
            className="max-w-[24ch] font-display text-[clamp(28px,3.8vw,42px)] font-bold leading-[1.08] tracking-[-0.02em] text-brand-dark [text-wrap:balance]"
          >
            If you had to build a project management tool in the age of AI, what would it look like?
          </h2>
          <IntroSeries videos={intro} firstOnly />
        </section>

        {/* ============ STAT BAND ============ */}
        <section aria-labelledby="stat-h" className="on-dark mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-brand-dark p-8 sm:p-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p
                id="stat-h"
                className="font-display text-[clamp(80px,12vw,140px)] font-extrabold leading-[0.85] tracking-[-0.04em] text-white"
              >
                7<span className="text-brand-300"> in </span>10
              </p>
              <p className="mt-4 font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-brand-200">
                projects miss what they set out to do
              </p>
            </div>
            <div>
              <p className="text-[clamp(19px,2.1vw,23px)] leading-[1.5] text-white/95 [text-wrap:pretty]">
                Seventy years of method, and the research keeps hitting the same ceiling. Projects
                that fixate on <em className="italic text-brand-200">how much</em> and{' '}
                <em className="italic text-brand-200">how long</em> fall short most of the time —
                and even when they land, the{' '}
                <strong className="font-semibold text-white">&lsquo;why&rsquo;</strong> gets lost
                in the noise.
              </p>
              <p className="mt-4 text-[15px] text-white/75">
                Source: Standish Group, CHAOS Report 2020 — roughly 31% of projects fully succeed.
              </p>
            </div>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section
          id="how-it-works"
          aria-labelledby="how-h"
          className="mx-auto max-w-[1120px] scroll-mt-[88px] px-4 pb-6 pt-[88px] sm:px-6"
        >
          <p className="mb-3.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-700">
            How it works
          </p>
          <h2
            id="how-h"
            className="max-w-[22ch] font-display text-[clamp(30px,4.2vw,48px)] font-bold leading-[1.05] tracking-[-0.02em] text-brand-dark"
          >
            Why first. Time and money last.
          </h2>
          <p className="mt-[18px] max-w-[58ch] text-[19px] leading-[1.55] text-brand-dark/75 [text-wrap:pretty]">
            Think of every renovation show you have ever watched: the script is always{' '}
            <em className="italic">how long and how much</em>. Fix those first and you try to
            shoe-horn everything else between two rigid bookends. PMWISE turns the order around.
          </p>

          <ol className="mt-11 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY.map((step, i) => (
              <li key={step.title} className="flex flex-col rounded-[18px] border border-brand-dark/10 bg-white p-6">
                <span className="mb-5 font-display text-[15px] font-bold text-brand-700" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2 font-display text-xl font-bold tracking-tight text-brand-dark">{step.title}</h3>
                <p className="text-base leading-[1.5] text-brand-dark/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ PEOPLE ============ */}
        <section aria-labelledby="people-h" className="mx-auto max-w-[1120px] px-4 pb-6 pt-[72px] sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="mb-3.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-700">
                Projects are people
              </p>
              <h2
                id="people-h"
                className="max-w-[16ch] font-display text-[clamp(28px,3.8vw,42px)] font-bold leading-[1.08] tracking-[-0.02em] text-brand-dark"
              >
                Everyone can see. You decide who can change.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[18px] leading-[1.55] text-brand-dark/75 [text-wrap:pretty]">
                A plan kept in one person&rsquo;s head, or one person&rsquo;s spreadsheet, is a plan
                nobody else can hold you to. PMWISE is built to be shared.
              </p>
            </div>
            <ul className="grid list-none gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {PEOPLE.map((p) => (
                <li key={p.title} className="rounded-[18px] border border-brand-dark/10 bg-white p-6">
                  <h3 className="mb-2 font-display text-[19px] font-bold tracking-tight text-brand-dark">
                    {p.title}
                  </h3>
                  <p className="text-[16px] leading-[1.5] text-brand-dark/75">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ TAGLINE ============ */}
        <section aria-labelledby="two-h" className="mx-auto max-w-[1120px] px-4 pb-6 pt-[88px] sm:px-6">
          <h2
            id="two-h"
            className="mb-10 max-w-[22ch] font-display text-[clamp(30px,4.2vw,48px)] font-bold leading-[1.05] tracking-[-0.02em] text-brand-dark"
          >
            Enterprise capable. Individual accessible.
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-[22px] border border-brand-dark/10 bg-white p-8 sm:p-10">
              <p className="mb-[18px] font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
                Enterprise capable
              </p>
              <p className="mb-4 font-display text-[clamp(22px,2.6vw,28px)] font-semibold leading-[1.2] tracking-tight text-brand-dark">
                The rigour of a full delivery team, without the jargon.
              </p>
              <p className="text-[17.5px] leading-[1.55] text-brand-dark/75 [text-wrap:pretty]">
                Seventy years of methods have piled layer on layer, and the results have not
                moved. PMWISE started from a blank sheet, kept the hard-won lessons that work, and
                put your &lsquo;why&rsquo; first.
              </p>
            </div>
            <div className="on-dark rounded-[22px] bg-brand-dark p-8 sm:p-10">
              <p className="mb-[18px] font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-300">
                Individual accessible
              </p>
              <p className="mb-4 font-display text-[clamp(22px,2.6vw,28px)] font-semibold leading-[1.2] tracking-tight text-white">
                Shaped to your project, at your pace — solo or a whole team.
              </p>
              <p className="text-[17.5px] leading-[1.55] text-white/85 [text-wrap:pretty]">
                The same method fits a personal change and an enterprise programme, because it
                distils good practice rather than one industry&rsquo;s habits. It travels at your
                pace and scales from one person to many.
              </p>
            </div>
          </div>
        </section>

        {/* ============ STORY / FOUNDER ============ */}
        <section
          id="story"
          aria-labelledby="story-h"
          className="mt-[88px] scroll-mt-[88px] border-y border-brand-dark/[0.08] bg-brand-50"
        >
          <div className="mx-auto max-w-[720px] px-4 py-[80px] sm:px-6">
            <p className="mb-3.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-700">
              Why I am building this
            </p>
            <h2
              id="story-h"
              className="mb-8 max-w-[18ch] font-display text-[clamp(28px,4vw,42px)] font-bold leading-[1.08] tracking-[-0.02em] text-brand-dark"
            >
              Why the why comes first.
            </h2>

            <div className="text-[20px] leading-[1.62] text-brand-dark/85">
              <p className="mb-6 [text-wrap:pretty]">
                For twenty years I was usually brought in after the important decisions had been
                made — the business case written, the product chosen, the budget set. Often the
                trouble was already baked in.
              </p>
              <p className="mb-6 font-display text-[clamp(22px,2.6vw,27px)] font-semibold leading-[1.25] text-brand-dark [text-wrap:balance]">
                Projects rarely fail in delivery. They fail at the start.
              </p>
              <p className="[text-wrap:pretty]">
                PMWISE puts the questions I learned to ask the hard way at the very beginning, where
                they can still change the outcome — for anyone, not just programs that can afford a
                room full of consultants.
              </p>
              <p className="mt-6 font-display text-[17px] font-semibold text-brand-dark">
                — Barnaby Heaton, founder
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex min-h-[44px] items-center font-display text-[17px] font-semibold text-brand-700 underline underline-offset-[4px] hover:text-brand-800"
              >
                About PMWise →
              </Link>
            </div>
          </div>
        </section>

        {/* ============ PHILOSOPHY + SECURITY ============ */}
        <section aria-label="What sits underneath" className="mx-auto grid max-w-[1120px] gap-5 px-4 pt-[88px] sm:px-6 lg:grid-cols-2">
          <div className="on-dark relative overflow-hidden rounded-3xl bg-brand-dark p-8 sm:p-10">
            <p className="mb-5 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-300">
              Philosophy
            </p>
            <h2 className="mb-4 max-w-[20ch] font-display text-[clamp(24px,3vw,32px)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              PMWISE has a moral and ethical compass. Spreadsheets don&rsquo;t.
            </h2>
            <p className="mb-7 max-w-[52ch] text-[17px] leading-[1.55] text-white/90 [text-wrap:pretty]">
              Purpose and ethics sit in the foundations — anchored in Australia&rsquo;s AI Ethics
              Framework and shaped by thinkers from Aristotle to the Toyota Production System.
            </p>
            <Link
              href="/philosophy"
              className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-full bg-white px-[24px] font-display text-[16px] font-semibold text-brand-dark transition-colors hover:bg-brand-50"
            >
              Read the philosophy →
            </Link>
          </div>
          <div className="rounded-3xl border border-brand-200 bg-brand-50 p-8 sm:p-10">
            <p className="mb-5 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
              Security
            </p>
            <h2 className="mb-4 max-w-[20ch] font-display text-[clamp(24px,3vw,32px)] font-bold leading-[1.12] tracking-[-0.02em] text-brand-dark">
              Every client walled off from every other — by the database itself.
            </h2>
            <p className="mb-7 max-w-[52ch] text-[17px] leading-[1.55] text-brand-dark/80 [text-wrap:pretty]">
              We publish one open register of what is live, what is still being built, and where
              the gaps are. We are not certified yet, and we say so plainly.
            </p>
            <Link
              href="/security"
              className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-full bg-brand-700 px-[24px] font-display text-[16px] font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Read the Security Radar →
            </Link>
          </div>
        </section>

        {/* ============ PRICING TEASER ============ */}
        <section aria-labelledby="price-h" className="mx-auto max-w-[1120px] px-4 pt-[88px] sm:px-6">
          <div className="grid gap-8 rounded-3xl border border-brand-dark/10 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="mb-3.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-700">
                Pricing · not on sale yet
              </p>
              <h2
                id="price-h"
                className="max-w-[24ch] font-display text-[clamp(26px,3.4vw,38px)] font-bold leading-[1.1] tracking-[-0.02em] text-brand-dark"
              >
                Readers are free. Everything else is TBC — watch this space.
              </h2>
              <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.55] text-brand-dark/75">
                The intention was to deliver a powerful service for $1 per week for read/write
                users, but AI is a new realm and pricing services is still a journey of discovery.
                Nobody is charged until PMWISE is a registered company with lawyer-reviewed terms.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex min-h-[52px] items-center justify-self-start whitespace-nowrap rounded-full bg-brand-700 px-[26px] font-display text-[17px] font-semibold text-white transition-colors hover:bg-brand-800"
            >
              See pricing in full
            </Link>
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section aria-labelledby="cta-h" className="on-dark mx-auto max-w-[1120px] px-4 py-[88px] sm:px-6">
          <div className="overflow-hidden rounded-[28px] bg-brand-dark px-6 py-16 text-center sm:px-8">
            <h2
              id="cta-h"
              className="mx-auto mb-5 max-w-[18ch] font-display text-[clamp(32px,5vw,56px)] font-extrabold leading-none tracking-[-0.03em] text-white [text-wrap:balance]"
            >
              Got a change you want to manage like a pro?
            </h2>
            <p className="mx-auto mb-9 max-w-[46ch] text-[clamp(18px,2vw,21px)] leading-[1.5] text-white/85 [text-wrap:pretty]">
              We start alpha testing in January 2027, and early conversations shape what comes next. Tell us about
              your project.
            </p>
            <a
              href={FOUNDER_MAILTO}
              className="inline-flex min-h-[56px] items-center whitespace-nowrap rounded-full bg-brand-500 px-9 font-display text-[18px] font-bold text-white shadow-md transition hover:bg-brand-600"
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

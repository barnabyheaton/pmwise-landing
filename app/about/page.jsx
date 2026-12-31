import SiteHeader from '../_components/SiteHeader'
import SiteFooter from '../_components/SiteFooter'

export const metadata = {
  title: 'About — PMWISE.AI',
}

// Every word a visitor reads on this page is Barnaby's (25–26 Sep 2026), typos aside.
// The opening lines and "the framework we built" are his, 31 Dec 2026. GKB became Define Plan Solve that day, his word: *"GKB is really now a working title that has been superceded"*.
// Do not smooth, split or "improve" it — see CLAUDE.md, "Website copy is Barnaby's words".

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden font-body text-brand-dark">
      <SiteHeader current="/about" />

      <main id="main">
        <section className="mx-auto max-w-[760px] px-4 pb-24 pt-16 sm:px-6">
          {/* The page needs one heading for screen readers; the nav label is reused. */}
          <h1 className="sr-only">About</h1>

          <p className="font-display text-[clamp(26px,3.4vw,38px)] font-semibold leading-[1.25] tracking-[-0.015em] [text-wrap:pretty]">
            PMWise is the tool I wish I had had for the last 20 years.
          </p>
          <p className="mt-6 font-display text-[clamp(20px,2.4vw,26px)] font-medium leading-[1.35] text-brand-dark/85 [text-wrap:pretty]">
            An intelligent PM tool written by project managers, for project managers. Now you can
            use it too.
          </p>

          {/* Section 2 — Barnaby's words, 26 Sep 2026. Typos only fixed ("teh", "of the rails",
              closing quote); "not" added, confirmed by him. */}
          <hr className="my-14 border-brand-dark/15" />
          <div className="space-y-6 text-[20px] leading-[1.65] text-brand-dark/85">
            <p>
              When I was first exposed to organised project management 20 years ago, I took to it
              like a duck to water, because I had effectively been managing projects all my life. I
              just didn&rsquo;t know that&rsquo;s what it was called, or that there were competing
              schools of thought about the best way to deliver. I found all of this incredibly
              exciting but what I didn&rsquo;t realise was project management was then (and still to
              a lesser extent now) not considered a &lsquo;real profession&rsquo;. PMs were seen as
              unnecessary overheads as the client knows what they want, how much it will cost and
              how long it will take.
            </p>
            <p>
              Projects end so I have always either been in a project or looking for the next one.
              With increasing rapidity, I found each new job (for the most part) was being offered
              because of some variation of it had come off the rails and the client needed it
              fixing. But the problem is these projects were up and running. They were staffed,
              designs had been chosen, shovels were in grounds (coffee mostly).
            </p>
            <p>
              What I then usually found is the project hadn&rsquo;t been well shaped, key risks had
              not been identified, compounding risks had been minimised, motivating benefits were
              less than clear, stakeholders were misunderstood and boundaries were non-existent.
            </p>
            <p>But still the client expected me, the new guy to fix it.</p>
            <p>PMWise is how I fix it.</p>
          </div>

          {/* Section 3 — Barnaby's words, 26 Sep 2026. Typos fixed; second "The issue is" cut
              and the closing line replaced, both at his instruction. */}
          <hr className="my-14 border-brand-dark/15" />
          <div className="space-y-6 text-[20px] leading-[1.65] text-brand-dark/85">
            <p>
              We have all seen the building shows, happy couple with big dreams and the host asks
              &lsquo;how long and how much&rsquo;. Cut to the end of the show, years behind and way
              over budget, the couple barely keeping it together, the host smugly pleased. Great
              drama, woeful project management.
            </p>
            <p>
              The issue is people have a set amount of money, they have an arbitrary deadline
              (it&rsquo;s always Christmas). They set these two as the immovable bookends then try
              and shoe horn everything in between. Partner 1&rsquo;s everything is not the same as
              partner 2&rsquo;s, and the TV cameras eat it up.
            </p>
            <p>
              Define Plan Solve is the framework we built, as we built PMWise. It does many things
              different to traditional project frameworks, but the first thing it does is it properly and fully describes the whys and the whats of the project
              BEFORE it talks about the how longs and the how muchs.
            </p>
            <p>
              With PMWise the couple explore and describe their dream home (or any other project) which defines what is in and what is not (very important), why they are doing
              what they are doing, what level of quality they need to achieve, who will need to be a
              part of the team, what are the things that could and possibly will go wrong and how to
              manage and account for them ahead of time, and only then do we talk about time and
              money.
            </p>
            <p>
              Fully informed the couple might see they need more money or more time, they can see
              what each other&rsquo;s &lsquo;everythings&rsquo; include and maybe negotiate down to
              something that meets their core needs while still sitting within their budgets.
            </p>
            <p>They might see Christmas was never going to happen and rethink the whole idea.</p>
            <p className="font-display text-[22px] font-semibold text-brand-dark">
              Stopping a bad project early is as successful as delivering a good one on time and on
              budget.
            </p>
          </div>

          {/* Section 5 — Barnaby's words, 26 Sep 2026. Commas added around the "Problem to
              Plan" clause so it parses. Brought up to date 31 Dec 2026: from "We were hoping" on is his,
              word for word; "is built. So is" is a session's. The "how it's built" link waits for that page to exist. */}
          <hr className="my-14 border-brand-dark/15" />
          <h2 className="mb-6 font-display text-[clamp(26px,3.4vw,34px)] font-bold leading-[1.1] tracking-[-0.02em]">
            Where are we?
          </h2>
          <div className="space-y-6 text-[20px] leading-[1.65] text-brand-dark/85">
            <p>
              The first half, Define and Plan, where we convert a nagging problem into a fully
              fleshed out plan, is built. So is the last piece, Solve, delivering the plan, which we
              call &ldquo;Do, Doing, Done&rdquo; or &ldquo;Do to Done&rdquo;.
            </p>
            <p>
              We were hoping to be done by Christmas(!)
            </p>
            <p>
              We finished the development of PMWise in late December 2026. We will be starting alpha
              testing in January 2027.
            </p>
          </div>

          {/* Track record — Barnaby's words, 28 Sep 2026. "and" before "justice" and the
              "cybersecurity" typo are the only changes. No names, by his instruction. */}
          <hr className="my-14 border-brand-dark/15" />
          <ul className="list-none space-y-4 border-l-[5px] border-brand-700 pl-6 text-[19px] leading-[1.6] text-brand-dark/85">
            <li>Professional and award winning ICT project manager of 20 years standing.</li>
            <li>
              Worked across all three layers of government (local, state and federal), public and
              private sector, vendor and client, with roles in banking, mining, education, energy,
              health and justice.
            </li>
            <li>
              Exposure to full stack digital transformations covering networks, infrastructure,
              client facing fleets, IaaS, SaaS and cybersecurity.
            </li>
            <li>
              Strategic, tactical and operational views, including governance, contract and
              procurement, service delivery, finance, quality assurance and benefit realisation.
            </li>
            <li>
              Currently exploring the use of AI to resolve many long standing issues in project
              delivery.
            </li>
          </ul>

          {/* Section 6 — Barnaby's words, 26 Sep 2026. Comma added before the address. */}
          <hr className="my-14 border-brand-dark/15" />
          <p className="text-[20px] leading-[1.65] text-brand-dark/85">
            If you would like to talk to me about how to apply Define Plan Solve or join PMWise when it is ready,{' '}
            <a
              href="mailto:barnaby@pmwise.ai?subject=About%20PMWise"
              className="font-semibold text-brand-700 underline underline-offset-[3px] hover:text-brand-800"
            >
              barnaby@pmwise.ai
            </a>
            .
          </p>

          {/* Acknowledgement of Country — kept at his instruction (26 Sep 2026). */}
          <hr className="my-14 border-brand-dark/15" />
          <p className="text-[17px] leading-[1.6] text-brand-dark/80">
            PMWISE is made in Cygnet, in the Huon Valley, on the land of the Melukerdee people, one
            of the palawa nations of lutruwita/Tasmania. I acknowledge them as the Traditional
            Owners and Custodians of this Country, and pay my respects to Elders past and present.
          </p>
          {/* Barnaby, 12 Oct 2026: the video has its own page; this acknowledgement links to it. */}
          <p className="mt-3 text-[17px]">
            <a
              href="/acknowledgement-of-country"
              className="inline-flex min-h-[24px] items-center font-display font-semibold text-brand-700 underline underline-offset-[3px] hover:text-brand-800"
            >
              Watch the Acknowledgement of Country
            </a>
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

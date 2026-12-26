import Link from 'next/link'
import pmwiseIcon from '../pmwise_icon_color.png'

// One header for every page. Before this, each page carried its own copy and they had
// drifted: the pricing page had no header, no skip link and no way back except a text link
// at the foot of the page.
const NAV = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/philosophy', label: 'Philosophy' },
  { href: '/security', label: 'Security' },
  { href: '/about', label: 'About' },
  // Barnaby, 12 Oct 2026: the Acknowledgement of Country page is reachable from the menu.
  { href: '/acknowledgement-of-country', label: 'Acknowledgement of Country' },
]

export const FOUNDER_MAILTO =
  'mailto:info@pmwise.ai?subject=Early%20access%20%E2%80%94%20PMWise'

// ⚑ GET PMWISE — a MOCK-UP for the 21 Dec 2026 recording (his ask: *"mock up a 'Get PMWise' button
// to start the flow, then it will go to Stripe"*). It opens Stripe's payment page for the $20 a
// month placeholder plan. ⚠️ FOR A BRANCH PREVIEW ONLY, NEVER MERGED AS IS: the site says nobody is
// charged until PMWISE is a registered company, and a payment here makes no PMWise account (the
// pay-first build is not done). Merging this is a decision for him, after that build.
// ⚠️ 26 Dec 2026: the app's own front door on STAGING, not a Stripe payment link. A payment made on a
// bare link names nobody PMWise can trace, so it charged and made no account. The live site gets
// app.pmwise.ai when Get PMWise opens (`get-pmwise-pay-first-brief.md`, slice 3).
export const GET_PMWISE_URL = 'https://staging.pmwise.ai/get-pmwise'

export default function SiteHeader({ current }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-br-lg bg-brand-dark px-5 py-3 font-display font-semibold text-white focus:not-sr-only focus:absolute focus:left-0 focus:top-0 focus:z-[100]"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-brand-dark/10 bg-white/90 backdrop-blur-md backdrop-saturate-150">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 text-brand-dark no-underline">
            <img src={pmwiseIcon.src} alt="" width={30} height={30} className="h-[30px] w-[30px]" />
            <span className="font-display text-xl font-bold tracking-tight">
              PMWISE<span className="text-brand-700">.AI</span>
            </span>
            <span className="sr-only">— home</span>
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-1">
            <ul className="hidden list-none items-center gap-0.5 lg:flex">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current === item.href ? 'page' : undefined}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2 font-display text-[15px] font-medium text-brand-dark/80 transition-colors xl:px-3 hover:bg-brand-50 hover:text-brand-dark aria-[current=page]:text-brand-800 aria-[current=page]:underline aria-[current=page]:underline-offset-[6px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Small screens keep the one link people come for; the rest are in the footer. */}
            <Link
              href="/pricing"
              aria-current={current === '/pricing' ? 'page' : undefined}
              className="inline-flex min-h-[44px] items-center rounded-full px-3 font-display text-[15px] font-medium text-brand-dark/80 lg:hidden"
            >
              Pricing
            </Link>
            {/* The mock-up's Get PMWise takes Talk to Barnaby's place here (the header had no room for
                both at 1280 px); the hero's Ask for early access and the closing panel's Talk to Barnaby still open an email to him. */}
            <a
              href={GET_PMWISE_URL}
              className="ml-1 inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-brand-700 px-[18px] font-display text-[15px] font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Get PMWise
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}

import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '../../_components/SiteHeader'
import SiteFooter from '../../_components/SiteFooter'
import RayMark from '../../_components/RayMark'
import GuideWords, { GuideLine, plain } from '../../_components/GuideWords'
import content from '../../../content/ray.json'

// One of RAY's short guides: Headline and Guide, word for word, only once Barnaby has checked it. The deeper dive stays in
// the app (his ruling, 30 Dec 2026). Which guides are here is decided by scripts/bring-ray-across.mjs, not by this page.
const TITLES = Object.fromEntries(content.guides.map((g) => [g.slug, g.title]))

export const dynamicParams = false
export const generateStaticParams = () => content.guides.map(({ slug }) => ({ slug }))

const find = async (params) => {
  const { slug } = await params
  return content.guides.find((g) => g.slug === slug)
}

export async function generateMetadata({ params }) {
  const g = await find(params)
  return g ? { title: `${g.title} — PMWISE.AI`, description: plain(g.headline).slice(0, 300) } : {}
}

export default async function GuidePage({ params }) {
  const g = await find(params)
  if (!g) notFound()
  return (
    <div className="overflow-x-hidden font-body text-brand-dark">
      <SiteHeader />
      <main id="main">
        <article className="mx-auto max-w-[720px] px-4 pb-24 pt-14 sm:px-6">
          <Link href="/ray" className="inline-flex min-h-[44px] items-center gap-2.5 font-display text-[16px] font-semibold text-brand-700 underline underline-offset-[4px] hover:text-brand-800">
            <RayMark className="h-7 w-7" />
            RAY&rsquo;s short guides
          </Link>
          <h1 className="mt-5 font-display text-[clamp(32px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.025em] [text-wrap:balance]">{g.title}</h1>
          <p className="mt-6 border-l-4 border-brand-600 pl-5 text-[22px] leading-[1.5] [text-wrap:pretty]"><GuideLine text={g.headline} titles={TITLES} /></p>
          <div className="mt-8 text-[20px] leading-[1.65] text-brand-dark/85"><GuideWords md={g.guide} titles={TITLES} /></div>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}

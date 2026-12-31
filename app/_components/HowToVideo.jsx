// One how-to video from the sampler. The same rules as the Acknowledgement of Country: captions on, the whole transcript
// beside it, native controls, and nothing downloaded until someone presses play (every byte counts against Supabase's
// monthly allowance, which the app shares). Captions and posters are this site's own files, as <track> requires.
//
// ⚑ The files are in PRODUCTION Supabase, bucket `public-media`, folder `videos`, under the names they have in his Drive,
// so he uploads them as they are: pmwise-app docs/procedures/upload-ray-sampler.md. Only the sampler goes there; the other
// twelve are for people signed in to PMWISE.
const BUCKET = 'https://bmvpxqhuqurazsuufgdk.supabase.co/storage/v1/object/public/public-media/videos/'

export default function HowToVideo({ video, line, lineIsQuote = false }) {
  const id = `video-${video.slug}`
  return (
    <li className="scroll-mt-[88px] border-t border-brand-dark/10 pt-12 first:border-t-0 first:pt-0" id={video.slug}>
      <article aria-labelledby={id}>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-700">{video.stage}</p>
        <h3 id={id} className="mt-2 font-display text-[clamp(24px,3vw,32px)] font-bold leading-[1.12] tracking-[-0.02em]">
          {video.title}
        </h3>
        <p className="mt-3 max-w-[60ch] text-[19px] leading-[1.55] text-brand-dark/80 [text-wrap:pretty]">
          {lineIsQuote ? <>&ldquo;{line}&rdquo;</> : line}
        </p>
        <video
          controls
          preload="none"
          playsInline
          poster={`/media/ray/${video.slug}.png`}
          aria-label={`${video.title}, a how-to video by Barnaby Heaton`}
          className="mt-6 aspect-video w-full rounded-lg bg-brand-dark"
        >
          <source src={BUCKET + encodeURIComponent(video.file)} type="video/mp4" />
          <track kind="captions" src={`/media/ray/${video.slug}.vtt`} srcLang="en-AU" label="English captions" default />
          Your browser cannot play this video. The transcript below has every word of it.
        </video>
        <p className="mt-3 font-display text-[15px] text-brand-dark/75">{video.minutes} minutes · captions on</p>
        <details className="mt-4 rounded-lg border border-brand-dark/55 px-4 py-3">
          <summary className="min-h-[28px] cursor-pointer font-display text-[16px] font-semibold text-brand-700 hover:text-brand-800">
            Read the transcript<span className="sr-only"> of {video.title}</span>
          </summary>
          <div className="mt-3 text-[17px] leading-[1.6] text-brand-dark/85">
            {video.parts.map((p, i) => (
              <div key={i} className="mt-4 first:mt-0">
                {p.title && <h4 className="font-display text-[17px] font-semibold text-brand-dark">{p.title}</h4>}
                <p className="mt-1">{p.text}</p>
              </div>
            ))}
          </div>
        </details>
      </article>
    </li>
  )
}

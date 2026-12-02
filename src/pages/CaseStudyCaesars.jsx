import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { caesars } from '../data/caesarsCaseStudy'

const before = [
  'A marketing-company template site, slow to load on phones',
  'Video buttons that pointed to a placeholder video',
  'A broken link and leftover template files',
  'Changing anything meant going through the web company',
]

const built = [
  'Every page moved over: services, 9 town pages, 18 blog posts, projects and reviews',
  'Every old page address kept working, so Google rankings and links carry over',
  'A quote form that delivers to their inbox and a Google Sheet',
  'A dashboard where they upload videos and pick the homepage background themselves',
  'New Roof Repair and Snow Removal pages',
  'Site, code and domain owned by Caesar’s',
]

function Shot({ src, alt, label }) {
  return (
    <figure>
      <img src={src} alt={alt} loading="lazy" className="w-full rounded-xl border border-gray-800" />
      <figcaption className="mt-2 text-xs uppercase tracking-widest text-gray-500">{label}</figcaption>
    </figure>
  )
}

export default function CaseStudyCaesars() {
  useEffect(() => {
    document.title = "Caesar's Roofing website rebuild | Matt Corwin"
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200">
      <nav className="sticky top-0 z-50 border-b border-indigo-500/20 bg-[#0a0a0f]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/websites" className="text-sm text-gray-400 transition-colors hover:text-white">
            ← Websites
          </Link>
          <a
            href={caesars.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-200 transition-colors hover:bg-indigo-500/20"
          >
            Visit the live site ↗
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 pb-24">
        <header className="py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">Case study</p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{caesars.name}</h1>
          <p className="mt-3 text-lg text-gray-400">
            {caesars.place} · {caesars.blurb}
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          <Shot src="/work/caesars-before-desktop.webp" alt="The old Caesar's Roofing homepage" label="Before" />
          <Shot src="/work/caesars-after-desktop.webp" alt="The new Caesar's Roofing homepage" label="After" />
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-white">The numbers</h2>
          <p className="mt-2 text-sm text-gray-500">Google Lighthouse, mobile, median of 3 runs per site, same day.</p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {caesars.scores.map((s) => (
              <div key={s.label} className="rounded-xl border border-gray-800 bg-gray-900/40 p-5">
                <p className="text-sm text-gray-400">{s.label}</p>
                <p className="mt-2 text-3xl font-bold text-white">{s.after}</p>
                <p className="text-sm text-gray-500">was {s.before}</p>
              </div>
            ))}
          </div>
          <dl className="mt-4 divide-y divide-gray-800 rounded-xl border border-gray-800">
            {caesars.facts.map((f) => (
              <div key={f.label} className="flex flex-wrap justify-between gap-2 px-5 py-3 text-sm">
                <dt className="text-gray-400">{f.label}</dt>
                <dd>
                  <span className="text-gray-500 line-through">{f.before}</span>{' '}
                  <span className="font-semibold text-white">{f.after}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-gray-400">
            Official Lighthouse reports (best of 3 runs each, 2026-12-02):{' '}
            {[
              ['Old site', 'caesars-old-site'],
              ['New site', 'caesars-new-site'],
            ].map(([name, f], i) => (
              <span key={f}>
                {i > 0 && ' · '}
                {name}{' '}
                <a href={`/work/lighthouse/${f}.html`} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300">
                  report
                </a>{' '}
                /{' '}
                <a href={`/work/lighthouse/${f}.json`} download className="text-indigo-400 hover:text-indigo-300">
                  raw JSON
                </a>
              </span>
            ))}
          </p>
        </section>

        <section className="mt-16 grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-white">Before</h2>
            <ul className="mt-4 space-y-3 text-gray-400">
              {before.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="text-gray-600">—</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">What I built</h2>
            <ul className="mt-4 space-y-3 text-gray-300">
              {built.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="text-indigo-400">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16 grid items-start gap-6 sm:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-bold text-white">On a phone</h2>
            <p className="mt-3 text-gray-400">
              Most roofing customers find a contractor on their phone. The new site puts the quote form, the phone number and the
              reviews within a thumb’s reach, and loads the first screen before the background video.
            </p>
          </div>
          <div className="mx-auto w-56">
            <Shot src="/work/caesars-after-mobile.webp" alt="The new Caesar's Roofing site on a phone" label="After, on a phone" />
          </div>
        </section>

        {caesars.testimonial && (
          <figure className="mt-16 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-8">
            <blockquote className="text-xl leading-relaxed text-white">“{caesars.testimonial.quote}”</blockquote>
            <figcaption className="mt-4 text-sm text-gray-300">
              {caesars.testimonial.name}, {caesars.testimonial.role}, {caesars.name}
            </figcaption>
          </figure>
        )}

        <section className="mt-16 rounded-2xl border border-gray-800 bg-gray-900/40 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Want the same for your business?</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-400">Send me your website address for a free, no-pressure review.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:me@mattcorwin.dev?subject=Free%20website%20review"
              className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              me@mattcorwin.dev
            </a>
            <Link to="/websites" className="rounded-lg border border-gray-700 px-6 py-3 font-semibold text-gray-200 hover:border-gray-500">
              Pricing &amp; how it works
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

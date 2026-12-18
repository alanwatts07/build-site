import { Link } from 'react-router-dom'
import { caesars } from '../data/caesarsCaseStudy'

// Plain-language page for local business owners (the rest of the site speaks to engineers).
const included = [
  ['Built for phones first', 'Most of your visitors are on a phone. Pages load fast and the quote form is easy to fill in with a thumb.'],
  ['Leads where you want them', 'Quote requests land in your inbox and a Google Sheet, so nothing gets lost.'],
  ['You can update it', 'Swap photos or the homepage video yourself from a simple dashboard, or text me and I’ll do it.'],
  ['Keeps your Google rankings', 'Your old page addresses keep working, so links and search results don’t break when we switch.'],
  ['Your reviews, front and center', 'Real Google reviews on the pages that matter.'],
  ['Hosted on fast infrastructure', 'The same hosting big tech companies use, with HTTPS included.'],
]

const steps = [
  ['Free look at your current site', 'I’ll tell you what it’s costing you and what you’d get from a rebuild. No pressure.'],
  ['I build it from your content', 'Your text, photos and reviews, on a modern site. You get a private preview link to review.'],
  ['Launch on your domain', 'Your address stays the same. Email isn’t touched.'],
  ['Care plan (optional)', 'Hosting, updates and small changes each month, or take the site and run it yourself.'],
]

export default function Websites() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200">
      <nav className="sticky top-0 z-50 border-b border-indigo-500/20 bg-[#0a0a0f]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-sm text-gray-400 transition-colors hover:text-white">
            ← mattcorwin.dev
          </Link>
          <a
            href="mailto:me@mattcorwin.dev?subject=Website%20question"
            className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-200 transition-colors hover:bg-indigo-500/20"
          >
            Email me
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pb-24">
        <header className="py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">Websites for local businesses · Web by Matt</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-6xl">
            A website that’s fast, brings in leads, and that <span className="text-indigo-400">you actually own.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            For contractors, shops and service businesses in Haverhill and the Merrimack Valley. I rebuild your site from your
            existing content, launch it on your domain, and hand you the keys. If you ever leave, the site comes with you.
          </p>
          <p className="mt-4 max-w-2xl text-base text-gray-300">
            This is my local web business, <a href="https://webbymatt.com" className="font-semibold text-indigo-300 underline decoration-indigo-500/50 underline-offset-4 hover:text-white">Web by Matt</a>.
            Real projects, prices and the free website check all live at webbymatt.com.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://webbymatt.com/#check"
              className="rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              Get a free website check at Web by Matt
            </a>
            <Link
              to="/websites/caesars-roofing"
              className="rounded-lg border border-gray-700 px-5 py-3 font-semibold text-gray-200 transition-colors hover:border-gray-500"
            >
              See a recent project →
            </Link>
          </div>
        </header>

        <section className="grid items-center gap-8 rounded-2xl border border-gray-800 bg-gray-900/40 p-6 sm:p-10 lg:grid-cols-2">
          <img
            src="/work/caesars-after-desktop.webp"
            alt="The new Caesar's Roofing homepage"
            className="w-full rounded-xl border border-gray-800"
            loading="lazy"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">Recent project</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{caesars.name}</h2>
            <p className="mt-1 text-gray-400">
              {caesars.place} · {caesars.blurb}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {caesars.scores.slice(0, 2).map((s) => (
                <li key={s.label}>
                  <span className="text-gray-400">{s.label} score on phones:</span>{' '}
                  <span className="text-gray-500 line-through">{s.before}</span>{' '}
                  <span className="font-semibold text-white">{s.after}</span>
                </li>
              ))}
              <li>
                <span className="text-gray-400">Site, code, domain and leads:</span>{' '}
                <span className="font-semibold text-white">owned by Caesar’s</span>
              </li>
            </ul>
            <Link to="/websites/caesars-roofing" className="mt-6 inline-block font-semibold text-indigo-400 hover:text-indigo-300">
              Read the before &amp; after →
            </Link>
          </div>
        </section>

        <section className="py-20">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Owning beats leasing</h2>
          <p className="mt-3 max-w-2xl text-gray-400">
            Many local businesses pay a marketing company every month for a website they don’t own. Stop paying, and the site
            goes away. Here’s the difference.
          </p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-gray-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-900/60 text-gray-400">
                <tr>
                  <th className="px-4 py-3 font-medium" />
                  <th className="px-4 py-3 font-medium">Typical leased website</th>
                  <th className="px-4 py-3 font-medium text-white">With me</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {[
                  ['Monthly cost', 'Often $300–$500+', '$50–$100 care plan, optional'],
                  ['Contract', 'Often 12 months', 'Month to month'],
                  ['If you leave', 'The site usually stays with them', 'You keep the site, code and domain'],
                  ['Who owns your leads', 'Sometimes unclear', 'You, always'],
                ].map(([k, a, b]) => (
                  <tr key={k}>
                    <td className="px-4 py-3 text-gray-400">{k}</td>
                    <td className="px-4 py-3 text-gray-400">{a}</td>
                    <td className="px-4 py-3 font-medium text-white">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">What you get</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {included.map(([t, d]) => (
              <div key={t} className="rounded-xl border border-gray-800 bg-gray-900/40 p-5">
                <h3 className="font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Pricing</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <p className="text-sm text-gray-400">Website build</p>
              <p className="mt-1 text-3xl font-bold text-white">from $500</p>
              <p className="mt-2 text-sm text-gray-400">One-time, depending on the size of the site. Quoted up front.</p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <p className="text-sm text-gray-400">Care plan (optional)</p>
              <p className="mt-1 text-3xl font-bold text-white">
                $50–$100<span className="text-base font-normal text-gray-400">/month</span>
              </p>
              <p className="mt-2 text-sm text-gray-400">Only if you want it. The site is yours either way, with no monthly fee required. Covers hosting, security updates, lead delivery and small changes. Cancel anytime.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">How it works</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-xl border border-gray-800 bg-gray-900/40 p-5">
                <span className="text-2xl font-bold text-indigo-400">{i + 1}</span>
                <h3 className="mt-2 font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Curious what your site is costing you?</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-300">
            Send me your website address. I’ll tell you who runs it, how it performs on phones, and what a rebuild would look
            like. Free, no obligation.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://webbymatt.com/#check"
              className="inline-block rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              Free website check at webbymatt.com
            </a>
            <a
              href="mailto:me@mattcorwin.dev?subject=Free%20website%20review"
              className="inline-block rounded-lg border border-gray-700 px-6 py-3 font-semibold text-gray-200 transition-colors hover:border-gray-500"
            >
              me@mattcorwin.dev
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

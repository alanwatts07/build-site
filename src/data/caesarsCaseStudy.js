// Caesar's Roofing rebuild: facts for /websites and /websites/caesars-roofing.
// Lighthouse 12.8.2 mobile, median of 3 runs per site on 2026-12-02 (old WordPress site vs the new site).
export const caesars = {
  name: "Caesar's Roofing",
  place: 'Lynnfield, MA',
  blurb: 'Family-owned residential and commercial roofer since 1974.',
  // switch to https://caesarsroofing.com once the domain points at the new site
  liveUrl: 'https://caesars-roofing.vercel.app',
  scores: [
    { label: 'Performance', before: 52, after: 89 },
    { label: 'Accessibility', before: 78, after: 100 },
    { label: 'Best practices', before: 79, after: 100 },
    { label: 'SEO', before: 92, after: 100 },
  ],
  facts: [
    { label: 'Main content on screen (phone)', before: '6.2 s', after: '3.2 s' },
    { label: 'Requests to load the homepage', before: '115', after: '28' },
  ],
  // Fill in once Caesar's approves: { quote: '...', name: 'Caesar Balzotti', role: 'Owner' }
  testimonial: null,
}

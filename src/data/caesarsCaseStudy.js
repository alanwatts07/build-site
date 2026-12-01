// Caesar's Roofing rebuild: facts for /websites and /websites/caesars-roofing.
// Lighthouse mobile scores measured 2026-12-01 (old WordPress site vs the new site).
export const caesars = {
  name: "Caesar's Roofing",
  place: 'Lynnfield, MA',
  blurb: 'Family-owned residential and commercial roofer since 1974.',
  // switch to https://caesarsroofing.com once the domain points at the new site
  liveUrl: 'https://caesars-roofing.vercel.app',
  scores: [
    { label: 'Performance', before: 50, after: 93 },
    { label: 'Accessibility', before: 78, after: 100 },
    { label: 'Best practices', before: 75, after: 100 },
    { label: 'SEO', before: 92, after: 100 },
  ],
  facts: [
    { label: 'Main content on screen (phone)', before: '5.3 s', after: '3.2 s' },
    { label: 'Requests to load the homepage', before: '115', after: '27' },
  ],
  // Fill in once Caesar's approves: { quote: '...', name: 'Caesar Balzotti', role: 'Owner' }
  testimonial: null,
}

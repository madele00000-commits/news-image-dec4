// Visual theme for the news image: a limited editorial palette and the
// shared geometry of the 1024x1024 composition. Kept in one place so the
// layout, the icons and any later restyle stay consistent. The dark navy
// ground keeps the flat symbols and the off-white headlines legible when
// the whole board is shrunk to a feed thumbnail.

export const palette = {
  bg: '#0a1626',        // deep navy page
  bgTop: '#0d1c31',     // slightly lighter top band
  card: '#122540',      // story-panel fill
  cardEdge: '#1d3a5c',  // panel hairline
  ink: '#f5f2ea',       // off-white headline text
  mute: '#9fb6cf',       // muted sublabel text
  faint: '#5f7a97',     // dates, fine print
  rule: '#28456a',      // divider rules
  // accent colours used sparingly across the panels
  ember: '#ff5a3c',
  gold: '#f6c453',
  sky: '#59a6ff',
  teal: '#35c9be',
  green: '#54c97a',
  water: '#1b3b5c',     // icon water fill
  night: '#071020',     // icon dark fill
};

// Canvas and grid geometry (pixels on the 1024x1024 artboard).
export const layout = {
  size: 1024,
  pad: 40,            // outer margin
  headerH: 128,       // masthead height
  gap: 16,            // gap between panels
  cols: 3,
  rows: 3,
  footerH: 54,        // ticker band height
};

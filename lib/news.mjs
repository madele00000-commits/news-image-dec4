// News data for the daily world-news image of Friday, 4 December 2026.
// Every fact here is taken from the verified reporting of that day. The
// composition code reads this module; nothing is invented at render time.

export const edition = {
  masthead: 'WORLD NEWS',
  kicker: 'GLOBAL DAILY BRIEFING',
  weekday: 'FRIDAY',
  date: '4 DECEMBER 2026',
  footerLeft: 'ALSO TODAY',
};

// The nine lead stories, each shown as a panel with its own drawn symbol.
// `icon` names a drawing function in lib/icons.mjs. `accent` picks the
// panel's colour. Headlines are short; sublabels state the reported fact.
export const stories = [
  {
    id: 'hormuz',
    icon: 'blockade',
    accent: 'ember',
    region: 'STRAIT OF HORMUZ',
    headline: 'Fighting Hits Summer High',
    sub: 'Iran strikes US drones and ships; CENTCOM says it turned 163 vessels away from Iranian ports.',
  },
  {
    id: 'gaza',
    icon: 'peacekeepers',
    accent: 'sky',
    region: 'GAZA · INTERNATIONAL FORCE',
    headline: '500 Troops to Deploy',
    sub: 'US-led force to enter Gaza within 60 days, based at Rafah; Morocco, Kosovo and Albania join.',
  },
  {
    id: 'kyiv',
    icon: 'airstrike',
    accent: 'ember',
    region: 'UKRAINE · RUSSIA',
    headline: 'Third Day of Strikes',
    sub: 'Russian drones hit a Kyiv shopping centre; 5 dead and 31 hurt as daytime attacks enter day three.',
  },
  {
    id: 'elnino',
    icon: 'elnino',
    accent: 'gold',
    region: 'CLIMATE · UNITED NATIONS',
    headline: 'Record El Ni\u00F1o Peaks',
    sub: 'WMO: strongest El Ni\u00F1o on record peaks this month and next, impacts into 2027.',
  },
  {
    id: 'ebola',
    icon: 'ebola',
    accent: 'teal',
    region: 'DEMOCRATIC CONGO · HEALTH',
    headline: 'Ebola Could Reach 11',
    sub: 'Models warn the DRC outbreak may spread to 11 countries, among them South Sudan and the CAR.',
  },
  {
    id: 'nepal',
    icon: 'flood',
    accent: 'sky',
    region: 'NEPAL · DISASTER',
    headline: 'Flood Deaths Confirmed',
    sub: 'Nepal confirms thousands more dead among about 4,000 missing after August floods.',
  },
  {
    id: 'papua',
    icon: 'fire',
    accent: 'ember',
    region: 'INDONESIA · PAPUA',
    headline: '38 Killed in Unrest',
    sub: 'Violence around protests marking Papua\u2019s 1961 independence declaration; Jayapura burns.',
  },
  {
    id: 'india',
    icon: 'parliament',
    accent: 'gold',
    region: 'INDIA · PARLIAMENT',
    headline: 'Map to Be Redrawn',
    sub: 'Parliament passes bills to expand the lower house to ~850 seats and redraw constituencies.',
  },
  {
    id: 'crypto',
    icon: 'crypto',
    accent: 'green',
    region: 'WASHINGTON · TECH',
    headline: 'Crypto Plunges on AI Alert',
    sub: 'Bitcoin sinks about 13% to a two-year low after NSA/CISA warn AI may weaken encryption.',
  },
];

// Shorter items that run as a ticker beneath the grid, for extra breadth.
export const ticker = [
  'RUSSIA: Envoys summoned over Ukraine call row.',
  'HAITI: Gang-held power site retaken.',
];

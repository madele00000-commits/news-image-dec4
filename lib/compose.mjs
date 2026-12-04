// Builds the full 1024x1024 HTML document for the news image from the data
// in news.mjs, the palette in theme.mjs and the drawn symbols in icons.mjs.
// The output is a single self-contained HTML string (no network, no external
// assets) that a headless browser renders to the PNG the entry ships. Every
// story's text is real markup, never rasterised, so headlines stay crisp.

import { palette as P, layout as L } from './theme.mjs';
import { edition, stories, ticker } from './news.mjs';
import { icons } from './icons.mjs';

// Resolve a story's accent name to a palette colour.
function accentOf(name) {
  return P[name] ?? P.sky;
}

// One story panel: a card with its drawn symbol, region tag, headline and
// a one-line factual sublabel.
function panel(story) {
  const accent = accentOf(story.accent);
  const svg = icons[story.icon](P, accent);
  return `
      <article class="panel" style="--accent:${accent}">
        <div class="art">
          <svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${svg}</svg>
        </div>
        <div class="region">${story.region}</div>
        <h2 class="headline">${story.headline}</h2>
        <p class="sub">${story.sub}</p>
      </article>`;
}

// The masthead: title block on the left, dated edition line on the right.
function masthead() {
  return `
    <header class="masthead">
      <div class="brand">
        <div class="title">${edition.masthead}</div>
        <div class="kicker">${edition.kicker}</div>
      </div>
      <div class="dateblock">
        <div class="weekday">${edition.weekday}</div>
        <div class="date">${edition.date}</div>
      </div>
    </header>`;
}

// The ticker band of shorter items beneath the grid.
function tickerBand() {
  const items = ticker
    .map((t) => `<span class="tick"><i></i>${t}</span>`)
    .join('');
  return `
    <footer class="ticker">
      <span class="tlabel">${edition.footerLeft}</span>
      <div class="ticks">${items}</div>
    </footer>`;
}

export function buildHtml() {
  const grid = stories.map(panel).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${L.size}px; height: ${L.size}px; }
  body {
    background: linear-gradient(180deg, ${P.bgTop} 0%, ${P.bg} 46%);
    color: ${P.ink};
    font-family: Arial, 'Helvetica Neue', Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: ${L.size}px; height: ${L.size}px;
    padding: ${L.pad}px;
    display: flex; flex-direction: column;
  }
  /* masthead */
  .masthead {
    display: flex; align-items: flex-end; justify-content: space-between;
    padding-bottom: 14px;
    border-bottom: 3px solid ${P.gold};
  }
  .title {
    font-size: 52px; font-weight: 900; letter-spacing: 3px; line-height: 1;
    color: ${P.ink};
  }
  .kicker {
    margin-top: 8px; font-size: 15px; font-weight: 700; letter-spacing: 6px;
    color: ${P.faint};
  }
  .dateblock { text-align: right; }
  .weekday {
    font-size: 16px; font-weight: 700; letter-spacing: 5px; color: ${P.sky};
  }
  .date {
    font-size: 30px; font-weight: 900; letter-spacing: 1px; color: ${P.gold};
    margin-top: 4px;
  }
  /* grid */
  .grid {
    flex: 1; min-height: 0;
    display: grid;
    grid-template-columns: repeat(${L.cols}, 1fr);
    grid-template-rows: repeat(${L.rows}, 1fr);
    gap: ${L.gap}px;
    margin: 14px 0;
  }
  .panel {
    position: relative; min-height: 0;
    background: ${P.card};
    border: 1px solid ${P.cardEdge};
    border-top: 4px solid var(--accent);
    border-radius: 10px;
    padding: 11px 15px 12px;
    display: flex; flex-direction: column;
    overflow: hidden;
  }
  .art {
    height: 90px;
    display: flex; align-items: center; justify-content: center;
  }
  .art svg { height: 88px; width: auto; }
  .region {
    margin-top: 7px;
    font-size: 11.5px; font-weight: 800; letter-spacing: 2px;
    color: var(--accent);
  }
  .headline {
    margin-top: 4px;
    font-size: 22px; font-weight: 900; line-height: 1.05;
    color: ${P.ink};
  }
  .sub {
    margin-top: 7px;
    font-size: 13.5px; font-weight: 500; line-height: 1.3;
    color: ${P.mute};
  }
  /* ticker */
  .ticker {
    height: ${L.footerH}px;
    display: flex; align-items: center; gap: 18px;
    border-top: 2px solid ${P.rule};
    padding-top: 12px;
  }
  .tlabel {
    font-size: 13px; font-weight: 800; letter-spacing: 2px;
    color: ${P.ink};
    background: ${P.ember}; color: ${P.night};
    padding: 6px 10px; border-radius: 4px; white-space: nowrap;
  }
  .ticks { display: flex; gap: 28px; overflow: hidden; }
  .tick {
    font-size: 13px; font-weight: 600; color: ${P.mute}; white-space: nowrap;
    display: flex; align-items: center; gap: 8px;
  }
  .tick i {
    width: 7px; height: 7px; border-radius: 50%;
    background: ${P.gold}; display: inline-block;
  }
</style>
</head>
<body>
  <div class="page">
    ${masthead()}
    <main class="grid">${grid}</main>
    ${tickerBand()}
  </div>
</body>
</html>`;
}

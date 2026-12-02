import{a as e,c as t,i as n,n as r,o as i,r as a}from"./icons-D5ttwGJ-.js";var o=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),s=e=>document.getElementById(e);t===`monsoon`&&i(s(`frame`)),t===`atlas`&&e(s(`frame`));var c=await(await fetch(`data/manifest.json`)).json(),l=c.grid;s(`method-body`).innerHTML=`
  <p>The map is a grid of ${l.cols} × ${l.rows} flat-top hexes, each ${(l.hexAcross/1e3).toFixed(0)}&nbsp;km across, in
  ${o(c.crs)} (India NSF Lambert conformal conic). A hex belongs to India when at least half of it lies inside the Survey of India
  outline; small isolated islands keep a hex of their own.</p>
  <p>An offline Python pipeline fetches each source (cached and hash-checked), puts everything on this one grid and writes typed
  arrays. Raster sources (elevation, land cover, rainfall, population, night lights) are summed or averaged over each hex with exact
  polygon coverage. District and state tables (crops, state economy) are spread over the cells of each district or state in proportion
  to a relevant weight (cropland, night lights, population), and every cell is kept inside its own state, so hex totals add up to the
  source totals. The build checks this: population, food, production, gold and night lights are within 2% of the sources for every
  state.</p>
  <p>Cities are GHSL urban centres of 100,000 people or more${c.population?` (India total ${a(c.population.total)} people, ${o(c.population.asof)})`:``}.
  Each hex within ${c.yields?.radius??3} steps of a city is worked by the nearest city, and a city's yields are the sums over its
  worked hexes, log-scaled to 1–30 across all cities.</p>
  <p>Data bundle built ${o(c.built)}.</p>`,c.yields&&(s(`yields-body`).innerHTML=c.yields.order.map(e=>{let t=c.yields.meta[e];return`<div class="y-def">${r(e,22)}<div><b>${o(t.name)}</b> — ${o(t.units)}. ${o(t.how)}.
      <br><small>${o(t.source)} · ${o(t.asof)} · India total ${o(n(e,c.yields.totals[e]))}</small></div></div>`}).join(``)),s(`terrain-body`).innerHTML=`<tr><th>Terrain</th><th>Rule</th></tr>`+c.layers.terrain.rules.map(([e,t])=>`<tr><td>${o(e)}</td><td>${o(t)}</td></tr>`).join(``),s(`lenses-body`).innerHTML=`<tr><th>Lens</th><th>Units</th><th>Source</th></tr>`+c.lenses.map(e=>`<tr><td>${o(e.name)}</td><td>${o(e.units)}${e.log?` <small>(log scale)</small>`:``}</td>
    <td>${o(e.source)}<br><small>${o(e.asof)} · ${o(e.note||``)}</small></td></tr>`).join(``),s(`sources-body`).innerHTML=`<tr><th>Source</th><th>Licence</th><th>Fetched</th></tr>`+Object.values(c.sources).sort((e,t)=>(e.title||``).localeCompare(t.title||``)).map(e=>`<tr><td>${e.homepage?`<a href="${o(e.homepage)}" rel="noopener">${o(e.title)}</a>`:o(e.title)}</td>
     <td>${o(e.license)}</td><td>${o(e.fetched)}</td></tr>`).join(``);
import{i as e,n as t,r as n,t as r}from"./icons-BioHPMu-.js";var i=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),a=e=>document.getElementById(e);e(a(`frame`));var o=await(await fetch(`data/manifest.json`)).json(),s=o.grid;a(`method-body`).innerHTML=`
  <p>The map is a grid of ${s.cols} × ${s.rows} flat-top hexes, each ${(s.hexAcross/1e3).toFixed(0)}&nbsp;km across, in
  ${i(o.crs)} (India NSF Lambert conformal conic). A hex belongs to India when at least half of it lies inside the Survey of India
  outline; small isolated islands keep a hex of their own.</p>
  <p>An offline Python pipeline fetches each source (cached and hash-checked), puts everything on this one grid and writes typed
  arrays. Raster sources (elevation, land cover, rainfall, population, night lights) are summed or averaged over each hex with exact
  polygon coverage. District and state tables (crops, state economy) are spread over the cells of each district or state in proportion
  to a relevant weight (cropland, night lights, population), and every cell is kept inside its own state, so hex totals add up to the
  source totals. The build checks this: population, food, production, gold and night lights are within 2% of the sources for every
  state.</p>
  <p>Cities are GHSL urban centres of 100,000 people or more${o.population?` (India total ${t(o.population.total)} people, ${i(o.population.asof)})`:``}.
  Each hex within ${o.yields?.radius??3} steps of a city is worked by the nearest city, and a city's yields are the sums over its
  worked hexes, log-scaled to 1–30 across all cities.</p>
  <p>Data bundle built ${i(o.built)}.</p>`,o.yields&&(a(`yields-body`).innerHTML=o.yields.order.map(e=>{let t=o.yields.meta[e];return`<div class="y-def">${r(e,22)}<div><b>${i(t.name)}</b> — ${i(t.units)}. ${i(t.how)}.
      <br><small>${i(t.source)} · ${i(t.asof)} · India total ${i(n(e,o.yields.totals[e]))}</small></div></div>`}).join(``)),a(`terrain-body`).innerHTML=`<tr><th>Terrain</th><th>Rule</th></tr>`+o.layers.terrain.rules.map(([e,t])=>`<tr><td>${i(e)}</td><td>${i(t)}</td></tr>`).join(``),a(`lenses-body`).innerHTML=`<tr><th>Lens</th><th>Units</th><th>Source</th></tr>`+o.lenses.map(e=>`<tr><td>${i(e.name)}</td><td>${i(e.units)}${e.log?` <small>(log scale)</small>`:``}</td>
    <td>${i(e.source)}<br><small>${i(e.asof)} · ${i(e.note||``)}</small></td></tr>`).join(``),a(`sources-body`).innerHTML=`<tr><th>Source</th><th>Licence</th><th>Fetched</th></tr>`+Object.values(o.sources).sort((e,t)=>(e.title||``).localeCompare(t.title||``)).map(e=>`<tr><td>${e.homepage?`<a href="${i(e.homepage)}" rel="noopener">${i(e.title)}</a>`:i(e.title)}</td>
     <td>${i(e.license)}</td><td>${i(e.fetched)}</td></tr>`).join(``);
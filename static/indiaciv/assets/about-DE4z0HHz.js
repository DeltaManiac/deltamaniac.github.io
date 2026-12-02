import{a as e,i as t,n,r,s as i}from"./icons-DX3wUqy6.js";var a=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),o=e=>document.getElementById(e);i===`monsoon`&&e(o(`frame`));var s=await(await fetch(`data/manifest.json`)).json(),c=s.grid;o(`method-body`).innerHTML=`
  <p>The map is a grid of ${c.cols} × ${c.rows} flat-top hexes, each ${(c.hexAcross/1e3).toFixed(0)}&nbsp;km across, in
  ${a(s.crs)} (India NSF Lambert conformal conic). A hex belongs to India when at least half of it lies inside the Survey of India
  outline; small isolated islands keep a hex of their own.</p>
  <p>An offline Python pipeline fetches each source (cached and hash-checked), puts everything on this one grid and writes typed
  arrays. Raster sources (elevation, land cover, rainfall, population, night lights) are summed or averaged over each hex with exact
  polygon coverage. District and state tables (crops, state economy) are spread over the cells of each district or state in proportion
  to a relevant weight (cropland, night lights, population), and every cell is kept inside its own state, so hex totals add up to the
  source totals. The build checks this: population, food, production, gold and night lights are within 2% of the sources for every
  state.</p>
  <p>Cities are GHSL urban centres of 100,000 people or more${s.population?` (India total ${r(s.population.total)} people, ${a(s.population.asof)})`:``}.
  Each hex within ${s.yields?.radius??3} steps of a city is worked by the nearest city, and a city's yields are the sums over its
  worked hexes, log-scaled to 1–30 across all cities.</p>
  <p>Data bundle built ${a(s.built)}.</p>`,s.yields&&(o(`yields-body`).innerHTML=s.yields.order.map(e=>{let r=s.yields.meta[e];return`<div class="y-def">${n(e,22)}<div><b>${a(r.name)}</b> — ${a(r.units)}. ${a(r.how)}.
      <br><small>${a(r.source)} · ${a(r.asof)} · India total ${a(t(e,s.yields.totals[e]))}</small></div></div>`}).join(``)),o(`terrain-body`).innerHTML=`<tr><th>Terrain</th><th>Rule</th></tr>`+s.layers.terrain.rules.map(([e,t])=>`<tr><td>${a(e)}</td><td>${a(t)}</td></tr>`).join(``),o(`lenses-body`).innerHTML=`<tr><th>Lens</th><th>Units</th><th>Source</th></tr>`+s.lenses.map(e=>`<tr><td>${a(e.name)}</td><td>${a(e.units)}${e.log?` <small>(log scale)</small>`:``}</td>
    <td>${a(e.source)}<br><small>${a(e.asof)} · ${a(e.note||``)}</small></td></tr>`).join(``),o(`sources-body`).innerHTML=`<tr><th>Source</th><th>Licence</th><th>Fetched</th></tr>`+Object.values(s.sources).sort((e,t)=>(e.title||``).localeCompare(t.title||``)).map(e=>`<tr><td>${e.homepage?`<a href="${a(e.homepage)}" rel="noopener">${a(e.title)}</a>`:a(e.title)}</td>
     <td>${a(e.license)}</td><td>${a(e.fetched)}</td></tr>`).join(``);
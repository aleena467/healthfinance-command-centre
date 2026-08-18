"use client";

import { useMemo, useState } from "react";

const rows = [
  { zone: "North Health", program: "Acute Care", centre: "AC100", budget: 1545, actual: 1664, forecast: 6656, owner: "M. Chen", status: "Critical" },
  { zone: "Central Health", program: "Diagnostics", centre: "DX300", budget: 1074, actual: 1124, forecast: 4496, owner: "S. Patel", status: "Review" },
  { zone: "North Health", program: "Community Care", centre: "CC200", budget: 996, actual: 992, forecast: 3968, owner: "J. Martin", status: "On track" },
  { zone: "Edmonton Health", program: "Surgical Services", centre: "SS410", budget: 1280, actual: 1348, forecast: 5392, owner: "A. Okafor", status: "Review" },
];

const trend = [
  { m: "APR", b: 1180, a: 1162 }, { m: "MAY", b: 1195, a: 1214 }, { m: "JUN", b: 1204, a: 1251 },
  { m: "JUL", b: 1218, a: 1289 }, { m: "AUG", b: 1231, a: 1310 }, { m: "SEP", b: 1240, a: 1334 },
];

export default function FinanceCommandCentre() {
  const [zone, setZone] = useState("All organizations");
  const [scenario, setScenario] = useState<"Base" | "Pressure" | "Recovery">("Base");
  const [selected, setSelected] = useState(rows[0].centre);
  const [reviewed, setReviewed] = useState(false);
  const visible = useMemo(() => zone === "All organizations" ? rows : rows.filter(r => r.zone === zone), [zone]);
  const totals = visible.reduce((a, r) => ({ b: a.b + r.budget, x: a.x + r.actual, f: a.f + r.forecast }), { b: 0, x: 0, f: 0 });
  const modifier = scenario === "Pressure" ? 1.035 : scenario === "Recovery" ? .982 : 1;
  const forecast = totals.f * modifier;
  const annualBudget = totals.b * 4;
  const variance = totals.x - totals.b;
  const selectedRow = rows.find(r => r.centre === selected) || rows[0];

  return (
    <main>
      <header className="topbar">
        <div className="brand"><span className="brandMark">HF</span><div><strong>HealthFinance</strong><small>Automation & Business Systems</small></div></div>
        <div className="period"><span className="liveDot"/> FY2026 · Period 06 <button aria-label="Open period selector">⌄</button></div>
        <div className="headerActions"><button className="iconButton" aria-label="Notifications">◌<span>3</span></button><div className="avatar">AC</div><div className="analyst"><strong>Aleena Chaudhary</strong><small>Finance Systems Analyst</small></div></div>
      </header>

      <section className="shell">
        <nav className="rail" aria-label="Primary navigation">
          <button className="active" aria-label="Executive overview">▦</button><button aria-label="Variance analysis">⌁</button><button aria-label="Forecasting">◫</button><button aria-label="Controls">✓</button><button aria-label="Audit history">↻</button><span/><button aria-label="Settings">⚙</button>
        </nav>

        <div className="content">
          <div className="pageHead">
            <div><p className="eyebrow">EXECUTIVE FINANCE COMMAND CENTRE</p><h1>See the pressure. Act before year-end.</h1><p>One controlled view of financial performance, forecast risk, and analyst action across shared health services.</p></div>
            <div className="filters"><label>Organization<select value={zone} onChange={e => setZone(e.target.value)}><option>All organizations</option><option>North Health</option><option>Central Health</option><option>Edmonton Health</option></select></label><button className="export">Export brief ↗</button></div>
          </div>

          <div className="signalBar"><strong>3 material exceptions</strong><span>Acute Care labour is the primary driver · $119K YTD unfavourable</span><button onClick={() => setSelected("AC100")}>Investigate →</button></div>

          <section className="kpis">
            <article><div className="kpiTop"><span>YTD ACTUAL</span><i className="blue">$</i></div><strong>${totals.x.toLocaleString()}K</strong><p>against ${totals.b.toLocaleString()}K budget</p><div className="miniTrack"><b style={{width:`${Math.min(100, totals.x/totals.b*88)}%`}}/></div></article>
            <article><div className="kpiTop"><span>NET VARIANCE</span><i className="red">↗</i></div><strong className="bad">+${variance.toLocaleString()}K</strong><p>{(variance/totals.b*100).toFixed(1)}% unfavourable</p><div className="delta">▲ 1.7 pts from P05</div></article>
            <article><div className="kpiTop"><span>YEAR-END FORECAST</span><i className="amber">◎</i></div><strong>${Math.round(forecast).toLocaleString()}K</strong><p>${Math.round(forecast-annualBudget).toLocaleString()}K above annualized plan</p><div className="confidence">82% forecast confidence</div></article>
            <article><div className="kpiTop"><span>CONTROL HEALTH</span><i className="green">✓</i></div><strong>98.6%</strong><p>72 of 73 checks passed</p><div className="controlDots"><b/><b/><b/><b/><b/><b className="warn"/></div></article>
          </section>

          <section className="grid">
            <article className="panel trendPanel">
              <div className="panelHead"><div><span className="panelLabel">PERFORMANCE TREND</span><h2>Budget vs. actual</h2></div><div className="legend"><span className="budgetKey"/> Budget <span className="actualKey"/> Actual</div></div>
              <div className="chart">
                <div className="axis"><span>$1.4M</span><span>$1.2M</span><span>$1.0M</span><span>$0.8M</span></div>
                <div className="bars">{trend.map(t => <div className="barGroup" key={t.m}><div className="barPair"><i className="budgetBar" style={{height:`${(t.b-700)/7}px`}}/><i className="actualBar" style={{height:`${(t.a-700)/7}px`}}/></div><span>{t.m}</span></div>)}</div>
              </div>
              <div className="insight"><span>↗</span><div><strong>Cost pressure has accelerated for four consecutive periods.</strong><p>Labour and surgical supplies explain 74% of the P06 variance.</p></div></div>
            </article>

            <article className="panel scenarioPanel">
              <div className="panelHead"><div><span className="panelLabel">FORECAST LAB</span><h2>Year-end scenarios</h2></div><span className="modelTag">RUN-RATE v1.2</span></div>
              <div className="scenarioTabs">{(["Base","Pressure","Recovery"] as const).map(s => <button key={s} className={scenario===s?"active":""} onClick={()=>setScenario(s)}>{s}</button>)}</div>
              <div className="forecastValue"><small>PROJECTED ACTUAL</small><strong>${Math.round(forecast).toLocaleString()}K</strong><span className={forecast>annualBudget?"bad":"good"}>{forecast>annualBudget?"+":""}${Math.round(forecast-annualBudget).toLocaleString()}K vs plan</span></div>
              <div className="range"><i/><b style={{left: scenario==="Pressure"?"76%":scenario==="Recovery"?"38%":"57%"}}/><span>Lower $19.1M</span><span>Upper $20.4M</span></div>
              <dl><div><dt>Primary driver</dt><dd>Acute Care labour</dd></div><div><dt>Confidence</dt><dd>82% · Medium-high</dd></div><div><dt>Last refresh</dt><dd>Today, 06:15 MT</dd></div></dl>
            </article>

            <article className="panel exceptions">
              <div className="panelHead"><div><span className="panelLabel">ACTION QUEUE</span><h2>Material variance exceptions</h2></div><button>View all 7 →</button></div>
              <div className="tableWrap"><table><thead><tr><th>Cost centre</th><th>YTD budget</th><th>YTD actual</th><th>Variance</th><th>Forecast</th><th>Owner</th><th>Status</th></tr></thead><tbody>{visible.map(r => { const v=r.actual-r.budget; return <tr key={r.centre} className={selected===r.centre?"selected":""} onClick={()=>{setSelected(r.centre);setReviewed(false)}}><td><strong>{r.program}</strong><small>{r.centre} · {r.zone}</small></td><td>${r.budget.toLocaleString()}K</td><td>${r.actual.toLocaleString()}K</td><td className={v>0?"bad":"good"}>{v>0?"+":""}${v}K <small>{(v/r.budget*100).toFixed(1)}%</small></td><td>${r.forecast.toLocaleString()}K</td><td>{r.owner}</td><td><span className={`status ${r.status.toLowerCase().replace(" ","")}`}>{r.status}</span></td></tr>})}</tbody></table></div>
            </article>

            <article className="panel workflow">
              <div className="panelHead"><div><span className="panelLabel">CONTROLLED WORKFLOW</span><h2>{selectedRow.program} · {selectedRow.centre}</h2></div><span className="due">DUE IN 2 DAYS</span></div>
              <div className="steps"><div className="done"><b>✓</b><span><strong>Exception detected</strong><small>Automated threshold rule</small></span></div><i/><div className="done"><b>✓</b><span><strong>Assigned to owner</strong><small>{selectedRow.owner} · 08:42 MT</small></span></div><i/><div className={reviewed?"done":"current"}><b>{reviewed?"✓":"3"}</b><span><strong>{reviewed?"Review completed":"Analyst review"}</strong><small>{reviewed?"Evidence captured":"Root cause + commentary"}</small></span></div><i/><div><b>4</b><span><strong>Finance approval</strong><small>Pending analyst review</small></span></div></div>
              <div className="workflowFoot"><p><strong>Suggested root cause:</strong> Overtime hours and agency staffing exceeded the workforce plan. Validate with operational lead before approval.</p><button disabled={reviewed} onClick={()=>setReviewed(true)}>{reviewed?"Review recorded ✓":"Record analyst review"}</button></div>
            </article>
          </section>

          <footer><span><b className="liveDot"/> Controlled refresh successful</span><span>18 source records · 4 automated controls · Synthetic portfolio data</span><span>Model & lineage <b>↗</b></span></footer>
        </div>
      </section>
    </main>
  );
}

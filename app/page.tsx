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
  const [view, setView] = useState<"overview" | "variance" | "controls" | "audit">("overview");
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
          <button className={view==="overview"?"active":""} onClick={()=>setView("overview")} aria-label="Executive overview">▦</button><button className={view==="variance"?"active":""} onClick={()=>setView("variance")} aria-label="Variance analysis">⌁</button><button aria-label="Forecasting" onClick={()=>setView("overview")}>◫</button><button className={view==="controls"?"active":""} onClick={()=>setView("controls")} aria-label="Controls and lineage">✓</button><button className={view==="audit"?"active":""} onClick={()=>setView("audit")} aria-label="Audit history">↻</button><span/><button aria-label="Settings">⚙</button>
        </nav>

        <div className="content">
          <div className="mobileTabs" aria-label="Dashboard views"><button className={view==="overview"?"active":""} onClick={()=>setView("overview")}>Overview</button><button className={view==="variance"?"active":""} onClick={()=>setView("variance")}>Variance</button><button className={view==="controls"?"active":""} onClick={()=>setView("controls")}>Controls</button><button className={view==="audit"?"active":""} onClick={()=>setView("audit")}>Audit</button></div>
          {view === "variance" ? <>
            <div className="pageHead"><div><p className="eyebrow">VARIANCE INTELLIGENCE</p><h1>Explain every material dollar.</h1><p>Driver-level analysis translates cost-centre exceptions into finance-ready commentary and action.</p></div><div className="filters"><label>Materiality<select><option>$25K and 5%</option><option>$50K and 5%</option><option>$100K and 10%</option></select></label><button className="export">Generate commentary ↗</button></div></div>
            <section className="varianceHero">
              <article className="panel varianceWaterfall"><div className="panelHead"><div><span className="panelLabel">VARIANCE BRIDGE</span><h2>From approved budget to actual</h2></div><span className="modelTag">YTD · $000s</span></div><div className="waterfall"><div><b style={{height:"124px"}}/><span>Budget</span><small>$4,895</small></div><div className="up"><b style={{height:"74px"}}/><span>Labour</span><small>+$142</small></div><div className="up"><b style={{height:"45px"}}/><span>Supplies</span><small>+$86</small></div><div className="down"><b style={{height:"22px"}}/><span>Other</span><small>-$18</small></div><div className="up"><b style={{height:"19px"}}/><span>Volume</span><small>+$23</small></div><div className="actual"><b style={{height:"137px"}}/><span>Actual</span><small>$5,128</small></div></div></article>
              <article className="panel driverPanel"><div className="panelHead"><div><span className="panelLabel">ROOT-CAUSE SIGNALS</span><h2>Top cost drivers</h2></div><span className="due">3 REQUIRE ACTION</span></div><div className="driverList"><div><span><b>Overtime hours</b><small>Acute Care · AC100</small></span><strong>+$73K</strong><i><em style={{width:"88%"}}/></i></div><div><span><b>Agency staffing</b><small>Acute Care · AC100</small></span><strong>+$46K</strong><i><em style={{width:"63%"}}/></i></div><div><span><b>Surgical supplies</b><small>Surgical Services · SS410</small></span><strong>+$41K</strong><i><em style={{width:"56%"}}/></i></div><div><span><b>Diagnostic volume</b><small>Diagnostics · DX300</small></span><strong>+$32K</strong><i><em style={{width:"45%"}}/></i></div></div></article>
            </section>
            <section className="varianceDetail"><article className="panel"><div className="panelHead"><div><span className="panelLabel">MANAGEMENT COMMENTARY</span><h2>AI-assisted draft with analyst controls</h2></div><span className="reviewBadge">SOURCE-BOUNDED</span></div><blockquote>“YTD expenditure is $233K (4.8%) above budget, primarily driven by Acute Care overtime and agency staffing. The current run-rate indicates a $932K year-end pressure. Management action should focus on vacancy coverage, overtime approval thresholds, and surgical supply utilization.”</blockquote><div className="evidenceTags"><span>✓ Uses approved measures only</span><span>✓ No patient data</span><span>✓ Requires analyst approval</span></div></article><article className="panel"><div className="panelHead"><div><span className="panelLabel">RECOMMENDED ACTIONS</span><h2>Cost-efficiency opportunities</h2></div></div><ol className="actions"><li><b>Workforce review</b><span>Validate vacancy and agency assumptions with operations</span><strong>Potential $180K</strong></li><li><b>Supply standardization</b><span>Review high-growth surgical consumables</span><strong>Potential $95K</strong></li><li><b>Forecast reset</b><span>Rebase P07-P12 using approved mitigation</span><strong>Owner: Finance</strong></li></ol></article></section>
          </> : view === "controls" ? <>
            <div className="pageHead"><div><p className="eyebrow">CONTROLS & DATA LINEAGE</p><h1>Trust every number back to source.</h1><p>Automated validation, reconciliation, lineage, and control ownership for repeatable finance reporting.</p></div><button className="export">Download control evidence ↗</button></div>
            <section className="controlKpis"><article><span>CONTROL PASS RATE</span><strong>98.6%</strong><small>72 of 73 checks</small></article><article><span>SOURCE RECONCILIATION</span><strong>$0</strong><small>Unexplained difference</small></article><article><span>REFRESH DURATION</span><strong>01:42</strong><small>62% faster than manual</small></article><article><span>OPEN DATA ISSUES</span><strong className="warnText">1</strong><small>Assigned · due today</small></article></section>
            <article className="panel lineagePanel"><div className="panelHead"><div><span className="panelLabel">SOURCE-TO-REPORT LINEAGE</span><h2>Monthly finance reporting flow</h2></div><span className="modelTag">LAST RUN 06:15 MT</span></div><div className="lineage"><div><i>1</i><b>Oracle EBS extract</b><span>Monthly GL actuals</span><small>Source contract validated</small></div><em>→</em><div><i>2</i><b>Fabric landing zone</b><span>Controlled ingestion</span><small>18 records received</small></div><em>→</em><div><i>3</i><b>Validation pipeline</b><span>Python control suite</span><small>4 rules executed</small></div><em>→</em><div><i>4</i><b>Finance semantic model</b><span>SQL + DAX measures</span><small>Reconciled to source</small></div><em>→</em><div><i>5</i><b>Decision products</b><span>Dashboard + workflow</span><small>Analyst certified</small></div></div></article>
            <section className="controlGrid"><article className="panel"><div className="panelHead"><div><span className="panelLabel">CONTROL REGISTER</span><h2>Automated checks and ownership</h2></div></div><div className="controlRows"><div><b>✓</b><span><strong>Required fields</strong><small>Completeness · Data Engineering</small></span><em>18 / 18 passed</em></div><div><b>✓</b><span><strong>Unique finance key</strong><small>Duplication · Finance Systems</small></span><em>18 / 18 passed</em></div><div><b>✓</b><span><strong>Valid fiscal period</strong><small>Validity · Corporate Finance</small></span><em>18 / 18 passed</em></div><div className="warning"><b>!</b><span><strong>Material variance commentary</strong><small>Completeness · Program Finance</small></span><em>1 exception</em></div></div></article><article className="panel"><div className="panelHead"><div><span className="panelLabel">RECONCILIATION</span><h2>Source-to-model tie-out</h2></div><span className="reviewBadge">CERTIFIED</span></div><dl className="recon"><div><dt>Source actuals</dt><dd>$5,128,000</dd></div><div><dt>Loaded actuals</dt><dd>$5,128,000</dd></div><div><dt>Difference</dt><dd className="good">$0</dd></div><div><dt>Certified by</dt><dd>A. Chaudhary · 06:18</dd></div></dl></article></section>
          </> : view === "audit" ? <>
            <div className="pageHead"><div><p className="eyebrow">AUTOMATION AUDIT TRAIL</p><h1>Every refresh. Every decision. Accountable.</h1><p>A timestamped record of source ingestion, validation, model refresh, exceptions, and human approvals.</p></div><button className="export">Export audit package ↗</button></div>
            <section className="auditGrid"><article className="panel auditTimeline"><div className="panelHead"><div><span className="panelLabel">RUN ID HF-2026-P06-018</span><h2>Period 06 reporting run</h2></div><span className="status ontrack">Completed</span></div><div className="timeline"><div><b>06:15</b><i className="ok">✓</i><span><strong>Source received</strong><small>18 Oracle EBS ledger records · SHA-256 fingerprint stored</small></span></div><div><b>06:16</b><i className="ok">✓</i><span><strong>Automated controls completed</strong><small>72 passed · 1 commentary exception created</small></span></div><div><b>06:17</b><i className="ok">✓</i><span><strong>Finance model refreshed</strong><small>SQL view and DAX measures reconciled to source</small></span></div><div><b>06:18</b><i className="ok">✓</i><span><strong>Data certified</strong><small>A. Chaudhary approved reconciliation evidence</small></span></div><div><b>08:42</b><i>3</i><span><strong>Exception assigned</strong><small>AC100 routed to M. Chen with two-day SLA</small></span></div></div></article><article className="panel automationCard"><div className="panelHead"><div><span className="panelLabel">AUTOMATION BLUEPRINT</span><h2>Power Automate orchestration</h2></div></div><div className="flowCards"><div><i>01</i><span><b>Scheduled trigger</b><small>Business day 3 · 06:00 MT</small></span></div><em>↓</em><div><i>02</i><span><b>Run Fabric pipeline</b><small>Ingest and validate finance extract</small></span></div><em>↓</em><div><i>03</i><span><b>Evaluate exceptions</b><small>Apply $25K + 5% materiality rule</small></span></div><em>↓</em><div><i>04</i><span><b>Route approval</b><small>Teams card + ServiceNow assignment</small></span></div></div></article></section>
          </> : <>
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
          </>}

          <footer><span><b className="liveDot"/> Controlled refresh successful</span><span>18 source records · 4 automated controls · Synthetic portfolio data</span><span>Model & lineage <b>↗</b></span></footer>
        </div>
      </section>
    </main>
  );
}

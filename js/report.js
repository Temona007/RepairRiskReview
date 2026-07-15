/* Report rendering, gauge, PDF, QR */
function riskClass(level) {
  return (level || "").toLowerCase();
}

function badgeClass(level) {
  const l = (level || "").toUpperCase();
  if (l === "HIGH") return "badge-high";
  if (l === "MODERATE") return "badge-moderate";
  return "badge-low";
}

function vehicleSvg(hint) {
  // Stylized vehicle silhouette — demo stand-in for OEM photo
  const accent = hint === "equinox" ? "#1e293b" : hint === "accord" ? "#0f172a" : "#111827";
  return `
  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vehicle">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#94a3b8"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect width="320" height="200" fill="#0f172a"/>
    <ellipse cx="160" cy="175" rx="110" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M48 128c8-28 28-48 52-54 22-6 48-8 72-6 30 2 54 14 72 34l18 6c10 2 16 10 14 18-2 6-8 10-16 10H58c-12 0-16-8-10-18z" fill="url(#g)"/>
    <path d="M92 78c18-14 40-20 68-18 24 2 44 12 58 28l-18 8c-12-10-26-16-42-16-20 0-38 6-50 16l-16-18z" fill="url(#glass)" opacity=".85"/>
    <circle cx="100" cy="138" r="18" fill="#0b1220" stroke="#64748b" stroke-width="3"/>
    <circle cx="100" cy="138" r="8" fill="#334155"/>
    <circle cx="232" cy="138" r="18" fill="#0b1220" stroke="#64748b" stroke-width="3"/>
    <circle cx="232" cy="138" r="8" fill="#334155"/>
    <rect x="250" y="108" width="14" height="6" rx="2" fill="#fbbf24" opacity=".9"/>
    <rect x="56" y="110" width="10" height="5" rx="2" fill="#ef4444" opacity=".7"/>
  </svg>`;
}

function iconSvg(name) {
  const icons = {
    vin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/></svg>`,
    mileage: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    engine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 10V7h3l2-2h4l2 2h3v5h-2l-2 4H9l-2-4H5v-2h2z"/></svg>`,
    drive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="7" cy="12" r="3"/><circle cx="17" cy="12" r="3"/><path d="M10 12h4"/></svg>`,
    trans: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h4v12H6zM14 6h4v7h-4zM10 12h4"/></svg>`,
    fuel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20V6a2 2 0 012-2h4a2 2 0 012 2v14M7 20h10M16 10h2a2 2 0 012 2v5a2 2 0 01-2 2h-1"/></svg>`,
  };
  return icons[name] || icons.vin;
}

function drawGauge(score) {
  const clamped = Math.max(0, Math.min(100, score));
  // Semicircle from 180° to 0°
  const angle = Math.PI - (clamped / 100) * Math.PI;
  const cx = 110;
  const cy = 100;
  const r = 78;
  const needleX = cx + r * Math.cos(angle);
  const needleY = cy - r * Math.sin(angle);

  const arc = (startPct, endPct, color) => {
    const a1 = Math.PI - (startPct / 100) * Math.PI;
    const a2 = Math.PI - (endPct / 100) * Math.PI;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy - r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy - r * Math.sin(a2);
    const large = endPct - startPct > 50 ? 1 : 0;
    return `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="butt"/>`;
  };

  return `
  <svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
    ${arc(0, 35, "#22c55e")}
    ${arc(35, 55, "#eab308")}
    ${arc(55, 75, "#f97316")}
    ${arc(75, 100, "#ef4444")}
    <line x1="${cx}" y1="${cy}" x2="${needleX}" y2="${needleY}" stroke="#0b2a4a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="#0b2a4a"/>
    <text x="28" y="112" font-size="10" fill="#94a3b8">0</text>
    <text x="180" y="112" font-size="10" fill="#94a3b8">100</text>
  </svg>`;
}

function renderReport(report) {
  const v = report.vehicle;
  const maxCost = Math.max(...report.highCost.map((c) => c.cost), 1);

  return `
  <article class="report-doc" id="reportDoc">
    <header class="report-header">
      <div class="report-title-block">
        ${brandSvg(48)}
        <div>
          <h1>REPAIR RISK REVIEW™</h1>
          <div class="powered">Powered by My Road Armor</div>
        </div>
      </div>
      <div class="report-meta">
        <div>REVIEW DATE</div>
        <strong>${report.reviewDate}</strong>
        <div style="margin-top:.55rem">REPORT ID</div>
        <strong>${report.reportId}</strong>
      </div>
    </header>

    <section class="vehicle-hero">
      <div class="vehicle-photo">
        ${vehicleSvg(v.imageHint)}
        <span class="photo-label">Demo vehicle visual</span>
      </div>
      <div class="vehicle-identity">
        <h2>${v.displayName}</h2>
        <div class="spec-grid">
          <div class="spec-item"><div class="icon">${iconSvg("vin")}</div><div><span class="k">VIN</span><span class="v">${v.vin}</span></div></div>
          <div class="spec-item"><div class="icon">${iconSvg("mileage")}</div><div><span class="k">Mileage</span><span class="v">${v.mileage.toLocaleString()} miles</span></div></div>
          <div class="spec-item"><div class="icon">${iconSvg("engine")}</div><div><span class="k">Engine</span><span class="v">${v.engine}</span></div></div>
          <div class="spec-item"><div class="icon">${iconSvg("drive")}</div><div><span class="k">Drivetrain</span><span class="v">${v.drivetrain}</span></div></div>
          <div class="spec-item"><div class="icon">${iconSvg("trans")}</div><div><span class="k">Transmission</span><span class="v">${v.transmission}</span></div></div>
          <div class="spec-item"><div class="icon">${iconSvg("fuel")}</div><div><span class="k">Fuel Type</span><span class="v">${v.fuelType}</span></div></div>
        </div>
      </div>
      <div class="confidence-box">
        <div class="shield">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <div class="level">${report.confidence}</div>
        <div class="cap">Confidence</div>
      </div>
    </section>

    <section class="metrics-row">
      <div class="metric-panel">
        <h4>Overall Repair Risk</h4>
        <div class="risk-label ${riskClass(report.riskLevel)}">${report.riskLevel}</div>
        <div class="gauge-wrap">
          ${drawGauge(report.riskScore)}
          <div class="gauge-center">
            <div class="score">${report.riskScore}</div>
            <div class="of">/ 100</div>
          </div>
        </div>
      </div>
      <div class="metric-panel">
        <h4>Reliability Grade</h4>
        <div class="grade-circle">${report.reliabilityGrade}</div>
        <p style="font-size:.78rem;color:var(--muted);text-align:center;margin-top:.5rem">
          Based on class patterns & historical repair data.
        </p>
      </div>
      <div class="metric-panel">
        <h4>Expected Repair Exposure</h4>
        <div class="exposure-cards">
          <div class="exposure-card">
            <div class="period">12 Months</div>
            <div class="amount">$${report.exposure12.toLocaleString()}</div>
          </div>
          <div class="exposure-card">
            <div class="period">24 Months</div>
            <div class="amount">$${report.exposure24.toLocaleString()}</div>
          </div>
        </div>
      </div>
      <div class="metric-panel">
        <h4>Primary Risk Drivers</h4>
        <div class="drivers-list">
          ${report.drivers
            .map(
              (d) => `
            <div class="driver-row">
              <span>${d.name}</span>
              <div class="driver-bar"><span data-w="${d.pct}" style="background:${d.color}"></span></div>
              <span class="pct">${d.pct}%</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="insight-row">
      <div class="insight-box light">
        <h4>What This Means</h4>
        <p>
          This vehicle has an
          <strong>${report.riskLevel === "HIGH" ? "elevated" : report.riskLevel === "MODERATE" ? "moderate" : "lower"}</strong>
          likelihood of repairs exceeding $500 in the next 24 months, driven primarily by mileage and underwriting class.
        </p>
      </div>
      <div class="insight-box navy">
        <h4>Plan Ahead</h4>
        <p>
          Expected exposure of <strong>$${report.exposure24.toLocaleString()}</strong> over 24 months.
          A protection plan may offset unexpected high-cost repairs.
        </p>
      </div>
    </section>

    <section class="report-section">
      <div class="section-grid">
        <div>
          <h3>Vehicle Risk Analysis</h3>
          <table class="spec-table">
            <tr><td>Year / Make / Model</td><td>${v.year} ${v.make} ${v.model}</td></tr>
            <tr><td>Trim</td><td>${v.trim}</td></tr>
            <tr><td>Body Style</td><td>${v.bodyStyle}</td></tr>
            <tr><td>In-Service Date</td><td>${v.inServiceDate}</td></tr>
            <tr><td>Region / ZIP</td><td>${v.region} · ${v.zip}</td></tr>
            <tr><td>Climate Zone</td><td>${v.climateZone}</td></tr>
            <tr><td>Omega Underwriter Class</td><td>${report.omegaClass.label}</td></tr>
          </table>
        </div>
        <div>
          <h3>Top Six Most Likely Repairs</h3>
          <table class="data-table">
            <thead>
              <tr><th>Rank</th><th>Repair</th><th>Avg Cost</th><th>Typical Mi.</th><th>Risk</th></tr>
            </thead>
            <tbody>
              ${report.topRepairs
                .map(
                  (r) => `
                <tr>
                  <td>${r.rank}</td>
                  <td>${r.name}</td>
                  <td>$${r.avgCost.toLocaleString()}</td>
                  <td>${r.typicalMileage.toLocaleString()}</td>
                  <td><span class="badge ${badgeClass(r.risk)}">${r.risk}</span></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <h3 style="margin-top:1.5rem">Repair Timeline (By Mileage)</h3>
      <div class="timeline">
        ${report.timeline
          .map(
            (t) => `
          <div class="timeline-item">
            <div class="timeline-dot ${t.risk}">${Math.round(t.miles / 1000)}k</div>
            <div class="timeline-miles">${t.miles.toLocaleString()}</div>
            <div class="timeline-label">${t.label}</div>
          </div>`
          )
          .join("")}
      </div>

      <div class="sources-row">
        <div class="source-item"><span class="dot"></span>Insurance Claims Data</div>
        <div class="source-item"><span class="dot"></span>OEM Service Info</div>
        <div class="source-item"><span class="dot"></span>Industry Databases</div>
        <div class="source-item"><span class="dot"></span>Market Reports</div>
        <div class="source-item"><span class="dot"></span>Environmental Data</div>
      </div>
    </section>

    <section class="report-section">
      <h3>Financial Risk Overview</h3>
      <div class="finance-cards">
        <div class="finance-card">
          <div class="lbl">12-Month Estimate</div>
          <div class="amt">$${report.exposure12.toLocaleString()}</div>
        </div>
        <div class="finance-card">
          <div class="lbl">24-Month Estimate</div>
          <div class="amt">$${report.exposure24.toLocaleString()}</div>
        </div>
        <div class="finance-card worst">
          <div class="lbl">⚠ Worst Case (24 Months)</div>
          <div class="amt">$${report.worstCase.toLocaleString()}</div>
        </div>
      </div>

      <div class="section-grid">
        <div>
          <h3>Potential High-Cost Repairs</h3>
          <div class="cost-bars">
            ${report.highCost
              .map(
                (c) => `
              <div class="cost-bar-row">
                <span>${c.name}</span>
                <div class="cost-track"><span data-w="${Math.round((c.cost / maxCost) * 100)}"></span></div>
                <span class="cost">$${c.cost.toLocaleString()}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
        <div>
          <h3>Risk Factor Details</h3>
          <table class="data-table">
            <thead><tr><th>Factor</th><th>Impact</th><th>Detail</th></tr></thead>
            <tbody>
              ${report.factorDetails
                .map(
                  (f) => `
                <tr>
                  <td>${f.factor}</td>
                  <td><span class="badge ${badgeClass(f.impact === "High" ? "HIGH" : f.impact === "Moderate" ? "MODERATE" : "LOW")}">${f.impact}</span></td>
                  <td>${f.detail}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="cta-box">
        <div>
          <h4>Next Step</h4>
          <p>See if this vehicle qualifies for a My Road Armor protection plan.</p>
        </div>
        <a class="btn btn-primary" style="width:auto" href="https://myroadarmor.com" target="_blank" rel="noopener">View Protection Options</a>
      </div>

      <div class="crm-panel" id="crmPanel">
        <h4>CRM-Ready Summary</h4>
        <div class="crm-grid">
          <div><span class="k">Lead score</span><span class="v">${report.crmSummary.leadScore}</span></div>
          <div><span class="k">Intent</span><span class="v">${report.crmSummary.intent}</span></div>
          <div><span class="k">Next action</span><span class="v">${report.crmSummary.nextAction}</span></div>
          <div>
            <span class="k">Tags</span>
            <div class="tags">${report.crmSummary.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          </div>
        </div>
      </div>
    </section>
  </article>`;
}

function animateBars(root = document) {
  requestAnimationFrame(() => {
    root.querySelectorAll("[data-w]").forEach((el) => {
      el.style.width = `${el.dataset.w}%`;
    });
  });
}

function buildQrDataUrl(text) {
  // Lightweight QR via Google Charts API fallback + canvas pattern for offline demo
  const size = 160;
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
}

async function downloadPdf() {
  const el = document.getElementById("reportDoc");
  if (!el || typeof html2pdf === "undefined") {
    window.print();
    return;
  }
  const opt = {
    margin: [0.35, 0.35, 0.35, 0.35],
    filename: `Repair-Risk-Review-${(getCurrentReport() || {}).reportId || "demo"}.pdf`,
    image: { type: "jpeg", quality: 0.96 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    pagebreak: { mode: ["avoid-all", "css", "legacy"] },
  };
  showToast("Generating PDF…");
  await html2pdf().set(opt).from(el).save();
  showToast("PDF downloaded");
}

function copyCrmSummary() {
  const report = getCurrentReport();
  if (!report) return;
  const text = [
    `Repair Risk Review — ${report.reportId}`,
    `Vehicle: ${report.vehicle.displayName}`,
    `VIN: ${report.vehicle.vin}`,
    `Risk: ${report.riskLevel} (${report.riskScore}/100)`,
    `Grade: ${report.reliabilityGrade}`,
    `12-mo: $${report.exposure12} | 24-mo: $${report.exposure24} | Worst: $${report.worstCase}`,
    `Omega: ${report.omegaClass.label}`,
    `Next action: ${report.crmSummary.nextAction}`,
    `Tags: ${report.crmSummary.tags.join(", ")}`,
  ].join("\n");
  navigator.clipboard.writeText(text).then(
    () => showToast("CRM summary copied"),
    () => showToast("Could not copy — select text manually")
  );
}

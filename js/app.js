/* Auth + session helpers */
const SESSION_KEY = "rrr_session";
const LEADS_KEY = "rrr_leads";
const CURRENT_REPORT_KEY = "rrr_current_report";

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function ensureDemoSession() {
  let session = getSession();
  if (!session) {
    const demo = DEMO_USERS.agent;
    session = { email: demo.email, name: demo.name, role: demo.role };
    setSession(session);
  }
  return session;
}

function requireAuth() {
  return ensureDemoSession();
}

function logout() {
  clearSession();
  // MVP: skip login — re-enter as demo agent on dashboard
  ensureDemoSession();
  window.location.href = "dashboard.html";
}

function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLead(report, contact = {}) {
  const leads = getLeads();
  const lead = {
    id: report.reportId,
    createdAt: new Date().toISOString(),
    vin: report.vehicle.vin,
    vehicle: report.vehicle.displayName,
    mileage: report.vehicle.mileage,
    zip: report.vehicle.zip,
    riskScore: report.riskScore,
    riskLevel: report.riskLevel,
    exposure24: report.exposure24,
    omegaClass: report.omegaClass.label,
    crm: report.crmSummary,
    contactName: contact.name || "Walk-in visitor",
    contactEmail: contact.email || "",
    contactPhone: contact.phone || "",
    report,
  };
  leads.unshift(lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads.slice(0, 100)));
  return lead;
}

function saveCurrentReport(report) {
  localStorage.setItem(CURRENT_REPORT_KEY, JSON.stringify(report));
}

function getCurrentReport() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_REPORT_KEY) || "null");
  } catch {
    return null;
  }
}

function showToast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
}

function brandSvg(size = 44) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M24 4L8 10v14c0 11.2 7.2 21.6 16 24 8.8-2.4 16-12.8 16-24V10L24 4z" fill="#0B2A4A" stroke="#38BDF8" stroke-width="2"/>
    <path d="M14 26c4-8 8-10 10-10s6 2 10 10" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M16 26h16" stroke="#F97316" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="24" cy="26" r="2.2" fill="#38BDF8"/>
  </svg>`;
}

function renderTopbar(active) {
  const session = getSession();
  if (!session) return "";
  const initials = session.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  return `
    <header class="topbar">
      <a href="dashboard.html" class="topbar-brand">
        ${brandSvg(32)}
        <span>REPAIR RISK REVIEW</span>
      </a>
      <nav class="topbar-nav">
        <a href="dashboard.html" class="${active === "dashboard" ? "active" : ""}">Dashboard</a>
        <a href="admin.html" class="${active === "admin" ? "active" : ""}">Admin</a>
      </nav>
      <div class="topbar-user">
        <div class="avatar">${initials}</div>
        <div>
          <div>${session.name}</div>
          <div style="opacity:.65;font-size:.75rem;text-transform:capitalize">${session.role}</div>
        </div>
        <button class="btn btn-sm btn-secondary" type="button" onclick="logout()" style="margin-left:.25rem;color:#0b2a4a">Logout</button>
      </div>
    </header>
  `;
}

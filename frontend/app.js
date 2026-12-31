(function () {
  const app = document.getElementById("app");
  const state = {
    user: JSON.parse(localStorage.getItem("filesure_user") || "null"),
    history: JSON.parse(localStorage.getItem("filesure_history") || "[]")
  };

  const icons = {
    grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12l2.5 2.5L16 9"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4.2 3.3-6 8-6s7.3 1.8 8 6"/></svg>',
    logout: '<svg viewBox="0 0 24 24"><path d="M10 5H5v14h5M14 8l4 4-4 4M8 12h10"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5"/></svg>'
  };

  function escapeHtml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function route() {
    const hash = location.hash.replace("#", "") || "dashboard";
    if (!state.user && hash !== "login" && hash !== "signup") {
      location.hash = "login";
      return;
    }
    if (state.user && (hash === "login" || hash === "signup")) {
      location.hash = "dashboard";
      return;
    }
    render(hash);
  }

  function authPage(mode) {
    const signup = mode === "signup";
    app.innerHTML = `
      <main class="auth-page">
        <section class="auth-story">
          <a class="auth-brand" href="#login"><span class="brand-mark">F</span><span>FileSure</span></a>
          <div class="story-copy">
            <span class="story-kicker">Corporate records, simplified</span>
            <h1>Know every<br>identifier.</h1>
            <p>Validate CINs and LLPINs instantly, understand their structure, and keep your work organised.</p>
          </div>
          <div class="story-proof">
            <div class="proof-avatars"><span>AK</span><span>RP</span><span>SM</span></div>
            <div><strong>Trusted by professionals</strong><small>Built for CAs, lawyers and founders</small></div>
          </div>
        </section>
        <section class="auth-form-side">
          <div class="auth-card">
            <div class="mobile-brand"><span class="brand-mark">F</span><strong>FileSure</strong></div>
            <p class="auth-kicker">${signup ? "Create your account" : "Welcome back"}</p>
            <h2>${signup ? "Start checking identifiers" : "Sign in to your workspace"}</h2>
            <p class="auth-subtitle">${signup ? "Set up your professional workspace in seconds." : "Continue where you left off."}</p>
            <form id="authForm">
              ${signup ? `<label>Full name<input id="authName" name="name" placeholder="Arun Mehta" required></label>` : ""}
              <label>Email address<input id="authEmail" type="email" name="email" placeholder="you@company.com" required></label>
              <label><span class="label-row">Password ${!signup ? '<a href="#" onclick="return false">Forgot password?</a>' : ""}</span><input id="authPassword" type="password" name="password" minlength="6" placeholder="At least 6 characters" required></label>
              ${signup ? `<label class="check-label"><input type="checkbox" required><span>I agree to the Terms and Privacy Policy</span></label>` : ""}
              <button class="auth-submit" type="submit">${signup ? "Create account" : "Sign in"}${icons.arrow}</button>
            </form>
            <button class="demo-button" id="demoButton" type="button">Continue with demo workspace</button>
            <p class="auth-switch">${signup ? "Already have an account?" : "New to FileSure?"} <a href="#${signup ? "login" : "signup"}">${signup ? "Sign in" : "Create account"}</a></p>
          </div>
        </section>
      </main>`;

    document.getElementById("authForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = signup ? document.getElementById("authName").value.trim() : "Arun Mehta";
      const email = document.getElementById("authEmail").value.trim();
      loginUser(name, email);
    });
    document.getElementById("demoButton").addEventListener("click", () => loginUser("Arun Mehta", "arun@filesure.in"));
  }

  function loginUser(name, email) {
    state.user = { name, email };
    localStorage.setItem("filesure_user", JSON.stringify(state.user));
    location.hash = "dashboard";
  }

  function shell(page) {
    app.innerHTML = `
      <div class="app-shell">
        <aside class="sidebar">
          <a class="brand" href="#dashboard"><span class="brand-mark">F</span><span>FileSure</span></a>
          <nav class="side-nav" aria-label="Main navigation">
            ${navItem("dashboard", "grid", "Overview")}
            ${navItem("checker", "check", "CIN checker")}
            ${navItem("activity", "clock", "Activity")}
            ${navItem("profile", "user", "Profile")}
          </nav>
          <div class="sidebar-footer">
            <button class="profile-chip" onclick="location.hash='profile'">
              <span class="avatar">${initials(state.user.name)}</span>
              <span><strong>${escapeHtml(state.user.name)}</strong><small>${escapeHtml(state.user.email)}</small></span>
            </button>
            <button class="logout-button" id="logoutButton" title="Sign out">${icons.logout}<span>Sign out</span></button>
          </div>
        </aside>
        <div class="main-area">
          <header class="app-header">
            <button class="mobile-menu" aria-label="Open navigation">☰</button>
            <div><p>Workspace</p><strong id="pageTitle">${pageTitle(page)}</strong></div>
            <button class="header-profile" onclick="location.hash='profile'" aria-label="Open profile"><span class="avatar small">${initials(state.user.name)}</span></button>
          </header>
          <main class="page-content" id="pageContent"></main>
          <nav class="mobile-nav" aria-label="Mobile navigation">
            ${navItem("dashboard", "grid", "Overview")}
            ${navItem("checker", "check", "Check")}
            ${navItem("activity", "clock", "Activity")}
            ${navItem("profile", "user", "Profile")}
          </nav>
        </div>
      </div>`;
    document.getElementById("logoutButton").addEventListener("click", () => {
      localStorage.removeItem("filesure_user");
      state.user = null;
      location.hash = "login";
    });
  }

  function navItem(routeName, icon, label) {
    return `<a class="nav-item ${location.hash === "#" + routeName || (!location.hash && routeName === "dashboard") ? "active" : ""}" href="#${routeName}">${icons[icon]}<span>${label}</span></a>`;
  }

  function pageTitle(page) {
    return { dashboard: "Overview", checker: "CIN / LLPIN Checker", activity: "Activity", profile: "Profile & settings" }[page] || "Overview";
  }

  function initials(name) {
    return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  }

  function render(page) {
    if (page === "login" || page === "signup") {
      authPage(page);
      return;
    }
    shell(page);
    const content = document.getElementById("pageContent");
    if (page === "dashboard") renderDashboard(content);
    if (page === "checker") renderChecker(content);
    if (page === "activity") renderActivity(content);
    if (page === "profile") renderProfile(content);
  }

  function renderDashboard(content) {
    const checks = state.history.length;
    const valid = state.history.filter((item) => item.valid).length;
    content.innerHTML = `
      <section class="welcome-row">
        <div><p class="eyebrow">Monday, 29 December</p><h1>Good morning, ${escapeHtml(state.user.name.split(" ")[0])}</h1><p>Here’s what’s happening with your workspace.</p></div>
        <a class="primary-button" href="#checker">New check ${icons.arrow}</a>
      </section>
      <section class="metric-grid">
        ${metricCard(checks, "Identifiers checked", "All time", "mint")}
        ${metricCard(valid, "Valid identifiers", checks ? Math.round(valid / checks * 100) + "% success" : "No checks yet", "green")}
        ${metricCard(checks - valid, "Needs attention", "Invalid formats", "amber")}
      </section>
      <section class="dashboard-grid">
        <article class="panel recent-panel">
          <div class="panel-heading"><div><p class="panel-kicker">Recent activity</p><h2>Latest checks</h2></div><a href="#activity">View all</a></div>
          ${renderHistoryPreview()}
        </article>
        <article class="panel quick-panel">
          <p class="panel-kicker">Quick action</p><h2>Check a new identifier</h2>
          <p>Validate CIN or LLPIN format and decode the available details.</p>
          <div class="quick-example"><span>CIN example</span><code>L17110MH1973PLC019786</code></div>
          <a class="primary-button full" href="#checker">Open checker ${icons.arrow}</a>
        </article>
      </section>`;
  }

  function metricCard(value, label, detail, tone) {
    return `<article class="metric-card ${tone}"><div class="metric-icon">${icons.check}</div><div><strong>${value}</strong><span>${label}</span><small>${detail}</small></div></article>`;
  }

  function renderHistoryPreview() {
    if (!state.history.length) return `<div class="panel-empty"><span>${icons.check}</span><h3>No checks yet</h3><p>Identifiers you check will appear here.</p><a href="#checker">Run your first check</a></div>`;
    return state.history.slice(0, 5).map((item) => historyRow(item)).join("");
  }

  function historyRow(item) {
    return `<div class="history-row"><span class="history-status ${item.valid ? "valid" : "invalid"}">${item.valid ? "✓" : "!"}</span><div><strong>${escapeHtml(item.normalized)}</strong><small>${item.kind === "CIN" ? "Corporate Identity Number" : "LLP Identity Number"} · ${item.time || "Today"}</small></div><span class="history-badge ${item.valid ? "valid" : "invalid"}">${item.valid ? "Valid" : "Invalid"}</span></div>`;
  }

  function renderChecker(content) {
    content.innerHTML = `
      <section class="checker-heading"><div><p class="eyebrow">Format validation</p><h1>CIN & LLPIN Checker</h1><p>Paste one identifier per line to validate and decode it.</p></div><span class="scope-badge">Format check</span></section>
      <section class="workspace" aria-label="CIN and LLPIN checker">
        <div class="input-card">
          <div class="card-heading"><div><h2>Identifiers</h2><p>One CIN or LLPIN per line</p></div><button class="clear-button" id="clearButton" type="button" disabled>Clear</button></div>
          <textarea id="identifierInput" rows="10" spellcheck="false" placeholder="L17110MH1973PLC019786&#10;U72900DL2020PTC123456&#10;AAA-1234"></textarea>
          <div class="input-footer"><span id="lineCount">0 identifiers</span><button class="primary-button" id="checkButton" type="button">Check identifiers ${icons.arrow}</button></div>
        </div>
        <div class="results-card" id="resultsCard" aria-live="polite">
          <div class="empty-state" id="emptyState"><div class="empty-icon">${icons.check}</div><h2>Ready to check</h2><p>Results will appear here.</p></div>
          <div class="results-content" id="resultsContent" hidden></div>
        </div>
      </section>`;

    const input = document.getElementById("identifierInput");
    const clear = document.getElementById("clearButton");
    const count = document.getElementById("lineCount");
    function identifiers() { return input.value.split(/\r?\n/).map((x) => x.trim()).filter(Boolean); }
    function update() { const n = identifiers().length; count.textContent = `${n} ${n === 1 ? "identifier" : "identifiers"}`; clear.disabled = !input.value.length; }
    input.addEventListener("input", update);
    input.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") runCheck(); });
    clear.addEventListener("click", () => { input.value = ""; update(); document.getElementById("emptyState").hidden = false; document.getElementById("resultsContent").hidden = true; input.focus(); });
    document.getElementById("checkButton").addEventListener("click", runCheck);

    function runCheck() {
      const values = identifiers();
      if (!values.length) { input.focus(); return; }
      const results = values.map((value) => CINParser.parseIdentifier(value));
      state.history = results.map((result) => ({ ...result, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) })).concat(state.history).slice(0, 100);
      localStorage.setItem("filesure_history", JSON.stringify(state.history));
      renderResults(results);
    }

    function renderResults(results) {
      const valid = results.filter((x) => x.valid).length;
      const invalid = results.length - valid;
      document.getElementById("emptyState").hidden = true;
      const content = document.getElementById("resultsContent");
      content.hidden = false;
      content.innerHTML = `<div class="summary-bar"><span class="summary-pill">${valid} valid</span>${invalid ? `<span class="summary-pill invalid">${invalid} invalid</span>` : ""}</div>${results.map((result, index) => resultCard(result, index)).join("")}`;
      content.querySelectorAll(".result-header").forEach((header) => header.addEventListener("click", () => {
        const item = header.closest(".result-item");
        item.classList.toggle("open");
        header.setAttribute("aria-expanded", String(item.classList.contains("open")));
      }));
    }

    function resultCard(result, index) {
      const details = result.valid
        ? `<div class="detail-grid"><div><span>Entity</span><strong>${result.kind === "CIN" ? "Company" : "Limited Liability Partnership"}</strong></div><div><span>Listing</span><strong>${result.listing}</strong></div><div><span>State</span><strong>${result.state}</strong></div><div><span>Year incorporated</span><strong>${result.year}</strong></div><div><span>Company type</span><strong>${result.type}</strong></div><div><span>Registration number</span><strong>${result.registrationNumber}</strong></div></div>`
        : `<ul class="error-list">${result.errors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}</ul>`;
      return `<article class="result-item ${index === 0 ? "open" : ""}"><button class="result-header" type="button" aria-expanded="${index === 0}"><span class="status-line ${result.valid ? "" : "invalid"}"></span><span><strong class="result-name">${escapeHtml(result.normalized || result.original)}</strong><small>${result.kind === "CIN" ? "Company Identity Number" : "LLP Identity Number"}</small></span><span class="status-badge ${result.valid ? "valid" : "invalid"}">${result.valid ? "Valid" : "Invalid"} <b>⌄</b></span></button><div class="result-details">${details}</div></article>`;
    }
  }

  function renderActivity(content) {
    content.innerHTML = `<section class="section-heading"><div><p class="eyebrow">History</p><h1>Activity</h1><p>Review identifiers checked in this workspace.</p></div><button class="secondary-button" id="clearHistory">Clear history</button></section><section class="panel activity-panel">${state.history.length ? state.history.map(historyRow).join("") : `<div class="panel-empty"><span>${icons.clock}</span><h3>No recent activity</h3><p>Your checks will be saved here.</p><a href="#checker">Open checker</a></div>`}</section>`;
    document.getElementById("clearHistory").addEventListener("click", () => { state.history = []; localStorage.setItem("filesure_history", "[]"); renderActivity(content); });
  }

  function renderProfile(content) {
    content.innerHTML = `
      <section class="section-heading"><div><p class="eyebrow">Account</p><h1>Profile & settings</h1><p>Manage your workspace preferences.</p></div></section>
      <section class="settings-grid">
        <article class="panel profile-card"><span class="profile-avatar">${initials(state.user.name)}</span><h2>${escapeHtml(state.user.name)}</h2><p>${escapeHtml(state.user.email)}</p><span class="plan-badge">Professional workspace</span></article>
        <article class="panel settings-form"><h2>Personal details</h2><label>Full name<input id="profileName" value="${escapeHtml(state.user.name)}"></label><label>Email address<input id="profileEmail" type="email" value="${escapeHtml(state.user.email)}"></label><label>Workspace name<input value="FileSure Workspace"></label><button class="primary-button" id="saveProfile">Save changes ${icons.arrow}</button></article>
      </section>`;
    document.getElementById("saveProfile").addEventListener("click", () => {
      state.user.name = document.getElementById("profileName").value.trim() || state.user.name;
      state.user.email = document.getElementById("profileEmail").value.trim() || state.user.email;
      localStorage.setItem("filesure_user", JSON.stringify(state.user));
      const button = document.getElementById("saveProfile");
      button.textContent = "Saved";
      setTimeout(() => render("profile"), 700);
    });
  }

  window.addEventListener("hashchange", route);
  route();
})();

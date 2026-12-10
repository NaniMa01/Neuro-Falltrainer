(() => {
  const STORAGE_KEY = "neuroMasteryLab_v1";

  // ============================================================
  // STATE MANAGEMENT
  // ============================================================
  function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.folders && parsed.folders.length) return parsed;
      } catch (e) {
        console.warn("Konnte localStorage nicht parsen, nutze Initialdaten.", e);
      }
    }
    const defaultFolder = window.INITIAL_FOLDERS[0];
    return {
      folders: structuredClone(window.INITIAL_FOLDERS),
      activeFolderId: defaultFolder.id,
      activeCaseId: defaultFolder.cases[0].id,
      activePhase: 1,
      activeTab: "case-trainer",
      activeEngine: "matrix",
      examDate: "",
      apiKey: "",
      progress: {}
    };
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getActiveFolder() {
    return state.folders.find((f) => f.id === state.activeFolderId) || state.folders[0];
  }

  function getFolderProgress(folderId) {
    if (!state.progress[folderId]) {
      const folder = state.folders.find((f) => f.id === folderId);
      state.progress[folderId] = {
        kuStatus: {},        // { "KU-8.1": "OFFEN" | "ROT" | "GELB" | "GRUEN" }
        gateAnswers: {},     // { "G-8.1": { text, unlocked, hintsShown, mastered, aiFeedback } }
        braindumps: {},      // { "fall-8": "..." }
        revealedFindings: {},// { "f8-lab": true }
        sketches: {},        // { "fall-8": "data:image/png;base64,..." }
        retentionDone: {},   // { "SR-0": true }
        quarantine: folder ? structuredClone(folder.initialQuarantine || []) : []
      };
      saveState();
    }
    return state.progress[folderId];
  }

  function getActiveCase() {
    const folder = getActiveFolder();
    return folder.cases.find((c) => c.id === state.activeCaseId) || folder.cases[0];
  }

  // ============================================================
  // HELFER: TIMER & SVG-FALLBACKS FUER ORIGINALBILDER
  // ============================================================
  let activeTimerInterval = null;

  function clearActiveTimer() {
    if (activeTimerInterval) {
      clearInterval(activeTimerInterval);
      activeTimerInterval = null;
    }
  }

  function startCountdown(displayEl, seconds) {
    clearActiveTimer();
    let remaining = seconds;
    const render = () => {
      const m = String(Math.floor(remaining / 60)).padStart(2, "0");
      const s = String(remaining % 60).padStart(2, "0");
      displayEl.textContent = `${m}:${s}`;
    };
    render();
    activeTimerInterval = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      render();
      if (remaining === 0) clearActiveTimer();
    }, 1000);
  }

  function buildFallbackSvg(type) {
    if (type === "cct_mca") {
      return `
      <svg viewBox="0 0 600 220" style="width:100%;max-height:240px;background:#070b14;border-radius:8px;">
        <g transform="translate(20,15)">
          <ellipse cx="80" cy="90" rx="68" ry="82" fill="#2b3445" stroke="#cbd5e1" stroke-width="5"/>
          <path d="M80 20 L80 160" stroke="#1e293b" stroke-width="2"/>
          <path d="M88 86 Q105 84 126 78" stroke="#f8fafc" stroke-width="5" fill="none" stroke-linecap="round"/>
          <line x1="142" y1="54" x2="118" y2="75" stroke="#ef4444" stroke-width="3"/>
          <polygon points="114,78 124,76 119,68" fill="#ef4444"/>
          <text x="8" y="192" fill="#e2e8f0" font-size="12" font-weight="bold">a) Nativ-CCT: Hyperdenses M1 links</text>
        </g>
        <g transform="translate(215,15)">
          <ellipse cx="80" cy="90" rx="66" ry="80" fill="#4ade80"/>
          <path d="M98 48 C135 55, 146 115, 118 148 C100 135, 92 105, 98 48 Z" fill="#2563eb"/>
          <ellipse cx="80" cy="90" rx="14" ry="26" fill="#070b14"/>
          <text x="16" y="192" fill="#e2e8f0" font-size="12" font-weight="bold">b) MTT verlängert (blau)</text>
        </g>
        <g transform="translate(410,15)">
          <ellipse cx="80" cy="90" rx="68" ry="82" fill="#334155" stroke="#f8fafc" stroke-width="5"/>
          <path d="M98 46 C138 56, 145 122, 116 146 C96 135, 94 100, 98 46 Z" fill="#22c55e" opacity="0.88"/>
          <path d="M104 88 C128 92, 134 126, 116 140 C102 132, 98 108, 104 88 Z" fill="#ef4444"/>
          <text x="6" y="192" fill="#e2e8f0" font-size="12" font-weight="bold">c) Kern (rot) vs. Penumbra (grün)</text>
        </g>
      </svg>`;
    }
    if (type === "eng_medianus") {
      return `
      <svg viewBox="0 0 600 220" style="width:100%;max-height:240px;background:#09111f;border-radius:8px;">
        <rect x="10" y="10" width="375" height="200" fill="#0f172a" stroke="#334155"/>
        <text x="18" y="34" fill="#94a3b8" font-size="11">Handg.-APB (DML 9,73 ms · 11,8 mV)</text>
        <path d="M20 75 L105 75 Q130 15 150 75 Q172 115 198 75 L370 75" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
        <text x="18" y="118" fill="#94a3b8" font-size="11">Ellbg.-APB (Lat 23,8 ms · 10,7 mV)</text>
        <path d="M20 148 L205 148 Q230 92 252 148 Q275 186 300 148 L370 148" stroke="#60a5fa" stroke-width="2.5" fill="none"/>
        <text x="18" y="182" fill="#94a3b8" font-size="11">Handg.-Dig. II (Sensorisch: kein SNAP)</text>
        <path d="M20 198 L370 198" stroke="#f87171" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
        <rect x="395" y="10" width="195" height="200" fill="#1e293b" rx="6"/>
        <text x="408" y="34" fill="#38bdf8" font-size="12" font-weight="bold">N. medianus rechts</text>
        <text x="408" y="60" fill="#fca5a5" font-size="12">DML Handg.: 9,73 ms</text>
        <text x="408" y="82" fill="#e2e8f0" font-size="12">Lat Ellbg.: 23,8 ms</text>
        <text x="408" y="104" fill="#e2e8f0" font-size="12">Amp: 11,8 / 10,7 mV</text>
        <text x="408" y="126" fill="#4ade80" font-size="12">Amp-Abfall: -9,3 %</text>
        <text x="408" y="152" fill="#fde047" font-size="13" font-weight="bold">NLG: 18,5 m/s (260 mm)</text>
        <text x="408" y="178" fill="#fca5a5" font-size="11">SNAP Dig. II: ausgefallen</text>
        <text x="408" y="196" fill="#94a3b8" font-size="10">UE: keine Potenziale</text>
      </svg>`;
    }
    if (type === "perimetry_chiasm") {
      return `
      <svg viewBox="0 0 600 220" style="width:100%;max-height:240px;background:#0f172a;border-radius:8px;">
        <g transform="translate(150,108)">
          <circle r="76" fill="none" stroke="#475569" stroke-width="1.5"/>
          <circle r="48" fill="none" stroke="#334155" stroke-dasharray="3 3"/>
          <line x1="-82" y1="0" x2="82" y2="0" stroke="#475569"/>
          <line x1="0" y1="-82" x2="0" y2="82" stroke="#475569"/>
          <path d="M0 -76 A76 76 0 0 0 0 76 Z" fill="rgba(239,68,68,0.28)"/>
          <path d="M0 -65 C48 -58, 62 -15, 58 25 C52 55, 22 65, 0 62 Z" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
          <text x="-74" y="-84" fill="#e2e8f0" font-size="12" font-weight="bold">Linkes Auge (L)</text>
          <text x="-66" y="4" fill="#fca5a5" font-size="11">temporal</text>
        </g>
        <g transform="translate(450,108)">
          <circle r="76" fill="none" stroke="#475569" stroke-width="1.5"/>
          <circle r="48" fill="none" stroke="#334155" stroke-dasharray="3 3"/>
          <line x1="-82" y1="0" x2="82" y2="0" stroke="#475569"/>
          <line x1="0" y1="-82" x2="0" y2="82" stroke="#475569"/>
          <path d="M0 -76 A76 76 0 0 1 0 76 Z" fill="rgba(239,68,68,0.28)"/>
          <path d="M0 -65 C-48 -58, -62 -15, -58 25 C-52 55, -22 65, 0 62 Z" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
          <text x="-74" y="-84" fill="#e2e8f0" font-size="12" font-weight="bold">Rechtes Auge (R)</text>
          <text x="14" y="4" fill="#fca5a5" font-size="11">temporal</text>
        </g>
        <text x="195" y="210" fill="#94a3b8" font-size="12">Schematische Kugelperimetrie: Bitemporale Hemianopsie</text>
      </svg>`;
    }
    return "";
  }

  // ============================================================
  // RENDERING: SIDEBAR & KPI DASHBOARD
  // ============================================================
  function computeFolderStats(folder) {
    const prog = getFolderProgress(folder.id);
    const allKUs = folder.cases.flatMap((c) => c.knowledgeUnits);
    const greenKUs = allKUs.filter((ku) => prog.kuStatus[ku.id] === "GRUEN").length;
    const allGates = folder.cases.flatMap((c) => c.gates);
    const solvedGates = allGates.filter((g) => prog.gateAnswers[g.id]?.mastered).length;
    const activeQuarantine = prog.quarantine.filter((q) => q.status !== "ELIMINIERT").length;
    return {
      totalKUs: allKUs.length,
      greenKUs,
      kuPct: allKUs.length ? Math.round((greenKUs / allKUs.length) * 100) : 0,
      totalGates: allGates.length,
      solvedGates,
      activeQuarantine
    };
  }

  function renderSidebarAndHeader() {
    const activeFolder = getActiveFolder();
    const activeCase = getActiveCase();
    const stats = computeFolderStats(activeFolder);

    const folderList = document.getElementById("folder-list");
    folderList.innerHTML = state.folders
      .map((f) => {
        const s = computeFolderStats(f);
        return `
          <button class="folder-item ${f.id === activeFolder.id ? "active" : ""}" data-folder="${f.id}">
            <div class="case-item-top">
              <span>${f.code}</span>
              <span>${s.kuPct} %</span>
            </div>
            <div class="case-item-title">${f.title}</div>
            <div class="progress-mini"><span style="width:${s.kuPct}%"></span></div>
          </button>`;
      })
      .join("");

    folderList.querySelectorAll(".folder-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFolderId = btn.dataset.folder;
        const nextFolder = getActiveFolder();
        state.activeCaseId = nextFolder.cases[0].id;
        state.activePhase = 1;
        saveState();
        renderAll();
      });
    });

    const prog = getFolderProgress(activeFolder.id);
    const caseList = document.getElementById("case-list");
    let completedCases = 0;

    caseList.innerHTML = activeFolder.cases
      .map((c) => {
        const solved = c.gates.filter((g) => prog.gateAnswers[g.id]?.mastered).length;
        const pct = Math.round((solved / c.gates.length) * 100);
        if (solved === c.gates.length) completedCases++;
        return `
          <button class="case-item ${c.id === activeCase.id ? "active" : ""}" data-case="${c.id}">
            <div class="case-item-top">
              <span>${c.caseNumber} · ${c.bloomRange}</span>
              <span>${solved}/${c.gates.length} Gates</span>
            </div>
            <div class="case-item-title">${c.title}</div>
            ${solved === c.gates.length ? `<div class="muted small" style="color:#4ade80;margin-top:3px;">✓ ${c.diagnosisRevealed}</div>` : ""}
            <div class="progress-mini"><span style="width:${pct}%"></span></div>
          </button>`;
      })
      .join("");

    document.getElementById("case-counter").textContent = `${completedCases}/${activeFolder.cases.length}`;

    caseList.querySelectorAll(".case-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCaseId = btn.dataset.case;
        state.activePhase = 1;
        state.activeTab = "case-trainer";
        saveState();
        renderAll();
      });
    });

    document.getElementById("active-folder-code").textContent = activeFolder.code;
    document.getElementById("active-folder-title").textContent = activeFolder.title;
    document.getElementById("active-folder-subtitle").textContent = activeFolder.subtitle;
    document.getElementById("kpi-ku-progress").textContent = `${stats.kuPct} % (${stats.greenKUs}/${stats.totalKUs})`;
    document.getElementById("kpi-gate-progress").textContent = `${stats.solvedGates}/${stats.totalGates}`;
    document.getElementById("kpi-quarantine").textContent = String(stats.activeQuarantine);

    const cdEl = document.getElementById("kpi-countdown");
    if (state.examDate) {
      const diff = Math.ceil((new Date(state.examDate) - new Date()) / (1000 * 60 * 60 * 24));
      cdEl.textContent = diff >= 0 ? `T-${diff} Tage` : "Absolviert";
    } else {
      cdEl.textContent = "Datum wählen";
    }
  }

  // ============================================================
  // TAB 1: FALL-LERNPFAD (4 PHASEN)
  // ============================================================
  function renderCaseTrainer() {
    clearActiveTimer();
    const folder = getActiveFolder();
    const prog = getFolderProgress(folder.id);
    const c = getActiveCase();

    document.getElementById("case-badge").textContent = c.caseNumber;
    document.getElementById("case-bloom").textContent = `Bloom ${c.bloomRange}`;
    document.getElementById("case-time").textContent = `~${c.estimatedMin} Min`;
    document.getElementById("case-title").textContent = c.title;
    document.getElementById("case-source").textContent = c.sourceRef;

    document.querySelectorAll("#phase-stepper .step-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.phase) === state.activePhase);
    });

    const container = document.getElementById("phase-content");
    if (state.activePhase === 1) renderPhase1(container, c, prog);
    else if (state.activePhase === 2) renderPhase2(container, c, prog);
    else if (state.activePhase === 3) renderPhase3(container, c, prog);
    else renderPhase4(container, c, prog);
  }

  function renderPhase1(container, c, prog) {
    const findingsHtml = (c.progressiveFindings || [])
      .map((f) => {
        const open = !!prog.revealedFindings[f.id];
        return `
          <div class="finding-card">
            ${
              open
                ? `<strong>${f.title}</strong><p style="margin-top:6px;">${f.content}</p>`
                : `<div class="finding-locked">
                    <span>🔒 ${f.title} (erst nach erstem Clinical Reasoning aufdecken)</span>
                    <button class="btn btn-secondary btn-sm btn-reveal-finding" data-fid="${f.id}">Aufdecken</button>
                  </div>`
            }
          </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="card">
        <div class="panel-header-row" style="margin-bottom:12px;">
          <h4>Klinische Vignette</h4>
          <div class="btn-group">
            <span id="priming-timer" class="timer-pill">02:00</span>
            <button id="btn-start-priming-timer" class="btn btn-secondary btn-sm">2-Min-Priming starten</button>
          </div>
        </div>
        <div class="vignette-box">${c.vignette}</div>
        ${findingsHtml}
      </div>

      <div class="card" style="margin-top:14px;">
        <h4>Phase 1 – Aktives Priming (Braindump vor jeder Lösung)</h4>
        <p class="muted small">Notiere deine erste Lokalisation, Differenzialdiagnosen und sofortigen Notfallmassnahmen:</p>
        <textarea id="braindump-input" placeholder="Topografie / Syndrom? Haupt-DDs? Gefährlichster Red Flag?">${prog.braindumps[c.id] || ""}</textarea>
        <details style="margin-top:8px;">
          <summary style="cursor:pointer;color:var(--accent);font-weight:600;">Selbstcheck-Leitfragen einblenden</summary>
          <ul style="margin:10px 0 0 18px;display:flex;flex-direction:column;gap:6px;">
            ${c.primingChecklist.map((q) => `<li>${q}</li>`).join("")}
          </ul>
        </details>
        <div style="margin-top:14px;display:flex;justify-content:flex-end;">
          <button id="btn-goto-p2" class="btn btn-primary">Weiter zu Phase 2 (Befund, Skizze & Inventar) →</button>
        </div>
      </div>`;

    container.querySelectorAll(".btn-reveal-finding").forEach((btn) => {
      btn.addEventListener("click", () => {
        prog.revealedFindings[btn.dataset.fid] = true;
        saveState();
        renderPhase1(container, c, prog);
      });
    });

    document.getElementById("braindump-input").addEventListener("input", (e) => {
      prog.braindumps[c.id] = e.target.value;
      saveState();
    });

    document.getElementById("btn-start-priming-timer").addEventListener("click", () => {
      startCountdown(document.getElementById("priming-timer"), 120);
    });

    document.getElementById("btn-goto-p2").addEventListener("click", () => {
      state.activePhase = 2;
      saveState();
      renderCaseTrainer();
    });
  }

  function renderPhase2(container, c, prog) {
    const mediaHtml = c.media
      ? `
        <div class="card">
          <div class="panel-header-row" style="margin-bottom:8px;">
            <h4>Original-Bildbefund & Befundungstraining</h4>
            <button id="btn-toggle-svg" class="btn btn-ghost btn-sm">Schema / Original wechseln</button>
          </div>
          <div class="media-frame" id="media-box">
            <img id="case-img" src="${c.media.imagePath}" alt="${c.media.alt}" />
            <div id="fallback-svg-wrap" class="hidden">${buildFallbackSvg(c.media.fallbackSvgType)}</div>
            <p class="muted small" style="margin-top:8px;">${c.media.caption}</p>
          </div>
          <ul style="margin:10px 0 0 18px;font-size:0.88rem;display:flex;flex-direction:column;gap:4px;">
            ${c.media.inspectionPrompts.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </div>`
      : `
        <div class="card">
          <h4>Befund-Fokus (ohne Einzelbild)</h4>
          <p class="muted" style="margin-top:6px;">Dieser Fall wird primär über die klinisch-neurologische Untersuchung und Labor-/Liquorwerte gelöst. Nutze die Zeichenfläche rechts für die topografische Herleitung!</p>
          <div class="vignette-box" style="margin-top:12px;">${c.vignette}</div>
        </div>`;

    container.innerHTML = `
      <div class="two-col">
        ${mediaHtml}
        <div class="card">
          <h4>First-Principles-Skizze (Apple Pencil / Touch / Maus)</h4>
          <p class="muted small" style="margin:4px 0 10px;">${c.sketchPrompt}</p>
          <div class="canvas-toolbar">
            <button class="color-dot active" data-color="#38bdf8" style="background:#38bdf8;" title="Blau"></button>
            <button class="color-dot" data-color="#ef4444" style="background:#ef4444;" title="Rot (Pathologie)"></button>
            <button class="color-dot" data-color="#22c55e" style="background:#22c55e;" title="Grün (Intakt/Penumbra)"></button>
            <button class="color-dot" data-color="#f8fafc" style="background:#f8fafc;" title="Weiss"></button>
            <button id="btn-eraser" class="btn btn-secondary btn-sm">Radierer</button>
            <button id="btn-clear-canvas" class="btn btn-danger btn-sm">Leeren</button>
          </div>
          <canvas id="sketch-canvas"></canvas>
        </div>
      </div>

      <div class="card" style="margin-top:16px;">
        <div class="panel-header-row">
          <div>
            <h4>100%-Wissens-Inventar (${c.knowledgeUnits.length} Einheiten)</h4>
            <p class="muted small">Markiere jede Einheit ehrlich per Ampel – oder aktiviere Active-Recall zum aktiven Abfragen.</p>
          </div>
          <label class="toggle-label">
            <input type="checkbox" id="p2-recall-toggle" />
            <span>Schlüsselbegriffe verdecken (Active Recall)</span>
          </label>
        </div>
        <div id="p2-ku-list"></div>
        <div style="margin-top:16px;display:flex;justify-content:flex-end;">
          <button id="btn-goto-p3" class="btn btn-primary">Weiter zu Phase 3 (Sokratische Mastery-Gates) →</button>
        </div>
      </div>`;

    if (c.media) {
      const img = document.getElementById("case-img");
      const svgWrap = document.getElementById("fallback-svg-wrap");
      const toggleBtn = document.getElementById("btn-toggle-svg");

      img.addEventListener("error", () => {
        img.classList.add("hidden");
        svgWrap.classList.remove("hidden");
      });
      img.addEventListener("click", () => img.classList.toggle("zoomed"));
      toggleBtn.addEventListener("click", () => {
        img.classList.toggle("hidden");
        svgWrap.classList.toggle("hidden");
      });
    }

    initSketchCanvas(c.id, prog);
    renderKUList(document.getElementById("p2-ku-list"), c.knowledgeUnits, prog, false);

    document.getElementById("p2-recall-toggle").addEventListener("change", (e) => {
      renderKUList(document.getElementById("p2-ku-list"), c.knowledgeUnits, prog, e.target.checked);
    });

    document.getElementById("btn-goto-p3").addEventListener("click", () => {
      state.activePhase = 3;
      saveState();
      renderCaseTrainer();
    });
  }

  function renderKUList(targetEl, units, prog, masked) {
    targetEl.innerHTML = units
      .map((ku) => {
        const status = prog.kuStatus[ku.id] || "OFFEN";
        return `
          <div class="ku-card">
            <div class="ku-top">
              <div class="btn-group">
                <span class="badge">${ku.id}</span>
                <span class="badge badge-${ku.priority.toLowerCase()}">${ku.priority}</span>
                <span class="badge badge-accent">Bloom ${ku.bloom}</span>
                <strong>${ku.title}</strong>
              </div>
              <div class="ampel-group">
                ${["OFFEN", "ROT", "GELB", "GRUEN"]
                  .map(
                    (st) =>
                      `<button class="ampel-btn ${status === st ? `active-${st}` : ""}" data-ku="${ku.id}" data-st="${st}">${st}</button>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="ku-body ${masked ? "masked" : ""}">${ku.content}</div>
            ${ku.redFlag ? `<div class="red-flag-box"><strong>Red Flag:</strong> ${ku.redFlag}</div>` : ""}
          </div>`;
      })
      .join("");

    targetEl.querySelectorAll(".ampel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        prog.kuStatus[btn.dataset.ku] = btn.dataset.st;
        saveState();
        renderKUList(targetEl, units, prog, masked);
        renderSidebarAndHeader();
      });
    });

    if (masked) {
      targetEl.querySelectorAll(".ku-body strong").forEach((el) => {
        el.addEventListener("click", () => el.classList.toggle("revealed"));
      });
    }
  }

  function initSketchCanvas(caseId, prog) {
    const canvas = document.getElementById("sketch-canvas");
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(rect.width, 320);
    canvas.height = 300;

    let drawing = false;
    let color = "#38bdf8";
    let erasing = false;

    if (prog.sketches[caseId]) {
      const savedImg = new Image();
      savedImg.onload = () => ctx.drawImage(savedImg, 0, 0);
      savedImg.src = prog.sketches[caseId];
    }

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) * canvas.width) / r.width,
        y: ((e.clientY - r.top) * canvas.height) / r.height
      };
    };

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (erasing) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = color;
        ctx.lineWidth = e.pressure && e.pressure > 0 ? Math.max(1.5, e.pressure * 4.5) : 2.5;
      }
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    const stopDraw = () => {
      if (!drawing) return;
      drawing = false;
      prog.sketches[caseId] = canvas.toDataURL();
      saveState();
    };
    canvas.addEventListener("pointerup", stopDraw);
    canvas.addEventListener("pointercancel", stopDraw);

    document.querySelectorAll(".color-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        erasing = false;
        color = dot.dataset.color;
        document.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
    });

    document.getElementById("btn-eraser").addEventListener("click", () => {
      erasing = !erasing;
      document.getElementById("btn-eraser").classList.toggle("btn-primary", erasing);
    });

    document.getElementById("btn-clear-canvas").addEventListener("click", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      delete prog.sketches[caseId];
      saveState();
    });
  }

  function renderPhase3(container, c, prog) {
    container.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <h4>Phase 3 – Sokratisches Mastery-Gate (Null-Passivitäts-Prinzip)</h4>
        <p class="muted small">Die Musterlösung und Prüf-Rubrik bleiben gesperrt, bis du mindestens 20 Zeichen eigene Herleitung eingibst. Nutze bei Blockaden zuerst die sokratischen Gegenfragen des Professors.</p>
      </div>
      ${c.gates
        .map((g) => {
          const ga = prog.gateAnswers[g.id] || { text: "", unlocked: false, hintsShown: 0, mastered: false, aiFeedback: "" };
          const visibleHints = g.socraticHints.slice(0, ga.hintsShown);
          return `
            <div class="gate-card ${ga.mastered ? "mastered" : ""}" data-gate="${g.id}">
              <div class="case-meta-row">
                <span class="badge">Frage ${g.questionCode}</span>
                <span class="badge badge-accent">Bloom ${g.bloom}</span>
                ${g.kuRefs.map((k) => `<span class="badge badge-muted">${k}</span>`).join("")}
                ${ga.mastered ? `<span class="badge" style="background:rgba(34,197,94,0.2);color:#4ade80;">✓ Gemeistert</span>` : ""}
              </div>
              <h4 style="margin-top:6px;">${g.question}</h4>

              ${visibleHints.map((h) => `<div class="hint-box">🎓 ${h}</div>`).join("")}

              <textarea class="gate-textarea" data-gate="${g.id}" placeholder="Deine strukturierte klinische Herleitung (mind. 20 Zeichen für Entsperrung)...">${ga.text}</textarea>

              <div class="btn-group">
                ${
                  ga.hintsShown < g.socraticHints.length
                    ? `<button class="btn btn-secondary btn-sm btn-hint" data-gate="${g.id}">🎓 Sokratische Rückfrage (${ga.hintsShown + 1}/${g.socraticHints.length})</button>`
                    : ""
                }
                <button class="btn btn-primary btn-sm btn-unlock" data-gate="${g.id}">
                  ${ga.unlocked ? "Lösung anzeigen" : "Antwort prüfen & Lösung entsperren"}
                </button>
                <button class="btn btn-ghost btn-sm btn-ai-check" data-gate="${g.id}">🤖 KI-Professor-Prüfung</button>
              </div>

              ${ga.aiFeedback ? `<div class="ai-feedback-box"><strong>KI-Neurologieprofessor:</strong>\n${ga.aiFeedback}</div>` : ""}

              ${
                ga.unlocked
                  ? `
                    <div class="solution-box">
                      <strong>Prüf-Rubrik (Hake ab, was du aktiv genannt hast):</strong>
                      <ul class="rubric-list">
                        ${g.rubric.map((r) => `<li><input type="checkbox" /> <span>${r}</span></li>`).join("")}
                      </ul>
                      <div class="divider"></div>
                      <strong>Facharzt-Musterlösung:</strong>
                      <p style="white-space:pre-line;margin-top:6px;">${g.modelAnswer}</p>
                      <div class="hint-box" style="margin-top:10px;"><strong>Staatsexamens-Pearl:</strong> ${g.profDeepDive}</div>
                      <div class="btn-group" style="margin-top:10px;">
                        <button class="btn btn-primary btn-sm btn-mark-mastered" data-gate="${g.id}">✓ Sicher beherrscht (Gate bestanden)</button>
                        <button class="btn btn-danger btn-sm btn-send-quarantine" data-gate="${g.id}">⚠ Unsicher -> In Quarantäne übertragen</button>
                      </div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
      <div style="display:flex;justify-content:flex-end;">
        <button id="btn-goto-p4" class="btn btn-primary">Weiter zu Phase 4 (Konsolidierung) →</button>
      </div>`;

    container.querySelectorAll(".gate-textarea").forEach((ta) => {
      ta.addEventListener("input", () => {
        const id = ta.dataset.gate;
        prog.gateAnswers[id] = prog.gateAnswers[id] || { text: "", unlocked: false, hintsShown: 0, mastered: false, aiFeedback: "" };
        prog.gateAnswers[id].text = ta.value;
        saveState();
      });
    });

    container.querySelectorAll(".btn-hint").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.gate;
        prog.gateAnswers[id] = prog.gateAnswers[id] || { text: "", unlocked: false, hintsShown: 0, mastered: false, aiFeedback: "" };
        prog.gateAnswers[id].hintsShown++;
        saveState();
        renderPhase3(container, c, prog);
      });
    });

    container.querySelectorAll(".btn-unlock").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.gate;
        prog.gateAnswers[id] = prog.gateAnswers[id] || { text: "", unlocked: false, hintsShown: 0, mastered: false, aiFeedback: "" };
        if (prog.gateAnswers[id].text.trim().length < 20) {
          alert("Null-Passivitäts-Sperre: Formuliere zuerst mindestens 20 Zeichen eigene Herleitung, bevor die Musterlösung entsperrt wird!");
          return;
        }
        prog.gateAnswers[id].unlocked = true;
        saveState();
        renderPhase3(container, c, prog);
      });
    });

    container.querySelectorAll(".btn-mark-mastered").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.gate;
        prog.gateAnswers[id].mastered = true;
        const gate = c.gates.find((g) => g.id === id);
        gate.kuRefs.forEach((kuId) => {
          if (prog.kuStatus[kuId] !== "ROT") prog.kuStatus[kuId] = "GRUEN";
        });
        saveState();
        renderSidebarAndHeader();
        renderPhase3(container, c, prog);
      });
    });

    container.querySelectorAll(".btn-send-quarantine").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.gate;
        const gate = c.gates.find((g) => g.id === id);
        gate.kuRefs.forEach((kuId) => (prog.kuStatus[kuId] = "ROT"));
        prog.quarantine.unshift({
          id: `Q-${Date.now()}`,
          kuId: gate.kuRefs[0] || gate.questionCode,
          misconception: `Unsicherheit bei Frage ${gate.questionCode}: ${prog.gateAnswers[id].text.slice(0, 140)}`,
          correctMechanism: gate.modelAnswer,
          status: "AKTIV",
          nextTest: "T+1"
        });
        saveState();
        renderSidebarAndHeader();
        alert(`Frage ${gate.questionCode} wurde in die Schwachstellen-Quarantäne übertragen!`);
      });
    });

    container.querySelectorAll(".btn-ai-check").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.gate;
        const gate = c.gates.find((g) => g.id === id);
        const ga = prog.gateAnswers[id];
        if (!ga || ga.text.trim().length < 15) {
          alert("Bitte schreibe zuerst eine eigene Antwort.");
          return;
        }
        if (!state.apiKey) {
          alert("Hinterlege unter «⚙ KI-Professor & Datum» optional deinen eigenen Gemini API-Key, um Live-Feedback zu aktivieren.");
          return;
        }
        btn.disabled = true;
        btn.textContent = "Professor prüft...";
        try {
          const prompt = `Du bist Neurologieprofessor und sokratischer Tutor (Schweizer Rechtschreibung, ss statt ß).
Fall: ${c.vignette}
Frage (${gate.questionCode}, Bloom ${gate.bloom}): ${gate.question}
Musterlösung (Referenz): ${gate.modelAnswer}
Antwort des Medizinstudenten: ${ga.text}
Aufgabe: 1) Bewerte kurz und präzise, was bereits korrekt ist und was fehlt (gegen die Rubrik). 2) Stelle EINE gezielte, anspruchsvolle sokratische Anschlussfrage auf Bloom-Stufe L4–L6, um das tiefere Verständnis herauszukitzeln. Maximal 140 Wörter.`;

          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(state.apiKey)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            }
          );
          const data = await res.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Keine Antwort erhalten. Prüfe deinen API-Key.";
          ga.aiFeedback = reply;
          saveState();
          renderPhase3(container, c, prog);
        } catch (err) {
          alert("Fehler bei der API-Anfrage: " + err.message);
          btn.disabled = false;
          btn.textContent = "🤖 KI-Professor-Prüfung";
        }
      });
    });

    document.getElementById("btn-goto-p4").addEventListener("click", () => {
      state.activePhase = 4;
      saveState();
      renderCaseTrainer();
    });
  }

  function renderPhase4(container, c, prog) {
    const weakKUs = c.knowledgeUnits.filter((ku) => ["ROT", "GELB", "OFFEN"].includes(prog.kuStatus[ku.id] || "OFFEN"));
    const solvedGates = c.gates.filter((g) => prog.gateAnswers[g.id]?.mastered).length;

    container.innerHTML = `
      <div class="card">
        <h4>Phase 4 – Fall-Abschluss & Konsolidierung</h4>
        <div class="vignette-box" style="margin:12px 0;">
          <strong>Endgültige Diagnose:</strong> ${c.diagnosisRevealed}<br/>
          <strong>Gate-Bilanz:</strong> ${solvedGates} von ${c.gates.length} Gates gemeistert
        </div>

        <h4 style="margin-top:14px;">Offene oder unsichere Wissenseinheiten (${weakKUs.length})</h4>
        ${
          weakKUs.length === 0
            ? `<p style="color:var(--green);margin-top:8px;">Stark! Alle Wissenseinheiten dieses Falls stehen auf GRÜN.</p>`
            : weakKUs
                .map(
                  (ku) => `
                  <div class="ku-card">
                    <div class="ku-top">
                      <strong>${ku.id}: ${ku.title}</strong>
                      <button class="btn btn-danger btn-sm btn-transfer-ku" data-kuid="${ku.id}">In Quarantäne schieben</button>
                    </div>
                    <p class="muted small">${ku.redFlag || ""}</p>
                  </div>`
                )
                .join("")
        }
      </div>`;

    container.querySelectorAll(".btn-transfer-ku").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ku = c.knowledgeUnits.find((u) => u.id === btn.dataset.kuid);
        prog.kuStatus[ku.id] = "ROT";
        prog.quarantine.unshift({
          id: `Q-${Date.now()}`,
          kuId: ku.id,
          misconception: `Wissenslücke in ${ku.title}`,
          correctMechanism: ku.content.replace(/<[^>]+>/g, ""),
          status: "AKTIV",
          nextTest: "T+1"
        });
        saveState();
        renderSidebarAndHeader();
        alert(`${ku.id} wurde in die Quarantäne übertragen.`);
      });
    });
  }

  // ============================================================
  // TAB 2: RETENTION & TRAININGS-ENGINES
  // ============================================================
  function renderRetentionTab() {
    clearActiveTimer();
    const folder = getActiveFolder();
    const prog = getFolderProgress(folder.id);
    const box = document.getElementById("engine-content");

    document.querySelectorAll("#tab-retention .subtab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.engine === state.activeEngine);
    });

    if (state.activeEngine === "matrix") {
      box.innerHTML = `
        <table class="data-table">
          <thead>
            <tr><th>Zyklus</th><th>Lernfokus</th><th>Zielkriterium</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${folder.retentionPlan
              .map((row) => {
                const done = !!prog.retentionDone[row.id];
                return `
                  <tr>
                    <td><strong>${row.tag}</strong></td>
                    <td>${row.focus}</td>
                    <td><span class="badge badge-accent">${row.target}</span></td>
                    <td>
                      <label class="toggle-label">
                        <input type="checkbox" class="sr-check" data-srid="${row.id}" ${done ? "checked" : ""}/>
                        <span>${done ? "Erledigt" : "Offen"}</span>
                      </label>
                    </td>
                  </tr>`;
              })
              .join("")}
          </tbody>
        </table>`;

      box.querySelectorAll(".sr-check").forEach((cb) => {
        cb.addEventListener("change", () => {
          prog.retentionDone[cb.dataset.srid] = cb.checked;
          saveState();
          renderRetentionTab();
        });
      });
    } else if (state.activeEngine === "contrast") {
      box.innerHTML = folder.contrastRounds
        .map(
          (cr) => `
          <div class="gate-card">
            <div class="case-meta-row">
              <span class="badge badge-accent">L4-Kontrastrunde</span>
              <span class="badge">${cr.left} vs. ${cr.right}</span>
            </div>
            <h4>${cr.title}</h4>
            <p style="margin:8px 0;">${cr.prompt}</p>
            <textarea class="cr-input" placeholder="Kontrastiere aktiv vor dem Aufdecken (mind. 15 Zeichen)..."></textarea>
            <button class="btn btn-primary btn-sm btn-cr-reveal">Auflösung entsperren</button>
            <div class="solution-box hidden"><p style="white-space:pre-line;">${cr.solution}</p></div>
          </div>`
        )
        .join("");

      box.querySelectorAll(".btn-cr-reveal").forEach((btn) => {
        btn.addEventListener("click", () => {
          const card = btn.closest(".gate-card");
          if (card.querySelector(".cr-input").value.trim().length < 15) {
            alert("Erst aktiv kontrastieren (mind. 15 Zeichen), dann entsperren!");
            return;
          }
          card.querySelector(".solution-box").classList.remove("hidden");
        });
      });
    } else if (state.activeEngine === "errorhunt") {
      box.innerHTML = folder.errorHunts
        .map(
          (eh) => `
          <div class="gate-card">
            <span class="badge badge-p1">L5/L6-Fehlerjagd</span>
            <h4 style="margin-top:6px;">${eh.title}</h4>
            <div class="vignette-box" style="margin:10px 0;">${eh.vignette}</div>
            <p><strong>Auftrag:</strong> ${eh.prompt}</p>
            <textarea class="eh-input" placeholder="Liste alle Fehler inkl. Korrektur auf..."></textarea>
            <button class="btn btn-primary btn-sm btn-eh-reveal">Fehler-Auflösung prüfen</button>
            <div class="solution-box hidden"><p style="white-space:pre-line;">${eh.solution}</p></div>
          </div>`
        )
        .join("");

      box.querySelectorAll(".btn-eh-reveal").forEach((btn) => {
        btn.addEventListener("click", () => {
          const card = btn.closest(".gate-card");
          if (card.querySelector(".eh-input").value.trim().length < 15) {
            alert("Notiere zuerst die gefundenen Fehler!");
            return;
          }
          card.querySelector(".solution-box").classList.remove("hidden");
        });
      });
    } else if (state.activeEngine === "speeddrill") {
      let idx = 0;
      let hits = 0;
      const drills = folder.speedDrills;

      const renderCard = () => {
        if (idx >= drills.length) {
          clearActiveTimer();
          box.innerHTML = `
            <div class="card">
              <h3>Speed-Drill abgeschlossen!</h3>
              <p style="margin:10px 0;">Trefferquote: <strong>${hits} / ${drills.length} (${Math.round((hits / drills.length) * 100)} %)</strong></p>
              <button id="btn-restart-drill" class="btn btn-primary">Neu starten</button>
            </div>`;
          document.getElementById("btn-restart-drill").addEventListener("click", () => {
            idx = 0;
            hits = 0;
            renderCard();
          });
          return;
        }
        const d = drills[idx];
        box.innerHTML = `
          <div class="card">
            <div class="panel-header-row">
              <span class="badge badge-accent">Karte ${idx + 1} / ${drills.length}</span>
              <span id="drill-timer" class="timer-pill">15:00</span>
            </div>
            <h3 style="margin:18px 0;">${d.q}</h3>
            <div id="drill-answer" class="solution-box hidden"><strong>Antwort:</strong> ${d.a}</div>
            <div class="btn-group" style="margin-top:16px;">
              <button id="btn-show-drill" class="btn btn-secondary">Antwort zeigen</button>
              <button id="btn-drill-hit" class="btn btn-primary hidden">✓ Gewusst</button>
              <button id="btn-drill-miss" class="btn btn-danger hidden">✕ Nicht gewusst</button>
            </div>
          </div>`;

        if (idx === 0) startCountdown(document.getElementById("drill-timer"), 900);

        document.getElementById("btn-show-drill").addEventListener("click", () => {
          document.getElementById("drill-answer").classList.remove("hidden");
          document.getElementById("btn-drill-hit").classList.remove("hidden");
          document.getElementById("btn-drill-miss").classList.remove("hidden");
        });
        document.getElementById("btn-drill-hit").addEventListener("click", () => {
          hits++;
          idx++;
          renderCard();
        });
        document.getElementById("btn-drill-miss").addEventListener("click", () => {
          idx++;
          renderCard();
        });
      };
      renderCard();
    }
  }

  // ============================================================
  // TAB 3: SCHWACHSTELLEN-QUARANTAENE
  // ============================================================
  function renderQuarantineTab() {
    const folder = getActiveFolder();
    const prog = getFolderProgress(folder.id);
    const list = document.getElementById("quarantine-list");

    if (!prog.quarantine.length) {
      list.innerHTML = `<div class="card"><p class="muted">Keine Einträge in der Quarantäne.</p></div>`;
      return;
    }

    list.innerHTML = prog.quarantine
      .map(
        (q) => `
        <div class="quarantine-card" style="${q.status === "ELIMINIERT" ? "opacity:0.55;border-color:var(--green);" : ""}">
          <div class="panel-header-row">
            <div class="btn-group">
              <span class="badge badge-p1">${q.kuId}</span>
              <span class="badge">${q.status}</span>
              <span class="badge badge-muted">Re-Test: ${q.nextTest}</span>
            </div>
            <div class="btn-group">
              <button class="btn btn-secondary btn-sm btn-q-toggle" data-qid="${q.id}">
                ${q.status === "ELIMINIERT" ? "Reaktivieren" : "✓ Als eliminiert markieren"}
              </button>
              <button class="btn btn-ghost btn-sm btn-q-delete" data-qid="${q.id}">Löschen</button>
            </div>
          </div>
          <p style="margin-top:8px;"><strong>Fehlkonzept / Falle:</strong> ${q.misconception}</p>
          <p style="margin-top:6px;color:#86efac;"><strong>Korrekter Mechanismus:</strong> ${q.correctMechanism}</p>
        </div>`
      )
      .join("");

    list.querySelectorAll(".btn-q-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = prog.quarantine.find((q) => q.id === btn.dataset.qid);
        item.status = item.status === "ELIMINIERT" ? "AKTIV" : "ELIMINIERT";
        saveState();
        renderSidebarAndHeader();
        renderQuarantineTab();
      });
    });

    list.querySelectorAll(".btn-q-delete").forEach((btn) => {
      btn.addEventListener("click", () => {
        prog.quarantine = prog.quarantine.filter((q) => q.id !== btn.dataset.qid);
        saveState();
        renderSidebarAndHeader();
        renderQuarantineTab();
      });
    });
  }

  document.getElementById("btn-start-retest").addEventListener("click", () => {
    const folder = getActiveFolder();
    const prog = getFolderProgress(folder.id);
    const active = prog.quarantine.filter((q) => q.status !== "ELIMINIERT");
    const box = document.getElementById("quarantine-retest-box");

    if (!active.length) {
      alert("Keine aktiven Quarantäne-Fälle zum Re-Test vorhanden!");
      return;
    }

    let i = 0;
    box.classList.remove("hidden");

    const draw = () => {
      if (i >= active.length) {
        box.innerHTML = `<div class="card"><strong>Quarantäne-Re-Test beendet!</strong></div>`;
        return;
      }
      const item = active[i];
      box.innerHTML = `
        <div class="gate-card">
          <span class="badge badge-p1">Re-Test ${i + 1}/${active.length} · ${item.kuId}</span>
          <h4 style="margin-top:8px;">Korrigiere dieses Fehlkonzept aktiv:</h4>
          <p style="margin:8px 0;">${item.misconception}</p>
          <textarea id="retest-input" placeholder="Wie lautet der korrekte Mechanismus / das korrekte Vorgehen?"></textarea>
          <div class="btn-group">
            <button id="btn-retest-reveal" class="btn btn-primary btn-sm">Prüfen</button>
          </div>
          <div id="retest-sol" class="solution-box hidden">
            <p>${item.correctMechanism}</p>
            <div class="btn-group" style="margin-top:10px;">
              <button id="btn-retest-pass" class="btn btn-primary btn-sm">✓ Sitzt -> Eliminieren</button>
              <button id="btn-retest-fail" class="btn btn-danger btn-sm">Noch unsicher -> Bleibt aktiv</button>
            </div>
          </div>
        </div>`;

      document.getElementById("btn-retest-reveal").addEventListener("click", () => {
        if (document.getElementById("retest-input").value.trim().length < 10) {
          alert("Bitte zuerst aktiv beantworten!");
          return;
        }
        document.getElementById("retest-sol").classList.remove("hidden");
      });

      document.getElementById("btn-retest-pass").addEventListener("click", () => {
        item.status = "ELIMINIERT";
        saveState();
        renderSidebarAndHeader();
        renderQuarantineTab();
        i++;
        draw();
      });

      document.getElementById("btn-retest-fail").addEventListener("click", () => {
        i++;
        draw();
      });
    };
    draw();
  });

  document.getElementById("btn-add-quarantine").addEventListener("click", () => {
    const kuId = prompt("KU-ID oder Fall (z. B. KU-9.2):");
    if (!kuId) return;
    const misconception = prompt("Was war dein Fehlkonzept / die Falle?");
    if (!misconception) return;
    const correctMechanism = prompt("Wie lautet der korrekte Mechanismus?");
    if (!correctMechanism) return;

    const prog = getFolderProgress(getActiveFolder().id);
    prog.quarantine.unshift({
      id: `Q-${Date.now()}`,
      kuId,
      misconception,
      correctMechanism,
      status: "AKTIV",
      nextTest: "T+1"
    });
    saveState();
    renderSidebarAndHeader();
    renderQuarantineTab();
  });

  // ============================================================
  // TAB 4: 100%-INVENTAR & SCHNELL-AUDIT
  // ============================================================
  function renderAuditTab() {
    const folder = getActiveFolder();
    const prog = getFolderProgress(folder.id);
    const caseFilter = document.getElementById("filter-case");

    if (caseFilter.dataset.folderId !== folder.id) {
      caseFilter.dataset.folderId = folder.id;
      caseFilter.innerHTML =
        `<option value="ALL">Alle Fälle (${folder.cases.length})</option>` +
        folder.cases.map((c) => `<option value="${c.id}">${c.caseNumber}: ${c.title}</option>`).join("");
    }

    const fCase = caseFilter.value;
    const fPrio = document.getElementById("filter-priority").value;
    const fStatus = document.getElementById("filter-status").value;
    const masked = document.getElementById("audit-recall-toggle").checked;

    const rows = folder.cases
      .filter((c) => fCase === "ALL" || c.id === fCase)
      .flatMap((c) => c.knowledgeUnits.map((ku) => ({ caseNumber: c.caseNumber, ...ku })))
      .filter((ku) => fPrio === "ALL" || ku.priority === fPrio)
      .filter((ku) => fStatus === "ALL" || (prog.kuStatus[ku.id] || "OFFEN") === fStatus);

    const container = document.getElementById("audit-table-container");
    renderKUList(container, rows, prog, masked);
  }

  // ============================================================
  // JSON IMPORT / EXPORT & SETTINGS
  // ============================================================
  document.getElementById("btn-export-folder").addEventListener("click", () => {
    const folder = getActiveFolder();
    const blob = new Blob([JSON.stringify(folder, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${folder.id}.json`;
    a.click();
  });

  document.getElementById("btn-import-folder").addEventListener("click", () => {
    document.getElementById("import-file-input").click();
  });

  document.getElementById("import-file-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported.id || !Array.isArray(imported.cases)) {
          throw new Error("Ungültiges Ordner-Format (id und cases[] erforderlich).");
        }
        const existsIdx = state.folders.findIndex((f) => f.id === imported.id);
        if (existsIdx >= 0) state.folders[existsIdx] = imported;
        else state.folders.push(imported);
        state.activeFolderId = imported.id;
        state.activeCaseId = imported.cases[0].id;
        saveState();
        renderAll();
        alert(`Ordner «${imported.title}» erfolgreich importiert!`);
      } catch (err) {
        alert("Import fehlgeschlagen: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  const modal = document.getElementById("settings-modal");
  document.getElementById("btn-settings").addEventListener("click", () => {
    document.getElementById("input-exam-date").value = state.examDate || "";
    document.getElementById("input-api-key").value = state.apiKey || "";
    modal.classList.remove("hidden");
  });
  document.getElementById("btn-close-modal").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("btn-save-settings").addEventListener("click", () => {
    state.examDate = document.getElementById("input-exam-date").value;
    state.apiKey = document.getElementById("input-api-key").value.trim();
    saveState();
    modal.classList.add("hidden");
    renderSidebarAndHeader();
  });
  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (!confirm("Lernfortschritt im aktuellen Ordner wirklich komplett zurücksetzen?")) return;
    delete state.progress[getActiveFolder().id];
    saveState();
    modal.classList.add("hidden");
    renderAll();
  });

  // ============================================================
  // GLOBAL NAVIGATION EVENTS
  // ============================================================
  document.querySelectorAll(".main-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      renderTabs();
    });
  });

  document.querySelectorAll("#phase-stepper .step-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activePhase = Number(btn.dataset.phase);
      saveState();
      renderCaseTrainer();
    });
  });

  document.querySelectorAll("#tab-retention .subtab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeEngine = btn.dataset.engine;
      saveState();
      renderRetentionTab();
    });
  });

  ["filter-case", "filter-priority", "filter-status", "audit-recall-toggle"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderAuditTab);
  });

  function renderTabs() {
    document.querySelectorAll(".main-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === state.activeTab);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${state.activeTab}`);
    });

    if (state.activeTab === "case-trainer") renderCaseTrainer();
    else if (state.activeTab === "retention") renderRetentionTab();
    else if (state.activeTab === "quarantine") renderQuarantineTab();
    else if (state.activeTab === "audit") renderAuditTab();
  }

  function renderAll() {
    renderSidebarAndHeader();
    renderTabs();
  }

  renderAll();
})();

// =============================================================================
// ガンダム歴史年表アーカイブ — アプリケーションロジック
// =============================================================================

(() => {
  const {
    CANON_META,
    TIMELINES,
    UC_ERAS,
    WORKS,
    WATCH_ROUTES,
    CANON_PRINCIPLES,
    SPECIAL_VIDEO
  } = window.GUNDAM_ARCHIVE;

  const { renderCanonTreeSvg, renderCardHeaderSvg } = window.GUNDAM_DIAGRAMS;

  const worksById = new Map(WORKS.map((w) => [w.id, w]));
  const timelinesById = new Map(TIMELINES.map((t) => [t.id, t]));
  const ucErasById = new Map(UC_ERAS.map((e) => [e.id, e]));

  const state = {
    group: "all",
    canon: "all",
    timeline: "all",
    query: "",
    sort: "timeline",
    activeRouteId: null
  };

  let lastFocusedElement = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function createYouTubeEmbedHtml(videoId, title) {
    const safeId = encodeURIComponent(videoId);
    return `
      <div class="video-embed-frame">
        <iframe
          src="https://www.youtube.com/embed/${safeId}?rel=0"
          title="${escapeHtml(title)}"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Theme Toggle
  // ---------------------------------------------------------------------------
  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    const labelEl = document.getElementById("theme-label");
    const stored = localStorage.getItem("gundam-history-theme");
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored || (prefersDark ? "dark" : "light");

    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.setAttribute("data-theme", theme);
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "ライトテーマに切り替え" : "ダークテーマに切り替え"
      );
      labelEl.textContent = isDark ? "ライト" : "ダーク";
    }

    applyTheme(initial);

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("gundam-history-theme", next);
      applyTheme(next);
    });
  }

  // ---------------------------------------------------------------------------
  // Stats & Static Guide Sections
  // ---------------------------------------------------------------------------
  function renderStats() {
    const total = WORKS.length;
    const ucCount = WORKS.filter((w) => w.timelineGroup === "uc").length;
    const auCount = total - ucCount;

    document.getElementById("stat-total-works").textContent = String(total);
    document.getElementById("stat-uc-works").textContent = String(ucCount);
    document.getElementById("stat-au-works").textContent = String(auCount);
  }

  function renderCanonGuide() {
    const principlesContainer = document.getElementById("canon-principles");
    principlesContainer.innerHTML = CANON_PRINCIPLES.map(
      (p) => `
      <article class="principle-card">
        <span class="principle-num">RULE ${escapeHtml(p.number)}</span>
        <h3 class="principle-title">${escapeHtml(p.title)}</h3>
        <p class="principle-body">${escapeHtml(p.body)}</p>
      </article>
    `
    ).join("");

    const legendContainer = document.getElementById("canon-legend");
    legendContainer.innerHTML = Object.values(CANON_META)
      .map(
        (m) => `
      <button type="button" class="legend-item" data-legend-canon="${escapeHtml(m.id)}">
        <span class="canon-badge canon-badge--${escapeHtml(m.tone)}">${escapeHtml(m.label)}</span>
        <p class="legend-item-desc">${escapeHtml(m.description)}</p>
      </button>
    `
      )
      .join("");

    legendContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-legend-canon]");
      if (!btn) return;
      const canonId = btn.getAttribute("data-legend-canon");
      state.activeRouteId = null;
      state.group = "all";
      state.timeline = "all";
      state.canon = canonId;
      syncControlsFromState();
      renderTimeline();
      document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
    });
  }

  function renderBranchDiagram() {
    const container = document.getElementById("canon-tree-container");
    container.innerHTML = renderCanonTreeSvg();

    container.addEventListener("click", (e) => {
      const node = e.target.closest("[data-work-id]");
      if (!node) return;
      openWorkModal(node.getAttribute("data-work-id"), node);
    });

    container.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const node = e.target.closest("[data-work-id]");
      if (!node) return;
      e.preventDefault();
      openWorkModal(node.getAttribute("data-work-id"), node);
    });
  }

  function populateTimelineSelect() {
    const select = document.getElementById("filter-timeline");
    const options = TIMELINES.map(
      (t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.code)} — ${escapeHtml(t.name)}</option>`
    ).join("");
    select.innerHTML = `<option value="all">すべての世紀・世界線</option>${options}`;
  }

  // ---------------------------------------------------------------------------
  // Filtering & Timeline Rendering
  // ---------------------------------------------------------------------------
  function getFilteredWorks() {
    if (state.activeRouteId) {
      const route = WATCH_ROUTES.find((r) => r.id === state.activeRouteId);
      if (route) {
        return route.steps
          .map((step, idx) => {
            const work = worksById.get(step.workId);
            if (!work) return null;
            return { work, stepIndex: idx + 1, stepNote: step.note };
          })
          .filter(Boolean);
      }
    }

    const q = state.query.trim().toLowerCase();

    const matched = WORKS.filter((w) => {
      if (state.group !== "all" && w.timelineGroup !== state.group) return false;
      if (state.canon !== "all" && w.canonStatus !== state.canon) return false;
      if (state.timeline !== "all" && w.timeline !== state.timeline) return false;
      if (q) {
        const tl = timelinesById.get(w.timeline);
        const haystack = [
          w.title,
          w.shortTitle,
          w.eraCode,
          w.releaseLabel,
          w.verdictBadge,
          w.canonReason,
          w.summary,
          ...(w.highlights || []),
          tl ? `${tl.code} ${tl.name} ${tl.enName}` : ""
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matched].sort((a, b) => {
      if (state.sort === "release") {
        if (a.releaseYear !== b.releaseYear) return a.releaseYear - b.releaseYear;
        return a.timelineOrder - b.timelineOrder;
      }
      return a.timelineOrder - b.timelineOrder;
    });

    return sorted.map((work) => ({ work, stepIndex: null, stepNote: null }));
  }

  function renderWorkCard(entry) {
    const { work, stepIndex, stepNote } = entry;
    const canon = CANON_META[work.canonStatus];
    const hasVideo = Boolean(work.youtube && work.youtube.id);

    return `
      <article class="work-card" data-work-card="${escapeHtml(work.id)}">
        <div class="work-card-banner">
          ${renderCardHeaderSvg(work)}
          <span class="work-era-pill">${escapeHtml(work.eraCode)}</span>
          ${stepIndex ? `<span class="work-step-chip">STEP ${stepIndex}</span>` : ""}
        </div>
        <div class="work-card-body">
          <div class="work-meta-row">
            <span class="canon-badge canon-badge--${escapeHtml(canon.tone)}">${escapeHtml(canon.shortLabel)}</span>
            <span class="work-release">${escapeHtml(work.releaseYear)}年 · ${escapeHtml(work.format)}</span>
          </div>
          <h3 class="work-title">${escapeHtml(work.title)}</h3>
          <p class="work-verdict">${escapeHtml(work.verdictBadge)}</p>
          <p class="work-summary">${escapeHtml(work.summary)}</p>
          ${stepNote ? `<p class="work-route-note"><strong>視聴ポイント：</strong>${escapeHtml(stepNote)}</p>` : ""}
          <div class="work-card-foot">
            <button type="button" class="btn btn-secondary btn-sm" data-open-work="${escapeHtml(work.id)}">
              正史解説・詳細を見る
            </button>
            ${
              hasVideo
                ? `<span class="video-tag" title="詳細画面で公式YouTube動画を再生できます">▶ 公式動画あり</span>`
                : `<span class="video-tag">テキスト・図解解説</span>`
            }
          </div>
        </div>
      </article>
    `;
  }

  function renderTimeline() {
    const output = document.getElementById("timeline-output");
    const countEl = document.getElementById("results-count");
    const routeBanner = document.getElementById("route-active-banner");
    const routeNameEl = document.getElementById("route-active-name");

    if (state.activeRouteId) {
      const route = WATCH_ROUTES.find((r) => r.id === state.activeRouteId);
      routeBanner.hidden = false;
      routeNameEl.textContent = route ? route.title : "";
    } else {
      routeBanner.hidden = true;
    }

    const entries = getFilteredWorks();

    if (entries.length === 0) {
      countEl.textContent = "該当する作品：0件";
      output.innerHTML = `
        <div class="empty-state">
          <p>条件に一致する作品が見つかりませんでした。検索ワードやフィルタを緩めてお試しください。</p>
        </div>
      `;
      return;
    }

    const sortText = state.activeRouteId
      ? "おすすめ視聴順"
      : state.sort === "release"
      ? "公開・放送年順"
      : "劇中時系列順";
    countEl.textContent = `表示中：${entries.length}作品（${sortText}）`;

    // ルート表示 または 公開年順 の場合はフラットグリッドでわかりやすく並べる
    if (state.activeRouteId || state.sort === "release") {
      output.innerHTML = `<div class="works-grid">${entries.map(renderWorkCard).join("")}</div>`;
      return;
    }

    // 劇中時系列順：宇宙世紀の時代チャプター＋アナザー各世界線でグループ化
    const chapters = [];
    const ucEntries = entries.filter((e) => e.work.timelineGroup === "uc");
    const nonUcEntries = entries.filter((e) => e.work.timelineGroup !== "uc");

    if (ucEntries.length > 0) {
      for (const era of UC_ERAS) {
        const items = ucEntries.filter((e) => e.work.ucEra === era.id);
        if (items.length > 0) {
          chapters.push({
            span: era.span,
            title: `宇宙世紀：${era.label}`,
            note: era.note,
            items
          });
        }
      }
    }

    if (nonUcEntries.length > 0) {
      for (const tl of TIMELINES) {
        if (tl.group === "uc") continue;
        const items = nonUcEntries.filter((e) => e.work.timeline === tl.id);
        if (items.length > 0) {
          chapters.push({
            span: `${tl.code} · ${tl.span}`,
            title: `${tl.name}（${tl.enName}）`,
            note: tl.summary,
            items
          });
        }
      }
    }

    output.innerHTML = chapters
      .map(
        (ch) => `
      <section class="era-chapter">
        <div class="era-chapter-head">
          <div class="era-chapter-title-wrap">
            <span class="era-chapter-span">${escapeHtml(ch.span)}</span>
            <h3 class="era-chapter-title">${escapeHtml(ch.title)}</h3>
          </div>
          <p class="era-chapter-note">${escapeHtml(ch.note)}</p>
        </div>
        <div class="works-grid">
          ${ch.items.map(renderWorkCard).join("")}
        </div>
      </section>
    `
      )
      .join("");
  }

  // ---------------------------------------------------------------------------
  // Controls Sync & Events
  // ---------------------------------------------------------------------------
  function syncControlsFromState() {
    document.querySelectorAll(".group-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.getAttribute("data-group") === state.group));
    });
    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-sort") === state.sort));
    });
    document.getElementById("filter-canon").value = state.canon;
    document.getElementById("filter-timeline").value = state.timeline;
    document.getElementById("filter-search").value = state.query;
  }

  function initControls() {
    document.querySelectorAll(".group-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeRouteId = null;
        state.group = btn.getAttribute("data-group");
        state.timeline = "all";
        syncControlsFromState();
        renderTimeline();
      });
    });

    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeRouteId = null;
        state.sort = btn.getAttribute("data-sort");
        syncControlsFromState();
        renderTimeline();
      });
    });

    document.getElementById("filter-canon").addEventListener("change", (e) => {
      state.activeRouteId = null;
      state.canon = e.target.value;
      renderTimeline();
    });

    document.getElementById("filter-timeline").addEventListener("change", (e) => {
      state.activeRouteId = null;
      state.timeline = e.target.value;
      if (state.timeline !== "all") {
        const tl = timelinesById.get(state.timeline);
        if (tl) state.group = tl.group;
      }
      syncControlsFromState();
      renderTimeline();
    });

    document.getElementById("filter-search").addEventListener("input", (e) => {
      state.activeRouteId = null;
      state.query = e.target.value;
      renderTimeline();
    });

    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.group = "all";
      state.canon = "all";
      state.timeline = "all";
      state.query = "";
      state.sort = "timeline";
      state.activeRouteId = null;
      syncControlsFromState();
      renderTimeline();
    });

    document.getElementById("clear-route-btn").addEventListener("click", () => {
      state.activeRouteId = null;
      renderTimeline();
    });

    document.getElementById("timeline-output").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-work]");
      if (!btn) return;
      openWorkModal(btn.getAttribute("data-open-work"), btn);
    });
  }

  // ---------------------------------------------------------------------------
  // Watch Routes
  // ---------------------------------------------------------------------------
  function renderWatchRoutes() {
    const grid = document.getElementById("routes-grid");
    grid.innerHTML = WATCH_ROUTES.map(
      (route) => `
      <article class="route-card">
        <div class="route-card-top">
          <span class="route-tag">${escapeHtml(route.tag)}</span>
          <span class="route-duration">${escapeHtml(route.duration)}</span>
        </div>
        <h3 class="route-title">${escapeHtml(route.title)}</h3>
        <p class="route-summary">${escapeHtml(route.summary)}</p>
        <ol class="route-steps">
          ${route.steps
            .map((step, idx) => {
              const work = worksById.get(step.workId);
              if (!work) return "";
              return `
                <li class="route-step-item">
                  <span class="route-step-num">${String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <button type="button" class="route-step-link" data-route-work="${escapeHtml(work.id)}">${escapeHtml(work.shortTitle)}（${escapeHtml(work.eraCode)}）</button>
                    <span class="route-step-note">${escapeHtml(step.note)}</span>
                  </div>
                </li>
              `;
            })
            .join("")}
        </ol>
        <div class="route-card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-activate-route="${escapeHtml(route.id)}">
            このルートを年表で順番に見る
          </button>
        </div>
      </article>
    `
    ).join("");

    grid.addEventListener("click", (e) => {
      const workBtn = e.target.closest("[data-route-work]");
      if (workBtn) {
        openWorkModal(workBtn.getAttribute("data-route-work"), workBtn);
        return;
      }
      const routeBtn = e.target.closest("[data-activate-route]");
      if (routeBtn) {
        state.activeRouteId = routeBtn.getAttribute("data-activate-route");
        renderTimeline();
        document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Official Digest Video (On-demand Embed)
  // ---------------------------------------------------------------------------
  function initDigestSection() {
    document.getElementById("digest-channel").textContent = `公式YouTube · ${SPECIAL_VIDEO.channel}`;
    document.getElementById("digest-title").textContent = SPECIAL_VIDEO.title;
    document.getElementById("digest-desc").textContent = SPECIAL_VIDEO.description;
    document.getElementById("digest-direct-link").href = `https://www.youtube.com/watch?v=${encodeURIComponent(
      SPECIAL_VIDEO.id
    )}`;

    const loadBtn = document.getElementById("load-digest-video-btn");
    const playerBox = document.getElementById("digest-player-box");

    loadBtn.addEventListener("click", () => {
      playerBox.innerHTML = createYouTubeEmbedHtml(SPECIAL_VIDEO.id, SPECIAL_VIDEO.title);
      loadBtn.disabled = true;
      loadBtn.textContent = "公式プレーヤーを読み込みました";
    });
  }

  // ---------------------------------------------------------------------------
  // Work Detail Modal
  // ---------------------------------------------------------------------------
  const modalEl = document.getElementById("work-modal");
  const modalMotifEl = document.getElementById("modal-motif");
  const modalBodyEl = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  function openWorkModal(workId, triggerEl) {
    const work = worksById.get(workId);
    if (!work) return;

    if (triggerEl && !modalEl.contains(triggerEl)) {
      lastFocusedElement = triggerEl;
    }

    const canon = CANON_META[work.canonStatus];
    const tl = timelinesById.get(work.timeline);

    modalMotifEl.innerHTML = renderCardHeaderSvg(work);

    const prevBtns = (work.prevIds || [])
      .map((id) => worksById.get(id))
      .filter(Boolean)
      .map(
        (w) =>
          `<button type="button" class="relation-btn" data-jump-work="${escapeHtml(w.id)}">← 前作・関連：${escapeHtml(
            w.shortTitle
          )}</button>`
      )
      .join("");

    const nextBtns = (work.nextIds || [])
      .map((id) => worksById.get(id))
      .filter(Boolean)
      .map(
        (w) =>
          `<button type="button" class="relation-btn" data-jump-work="${escapeHtml(w.id)}">次作・関連：${escapeHtml(
            w.shortTitle
          )} →</button>`
      )
      .join("");

    const videoSection = work.youtube
      ? `
        <div class="modal-section">
          <h3>公式映像（YouTube 公式チャンネル埋め込み）</h3>
          <div class="modal-video-box" id="modal-video-box">
            <div class="modal-video-meta">
              <p class="modal-video-title">${escapeHtml(work.youtube.title)}</p>
              <span class="modal-video-channel">${escapeHtml(work.youtube.channel)}</span>
            </div>
            <div class="modal-video-actions" id="modal-video-slot">
              <button type="button" class="btn btn-primary btn-sm" id="modal-load-video-btn" data-yt-id="${escapeHtml(
                work.youtube.id
              )}" data-yt-title="${escapeHtml(work.youtube.title)}">
                ▶ 公式動画を読み込む
              </button>
              <a class="btn btn-secondary btn-sm" href="https://www.youtube.com/watch?v=${encodeURIComponent(
                work.youtube.id
              )}" target="_blank" rel="noopener noreferrer">YouTube公式で開く ↗</a>
            </div>
          </div>
        </div>
      `
      : "";

    modalBodyEl.innerHTML = `
      <div class="modal-meta-top">
        <span class="modal-era-code">${escapeHtml(work.eraCode)}</span>
        <span class="canon-badge canon-badge--${escapeHtml(canon.tone)}">${escapeHtml(canon.label)}</span>
        ${tl ? `<span class="modal-era-code">${escapeHtml(tl.code)} ${escapeHtml(tl.name)}</span>` : ""}
      </div>

      <h2 class="modal-title" id="modal-title" tabindex="-1">${escapeHtml(work.title)}</h2>
      <p class="modal-release">${escapeHtml(work.releaseLabel)} · 形式：${escapeHtml(work.format)}</p>

      <div class="modal-canon-box modal-canon-box--${escapeHtml(canon.tone)}">
        <p class="modal-canon-label">正史ポジション判定：${escapeHtml(work.verdictBadge)}</p>
        <p class="modal-canon-reason">${escapeHtml(work.canonReason)}</p>
      </div>

      <div class="modal-section">
        <h3>物語のあらすじ・位置づけ</h3>
        <p>${escapeHtml(work.summary)}</p>
      </div>

      <div class="modal-section">
        <h3>ここがポイント</h3>
        <ul class="modal-highlights">
          ${(work.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h3>視聴順アドバイス</h3>
        <p>${escapeHtml(work.watchAdvice)}</p>
      </div>

      ${
        prevBtns || nextBtns
          ? `
        <div class="modal-section">
          <h3>前後の関連作品へ移動</h3>
          <div class="modal-relations">${prevBtns}${nextBtns}</div>
        </div>
      `
          : ""
      }

      ${videoSection}

      <div class="modal-footer-links">
        <a class="btn btn-ghost btn-sm" href="${escapeHtml(work.officialUrl)}" target="_blank" rel="noopener noreferrer">
          GUNDAM Official Website を開く ↗
        </a>
        <button type="button" class="btn btn-secondary btn-sm" data-modal-close>閉じる</button>
      </div>
    `;

    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    modalBodyEl.scrollTop = 0;

    const titleEl = document.getElementById("modal-title");
    if (titleEl) titleEl.focus();
  }

  function closeWorkModal() {
    if (modalEl.hidden) return;
    // 再生中のYouTube iframeを確実に破棄する
    modalBodyEl.innerHTML = "";
    modalEl.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function initModal() {
    modalCloseBtn.addEventListener("click", closeWorkModal);

    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) {
        closeWorkModal();
        return;
      }

      if (e.target.closest("[data-modal-close]")) {
        closeWorkModal();
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-work]");
      if (jumpBtn) {
        openWorkModal(jumpBtn.getAttribute("data-jump-work"));
        return;
      }

      const loadBtn = e.target.closest("#modal-load-video-btn");
      if (loadBtn) {
        const ytId = loadBtn.getAttribute("data-yt-id");
        const ytTitle = loadBtn.getAttribute("data-yt-title");
        const box = document.getElementById("modal-video-box");
        const slot = document.getElementById("modal-video-slot");
        if (box && slot && ytId) {
          slot.insertAdjacentHTML(
            "beforebegin",
            `<div style="margin-bottom:0.75rem;">${createYouTubeEmbedHtml(ytId, ytTitle)}</div>`
          );
          loadBtn.remove();
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalEl.hidden) {
        closeWorkModal();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Bootstrap
  // ---------------------------------------------------------------------------
  initTheme();
  renderStats();
  renderCanonGuide();
  renderBranchDiagram();
  populateTimelineSelect();
  initControls();
  renderWatchRoutes();
  initDigestSection();
  initModal();
  renderTimeline();
})();

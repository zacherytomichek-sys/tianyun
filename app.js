(() => {
  const data = window.netFieldData;
  const views = ["airports", "ip-tools", "proxy-apps", "guides"];
  const pageView = document.body.dataset.page || "home";
  const catalogGrid = document.querySelector("#catalog-grid");
  const catalogTitle = document.querySelector("#catalog-title");
  const catalogKicker = document.querySelector("#catalog-kicker");
  const catalogDescription = document.querySelector("#catalog-description");
  const airportRecommendationGroups = document.querySelector("#airport-recommendation-groups");
  const quickCheckItems = document.querySelector("#quick-check-items");
  const resultCount = document.querySelector("#result-count");
  const categoryFilter = document.querySelector("#category-filter");
  const searchInput = document.querySelector("#search-input");
  const emptyState = document.querySelector("#empty-state");
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  let activeView = pageView;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  const getCurrentItems = () => data[activeView].items;

  function renderCounts() {
    for (const view of views) {
      const count = document.querySelector(`[data-count="${view}"]`);
      if (count) count.textContent = `${data[view].items.length} 条目`;
    }
  }

  function renderFilter() {
    const categories = data[activeView].categories;
    categoryFilter.innerHTML = [
      '<option value="all">全部分类</option>',
      ...categories.map((category) =>
        `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`
      )
    ].join("");
  }

  function renderQuickChecks(items) {
    quickCheckItems.innerHTML = items.map((item, index) => `
      <article class="quick-check-item">
        <span class="quick-check-index">0${index + 1}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </div>
      </article>
    `).join("");
  }

  function renderAirportRecommendations(groups) {
    if (!airportRecommendationGroups) return;
    airportRecommendationGroups.innerHTML = groups.map((group) => `
      <article class="airport-curation-group airport-curation-${escapeHtml(group.type)}">
        <header class="airport-curation-group-heading">
          <span class="airport-curation-label">${escapeHtml(group.label)}</span>
          <h3>${escapeHtml(group.title)}</h3>
          <p>${escapeHtml(group.description)}</p>
        </header>
        <div class="airport-curation-items">
          ${group.items.map((candidate, itemIndex) => {
            const item = data.airports.items.find((entry) => entry.name === candidate.name);
            if (!item) throw new Error(`Unknown airport recommendation: ${candidate.name}`);
            const detailParams = new URLSearchParams({ section: "airports", item: item.name });
            return `
              <article class="airport-curation-item">
                <span class="airport-curation-number">${String(itemIndex + 1).padStart(2, "0")}</span>
                <span class="airport-curation-copy">
                  <strong>${escapeHtml(candidate.name)}</strong>
                  <span class="airport-curation-evidence">${escapeHtml(candidate.evidence)}</span>
                  <span class="airport-curation-caveat"><b>注意</b>${escapeHtml(candidate.caveat)}</span>
                  <span class="airport-curation-links">
                    <a class="airport-curation-link" href="./detail.html?${escapeHtml(detailParams.toString())}">查看首轮依据 <span aria-hidden="true">↗</span></a>
                    <a class="airport-curation-official" href="${escapeHtml(item.website)}" target="_blank" rel="noopener noreferrer" aria-label="访问机场官网：${escapeHtml(candidate.name)}">访问官网 <span aria-hidden="true">↗</span></a>
                  </span>
                </span>
              </article>
            `;
          }).join("")}
        </div>
      </article>
    `).join("");
  }

  function cardMarkup(item, index) {
    const tags = [...new Set([...item.tags, ...(item.platforms || [])])]
      .map((tag) => `<span class="card-tag">${escapeHtml(tag)}</span>`)
      .join("");
    const statusType = item.statusType || "neutral";
    const detailUrl = new URLSearchParams({ section: activeView, item: item.name });
    const detailHref = `./detail.html?${escapeHtml(detailUrl.toString())}`;
    const resourceUrl = activeView === "airports" ? item.website : item.href;
    const resourceLabel = activeView === "airports"
      ? { text: "访问官网", aria: "访问机场官网" }
      : activeView === "ip-tools"
        ? { text: "打开网站", aria: "打开网站" }
        : { text: "获取软件", aria: "获取软件" };
    const hasExternalResource = ["airports", "ip-tools", "proxy-apps"].includes(activeView) &&
      /^https:\/\/[^\s]+$/i.test(resourceUrl || "");
    const resourceAction = hasExternalResource
      ? `<a class="entry-action" href="${escapeHtml(resourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${resourceLabel.aria}：${escapeHtml(item.name)}">${resourceLabel.text} ↗</a>`
      : `<a class="entry-action" href="${detailHref}">查看详情 ↗</a>`;

    return `
      <article class="entry-card" style="--card-index:${index}">
        <a class="entry-card-main" href="${detailHref}" aria-label="查看${escapeHtml(item.name)}详情">
          <div class="entry-top">
            <span class="entry-category">${escapeHtml(item.category)}</span>
            <span class="entry-status status-${escapeHtml(statusType)}"><i></i>${escapeHtml(item.status)}</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p class="entry-description">${escapeHtml(item.description)}</p>
          <div class="entry-tags">${tags}</div>
        </a>
        <div class="entry-bottom">
          <span class="entry-updated">${escapeHtml(item.updated)}</span>
          ${resourceAction}
        </div>
      </article>
    `;
  }

  function renderItems() {
    const query = searchInput.value.trim().toLocaleLowerCase("zh-CN");
    const category = categoryFilter.value;
    const filtered = getCurrentItems().filter((item) => {
      const platforms = item.platforms || [];
      const matchesCategory = category === "all" ||
        item.category === category ||
        platforms.includes(category);
      const searchable = [item.name, item.category, item.description, item.status, ...platforms, ...(item.tags || [])]
        .join(" ")
        .toLocaleLowerCase("zh-CN");
      return matchesCategory && searchable.includes(query);
    });

    catalogGrid.innerHTML = filtered.map(cardMarkup).join("");
    emptyState.hidden = filtered.length !== 0;
    catalogGrid.hidden = filtered.length === 0;
    resultCount.textContent = `${String(filtered.length).padStart(2, "0")} 个条目`;
  }

  function setView(view) {
    if (!views.includes(view)) return;
    activeView = view;
    const current = data[view];

    document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
      const selected = link.dataset.page === view;
      link.classList.toggle("is-active", selected);
      if (selected) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    catalogTitle.textContent = current.title;
    catalogKicker.textContent = current.kicker;
    catalogDescription.textContent = current.description;
    renderQuickChecks(current.takeaways);
    if (view === "airports" && current.recommendations) {
      renderAirportRecommendations(current.recommendations);
    }
    renderFilter();
    categoryFilter.value = "all";
    renderItems();
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  renderCounts();
  if (pageView === "home" || pageView === "detail") return;

  searchInput.addEventListener("input", renderItems);
  categoryFilter.addEventListener("change", renderItems);
  document.querySelector(".reset-search").addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    renderItems();
    searchInput.focus();
  });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      renderItems();
      searchInput.blur();
    }
  });

  setView(pageView);
})();

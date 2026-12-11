(() => {
  const form = document.getElementById('site-search-form');
  const input = document.getElementById('search-query');
  const status = document.getElementById('search-status');
  const resultsEl = document.getElementById('search-results');
  if (!form || !input || !status || !resultsEl) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function runSearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      resultsEl.innerHTML = '';
      status.textContent = '请输入关键词（例如：IEPL、Clash、2027机场推荐）。';
      return;
    }

    const items = window.SITE_SEARCH_INDEX || [];
    const matched = items.filter((item) => {
      const haystack = [
        item.title,
        item.description,
        item.section,
        item.category,
        ...(item.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    status.textContent = `共找到 ${matched.length} 条与「${rawQuery.trim()}」相关的结果：`;
    if (matched.length === 0) {
      resultsEl.innerHTML =
        '<p style="color:var(--ink-muted);">未找到匹配条目，可尝试更换关键词或浏览 <a href="kb/index.html">知识库</a>。</p>';
      return;
    }

    resultsEl.innerHTML = matched
      .map(
        (item, idx) => `
        <article class="broadsheet-item">
          <div class="item-index">0${idx + 1}</div>
          <div>
            <div class="meta-line">${escapeHtml(item.section)} · ${escapeHtml(item.updatedAt)}</div>
            <h3><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></h3>
            <p>${escapeHtml(item.description)}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get('q') || '';
  if (initialQ) {
    input.value = initialQ;
    runSearch(initialQ);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(input.value);
  });

  input.addEventListener('input', () => {
    runSearch(input.value);
  });
})();

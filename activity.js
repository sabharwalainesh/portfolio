(() => {
  const panel = document.querySelector(".activity");
  const profile = panel.querySelector("a");
  const day = 86400000;
  const dateLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

  function renderCalendar({ start, counts, levels }, snapshot) {
    const first = Date.parse(start);
    const offset = new Date(first).getUTCDay();
    const weeks = Math.ceil((counts.length + offset) / 7);
    const total = counts.reduce((sum, n) => sum + n, 0).toLocaleString("en-US");
    const through = dateLabel.format(first + (counts.length - 1) * day);
    const summary = `${total} contributions · ${snapshot ? "through " + through : "past year"}`;
    const months = [];
    const paths = ["", "", "", "", ""];
    // Five paths keep the whole clickable graph small during window animations.
    counts.forEach((_, i) => {
      const date = new Date(first + i * day);
      const week = Math.floor((i + offset) / 7);
      const x = week * 12, y = date.getUTCDay() * 12;
      paths[levels[i]] += `M${x + 2} ${y}h6q2 0 2 2v6q0 2-2 2h-6q-2 0-2-2v-6q0-2 2-2z`;
      if (date.getUTCDate() === 1 && week < weeks - 2) {
        months.push(`<span style="left:${100 * week / weeks}%">${monthLabel.format(date)}</span>`);
      }
    });
    profile.innerHTML = `
      <span class="activity__head"><strong>activity</strong><span>@sabharwalainesh ↗</span></span>
      <span class="activity__plot" aria-hidden="true">
        <span class="activity__months">${months.join("")}</span>
        <span class="activity__days"><span>mon</span><span>wed</span><span>fri</span></span>
        <svg viewBox="0 0 ${weeks * 12} 84">
          ${paths.map((path, i) => `<path d="${path}" fill="currentColor" opacity="${[.08, .28, .5, .74, 1][i]}"/>`).join("")}
        </svg>
      </span>
      <span class="activity__summary"></span>`;
    profile.setAttribute("aria-label", `Open @sabharwalainesh on GitHub, ${summary}`);
    const svg = profile.querySelector("svg");
    const caption = profile.querySelector(".activity__summary");
    const reset = () => { caption.textContent = summary; };
    reset();
    svg.addEventListener("pointerleave", reset);
    svg.addEventListener("pointermove", event => {
      const box = svg.getBoundingClientRect();
      const col = Math.floor((event.clientX - box.left) / box.width * weeks);
      const row = Math.floor((event.clientY - box.top) / box.height * 7);
      const i = col * 7 + row - offset;
      if (counts[i] == null) return reset();
      const text = `${counts[i]} contribution${counts[i] === 1 ? "" : "s"} · ${dateLabel.format(first + i * day)}`;
      if (caption.textContent !== text) caption.textContent = text;
    });
  }

  function renderDeployment({ sha, time }, snapshot) {
    if (!/^[0-9a-f]{40}$/.test(sha) || !Number.isFinite(Date.parse(time))) return;
    const commit = document.createElement("a");
    commit.href = `${profile.href}/portfolio/commit/${sha}`;
    commit.target = "_blank";
    commit.rel = "noopener";
    commit.textContent = sha.slice(0, 7);
    const date = new Date(time).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
    panel.querySelector("p").replaceChildren(`${snapshot ? "deployed" : "last deployed"} ${date} · commit\u00a0`, commit);
  }

  renderCalendar(activitySnapshot.calendar, true);
  renderDeployment(activitySnapshot.deployment, true);
  if (location.protocol === "file:") return;

  // Avoid network work on the desktop until this panel is actually visible.
  const observer = new IntersectionObserver(async entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    try {
      const response = await fetch("/api/activity", { signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const { calendar, deployment } = await response.json();
      if (calendar) renderCalendar(calendar, false);
      if (deployment) renderDeployment(deployment, false);
    } catch {
      // Keep the dated snapshot on static hosts and during GitHub outages.
    }
  });
  observer.observe(panel);
})();

(() => {
  const entries = [
    { starts: 20261201, path: "/devotionals/advent-2026/" },
    { starts: 20261225, path: "/devotionals/christmas-2026/" },
    { starts: 20261226, path: "/devotionals/incarnation-2026/" },
  ];

  function update() {
    const now = new Date();
    const today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    const current = entries.findLast((entry) => entry.starts <= today) ?? entries[0];

    if (document.currentScript?.hasAttribute("data-devotional-redirect")) {
      window.location.replace(current.path);
      return;
    }

    const notice = document.querySelector("[data-devotional-end]");
    if (!notice) return;
    notice.hidden = today <= Number(notice.dataset.devotionalEnd);
    notice.querySelector("a").hidden = window.location.pathname === current.path;
  }

  update();
  if (!document.currentScript?.hasAttribute("data-devotional-redirect")) {
    window.addEventListener("focus", update);
    window.setInterval(update, 30_000);
  }
})();

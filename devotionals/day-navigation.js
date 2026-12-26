// Treat calendar dates as day numbers so daylight saving changes don't shift a reading.
function setupDayNavigation(start, count, render) {
  const startDate = Date.parse(start);
  const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  const dayMs = 86400000;
  const links = document.querySelectorAll('#outline a');
  const previous = document.getElementById('previous-day');
  const next = document.getElementById('next-day');
  let selected = Number(new URLSearchParams(location.search).get('day'));
  let displayed;

  function update() {
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const latest = Math.max(0, Math.min(count, 1 + (today - startDate) / dayMs));
    if (!Number.isInteger(selected) || selected < 1 || selected > latest) selected = 0;
    const day = selected || latest;
    previous.hidden = next.hidden = latest < 2;
    previous.disabled = day <= 1;
    next.disabled = day >= latest;
    links.forEach((link, i) => {
      if (i < latest) {
        link.href = '?day=' + (i + 1) + '#day-navigation';
        link.removeAttribute('aria-disabled');
      } else {
        link.removeAttribute('href');
        link.setAttribute('aria-disabled', 'true');
      }
      if (i + 1 === day) link.setAttribute('aria-current', 'date');
      else link.removeAttribute('aria-current');
    });
    if (day === displayed) return;
    displayed = day;
    document.getElementById('today').textContent = day
      ? dateFormat.format(startDate + (day - 1) * dayMs)
      : 'Begins ' + dateFormat.format(startDate);
    document.getElementById('progress').textContent = day ? '– Day ' + day + ' of ' + count : '';
    render(day);
  }

  function step(delta) {
    selected = displayed + delta;
    history.replaceState(null, '', '?day=' + selected);
    update();
  }

  previous.onclick = () => step(-1);
  next.onclick = () => step(1);
  update();
  window.addEventListener('pageshow', update);
  window.addEventListener('focus', update);
  document.addEventListener('visibilitychange', update);
  window.setInterval(update, 30000);
}

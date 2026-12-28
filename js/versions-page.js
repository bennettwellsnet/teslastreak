import { historyMeta, majors, releases, threads } from './versions.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseISO(iso) {
  return Date.parse(`${iso}T00:00:00Z`);
}

function daysBetween(earlier, later) {
  return Math.round((parseISO(later) - parseISO(earlier)) / 86400000);
}

function hardwareLabel(hardware) {
  if (hardware === 'hw3') return 'HW3';
  if (hardware === 'hw4') return 'HW4';
  return 'HW3 + HW4';
}

function hardwareClass(hardware) {
  if (hardware === 'hw3') return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
  if (hardware === 'hw4') return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
  return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
}

function matches(hardware, filter) {
  if (filter === 'all') return true;
  if (filter === 'hw3') return hardware === 'hw3' || hardware === 'both';
  if (filter === 'hw4') return hardware === 'hw4' || hardware === 'both';
  return true;
}

function visibleMajors(filter) {
  return majors.filter((major) => matches(major.hardware, filter));
}

function stackWord(kind) {
  return kind === 'network' ? 'network' : 'hand-written rules';
}

function stackClass(kind) {
  if (kind === 'network') return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
  return 'bg-zinc-800 text-zinc-300 border-white/10';
}

function stackPills(release) {
  if (!release.city || !release.highway) return '';
  const pill = (label, kind) =>
    `<span class="text-[10px] tracking-wider px-1.5 py-0.5 rounded border ${stackClass(kind)}">${escapeHtml(label)}: ${escapeHtml(stackWord(kind))}</span>`;
  return `${pill('City', release.city)}${pill('Highway', release.highway)}`;
}

function jumpRows(filter) {
  const shown = visibleMajors(filter);
  return shown.map((major, index) => {
    const prev = index === 0 ? null : shown[index - 1];
    let headline = major.headline;
    if (filter === 'hw3' && major.id === 'v14') {
      headline += ' HW3 skipped v13. The October 2025 wave was HW4. HW3 got v14 Lite on June 29, 2026.';
    }
    return {
      from: prev ? prev.version : 'Highway Autopilot + city beta',
      to: major.version,
      date: major.firstLabel,
      gap: prev ? `${daysBetween(prev.firstSeen, major.firstSeen)} days` : '—',
      headline,
    };
  });
}

function renderSummary() {
  const el = document.getElementById('version-summary');
  if (!el) return;
  const gaps = majors.slice(1).map((major, index) => ({
    from: majors[index].version,
    to: major.version,
    days: daysBetween(majors[index].firstSeen, major.firstSeen),
  }));
  const longest = gaps.reduce((best, gap) => (gap.days > best.days ? gap : best), gaps[0]);
  const span = daysBetween(majors[0].firstSeen, '2026-12-25');
  const cards = [
    { label: 'Major versions', value: String(majors.length), detail: 'v11 through v15. Point releases sit inside each one.' },
    { label: 'First v11 wave', value: 'Nov 2022', detail: 'Single stack to early access on November 11, 2022.' },
    { label: 'Latest wave', value: 'v15.2', detail: 'December 25, 2026. HW4 early access. HW3 is still on v14.3 Lite.' },
    { label: 'Longest gap', value: `${longest.days} days`, detail: `${longest.from} to ${longest.to}. Measured between first customer waves.` },
    { label: 'Span', value: `${span.toLocaleString()} days`, detail: 'November 11, 2022 through the v15.2 wave on December 25, 2026.' },
  ];
  el.innerHTML = cards
    .map(
      (card) => `
      <article class="bg-zinc-900 border border-white/10 rounded-3xl p-5">
        <div class="text-[10px] uppercase tracking-wider text-zinc-500">${escapeHtml(card.label)}</div>
        <div class="text-2xl sm:text-3xl font-semibold metric mt-1 text-zinc-100">${escapeHtml(card.value)}</div>
        <p class="text-[11px] text-zinc-400 mt-2">${escapeHtml(card.detail)}</p>
      </article>`,
    )
    .join('');
}

function renderScale(filter = 'all') {
  const el = document.getElementById('version-scale');
  if (!el) return;
  const shown = visibleMajors(filter);
  const start = parseISO(majors[0].firstSeen);
  const end = parseISO('2026-12-25');
  const span = Math.max(end - start, 1);
  const nodes = shown
    .map((major) => {
      const pct = ((parseISO(major.firstSeen) - start) / span) * 100;
      return `
        <div class="absolute top-0 -translate-x-1/2" style="left:${pct}%">
          <div class="w-2.5 h-2.5 rounded-full bg-red-500 ring-4 ring-zinc-950"></div>
          <div class="mt-2 text-[10px] font-semibold text-zinc-200 whitespace-nowrap">${escapeHtml(major.version)}</div>
        </div>`;
    })
    .join('');
  const gaps = shown
    .slice(1)
    .map((major, index) => {
      const days = daysBetween(shown[index].firstSeen, major.firstSeen);
      return `<span>${escapeHtml(shown[index].version)} → ${escapeHtml(major.version)} · ${days} days</span>`;
    })
    .join('');
  el.innerHTML = `
    <div class="relative h-14 mx-3">
      <div class="absolute left-0 right-0 top-1 h-px bg-white/20"></div>
      ${nodes}
    </div>
    <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-500">${gaps}</div>
  `;
}

function renderJumpTable(filter = 'all') {
  const el = document.getElementById('version-jumps');
  if (!el) return;
  const rows = jumpRows(filter);
  const cards = rows
    .map(
      (row) => `
      <article class="border border-white/10 rounded-2xl p-4">
        <div class="text-[10px] uppercase tracking-wider text-zinc-500">${escapeHtml(row.from)} → ${escapeHtml(row.to)}</div>
        <div class="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
          <span class="font-semibold text-zinc-100">${escapeHtml(row.date)}</span>
          <span class="text-zinc-400">${escapeHtml(row.gap)}</span>
        </div>
        <p class="mt-2 text-sm text-zinc-300 leading-relaxed">${escapeHtml(row.headline)}</p>
      </article>`,
    )
    .join('');
  const tableRows = rows
    .map(
      (row) => `
      <tr class="border-t border-white/5 align-top">
        <td class="py-3 pr-3 font-semibold text-zinc-100">${escapeHtml(row.from)} → ${escapeHtml(row.to)}</td>
        <td class="py-3 pr-3 text-zinc-400">${escapeHtml(row.date)}</td>
        <td class="py-3 pr-3 text-zinc-400">${escapeHtml(row.gap)}</td>
        <td class="py-3 text-zinc-300">${escapeHtml(row.headline)}</td>
      </tr>`,
    )
    .join('');
  el.innerHTML = `
    <div class="sm:hidden space-y-3">${cards}</div>
    <div class="hidden sm:block">
      <table class="w-full text-sm text-left">
        <thead class="text-[10px] uppercase tracking-wider text-zinc-500">
          <tr>
            <th class="pb-2 pr-3 font-medium">Jump</th>
            <th class="pb-2 pr-3 font-medium">First wave</th>
            <th class="pb-2 pr-3 font-medium">Gap</th>
            <th class="pb-2 font-medium">What changed</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>`;
}

function renderThreads() {
  const el = document.getElementById('version-threads');
  if (!el) return;
  el.innerHTML = threads
    .map(
      (thread) => `
      <article class="bg-zinc-900 border border-white/10 rounded-3xl p-5">
        <h3 class="font-semibold">${escapeHtml(thread.title)}</h3>
        <ol class="mt-3 space-y-2">
          ${thread.steps
            .map(
              (step) => `
              <li class="flex gap-3 text-sm">
                <span class="shrink-0 w-16 text-[11px] font-mono text-red-300 pt-0.5">${escapeHtml(step.when)}</span>
                <span class="text-zinc-300">${escapeHtml(step.text)}</span>
              </li>`,
            )
            .join('')}
        </ol>
      </article>`,
    )
    .join('');
}

function renderTimeline(filter) {
  const el = document.getElementById('version-timeline');
  const empty = document.getElementById('version-empty');
  if (!el) return;
  const html = majors
    .map((major) => {
      const items = releases.filter((release) => release.major === major.id && matches(release.hardware, filter));
      if (!items.length) return '';
      const cards = items
        .map((release) => {
          const featureList = release.features.length
            ? `<ul class="mt-2 space-y-1 text-sm text-zinc-300 list-disc list-inside">${release.features
                .map((feature) => `<li>${escapeHtml(feature)}</li>`)
                .join('')}</ul>`
            : '';
          const note = release.note ? `<p class="mt-2 text-xs text-zinc-500">${escapeHtml(release.note)}</p>` : '';
          const build = release.build ? `<span class="text-zinc-500"> · ${escapeHtml(release.build)}</span>` : '';
          const claim = release.claim
            ? '<span class="text-[10px] uppercase tracking-wider text-amber-300 border border-amber-500/30 rounded px-1.5 py-0.5">Tesla claim</span>'
            : '';
          return `
            <article class="bg-zinc-900 border border-white/10 rounded-3xl p-5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${hardwareClass(release.hardware)}">${escapeHtml(hardwareLabel(release.hardware))}</span>
                ${stackPills(release)}
                ${claim}
                <span class="text-[11px] text-zinc-500">${escapeHtml(release.dateLabel)}</span>
              </div>
              <h4 class="mt-2 text-lg font-semibold">${escapeHtml(release.version)} <span class="text-zinc-400 font-normal">${escapeHtml(release.title)}</span></h4>
              <p class="text-[11px] text-zinc-500 mt-1">${escapeHtml(release.who)}${build}</p>
              ${featureList}
              ${note}
            </article>`;
        })
        .join('');
      const between = major.between.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
      return `
        <section id="${escapeHtml(major.id)}" class="scroll-mt-24">
          <div class="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <div class="text-[10px] uppercase tracking-wider text-red-400">${escapeHtml(major.firstLabel)}</div>
              <h3 class="text-2xl font-semibold">${escapeHtml(major.version)} · ${escapeHtml(major.name)}</h3>
            </div>
            <span class="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded border ${hardwareClass(major.hardware)}">${escapeHtml(hardwareLabel(major.hardware))}</span>
          </div>
          <div class="bg-black/40 border border-white/5 rounded-2xl p-4 mb-4">
            <div class="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">New since the previous major version</div>
            <ul class="text-sm text-zinc-300 space-y-1 list-disc list-inside">${between}</ul>
          </div>
          <div class="grid lg:grid-cols-2 gap-3">${cards}</div>
        </section>`;
    })
    .join('');
  el.innerHTML = html;
  if (empty) empty.classList.toggle('hidden', Boolean(html));
}

function setFilter(filter) {
  document.querySelectorAll('[data-hw-filter]').forEach((button) => {
    const on = button.getAttribute('data-hw-filter') === filter;
    button.classList.toggle('bg-white', on);
    button.classList.toggle('text-zinc-950', on);
    button.classList.toggle('border-white', on);
    button.classList.toggle('text-zinc-300', !on);
  });
  renderTimeline(filter);
  renderJumpTable(filter);
  renderScale(filter);
  const url = new URL(location.href);
  if (filter === 'all') url.searchParams.delete('hw');
  else url.searchParams.set('hw', filter);
  history.replaceState(null, '', url);
}

function init() {
  const asOf = document.querySelectorAll('[data-history-as-of]');
  asOf.forEach((node) => {
    node.textContent = historyMeta.asOfLabel;
  });
  renderSummary();
  renderThreads();
  const initial = new URL(location.href).searchParams.get('hw');
  const filter = initial === 'hw3' || initial === 'hw4' ? initial : 'all';
  setFilter(filter);
  document.querySelectorAll('[data-hw-filter]').forEach((button) => {
    button.addEventListener('click', () => setFilter(button.getAttribute('data-hw-filter')));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

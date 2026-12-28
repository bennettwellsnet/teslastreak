import { initSimulator } from './simulator.js';
import { initFeed } from './feed.js';
import { initChecklist } from './checklist.js';
import {
  snapshotMeta,
  companyStats,
  communityStats,
  v15Claim,
  v15Features,
  getRandomTip,
} from './stats.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStatCard(stat, accentClass) {
  const sourceLink = stat.sourceUrl
    ? `<a href="${escapeHtml(stat.sourceUrl)}" class="underline hover:text-zinc-200" target="_blank" rel="noopener noreferrer">${escapeHtml(stat.source)}</a>`
    : escapeHtml(stat.source);

  return `
    <article class="bg-zinc-900 border border-white/10 rounded-3xl p-5 flex flex-col">
      <div class="text-[10px] uppercase tracking-wider text-zinc-500">${escapeHtml(stat.label)}</div>
      <div class="text-2xl sm:text-3xl font-semibold metric mt-1 ${accentClass}">${escapeHtml(stat.value)}</div>
      <p class="text-[11px] text-zinc-400 mt-2 flex-1">${escapeHtml(stat.detail)}</p>
      <div class="mt-3 pt-3 border-t border-white/5 text-[10px] text-zinc-500 space-y-1">
        <div><span class="text-zinc-600">Source</span> · ${sourceLink}</div>
        <div><span class="text-zinc-600">As of</span> · ${escapeHtml(stat.asOf)}</div>
        ${
          stat.caveat
            ? `<details class="mt-1"><summary class="cursor-pointer text-zinc-400 hover:text-zinc-200">Caveat</summary><p class="mt-1 text-zinc-500 leading-relaxed">${escapeHtml(stat.caveat)}</p></details>`
            : ''
        }
      </div>
    </article>
  `;
}

function initSnapshotBanner() {
  const el = document.getElementById('snapshot-banner');
  if (!el) return;
  el.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-start gap-3">
      <div class="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
        ${escapeHtml(snapshotMeta.kind)}
      </div>
      <div class="min-w-0 flex-1">
        <div class="text-sm text-zinc-200 font-medium">Data snapshot · ${escapeHtml(snapshotMeta.asOfLabel)}</div>
        <p class="text-xs text-zinc-400 mt-1 leading-relaxed">${escapeHtml(snapshotMeta.honesty)}</p>
        <details class="mt-2 text-xs text-zinc-400">
          <summary class="cursor-pointer text-zinc-300 hover:text-white">${escapeHtml(snapshotMeta.caveatsTitle)}</summary>
          <ul class="mt-2 list-disc list-inside space-y-1 text-zinc-500">
            ${snapshotMeta.caveats.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </details>
      </div>
    </div>
  `;
}

function initStats() {
  const companyEl = document.getElementById('company-stats');
  const communityEl = document.getElementById('community-stats');
  if (companyEl) {
    companyEl.innerHTML = companyStats.map((stat) => renderStatCard(stat, 'text-sky-400')).join('');
  }
  if (communityEl) {
    communityEl.innerHTML = communityStats.map((stat) => renderStatCard(stat, 'text-emerald-400')).join('');
  }
  document.querySelectorAll('[data-snapshot-as-of]').forEach((node) => {
    node.textContent = snapshotMeta.asOfLabel;
  });
}

function initV15() {
  const claimEl = document.getElementById('v15-claim');
  const featuresEl = document.getElementById('v15-features');
  if (claimEl) {
    claimEl.innerHTML = `
      <article class="bg-zinc-900 border border-sky-500/25 rounded-3xl p-5">
        <div class="text-[10px] uppercase tracking-wider text-sky-300">Tesla claim · not a measured rate</div>
        <div class="text-3xl font-semibold metric text-sky-300 mt-1">${escapeHtml(v15Claim.multiplier)}</div>
        <div class="text-sm text-zinc-200 mt-1">${escapeHtml(v15Claim.multiplierLabel)}</div>
        <p class="text-[11px] text-zinc-400 mt-2 leading-relaxed">${escapeHtml(v15Claim.detail)}</p>
        <p class="text-[11px] text-zinc-500 mt-2 leading-relaxed">${escapeHtml(v15Claim.fleetNote)}</p>
        <a href="${escapeHtml(v15Claim.sourceUrl)}" class="inline-block mt-3 text-[10px] underline text-zinc-400 hover:text-zinc-200" target="_blank" rel="noopener noreferrer">${escapeHtml(v15Claim.source)}</a>
      </article>
      <article class="bg-zinc-900 border border-white/10 rounded-3xl p-5">
        <div class="text-[10px] uppercase tracking-wider text-zinc-500">Context · v14 crowdsourced</div>
        <div class="text-3xl font-semibold metric text-zinc-100 mt-1">${escapeHtml(v15Claim.contextValue)}</div>
        <div class="text-sm text-zinc-200 mt-1">${escapeHtml(v15Claim.contextLabel)}</div>
        <p class="text-[11px] text-zinc-400 mt-2 leading-relaxed">${escapeHtml(v15Claim.contextDetail)}</p>
        <a href="${escapeHtml(v15Claim.contextUrl)}" class="inline-block mt-3 text-[10px] underline text-zinc-400 hover:text-zinc-200" target="_blank" rel="noopener noreferrer">${escapeHtml(v15Claim.contextSource)}</a>
      </article>
    `;
  }
  if (featuresEl) {
    featuresEl.innerHTML = v15Features
      .map(
        (feature) => `
        <article class="bg-zinc-900 border border-white/10 rounded-3xl p-5">
          <div class="flex items-center justify-between gap-3">
            <div class="text-[10px] uppercase tracking-wider text-emerald-400/90">${escapeHtml(feature.cuts)}</div>
            <div class="text-[10px] font-mono text-zinc-500">${escapeHtml(feature.since)}</div>
          </div>
          <h3 class="text-lg font-semibold mt-1">${escapeHtml(feature.title)}</h3>
          <p class="text-sm text-zinc-300 mt-2 leading-relaxed">${escapeHtml(feature.detail)}</p>
          <p class="text-[11px] text-zinc-500 mt-3 leading-relaxed"><span class="text-zinc-400">Limit.</span> ${escapeHtml(feature.limit)}</p>
        </article>`,
      )
      .join('');
  }
}

function init() {
  initSnapshotBanner();
  initStats();
  initV15();
  initSimulator();
  initFeed();
  initChecklist();

  const heroTip = document.getElementById('hero-tip');
  if (heroTip) {
    heroTip.textContent = `Safety-first: “${getRandomTip()}”`;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

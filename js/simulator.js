/**
 * Safety-first streak simulator with drive scenarios.
 * The FSD v15 checkbox is a small demo discount for features aimed at that
 * scenario. It does not apply Tesla's 25× critical-intervention claim.
 */

export const SCENARIOS = {
  highway: {
    id: 'highway',
    label: 'Highway commute',
    description: 'Mostly freeways and limited-access roads, fewer tight edges.',
    baseRisk: 0.045,
    tipWeight: 0.012,
    v15Cut: 0.01,
    defaultPlanned: 45,
    note: 'Highways are where long streaks build. Hard brakes, cut-ins, and work zones still show up without warning.',
    v15Note:
      'v15 demo cut covers speed profiles, school zones, weather, and speed-camera slowdown. It is a few points, not a 25× fleet claim.',
    tips: {
      chill: { label: 'Use a calmer profile on long highway legs', default: true, weight: 1.2 },
      pass: { label: 'Tap the accelerator to pass instead of waiting', default: true, weight: 0.8 },
      construction: { label: 'Drive any work zone yourself if one appears', default: false, weight: 1.1 },
    },
    v15Tips: {
      cameras: { label: 'Let speed-camera and school-zone slowdowns happen', default: true, weight: 1.2 },
      reality: { label: 'Check Reality View before a lane change you would not make', default: true, weight: 0.8 },
    },
  },
  city: {
    id: 'city',
    label: 'City + parking',
    description: 'Urban streets, unprotected turns, lots, and garages.',
    baseRisk: 0.14,
    tipWeight: 0.02,
    v15Cut: 0.03,
    defaultPlanned: 25,
    note: 'Parking lots and garages are still the streak breakers owners talk about. An early takeover is a win.',
    v15Note:
      'v15 demo cut covers parking history, Tap to Go, learned routing, and hazard detection. Lots can still require a takeover.',
    tips: {
      parking: { label: 'Take over early if the lot or garage looks wrong', default: true, weight: 1.4 },
      chill: { label: 'Calmer profile in dense traffic', default: false, weight: 0.7 },
      nav: { label: 'Fix a bad route before the turn, not during it', default: true, weight: 1 },
    },
    v15Tips: {
      tap: { label: 'Use Tap to Go or parking history instead of a late grab', default: true, weight: 1.5 },
      hazards: { label: 'Let debris, animal, and standing-water detection work when it is clearly working', default: true, weight: 0.8 },
    },
  },
  construction: {
    id: 'construction',
    label: 'Construction / work zone',
    description: 'Temporary lanes, cones, flaggers, and messy navigation.',
    baseRisk: 0.22,
    tipWeight: 0.025,
    v15Cut: 0.012,
    defaultPlanned: 15,
    note: 'Work zones change daily. Driving the cones yourself is often the better call, even if the streak resets.',
    v15Note:
      'v15 detection covers potholes, debris, and standing water on the edges. It does not claim to solve cones, flaggers, or a lane that moved overnight.',
    tips: {
      construction: { label: 'Prefer manual through the cones and flaggers', default: true, weight: 1.8 },
      pass: { label: 'Do not force progress inside the work zone', default: true, weight: 1.2 },
      chill: { label: 'Slow profile if you stay on FSD for a short stretch', default: true, weight: 0.8 },
    },
    v15Tips: {
      edges: { label: 'Let pothole and standing-water detection handle the edges only', default: true, weight: 0.6 },
    },
  },
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isV15(form) {
  return Boolean(form.querySelector('#fsd-v15')?.checked);
}

function getSelectedScenarioId(form) {
  const checked = form.querySelector('input[name="scenario"]:checked');
  return checked?.value && SCENARIOS[checked.value] ? checked.value : 'highway';
}

function activeTips(scenario, v15) {
  return { ...scenario.tips, ...(v15 ? scenario.v15Tips : {}) };
}

function renderTipCheckboxes(container, scenario, v15) {
  if (!container) return;
  const tips = activeTips(scenario, v15);
  container.innerHTML = Object.entries(tips)
    .map(
      ([key, tip]) => `
      <label class="flex items-start gap-2 cursor-pointer">
        <input type="checkbox" data-tip-key="${escapeHtml(key)}" data-tip-weight="${tip.weight}" ${tip.default ? 'checked' : ''} class="mt-1 accent-emerald-500">
        <span>${escapeHtml(tip.label)}</span>
      </label>`,
    )
    .join('');
}

function updateScenarioUI(form, scenario) {
  const desc = document.getElementById('scenario-desc');
  const planned = document.getElementById('planned-miles');
  const tipsEl = document.getElementById('sim-tips');
  if (desc) desc.textContent = scenario.description;
  if (planned && document.activeElement !== planned) {
    planned.value = String(scenario.defaultPlanned);
  }
  renderTipCheckboxes(tipsEl, scenario, isV15(form));

  form.querySelectorAll('[data-scenario-card]').forEach((card) => {
    const on = card.getAttribute('data-scenario-card') === scenario.id;
    card.classList.toggle('ring-2', on);
    card.classList.toggle('ring-emerald-500/60', on);
    card.classList.toggle('border-emerald-500/40', on);
    card.classList.toggle('bg-emerald-500/5', on);
  });
}

export function initSimulator() {
  const form = document.getElementById('streak-sim');
  if (!form) return;

  const resultEl = document.getElementById('sim-result');
  const streakDisplay = document.getElementById('sim-streak');
  const riskDisplay = document.getElementById('sim-risk');
  const tipBox = document.getElementById('sim-tip');
  const noteBox = document.getElementById('sim-scenario-note');
  const assumeBox = document.getElementById('sim-assumptions');

  form.querySelectorAll('input[name="scenario"]').forEach((input) => {
    input.addEventListener('change', () => {
      updateScenarioUI(form, SCENARIOS[getSelectedScenarioId(form)]);
      if (resultEl) resultEl.classList.add('hidden');
    });
  });

  const v15Toggle = form.querySelector('#fsd-v15');
  if (v15Toggle) {
    v15Toggle.addEventListener('change', () => {
      updateScenarioUI(form, SCENARIOS[getSelectedScenarioId(form)]);
      if (resultEl) resultEl.classList.add('hidden');
    });
  }

  updateScenarioUI(form, SCENARIOS.highway);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const scenario = SCENARIOS[getSelectedScenarioId(form)];
    const v15On = isV15(form);
    const currentMiles = parseInt(document.getElementById('current-miles').value, 10) || 0;
    const plannedMiles = parseInt(document.getElementById('planned-miles').value, 10) || 0;

    let tipScore = 0;
    let maxTipScore = 0;
    form.querySelectorAll('#sim-tips input[type="checkbox"]').forEach((box) => {
      const weight = parseFloat(box.dataset.tipWeight) || 1;
      maxTipScore += weight;
      if (box.checked) tipScore += weight;
    });

    const tipRatio = maxTipScore > 0 ? tipScore / maxTipScore : 0;
    const reduction = tipRatio * scenario.tipWeight * 4;
    const v15Cut = v15On ? scenario.v15Cut : 0;
    const projectedRisk = Math.min(0.85, Math.max(0.02, scenario.baseRisk - reduction - v15Cut));
    const milesAdded = Math.round(plannedMiles * (1 - projectedRisk));
    const projectedStreak = currentMiles + milesAdded;
    const riskPercent = Math.round(projectedRisk * 100);

    if (streakDisplay) streakDisplay.textContent = projectedStreak.toLocaleString();
    if (riskDisplay) {
      riskDisplay.textContent = `${riskPercent}%`;
      riskDisplay.classList.toggle('text-amber-400', riskPercent >= 15 && riskPercent < 25);
      riskDisplay.classList.toggle('text-red-400', riskPercent >= 25);
      riskDisplay.classList.toggle('text-zinc-100', riskPercent < 15);
    }
    if (resultEl) resultEl.classList.remove('hidden');

    if (noteBox) {
      const extra = v15On ? ` ${scenario.v15Note}` : '';
      noteBox.innerHTML = `<strong class="text-zinc-200">${escapeHtml(scenario.label)}:</strong> ${escapeHtml(scenario.note + extra)}`;
    }
    if (assumeBox) {
      const floored = scenario.baseRisk - reduction - v15Cut < 0.02;
      const cutPoints = Math.round(scenario.v15Cut * 100);
      const v15Line = v15On
        ? ` FSD v15 demo cut is ${cutPoints} point${cutPoints === 1 ? '' : 's'} on this scenario, before the 2% floor. That cut is not Tesla's 25× claim.`
        : ' FSD v15 assist is off, so no version discount is applied.';
      const floorLine = floored
        ? ' Result sits on the 2% demo floor, so a further version cut does not lower it.'
        : '';
      assumeBox.textContent = `Assumptions (demo only): base risk ${Math.round(scenario.baseRisk * 100)}% for this scenario; habits and the version toggle brought it to ${riskPercent}%. Projected +${milesAdded.toLocaleString()} mi this drive.${v15Line}${floorLine} Not real FSD telemetry.`;
    }
    if (tipBox) {
      tipBox.textContent =
        riskPercent >= 20
          ? 'High-friction drive. An early takeover beats protecting the number.'
          : 'Lower-friction drive. Still supervise every mile. The streak is a metric.';
    }
  });

  const resetBtn = document.getElementById('sim-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (resultEl) resultEl.classList.add('hidden');
      form.reset();
      const highway = form.querySelector('input[name="scenario"][value="highway"]');
      if (highway) highway.checked = true;
      if (v15Toggle) v15Toggle.checked = true;
      updateScenarioUI(form, SCENARIOS.highway);
      document.getElementById('current-miles').value = '1200';
    });
  }
}

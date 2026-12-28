function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const STORAGE_KEY = 'teslastreak_checklist_v15';

const tips = [
  {
    id: 'safety-first',
    label: 'Safety over the streak. The 25× claim is not a reason to hesitate',
    checked: false,
  },
  {
    id: 'tap-to-go',
    label: 'In lots, use Tap to Go or parking history. Take over if the spot is wrong',
    checked: true,
  },
  {
    id: 'slowdowns',
    label: 'Let school-zone and speed-camera slowdowns happen',
    checked: false,
  },
  {
    id: 'construction',
    label: 'Work zones, cones, and flaggers are still a manual drive',
    checked: true,
  },
  {
    id: 'rack',
    label: 'Bike Rack Mode only while a hitch rack is fitted',
    checked: false,
  },
  {
    id: 'reality',
    label: 'If Reality View’s plan disagrees with the road, intervene',
    checked: false,
  },
  {
    id: 'report',
    label: 'Send the in-car intervention feedback so the miss becomes data',
    checked: true,
  },
];

export function initChecklist() {
  const container = document.getElementById('streak-checklist');
  const progressBar = document.getElementById('checklist-progress');
  const label = document.getElementById('checklist-label');
  if (!container) return;

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  tips.forEach((tip) => {
    const match = saved.find((item) => item.id === tip.id);
    if (match) tip.checked = match.checked;
  });

  function render() {
    container.innerHTML = '';
    tips.forEach((tip, index) => {
      const row = document.createElement('label');
      row.className = 'flex items-start gap-3 p-3 bg-zinc-900 rounded-xl cursor-pointer hover:bg-zinc-800 transition';
      row.innerHTML = `<input type="checkbox" class="mt-1 accent-red-500" ${tip.checked ? 'checked' : ''}><span class="text-sm">${escapeHtml(tip.label)}</span>`;
      const input = row.querySelector('input');
      input.addEventListener('change', () => {
        tips[index].checked = input.checked;
        save();
        updateProgress();
      });
      container.appendChild(row);
    });
    updateProgress();
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tips));
  }

  function updateProgress() {
    const done = tips.filter((tip) => tip.checked).length;
    const pct = Math.round((done / tips.length) * 100);
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (label) label.textContent = `${done}/${tips.length} tips followed (${pct}%)`;
  }

  render();
}

/* ═══════════════════════════════════════════════════════════════════════
   DoneDesk — Client-side JavaScript
   Toast notifications, delete modals, character counters, sidebar toggle
   ═══════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initToasts();
  initDeleteModals();
  initCharCounters();
  initSidebar();
  initSearchDebounce();
});

/* ─── Toast Notifications ──────────────────────────────────────────── */
function initToasts() {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toasts = container.querySelectorAll('.toast');
  toasts.forEach((toast) => {
    // Auto-dismiss after 4 seconds
    const timer = setTimeout(() => dismissToast(toast), 4000);

    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        clearTimeout(timer);
        dismissToast(toast);
      });
    }
  });
}

function dismissToast(toast) {
  toast.classList.add('fade-out');
  toast.addEventListener('animationend', () => toast.remove());
}

/* Programmatic toast for AJAX operations */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icon = type === 'success' ? '✓' : '✕';
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${icon}</span>
    <span>${message}</span>
    <button class="toast-close" aria-label="Close">&times;</button>
  `;

  container.appendChild(toast);

  const timer = setTimeout(() => dismissToast(toast), 4000);
  toast.querySelector('.toast-close').addEventListener('click', () => {
    clearTimeout(timer);
    dismissToast(toast);
  });
}

/* ─── Delete Confirmation Modal ────────────────────────────────────── */
function initDeleteModals() {
  const overlay = document.getElementById('delete-modal');
  if (!overlay) return;

  const deleteForm = document.getElementById('delete-form');
  const taskTitle = document.getElementById('delete-task-title');
  const cancelBtn = document.getElementById('delete-cancel');

  // Delegate click on all delete triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-delete-id]');
    if (!trigger) return;

    e.preventDefault();
    const id = trigger.dataset.deleteId;
    const title = trigger.dataset.deleteTitle || 'this task';

    deleteForm.action = `/tasks/${id}?_method=DELETE`;
    taskTitle.textContent = title;
    overlay.classList.add('active');
  });

  // Cancel
  cancelBtn?.addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      overlay.classList.remove('active');
    }
  });
}

/* ─── Character Counters ───────────────────────────────────────────── */
function initCharCounters() {
  const fields = document.querySelectorAll('[data-char-limit]');
  fields.forEach((field) => {
    const limit = parseInt(field.dataset.charLimit, 10);
    const counter = document.getElementById(`${field.id}-count`);
    if (!counter) return;

    const update = () => {
      const len = field.value.length;
      counter.textContent = `${len} / ${limit}`;
      counter.className = 'char-count';
      if (len > limit * 0.9) counter.classList.add('danger');
      else if (len > limit * 0.75) counter.classList.add('warning');
    };

    field.addEventListener('input', update);
    update(); // init
  });
}

/* ─── Sidebar Toggle (Mobile) ──────────────────────────────────────── */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const openBtn = document.getElementById('sidebar-open');
  const closeBtn = document.getElementById('sidebar-close');

  if (!sidebar) return;

  const toggle = (open) => {
    sidebar.classList.toggle('open', open);
    overlay?.classList.toggle('open', open);
  };

  openBtn?.addEventListener('click', () => toggle(true));
  closeBtn?.addEventListener('click', () => toggle(false));
  overlay?.addEventListener('click', () => toggle(false));
}

/* ─── Search Debounce ──────────────────────────────────────────────── */
function initSearchDebounce() {
  const form = document.getElementById('filter-form');
  const searchInput = document.getElementById('search-input');
  if (!form || !searchInput) return;

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      form.submit();
    }, 500);
  });
}

/* ─── Filter form auto-submit on change ────────────────────────────── */
document.querySelectorAll('.auto-submit').forEach((el) => {
  el.addEventListener('change', () => {
    const form = el.closest('form');
    if (form) form.submit();
  });
});

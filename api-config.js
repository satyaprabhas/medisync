/**
 * MediSync Universal API Configuration
 * Connects your Render Static Site frontend to your Render Web Service backend.
 */

// If you have deployed your backend Web Service on Render, put your URL here:
// e.g.: const CARENEST_DEFAULT_BACKEND = 'https://medisync-back.onrender.com';
const CARENEST_DEFAULT_BACKEND = 'https://medisync-back.onrender.com';

function getMediSyncUser() {
  try {
    const raw = localStorage.getItem('carenest_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function getMediSyncUserEmail() {
  const u = getMediSyncUser();
  return u && u.email ? String(u.email).trim().toLowerCase() : '';
}

function isDemoMediSyncUser() {
  const email = getMediSyncUserEmail();
  return (
    email === 'demo@medisync.com' ||
    email === 'santhosh@medisync.org' ||
    email === 'demo@carenest.com' ||
    email === 'santhosh@carenest.org'
  );
}

const MEDISYNC_USER_SCOPED_KEYS = [
  'carenest_reminders',
  'carenest_reminders_owner',
  'carenest_triggered_alarms',
  'carenest_snoozed_alarms',
  'carenest_vault_docs',
  'carenest_vault_docs_owner',
  'carenest_diet_history',
  'carenest_active_case_key',
  'carenest_custom_case_data',
  'carenest_discharge_confirmed_plan',
  'carenest_discharge_reminder_ids',
  'carenest_discharge_data',
  'carenest_active_tab',
  'carenest_recent_med_searches'
];

const MEDISYNC_USER_SCOPED_PREFIXES = [
  'carenest_meds_taken_',
  'carenest_tests_checked_'
];

function isMediSyncUserScopedKey(key) {
  if (!key) return false;
  if (MEDISYNC_USER_SCOPED_KEYS.includes(key)) return true;
  return MEDISYNC_USER_SCOPED_PREFIXES.some(p => key.startsWith(p));
}

function saveMediSyncUserSnapshot(email) {
  if (!email) return;
  const cleanEmail = String(email).trim().toLowerCase();
  if (!cleanEmail) return;
  try {
    const snapshot = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (isMediSyncUserScopedKey(k)) {
        snapshot[k] = localStorage.getItem(k);
      }
    }
    localStorage.setItem('medisync_user_state::' + cleanEmail, JSON.stringify(snapshot));
  } catch (e) {}
}

function clearActiveMediSyncUserData() {
  try {
    const toRemove = ['userName', 'user_name', 'currentUser'];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (isMediSyncUserScopedKey(k)) {
        toRemove.push(k);
      }
    }
    toRemove.forEach(k => localStorage.removeItem(k));
  } catch (e) {}
}

function restoreMediSyncUserSnapshot(email) {
  if (!email) return;
  const cleanEmail = String(email).trim().toLowerCase();
  if (!cleanEmail) return;
  try {
    const raw = localStorage.getItem('medisync_user_state::' + cleanEmail);
    if (!raw) return;
    const snapshot = JSON.parse(raw);
    if (snapshot && typeof snapshot === 'object') {
      Object.keys(snapshot).forEach(k => {
        if (isMediSyncUserScopedKey(k) && snapshot[k] !== null && snapshot[k] !== undefined) {
          localStorage.setItem(k, snapshot[k]);
        }
      });
    }
  } catch (e) {}
}

function switchMediSyncUserSession(nextUser) {
  const prevEmail = getMediSyncUserEmail();
  const nextEmail = nextUser && nextUser.email ? String(nextUser.email).trim().toLowerCase() : '';
  if (prevEmail) {
    saveMediSyncUserSnapshot(prevEmail);
  }
  clearActiveMediSyncUserData();
  if (nextUser) {
    localStorage.setItem('carenest_user', JSON.stringify(nextUser));
    localStorage.setItem('carenest_logged_in', 'true');
    localStorage.setItem('carenest_user_name', nextUser.name || nextUser.email || 'User');
  }
  if (nextEmail) {
    restoreMediSyncUserSnapshot(nextEmail);
  }
}

function logoutMediSyncUserSession() {
  const curEmail = getMediSyncUserEmail();
  if (curEmail) {
    saveMediSyncUserSnapshot(curEmail);
  }
  clearActiveMediSyncUserData();
  localStorage.removeItem('carenest_logged_in');
  localStorage.removeItem('carenest_user_name');
  localStorage.removeItem('carenest_user');
  localStorage.removeItem('carenest_auth');
}

function getCareNestApiUrl(endpoint) {
  let cleanEndpoint = endpoint.startsWith('/') ? endpoint : '/' + endpoint;

  // Scope user-specific endpoints to the currently logged-in user
  const needsUserScope =
    cleanEndpoint.startsWith('/api/documents') ||
    cleanEndpoint.startsWith('/api/reminders') ||
    cleanEndpoint.startsWith('/api/diet/');
  if (needsUserScope && !cleanEndpoint.includes('userEmail=')) {
    const email = getMediSyncUserEmail();
    if (email) {
      cleanEndpoint += (cleanEndpoint.includes('?') ? '&' : '?') + 'userEmail=' + encodeURIComponent(email);
    }
  }

  // 1. Check if user configured a backend URL in localStorage
  const savedUrl = localStorage.getItem('carenest_backend_url');
  if (savedUrl && savedUrl.trim()) {
    return savedUrl.trim().replace(/\/+$/, '') + cleanEndpoint;
  }

  // 2. If running on localhost / 127.0.0.1, use the local same-origin backend directly
  const isLocalHost =
    typeof window !== 'undefined' &&
    window.location &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  if (isLocalHost) {
    return cleanEndpoint;
  }

  // 3. Check if default backend URL is set above (for Render Static Site / external hosting)
  if (CARENEST_DEFAULT_BACKEND && CARENEST_DEFAULT_BACKEND.trim()) {
    return CARENEST_DEFAULT_BACKEND.trim().replace(/\/+$/, '') + cleanEndpoint;
  }

  // 4. Fallback relative endpoint
  return cleanEndpoint;
}

function setCareNestBackendUrl(url) {
  if (!url || !url.trim()) {
    localStorage.removeItem('carenest_backend_url');
  } else {
    let clean = url.trim().replace(/\/+$/, '');
    if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
      clean = 'https://' + clean;
    }
    localStorage.setItem('carenest_backend_url', clean);
  }
}

function promptCareNestBackendUrl() {
  const current = localStorage.getItem('carenest_backend_url') || CARENEST_DEFAULT_BACKEND || '';
  const newUrl = prompt(
    "Enter your Render Backend Web Service Link:\n(e.g. https://medisync-backend.onrender.com)",
    current
  );
  if (newUrl !== null) {
    setCareNestBackendUrl(newUrl);
    alert("✅ Backend link updated to: " + (localStorage.getItem('carenest_backend_url') || "Same Origin (Default)"));
    window.location.reload();
  }
}

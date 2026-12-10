/**
 * MediSync Server-Side Telegram Medicine Reminder Service & Listener
 * Runs autonomously in the backend without modifying any frontend files.
 */

const fs = require('fs');
const path = require('path');

const ENV_FILE = path.join(__dirname, '.env');
const STORE_FILE = path.join(__dirname, 'data', 'telegram_store.json');

function loadEnv() {
  if (!fs.existsSync(ENV_FILE)) return;
  try {
    const lines = fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  } catch (err) {
    console.warn('[MediSync Telegram] Warning reading .env:', err.message);
  }
}

loadEnv();

const DEFAULT_SUBSCRIBERS = [
  {
    chatId: '9053992103',
    name: 'Prabhas',
    username: null,
    joinedAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  }
];

function loadStore() {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
      return {
        subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [...DEFAULT_SUBSCRIBERS],
        sentHistory: parsed.sentHistory && typeof parsed.sentHistory === 'object' ? parsed.sentHistory : {},
        deliveryLogs: Array.isArray(parsed.deliveryLogs) ? parsed.deliveryLogs : []
      };
    }
  } catch (err) {
    console.warn('[MediSync Telegram] Error reading telegram store:', err.message);
  }
  const initial = {
    subscribers: [...DEFAULT_SUBSCRIBERS],
    sentHistory: {},
    deliveryLogs: []
  };
  saveStore(initial);
  return initial;
}

function saveStore(data) {
  try {
    const dir = path.dirname(STORE_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('[MediSync Telegram] Error saving telegram store:', err.message);
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseTimeTo24Hour(timeStr) {
  if (!timeStr) return null;
  const s = String(timeStr).trim();

  // Match 12-hour format e.g. "07:30 AM", "8:30 pm"
  const m12 = s.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (m12) {
    let h = parseInt(m12[1], 10);
    const min = m12[2];
    const period = m12[3].toUpperCase();
    if (period === 'PM' && h < 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;
    return `${String(h).padStart(2, '0')}:${min}`;
  }

  // Match 24-hour format e.g. "07:30", "20:30"
  const m24 = s.match(/^(\d{1,2}):(\d{2})$/);
  if (m24) {
    const h = parseInt(m24[1], 10);
    const min = parseInt(m24[2], 10);
    if (h >= 0 && h <= 23 && min >= 0 && min <= 59) {
      return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    }
  }

  return null;
}

function getLocalDateAndTime() {
  const now = new Date();
  const tz = process.env.APP_TIMEZONE || 'Asia/Kolkata';
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const map = {};
    parts.forEach(p => { map[p.type] = p.value; });
    const hh = map.hour === '24' ? '00' : map.hour;
    return {
      dateStr: `${map.year}-${map.month}-${map.day}`,
      time24: `${hh}:${map.minute}`
    };
  } catch (_) {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return {
      dateStr: `${y}-${m}-${d}`,
      time24: `${hh}:${mm}`
    };
  }
}

function registerSubscriber(chatId, user = {}) {
  const store = loadStore();
  const existingIdx = store.subscribers.findIndex(s => String(s.chatId) === String(chatId));
  const sub = {
    chatId: String(chatId),
    name: [user.first_name, user.last_name].filter(Boolean).join(' ') || 'MediSync Patient',
    username: user.username ? `@${user.username}` : null,
    joinedAt: existingIdx !== -1 ? store.subscribers[existingIdx].joinedAt : new Date().toISOString(),
    lastActive: new Date().toISOString()
  };

  if (existingIdx !== -1) {
    store.subscribers[existingIdx] = sub;
  } else {
    store.subscribers.push(sub);
    console.log(`[MediSync Telegram] New subscriber registered: ${sub.name} (Chat ID: ${chatId})`);
  }

  saveStore(store);
  return sub;
}

async function sendTelegramMessage(chatId, text) {
  loadEnv();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token || !chatId) {
    throw new Error('Telegram bot token or chat ID missing.');
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML'
    })
  });

  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.description || `Telegram HTTP ${res.status}`);
  }
  return data.result;
}

async function broadcastTelegramMessage(text, meta = {}) {
  loadEnv();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return { success: false, error: 'TELEGRAM_BOT_TOKEN not configured' };
  }

  const store = loadStore();
  const chatIds = new Set();
  if (process.env.TELEGRAM_CHAT_ID) chatIds.add(String(process.env.TELEGRAM_CHAT_ID));
  for (const sub of store.subscribers) {
    if (sub && sub.chatId) chatIds.add(String(sub.chatId));
  }

  const targets = Array.from(chatIds);
  if (targets.length === 0) {
    return { success: false, error: 'No Telegram subscribers connected' };
  }

  const results = await Promise.allSettled(
    targets.map(async (chatId) => {
      const res = await sendTelegramMessage(chatId, text);
      return { chatId, messageId: res.message_id };
    })
  );

  const delivered = [];
  const failed = [];
  results.forEach((r, idx) => {
    if (r.status === 'fulfilled') {
      delivered.push(r.value);
    } else {
      failed.push({ chatId: targets[idx], error: r.reason?.message || 'Unknown error' });
    }
  });

  const logEntry = {
    id: `tg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    medName: meta.medName || 'Test Alert',
    dose: meta.dose || '',
    scheduledTime: meta.time || 'Immediate',
    sentAt: new Date().toISOString(),
    deliveredCount: delivered.length,
    failedCount: failed.length,
    status: delivered.length > 0 ? 'DELIVERED' : 'FAILED'
  };

  store.deliveryLogs.unshift(logEntry);
  if (store.deliveryLogs.length > 100) {
    store.deliveryLogs = store.deliveryLogs.slice(0, 100);
  }
  saveStore(store);

  return {
    success: delivered.length > 0,
    delivered,
    failed,
    log: logEntry
  };
}

let lastUpdateId = 0;
let isPolling = false;
let pollTimer = null;
let schedulerTimer = null;
let getRemindersRef = async () => [];

async function pollTelegramUpdates() {
  loadEnv();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return;

  try {
    const url = `https://api.telegram.org/bot${token}/getUpdates?offset=${lastUpdateId + 1}&timeout=5`;
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    if (!data.ok || !Array.isArray(data.result)) return;

    for (const update of data.result) {
      if (update.update_id >= lastUpdateId) {
        lastUpdateId = update.update_id;
      }

      const msg = update.message;
      if (!msg || !msg.chat) continue;

      const chatId = msg.chat.id;
      const text = (msg.text || '').trim();
      const user = msg.from || {};
      const userName = escapeHtml([user.first_name, user.last_name].filter(Boolean).join(' ') || 'Patient');

      registerSubscriber(chatId, user);

      if (text.startsWith('/start') || text.toLowerCase() === 'hi' || text.toLowerCase() === 'hello') {
        await sendTelegramMessage(
          chatId,
          `👋 <b>Hello ${userName}!</b>\n\n` +
          `✅ <b>MediSync Medicine Reminders Connected!</b>\n\n` +
          `You will automatically receive alerts here whenever a medicine reminder from your MediSync schedule is due.\n\n` +
          `• Type <b>/reminders</b> to view today's scheduled medicines.\n` +
          `• Type <b>/test</b> to send a test medicine alert.\n` +
          `• Type <b>/status</b> to check connection status.`
        );
      } else if (text === '/test') {
        await sendTelegramMessage(
          chatId,
          `💊 <b>MediSync Medicine Reminder (TEST)</b>\n\n` +
          `Hello ${userName}! Your Telegram medicine alerts are working properly.\n` +
          `Status: 🟢 <b>Active & Ready</b>`
        );
      } else if (text === '/status') {
        const meds = await getRemindersRef();
        const pendingCount = meds.filter(m => m.status !== 'taken' && m.status !== 'skipped').length;
        await sendTelegramMessage(
          chatId,
          `ℹ️ <b>MediSync Reminder Status: Connected</b>\n\n` +
          `👤 Patient: <b>${userName}</b>\n` +
          `🆔 Chat ID: <code>${chatId}</code>\n` +
          `💊 Active Medicines: <b>${meds.length}</b> (${pendingCount} pending)\n` +
          `🟢 Server Scheduler: <b>RUNNING</b>`
        );
      } else if (text === '/reminders') {
        const meds = await getRemindersRef();
        if (!meds.length) {
          await sendTelegramMessage(chatId, `📋 No medicine reminders are currently scheduled in MediSync.`);
        } else {
          const lines = meds.map(m => {
            const icon = m.status === 'taken' ? '✅' : (m.status === 'skipped' ? '⏭️' : '⏰');
            return `${icon} <b>${escapeHtml(m.name)}</b> (${escapeHtml(m.dose || '1 Dose')}) — <b>${escapeHtml(m.time)}</b>`;
          });
          await sendTelegramMessage(
            chatId,
            `💊 <b>MediSync Medicine Schedule</b>\n\n${lines.join('\n')}`
          );
        }
      }
    }
  } catch (_) {
    // Ignore transient network errors and retry on next cycle
  }
}

async function checkDueReminders() {
  try {
    const reminders = await getRemindersRef();
    if (!Array.isArray(reminders) || reminders.length === 0) return;

    const { dateStr, time24 } = getLocalDateAndTime();
    const store = loadStore();

    for (const rem of reminders) {
      if (!rem || !rem.name || !rem.time) continue;
      if (rem.status === 'taken' || rem.status === 'skipped') continue;

      const remTime24 = parseTimeTo24Hour(rem.time);
      if (remTime24 !== time24) continue;

      const dedupKey = `${rem.id}_${dateStr}_${time24}`;
      if (store.sentHistory[dedupKey]) continue;

      // Mark immediately before async send to prevent duplicate dispatch
      store.sentHistory[dedupKey] = new Date().toISOString();
      // Keep sentHistory compact (last 300 entries)
      const keys = Object.keys(store.sentHistory);
      if (keys.length > 300) {
        keys.slice(0, keys.length - 300).forEach(k => delete store.sentHistory[k]);
      }
      saveStore(store);

      const message =
        `💊 <b>MediSync Medicine Reminder</b>\n\n` +
        `🔔 <b>Medicine:</b> ${escapeHtml(rem.name)}\n` +
        `💉 <b>Dose:</b> ${escapeHtml(rem.dose || 'As prescribed')}\n` +
        `⏰ <b>Time:</b> ${escapeHtml(rem.time)}\n` +
        `🍽️ <b>Meal:</b> ${escapeHtml(rem.meal || 'As directed')}` +
        (rem.notes ? `\n📝 <b>Notes:</b> ${escapeHtml(rem.notes)}` : '');

      console.log(`[MediSync Telegram] Dispatching reminder for ${rem.name} (${rem.time})...`);
      const res = await broadcastTelegramMessage(message, rem);
      if (res.success) {
        console.log(`[MediSync Telegram] Delivered "${rem.name}" to ${res.delivered.length} Telegram chat(s).`);
      } else {
        console.warn(`[MediSync Telegram] Failed dispatching "${rem.name}":`, res.error || res.failed);
      }
    }
  } catch (err) {
    console.error('[MediSync Telegram] Scheduler error:', err.message);
  }
}

function getTelegramStatus() {
  loadEnv();
  const store = loadStore();
  return {
    configured: Boolean(process.env.TELEGRAM_BOT_TOKEN),
    botUsername: process.env.TELEGRAM_BOT_USERNAME ? `@${process.env.TELEGRAM_BOT_USERNAME}` : '@carebridge_medicinealert_bot',
    defaultChatId: process.env.TELEGRAM_CHAT_ID || null,
    subscribersCount: store.subscribers.length,
    subscribers: store.subscribers,
    recentLogs: store.deliveryLogs.slice(0, 20)
  };
}

function startTelegramService(getRemindersFn) {
  if (typeof getRemindersFn === 'function') {
    getRemindersRef = getRemindersFn;
  }

  loadEnv();
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.warn('[MediSync Telegram] TELEGRAM_BOT_TOKEN not set; Telegram alerts disabled.');
    return;
  }

  if (!isPolling) {
    isPolling = true;
    console.log(`[MediSync Telegram] Listener started for @${process.env.TELEGRAM_BOT_USERNAME || 'carebridge_medicinealert_bot'}`);
    pollTelegramUpdates();
    pollTimer = setInterval(pollTelegramUpdates, 3000);
    if (pollTimer.unref) pollTimer.unref();
  }

  if (!schedulerTimer) {
    console.log('[MediSync Telegram] Medicine reminder scheduler started (20s interval).');
    const bootCheck = setTimeout(checkDueReminders, 2000);
    if (bootCheck.unref) bootCheck.unref();
    schedulerTimer = setInterval(checkDueReminders, 20000);
    if (schedulerTimer.unref) schedulerTimer.unref();
  }
}

async function sendReminderTelegramAlert(rem, options = {}) {
  if (!rem || !rem.name) {
    return { success: false, error: 'Medicine name is required' };
  }
  const { dateStr, time24 } = getLocalDateAndTime();
  const remTime24 = parseTimeTo24Hour(rem.time) || time24;
  const isTest = !!options.isTest;
  const isSnooze = !!options.isSnooze;
  const store = loadStore();

  if (!isTest && !isSnooze && rem.id != null) {
    const dedupKey = `${rem.id}_${dateStr}_${remTime24}`;
    if (store.sentHistory[dedupKey]) {
      return { success: true, skippedDuplicate: true, dedupKey };
    }
    store.sentHistory[dedupKey] = new Date().toISOString();
    const keys = Object.keys(store.sentHistory);
    if (keys.length > 300) {
      keys.slice(0, keys.length - 300).forEach(k => delete store.sentHistory[k]);
    }
    saveStore(store);
  }

  const header = isTest
    ? `💊 <b>MediSync Medicine Alarm (TEST)</b>`
    : (isSnooze ? `⏰ <b>MediSync Snoozed Medicine Alarm</b>` : `💊 <b>MediSync Medicine Reminder</b>`);

  const message =
    `${header}\n\n` +
    `🔔 <b>Medicine:</b> ${escapeHtml(rem.name)}\n` +
    `💉 <b>Dose:</b> ${escapeHtml(rem.dose || 'As prescribed')}\n` +
    `⏰ <b>Time:</b> ${escapeHtml(rem.time || time24)}\n` +
    `🍽️ <b>Meal:</b> ${escapeHtml(rem.meal || 'As directed')}` +
    (rem.notes ? `\n📝 <b>Notes:</b> ${escapeHtml(rem.notes)}` : '');

  console.log(`[MediSync Telegram] Sending alarm alert for ${rem.name} (${rem.time || 'Immediate'})...`);
  return broadcastTelegramMessage(message, {
    medName: rem.name,
    dose: rem.dose || '',
    time: isTest ? 'Alarm Test' : (rem.time || time24)
  });
}

module.exports = {
  startTelegramService,
  checkDueReminders,
  broadcastTelegramMessage,
  sendReminderTelegramAlert,
  getTelegramStatus,
  parseTimeTo24Hour
};

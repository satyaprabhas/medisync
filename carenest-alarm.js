/**
 * MediSync Real-Time Medicine Alarm & Cross-Portal Scheduler
 * Ensures scheduled medication alarms trigger reliably at the exact prescribed time,
 * handles multi-medicine queues, 5-minute snoozes, browser audio unlock, and desktop notifications.
 */
(function () {
  if (typeof window === 'undefined') return;

  const STORAGE_REMINDERS = 'carenest_reminders';
  const STORAGE_TRIGGERED = 'carenest_triggered_alarms';
  const STORAGE_SNOOZED = 'carenest_snoozed_alarms';

  const TABLET_PHOTOS = {
    'pill-white-round': "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='44' fill='%23f8fafc' stroke='%2394a3b8' stroke-width='4'/><line x1='50' y1='12' x2='50' y2='88' stroke='%23cbd5e1' stroke-width='4'/><circle cx='50' cy='50' r='28' fill='%23ffffff'/></svg>",
    'capsule-blue-white': "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect x='25' y='14' width='50' height='72' rx='25' fill='%230284c7'/><path d='M25 50h50v36a25 25 0 0 1-50 0Z' fill='%23ffffff' stroke='%23cbd5e1' stroke-width='3'/><rect x='25' y='14' width='50' height='72' rx='25' fill='none' stroke='%230369a1' stroke-width='3'/></svg>",
    'pill-yellow-oval': "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><ellipse cx='50' cy='50' rx='44' ry='28' fill='%23fef08a' stroke='%23eab308' stroke-width='4'/><line x1='50' y1='24' x2='50' y2='76' stroke='%23ca8a04' stroke-width='3'/></svg>",
    'pill-red-round': "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='44' fill='%23ef4444' stroke='%23b91c1c' stroke-width='4'/><circle cx='50' cy='50' r='24' fill='%23dc2626'/></svg>",
    'capsule-green': "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect x='25' y='14' width='50' height='72' rx='25' fill='%2322c55e'/><path d='M25 50h50v36a25 25 0 0 1-50 0Z' fill='%2315803d'/><rect x='25' y='14' width='50' height='72' rx='25' fill='none' stroke='%23166534' stroke-width='3'/></svg>"
  };

  function getActiveUserEmail() {
    try {
      if (typeof window.getMediSyncUserEmail === 'function') {
        return window.getMediSyncUserEmail();
      }
      const raw = localStorage.getItem('carenest_user');
      if (raw) {
        const u = JSON.parse(raw);
        if (u && u.email) return String(u.email).trim().toLowerCase();
      }
    } catch (e) {}
    return '';
  }

  function getApiUrl(endpoint) {
    if (typeof window.getCareNestApiUrl === 'function') {
      return window.getCareNestApiUrl(endpoint);
    }
    let clean = endpoint.startsWith('/') ? endpoint : '/' + endpoint;
    const email = getActiveUserEmail();
    if (email && !clean.includes('userEmail=')) {
      clean += (clean.includes('?') ? '&' : '?') + 'userEmail=' + encodeURIComponent(email);
    }
    return clean;
  }

  function getMedPhotoSrc(med) {
    if (!med) return TABLET_PHOTOS['pill-white-round'];
    let p = med.photo || med.photoUrl;
    if (!p || typeof p !== 'string' || p.trim() === '' || p === 'null' || p === 'undefined') {
      const n = (med.name || '').toLowerCase();
      if (n.includes('panto') || n.includes('acid') || n.includes('yellow')) return TABLET_PHOTOS['pill-yellow-oval'];
      if (n.includes('clopid') || n.includes('heart') || n.includes('red')) return TABLET_PHOTOS['pill-red-round'];
      if (n.includes('vitamin') || n.includes('beco') || n.includes('multi') || n.includes('cap')) return TABLET_PHOTOS['capsule-blue-white'];
      if (n.includes('anti') || n.includes('green') || n.includes('insulin')) return TABLET_PHOTOS['capsule-green'];
      return TABLET_PHOTOS['pill-white-round'];
    }
    if (p.startsWith('data:image/svg+xml') && p.includes('"')) {
      p = p.replace(/"/g, "'");
    }
    return p;
  }

  function getLocalDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  /**
   * Parses "08:30 AM", "8:30 PM", "12:00 AM", "18:55" into integer minutes [0..1439].
   */
  function parseMedTimeToMinutes(timeStr) {
    if (!timeStr || typeof timeStr !== 'string') return null;
    const clean = timeStr.trim().toUpperCase();
    const match = clean.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
    if (!match) return null;

    let hours = parseInt(match[1], 10);
    const mins = parseInt(match[2], 10);
    const ampm = match[3] ? match[3].toUpperCase() : null;

    if (isNaN(hours) || isNaN(mins) || mins < 0 || mins > 59) return null;

    if (ampm) {
      if (hours < 1 || hours > 12) return null;
      if (ampm === 'AM') {
        hours = hours === 12 ? 0 : hours;
      } else {
        hours = hours === 12 ? 12 : hours + 12;
      }
    } else if (hours < 0 || hours > 23) {
      return null;
    }

    return hours * 60 + mins;
  }

  function formatClockTime(dateObj) {
    const d = dateObj || new Date();
    const h24 = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const s = String(d.getSeconds()).padStart(2, '0');
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = String(h24 % 12 || 12).padStart(2, '0');
    return `${h12}:${m}:${s} ${ampm}`;
  }

  function formatDateToTimeShort(dateObj) {
    const d = dateObj || new Date();
    const h24 = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = String(h24 % 12 || 12).padStart(2, '0');
    return `${h12}:${m} ${ampm}`;
  }

  // --- Audio Engine (Autoplay-Safe Web Audio API + Speech) ---
  let audioCtx = null;
  let audioUnlocked = false;
  let chimeInterval = null;
  let titleFlashInterval = null;
  let originalDocTitle = document.title;

  function ensureAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    return audioCtx;
  }

  function unlockAudio(requestNotificationPerm = false, playConfirmTick = false) {
    try {
      const ctx = ensureAudioContext();
      if (ctx) {
        if (ctx.state === 'suspended') {
          ctx.resume().then(() => {
            audioUnlocked = ctx.state === 'running';
            notifyStatusListeners();
          }).catch(() => {});
        } else {
          audioUnlocked = ctx.state === 'running';
        }

        // Silent/subtle buffer unlocks audio output on strict browsers during user gesture
        if (ctx.state === 'running') {
          audioUnlocked = true;
        }
        if (playConfirmTick) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.13);
        }
      }
    } catch (e) {}

    if (requestNotificationPerm && window.Notification && window.Notification.permission === 'default') {
      try {
        window.Notification.requestPermission().then(() => notifyStatusListeners()).catch(() => {});
      } catch (e) {}
    }
    notifyStatusListeners();
    return audioUnlocked;
  }

  function playAlarmChime() {
    try {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(880, now);
      osc1.frequency.setValueAtTime(1174.66, now + 0.15);
      gain1.gain.setValueAtTime(0.32, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.45);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1760, now + 0.18);
      gain2.gain.setValueAtTime(0.22, now + 0.18);
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.18);
      osc2.stop(now + 0.48);

      if (ctx.state === 'running') {
        audioUnlocked = true;
      }
    } catch (err) {
      console.log('Audio alert fallback:', err);
    }
  }

  function startChimeLoop() {
    stopChimeLoop();
    playAlarmChime();
    chimeInterval = setInterval(playAlarmChime, 1400);
  }

  function stopChimeLoop() {
    if (chimeInterval) {
      clearInterval(chimeInterval);
      chimeInterval = null;
    }
  }

  function getActiveLanguage() {
    let lang = 'en';
    try {
      if (typeof window.getCareNestLanguage === 'function') {
        lang = window.getCareNestLanguage();
      } else {
        lang = localStorage.getItem('carenest_language') || 'en';
      }
    } catch (e) {}
    return lang === 'te' ? 'te' : 'en';
  }

  let cachedSpeechVoices = [];
  let activeSpeechToken = 0;
  let activeSpeechChunkTimer = null;

  function refreshSpeechVoices() {
    if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') return [];
    try {
      const list = window.speechSynthesis.getVoices() || [];
      if (list.length > 0) cachedSpeechVoices = list;
      return cachedSpeechVoices;
    } catch (e) {
      return [];
    }
  }

  if ('speechSynthesis' in window) {
    refreshSpeechVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', refreshSpeechVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = refreshSpeechVoices;
      }
    } catch (e) {}
  }

  function scoreTeluguVoice(voice) {
    if (!voice) return -999;
    const name = String(voice.name || '').toLowerCase();
    const lang = String(voice.lang || '').toLowerCase();
    if (!/^te([-_]|$)/.test(lang) && !name.includes('telugu') && !name.includes('తెలుగు')) return -999;
    let score = 10;
    if (lang === 'te-in' || lang === 'te_in') score += 25;
    if (name.includes('shruti') || name.includes('mohan') || name.includes('chitra') || name.includes('valluvar')) score += 60;
    if (name.includes('natural')) score += 120;
    if (name.includes('neural') || name.includes('wavenet')) score += 110;
    if (name.includes('online')) score += 90;
    if (name.includes('google')) score += 85;
    if (name.includes('espeak') || name.includes('festival')) score -= 120;
    if (voice.localService === false) score += 20; // Cloud neural voices sound markedly more human
    return score;
  }

  function pickVoice(langCode) {
    const voices = refreshSpeechVoices();
    if (!voices || voices.length === 0) return null;
    if (/^te([-_]|$)/i.test(String(langCode || ''))) {
      const teRanked = voices
        .map(v => ({ voice: v, score: scoreTeluguVoice(v) }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);
      return teRanked.length > 0 ? teRanked[0].voice : null;
    }
    return voices.find(v => /natural|neural|google/i.test(v.name || '') && /^en(-|_)IN/i.test(v.lang))
      || voices.find(v => /^en(-|_)IN/i.test(v.lang))
      || voices.find(v => /natural|neural|google/i.test(v.name || '') && /^en/i.test(v.lang))
      || voices.find(v => /^en/i.test(v.lang))
      || null;
  }

  function numberToTeluguWords(numInput) {
    const n = Math.floor(Number(numInput));
    if (!isFinite(n) || n < 0 || n > 9999) return String(numInput);
    const units = ['సున్నా', 'ఒకటి', 'రెండు', 'మూడు', 'నాలుగు', 'ఐదు', 'ఆరు', 'ఏడు', 'ఎనిమిది', 'తొమ్మిది',
      'పది', 'పదకొండు', 'పన్నెండు', 'పదమూడు', 'పద్నాలుగు', 'పదిహేను', 'పదహారు', 'పదిహేడు', 'పద్దెనిమిది', 'పంతొమ్మిది'];
    const tens = ['', '', 'ఇరవై', 'ముప్పై', 'నలభై', 'యాభై', 'అరవై', 'డెబ్బై', 'ఎనభై', 'తొంభై'];
    const hundredsPrefixes = ['', 'ఒక', 'రెండు', 'మూడు', 'నాలుగు', 'ఐదు', 'ఆరు', 'ఏడు', 'ఎనిమిది', 'తొమ్మిది'];
    if (n < 20) return units[n];
    if (n < 100) {
      const t = Math.floor(n / 10);
      const u = n % 10;
      return u === 0 ? tens[t] : `${tens[t]} ${units[u]}`;
    }
    if (n < 1000) {
      const h = Math.floor(n / 100);
      const rem = n % 100;
      const hPart = h === 1 ? (rem === 0 ? 'వంద' : 'నూట') : `${hundredsPrefixes[h]} ${rem === 0 ? 'వందలు' : 'వందల'}`;
      return rem === 0 ? hPart : `${hPart} ${numberToTeluguWords(rem)}`;
    }
    const th = Math.floor(n / 1000);
    const rem = n % 1000;
    const thPart = th === 1 ? (rem === 0 ? 'వెయ్యి' : 'వెయ్యి') : `${numberToTeluguWords(th)} వేల`;
    return rem === 0 ? thPart : `${thPart} ${numberToTeluguWords(rem)}`;
  }

  function formatSpokenMedNameTelugu(rawName) {
    let clean = String(rawName || 'మందు')
      .replace(/\s*\([^)]*\)/g, '') // Strip parentheses so TTS doesn't choke on chemical salts
      .replace(/\b(?:tab|tablet|cap|capsule|syp|syrup|inj|injection)\.?\s*/gi, '')
      .trim();

    const phoneticDict = [
      [/\bpantoprazole\b/gi, 'పాంటోప్రజోల్'],
      [/\bparacet[ao]?mol\b/gi, 'పారాసెటమాల్'],
      [/\bmetformin\b/gi, 'మెట్‌ఫార్మిన్'],
      [/\bclopidogrel\b/gi, 'క్లోపిడోగ్రెల్'],
      [/\bmultivitamin\b/gi, 'మల్టీవిటమిన్'],
      [/\binsulin\s+glargine\b/gi, 'ఇన్సులిన్ గ్లార్జిన్'],
      [/\batorvastatin\b/gi, 'అటోర్వాస్టాటిన్'],
      [/\brosuvastatin\b/gi, 'రోసువాస్టాటిన్'],
      [/\btelmisartan\b/gi, 'టెల్మిసార్టన్'],
      [/\bamlodipine\b/gi, 'అమ్లోడిపిన్'],
      [/\batenolol\b/gi, 'అటెనోలోల్'],
      [/\blosartan\b/gi, 'లోసార్టన్'],
      [/\bamoxicillin\b/gi, 'అమాక్సిసిలిన్'],
      [/\bazithromycin\b/gi, 'అజిత్రోమైసిన్'],
      [/\bcefixime\b/gi, 'సెఫిక్సైమ్'],
      [/\bdiclofenac\b/gi, 'డిక్లోఫెనాక్'],
      [/\baceclofenac\b/gi, 'అసిక్లోఫెనాక్'],
      [/\bserratiopeptidase\b/gi, 'సెర్రాటియోపెప్టిడేస్'],
      [/\blactulose\b/gi, 'లాక్టులోజ్'],
      [/\bfexofenadine\b/gi, 'ఫెక్సోఫెనాడిన్'],
      [/\bondansetron\b/gi, 'ఒండాన్‌సెట్రాన్'],
      [/\bmontelukast\b/gi, 'మాంటెలుకాస్ట్'],
      [/\brabeprazole\b/gi, 'రాబెప్రజోల్'],
      [/\bcetirizine\b/gi, 'సెటిరిజిన్'],
      [/\btaxim[-\s]*o\b/gi, 'టాక్సిమ్ ఓ'],
      [/\bemanzen[-\s]*d\b/gi, 'ఎమాన్‌జెన్ డీ'],
      [/\bduphalac\b/gi, 'డుఫలాక్'],
      [/\bpan[-\s]*(\d+)\s*(?:mg|mcg)?\b/gi, (_, n) => `పాన్ ${numberToTeluguWords(n)}`],
      [/\bcrocin\b/gi, 'క్రోసిన్'],
      [/\bdolo\b/gi, 'డోలో'],
      [/\baugmentin\b/gi, 'ఆగ్మెంటిన్'],
      [/\bcalpol\b/gi, 'కాల్పోల్'],
      [/\bshelcal\b/gi, 'షెల్కాల్'],
      [/\becosprin\b/gi, 'ఇకోస్ప్రిన్'],
      [/\blimcee\b/gi, 'లిమ్సీ'],
      [/\bneurobion\s*forte\b/gi, 'న్యూరోబియాన్ ఫోర్టే'],
      [/\bzerodol\b/gi, 'జీరోడాల్'],
      [/\btelma\b/gi, 'టెల్మా'],
      [/\bcrestor\b/gi, 'క్రెస్టర్'],
      [/\ballegra\b/gi, 'అల్లెగ్రా'],
      [/\bemeset\b/gi, 'ఎమెసెట్'],
      [/\bzifi\b/gi, 'జిఫీ'],
      [/\brazo\b/gi, 'రాజో'],
      [/\bazithral\b/gi, 'అజిత్రాల్'],
      [/\bthyronorm\b/gi, 'థైరోనార్మ్'],
      [/\bglycomet\b/gi, 'గ్లైకోమెట్'],
      [/\bglucophage\b/gi, 'గ్లూకోఫేజ్'],
      [/\bmontair\b/gi, 'మాంటెయిర్'],
      [/\bevening\b/gi, 'సాయంత్రం'],
      [/\bmorning\b/gi, 'ఉదయం'],
      [/\b(\d+)\s*mg\b/gi, (_, n) => `${numberToTeluguWords(n)} మిల్లీగ్రాముల`],
      [/\b(\d+)\s*ml\b/gi, (_, n) => `${numberToTeluguWords(n)} మిల్లీలీటర్ల`],
      [/\b(\d+)\s*mcg\b/gi, (_, n) => `${numberToTeluguWords(n)} మైక్రోగ్రాముల`]
    ];
    phoneticDict.forEach(([re, rep]) => {
      clean = clean.replace(re, rep);
    });
    clean = clean.replace(/([^\x00-\x7F]+)\s*(?:mg|ml|mcg)\b/gi, '$1 ');
    clean = clean.replace(/\s+/g, ' ').trim();
    return clean || String(rawName || '');
  }

  function formatTimeTeluguSpeech(timeStr) {
    const mins = parseMedTimeToMinutes(timeStr);
    if (mins === null) return String(timeStr || '');
    const h24 = Math.floor(mins / 60) % 24;
    const mm = mins % 60;
    const h12 = (h24 % 12) || 12;
    let period = 'ఉదయం';
    if (h24 >= 12 && h24 < 16) period = 'మధ్యాహ్నం';
    else if (h24 >= 16 && h24 < 20) period = 'సాయంత్రం';
    else if (h24 >= 20 || h24 < 5) period = 'రాత్రి';

    const hourWords = h12 === 1
      ? (mm === 0 ? 'ఒంటి గంటకు' : 'ఒంటి గంట')
      : `${numberToTeluguWords(h12)} ${mm === 0 ? 'గంటలకు' : 'గంటల'}`;
    if (mm === 0) return `${period} ${hourWords}`;
    return `${period} ${hourWords} ${numberToTeluguWords(mm)} నిమిషాలకు`;
  }

  function formatDoseTeluguSpeech(doseStr) {
    let d = String(doseStr || '1 Tablet').trim();
    if (!d) return 'ఒక టాబ్లెట్';
    // Handle combination doses cleanly
    d = d.replace(/\s*\([^)]*\)/g, '').trim();
    d = d.replace(/\b(\d+)\s*mg\b/gi, (_, n) => `${numberToTeluguWords(n)} మిల్లీగ్రాముల`);
    d = d.replace(/\b(\d+)\s*mcg\b/gi, (_, n) => `${numberToTeluguWords(n)} మైక్రోగ్రాముల`);
    d = d.replace(/\b(\d+)\s*ml\b/gi, (_, n) => `${numberToTeluguWords(n)} మిల్లీలీటర్ల`);
    d = d.replace(/\b(\d+)\s*Tablets?\b/gi, (_, n) => `${Number(n) === 1 ? 'ఒక' : numberToTeluguWords(n)} టాబ్లెట్`);
    d = d.replace(/\b(\d+)\s*Capsules?\b/gi, (_, n) => `${Number(n) === 1 ? 'ఒక' : numberToTeluguWords(n)} క్యాప్సూల్`);
    d = d.replace(/\b(\d+)\s*Units?\b/gi, (_, n) => `${numberToTeluguWords(n)} యూనిట్ల`);
    d = d.replace(/\bCoated\s+Pill\b/gi, 'కోటెడ్ టాబ్లెట్');
    d = d.replace(/\bTablets?\b/gi, 'టాబ్లెట్');
    d = d.replace(/\bCapsules?\b/gi, 'క్యాప్సూల్');
    d = d.replace(/\bOral\s+Solution\b/gi, 'తాగే ద్రావణం (సిరప్)');
    d = d.replace(/\bSubcutaneous\s+Injection\b/gi, 'చర్మం కింద ఇంజెక్షన్');
    d = d.replace(/\bSubcutaneous\b/gi, 'చర్మం కింద');
    d = d.replace(/\bIntramuscular\b/gi, 'కండర ఇంజెక్షన్');
    d = d.replace(/\bSyrup\b/gi, 'సిరప్');
    d = d.replace(/\bInjection\b/gi, 'ఇంజెక్షన్');
    d = d.replace(/\bDrops?\b/gi, 'చుక్కలు');
    d = d.replace(/\bDoses?\b/gi, 'మోతాదు');
    // Convert any remaining pure numbers
    d = d.replace(/\b(\d+)\b/g, (_, n) => numberToTeluguWords(n));
    return d.trim();
  }

  function formatSlotTelugu(slotKey) {
    const map = {
      morning: 'ఉదయం',
      afternoon: 'మధ్యాహ్నం',
      evening: 'సాయంత్రం',
      night: 'రాత్రి',
      bedtime: 'రాత్రి పడుకునే ముందు'
    };
    return map[(slotKey || '').toLowerCase()] || 'ఉదయం';
  }

  function formatTimeTelugu(timeStr) {
    const mins = parseMedTimeToMinutes(timeStr);
    if (mins === null) return String(timeStr || '');
    const h24 = Math.floor(mins / 60) % 24;
    const mm = mins % 60;
    const h12 = (h24 % 12) || 12;
    let period = 'ఉదయం';
    if (h24 >= 12 && h24 < 16) period = 'మధ్యాహ్నం';
    else if (h24 >= 16 && h24 < 20) period = 'సాయంత్రం';
    else if (h24 >= 20 || h24 < 5) period = 'రాత్రి';
    const hWord = h12 === 1 ? 'గంట' : 'గంటల';
    if (mm === 0) return `${period} ${h12} ${h12 === 1 ? 'గంటకు' : 'గంటలకు'}`;
    return `${period} ${h12} ${hWord} ${mm} నిమిషాలకు`;
  }

  function formatDoseTelugu(doseStr) {
    let d = String(doseStr || '1 Tablet').trim();
    const replacements = [
      [/\b(\d+(?:\.\d+)?)\s*mg\b/gi, '$1 మిల్లీగ్రాములు'],
      [/\b(\d+(?:\.\d+)?)\s*mcg\b/gi, '$1 మైక్రోగ్రాములు'],
      [/\b(\d+(?:\.\d+)?)\s*ml\b/gi, '$1 మిల్లీలీటర్లు'],
      [/\bCoated\s+Pill\b/gi, 'కోటెడ్ టాబ్లెట్'],
      [/\bTablets?\b/gi, 'టాబ్లెట్'],
      [/\bCapsules?\b/gi, 'క్యాప్సూల్'],
      [/\bUnits?\b/gi, 'యూనిట్లు'],
      [/\bOral\s+Solution\b/gi, 'తాగే ద్రావణం (సిరప్)'],
      [/\bSubcutaneous\s+Injection\b/gi, 'చర్మం కింద ఇంజెక్షన్'],
      [/\bSubcutaneous\b/gi, 'చర్మం కింద'],
      [/\bIntramuscular\b/gi, 'కండర ఇంజెక్షన్'],
      [/\bPen\b/gi, 'పెన్'],
      [/\bSyrup\b/gi, 'సిరప్'],
      [/\bInjection\b/gi, 'ఇంజెక్షన్'],
      [/\bDrops?\b/gi, 'చుక్కలు'],
      [/\bDoses?\b/gi, 'మోతాదు'],
      [/\bSachet\b/gi, 'ప్యాకెట్']
    ];
    replacements.forEach(([re, rep]) => { d = d.replace(re, rep); });
    return d;
  }

  function formatMealTelugu(mealStr) {
    const raw = String(mealStr || 'As prescribed').trim();
    const low = raw.toLowerCase();
    if (low.includes('30 mins before') && low.includes('breakfast')) {
      return 'అల్పాహారానికి 30 నిమిషాల ముందు (ఖాళీ కడుపుతో) వేసుకోండి';
    }
    if (low.includes('before lunch')) {
      return 'మధ్యాహ్న భోజనానికి ముందు వేసుకోండి';
    }
    if (low.includes('before dinner')) {
      return 'రాత్రి భోజనానికి ముందు వేసుకోండి';
    }
    if (low.includes('empty stomach') || low.includes('before food') || low.includes('before meals') || low.includes('before breakfast')) {
      return 'భోజనానికి ముందు (ఖాళీ కడుపుతో) వేసుకోండి';
    }
    if ((low.includes('after food') || low.includes('after breakfast')) && low.includes('breakfast')) {
      return 'ఉదయం అల్పాహారం తిన్న తర్వాత వేసుకోండి';
    }
    if ((low.includes('after food') || low.includes('after lunch')) && low.includes('lunch')) {
      return 'మధ్యాహ్న భోజనం తర్వాత వేసుకోండి';
    }
    if ((low.includes('after food') || low.includes('after dinner')) && low.includes('dinner')) {
      return 'రాత్రి భోజనం తర్వాత వేసుకోండి';
    }
    if (low.includes('after food') || low.includes('after meals')) {
      return 'భోజనం తర్వాత వేసుకోండి';
    }
    if (low.includes('with food') || low.includes('with meals')) {
      return 'భోజనంతో పాటు వేసుకోండి';
    }
    if (low.includes('bedtime') || low.includes('sleep')) {
      return 'రాత్రి పడుకునే ముందు వేసుకోండి';
    }
    if (low.includes('sos') || low.includes('as needed')) {
      return 'అవసరమైనప్పుడు మాత్రమే వేసుకోండి';
    }
    if (low.includes('as prescribed') || low.includes('doctor')) {
      return 'డాక్టర్ సూచించిన విధంగా వేసుకోండి';
    }
    return `${raw} — డాక్టర్ సూచించిన విధంగా వేసుకోండి`;
  }

  function buildAlarmSpeechChunks(med, langOverride) {
    if (!med) return [];
    const lang = (langOverride === 'te' || langOverride === 'en') ? langOverride : getActiveLanguage();
    const medNameRaw = med.name || med.title || 'Medicine';
    const medMealRaw = med.meal || med.foodRelation || med.relation || 'After Food';
    if (lang === 'te') {
      const spokenName = formatSpokenMedNameTelugu(medNameRaw);
      const doseSpoken = formatDoseTeluguSpeech(med.dose || '1 Tablet');
      const timeSpoken = formatTimeTeluguSpeech(med.time || '');
      const mealTe = formatMealTelugu(medMealRaw);
      const nonOral = /insulin|injection|pen|drop|cream|ointment|gel|spray|inhaler|duphalac|syrup|ml/i.test(`${medNameRaw} ${med.dose}`);
      const closing = nonOral
        ? 'దయచేసి డాక్టర్ సూచించిన మోతాదు ప్రకారం సమయానికి తీసుకోండి.'
        : 'దయచేసి ఒక గ్లాసు మంచి నీటితో సమయానికి వేసుకోండి.';
      return [
        'నమస్కారం! మెడిసింక్ మందుల సమయం అయింది.',
        `ఇప్పుడు ${timeSpoken}, ${spokenName}, ${doseSpoken} ను ${mealTe}.`,
        closing
      ];
    }
    return [
      `MediSync reminder. It is ${med.time || 'time'} to take ${medNameRaw}, ${med.dose || ''}. ${med.meal || med.foodRelation || med.relation || 'Please take as prescribed'}.`
    ];
  }

  function buildAlarmSpeechText(med, langOverride) {
    return buildAlarmSpeechChunks(med, langOverride).join(' ');
  }

  function speakChunksSequentially(chunks, langOverride) {
    const cleanChunks = Array.isArray(chunks)
      ? chunks.map(c => String(c || '').trim()).filter(Boolean)
      : [String(chunks || '').trim()].filter(Boolean);
    if (cleanChunks.length === 0) return null;

    const lang = (langOverride === 'te' || langOverride === 'en') ? langOverride : getActiveLanguage();
    const targetBcp = lang === 'te' ? 'te-IN' : 'en-IN';
    const chosenVoice = pickVoice(lang);
    const fullText = cleanChunks.join(' ');
    const record = {
      text: fullText,
      chunks: cleanChunks,
      lang: (chosenVoice && chosenVoice.lang) ? chosenVoice.lang : targetBcp,
      voiceName: chosenVoice ? chosenVoice.name : 'browser-default',
      timestamp: Date.now()
    };
    window.CareNestAlarm.lastSpoken = record;

    if (!('speechSynthesis' in window)) return record;

    const token = ++activeSpeechToken;
    if (activeSpeechChunkTimer) {
      clearTimeout(activeSpeechChunkTimer);
      activeSpeechChunkTimer = null;
    }
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}

    const isNeuralVoice = chosenVoice && /natural|neural|wavenet|online|google|shruti|mohan/i.test(chosenVoice.name || '');

    const speakNext = (index) => {
      if (token !== activeSpeechToken || index >= cleanChunks.length) return;
      try {
        const utter = new SpeechSynthesisUtterance(cleanChunks[index]);
        utter.lang = (chosenVoice && chosenVoice.lang) ? chosenVoice.lang : targetBcp;
        if (chosenVoice) utter.voice = chosenVoice;
        // Slightly calmer cadence & warmer pitch avoids monotone robotic speech
        utter.rate = lang === 'te' ? (isNeuralVoice ? 0.96 : 0.92) : 0.96;
        utter.pitch = lang === 'te' ? 1.04 : 1.0;
        utter.volume = 1.0;

        const scheduleNext = () => {
          if (token !== activeSpeechToken) return;
          if (index + 1 < cleanChunks.length) {
            activeSpeechChunkTimer = setTimeout(() => speakNext(index + 1), 170);
          }
        };
        utter.onend = scheduleNext;
        utter.onerror = scheduleNext;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    };

    // Wait briefly so speechSynthesis.cancel() flushes and voices settle cleanly before speaking chunk 0
    activeSpeechChunkTimer = setTimeout(() => {
      refreshSpeechVoices();
      speakNext(0);
    }, 60);

    return record;
  }

  function speakText(text, langOverride) {
    if (!text) return null;
    const parts = Array.isArray(text)
      ? text
      : String(text).split(/(?<=[.!?।])\s+/).filter(Boolean);
    return speakChunksSequentially(parts.length > 0 ? parts : [String(text)], langOverride);
  }

  function speakAlarmMessage(med, langOverride) {
    if (!med) return null;
    const lang = (langOverride === 'te' || langOverride === 'en') ? langOverride : getActiveLanguage();
    return speakChunksSequentially(buildAlarmSpeechChunks(med, lang), lang);
  }

  function stopSpeech() {
    activeSpeechToken++;
    if (activeSpeechChunkTimer) {
      clearTimeout(activeSpeechChunkTimer);
      activeSpeechChunkTimer = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function startTitleFlash(med) {
    stopTitleFlash();
    originalDocTitle = document.title || 'MediSync';
    const isTe = getActiveLanguage() === 'te';
    let flip = false;
    titleFlashInterval = setInterval(() => {
      document.title = flip
        ? (isTe ? `🚨 మందు తీసుకోండి: ${med.name}` : `🚨 TAKE MEDICINE: ${med.name}`)
        : (isTe ? `⏰ మెడిసింక్ అలారం మోగుతోంది!` : `⏰ MediSync Alarm Ringing!`);
      flip = !flip;
    }, 850);
  }

  function stopTitleFlash() {
    if (titleFlashInterval) {
      clearInterval(titleFlashInterval);
      titleFlashInterval = null;
      document.title = originalDocTitle;
    }
  }

  function sendDesktopNotification(med) {
    if (!window.Notification || window.Notification.permission !== 'granted') return;
    try {
      const isTe = getActiveLanguage() === 'te';
      const title = isTe ? `⏰ మందు సమయం: ${med.name}` : `⏰ Medicine Time: ${med.name}`;
      const body = isTe
        ? `${formatDoseTelugu(med.dose || '1 Tablet')} • సమయం ${med.time} (${formatMealTelugu(med.meal)})`
        : `${med.dose || '1 Dose'} • Scheduled ${med.time} (${med.meal || 'As prescribed'})`;
      const notif = new window.Notification(title, {
        body,
        tag: `carenest-med-${med.id}`,
        requireInteraction: true
      });
      notif.onclick = () => {
        try { window.focus(); } catch (e) {}
        notif.close();
      };
    } catch (e) {}
  }

  function vibrateDevice() {
    if (navigator && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) {}
    }
  }

  // --- Persistence Helpers ---
  function readTriggeredMap() {
    try {
      const raw = localStorage.getItem(STORAGE_TRIGGERED);
      const parsed = raw ? JSON.parse(raw) : {};
      const todayKey = getLocalDateKey();
      return parsed && typeof parsed === 'object' ? { [todayKey]: parsed[todayKey] || {} } : { [todayKey]: {} };
    } catch (e) {
      return { [getLocalDateKey()]: {} };
    }
  }

  function writeTriggeredMap(map) {
    try {
      localStorage.setItem(STORAGE_TRIGGERED, JSON.stringify(map));
    } catch (e) {}
  }

  function markAlarmTriggered(med, dateKey) {
    const medMins = parseMedTimeToMinutes(med.time);
    if (medMins === null) return;
    const key = dateKey || getLocalDateKey();
    const map = readTriggeredMap();
    if (!map[key]) map[key] = {};
    map[key][`${med.id}_${medMins}`] = Date.now();
    writeTriggeredMap(map);
  }

  function clearTriggeredForMed(med) {
    if (!med) return;
    const medMins = parseMedTimeToMinutes(med.time);
    if (medMins === null) return;
    const key = getLocalDateKey();
    const map = readTriggeredMap();
    if (map[key]) {
      delete map[key][`${med.id}_${medMins}`];
      writeTriggeredMap(map);
    }
  }

  function readSnoozes() {
    try {
      const raw = localStorage.getItem(STORAGE_SNOOZED);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function writeSnoozes(list) {
    try {
      localStorage.setItem(STORAGE_SNOOZED, JSON.stringify(list));
    } catch (e) {}
  }

  function scheduleSnooze(med, minutes = 5) {
    if (!med) return null;
    const triggerAtMs = Date.now() + minutes * 60 * 1000;
    const list = readSnoozes().filter(s => s.medId !== med.id);
    list.push({
      medId: med.id,
      medName: med.name,
      triggerAtMs
    });
    writeSnoozes(list);
    notifyStatusListeners();
    return triggerAtMs;
  }

  function removeSnoozeForMed(medId) {
    const list = readSnoozes();
    const next = list.filter(s => s.medId !== medId);
    if (next.length !== list.length) {
      writeSnoozes(next);
      notifyStatusListeners();
    }
  }

  // --- Shared Reminders Access & Cross-Portal Modal ---
  let customRemindersProvider = null;
  let customAlarmHandler = null;
  let statusListeners = [];
  let cachedReminders = [];
  let alarmQueue = [];
  let isModalActive = false;
  let activeGlobalMed = null;
  let sessionLastDateKey = null;
  let sessionLastMinute = null;
  let monitorInterval = null;

  function notifyStatusListeners() {
    const status = {
      audioReady: !!(audioCtx && audioCtx.state === 'running') || audioUnlocked,
      notificationPerm: window.Notification ? window.Notification.permission : 'unsupported',
      snoozes: readSnoozes()
    };
    statusListeners.forEach(fn => {
      try { fn(status); } catch (e) {}
    });
  }

  function getCurrentReminders() {
    if (typeof customRemindersProvider === 'function') {
      const list = customRemindersProvider();
      return Array.isArray(list) ? list : [];
    }
    try {
      const curEmail = getActiveUserEmail();
      const storedOwner = localStorage.getItem('carenest_reminders_owner') || '';
      if (curEmail && storedOwner && storedOwner !== curEmail) {
        cachedReminders = [];
        return [];
      }
      const raw = localStorage.getItem(STORAGE_REMINDERS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          cachedReminders = parsed;
          return parsed;
        }
      }
    } catch (e) {}
    return cachedReminders;
  }

  function syncBackgroundReminders() {
    if (typeof customRemindersProvider === 'function') return; // reminders.html handles its own sync
    const curEmail = getActiveUserEmail();
    if (!curEmail) return;
    fetch(getApiUrl('/api/reminders'))
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (Array.isArray(data)) {
          if (data.length > 0) {
            cachedReminders = data;
            try {
              localStorage.setItem(STORAGE_REMINDERS, JSON.stringify(data));
              localStorage.setItem('carenest_reminders_owner', curEmail);
            } catch (e) {}
          } else if (typeof window.isDemoMediSyncUser !== 'function' || !window.isDemoMediSyncUser()) {
            const localOnly = (Array.isArray(cachedReminders) ? cachedReminders : []).filter(m => m && m.isLocalOnly);
            cachedReminders = localOnly;
            try {
              localStorage.setItem(STORAGE_REMINDERS, JSON.stringify(localOnly));
              localStorage.setItem('carenest_reminders_owner', curEmail);
            } catch (e) {}
          }
        }
      })
      .catch(() => {});
  }

  function markGlobalMedTaken(med) {
    if (!med) return;
    const list = getCurrentReminders();
    const idx = list.findIndex(m => m.id === med.id);
    if (idx !== -1) {
      list[idx].status = 'taken';
      try { localStorage.setItem(STORAGE_REMINDERS, JSON.stringify(list)); } catch (e) {}
    }
    removeSnoozeForMed(med.id);
    fetch(getApiUrl(`/api/reminders/${med.id}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'taken' })
    }).catch(() => {});
  }

  function ensureGlobalAlarmModal() {
    if (document.getElementById('carenest-global-alarm-modal')) return;
    const style = document.createElement('style');
    style.id = 'carenest-global-alarm-styles';
    style.textContent = `
      .cn-alarm-backdrop {
        position: fixed; inset: 0; background: rgba(15, 23, 42, 0.85);
        backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        display: none; align-items: center; justify-content: center;
        z-index: 99999; padding: 20px; font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
      }
      .cn-alarm-card {
        background: #ffffff; border-radius: 24px; width: 100%; max-width: 440px;
        padding: 30px 26px; text-align: center;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        border: 3px solid #ef4444;
      }
      .cn-alarm-img-wrap {
        width: 132px; height: 132px; border-radius: 20px; margin: 14px auto 8px;
        border: 3px solid #0d7377; background: #ffffff; overflow: hidden;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 8px 20px rgba(13, 115, 119, 0.22);
      }
      .cn-alarm-img-wrap img { width: 100%; height: 100%; object-fit: cover; }
      .cn-alarm-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 18px; }
      .cn-btn-snooze {
        background: #f1f5f9; border: 1.5px solid #cbd5e1; color: #334155;
        padding: 11px 16px; border-radius: 10px; font-weight: 700; font-size: 13.5px; cursor: pointer;
      }
      .cn-btn-take {
        background: #16a34a; border: none; color: #ffffff;
        padding: 11px 22px; border-radius: 10px; font-weight: 800; font-size: 14px; cursor: pointer;
        box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);
      }
      .cn-btn-dismiss {
        background: transparent; border: none; color: #64748b;
        padding: 8px 12px; font-size: 12.5px; font-weight: 600; cursor: pointer; width: 100%; margin-top: 6px;
      }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.id = 'carenest-global-alarm-modal';
    wrap.className = 'cn-alarm-backdrop';
    wrap.innerHTML = `
      <div class="cn-alarm-card">
        <div style="font-size: 40px; line-height: 1; margin-bottom: 10px;">🔔</div>
        <span id="cn-global-alarm-badge" style="background: #fee2e2; color: #dc2626; font-size: 11.5px; font-weight: 800; padding: 4px 12px; border-radius: 20px; text-transform: uppercase;">
          🚨 MEDICATION ALARM RINGING
        </span>
        <div class="cn-alarm-img-wrap">
          <img id="cn-global-alarm-img" src="" alt="Tablet Photo">
        </div>
        <h2 id="cn-global-alarm-name" style="margin: 8px 0 2px; font-size: 22px; font-weight: 800; color: #0f172a;">Medicine</h2>
        <div id="cn-global-alarm-dose" style="font-size: 15px; font-weight: 700; color: #0d7377;">Dose</div>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; margin: 14px 0; font-size: 13px; color: #475569;">
          🕒 <strong id="cn-global-time-label">Scheduled Time:</strong> <span id="cn-global-alarm-time">08:30 AM</span><br>
          🍽️ <strong id="cn-global-meal-label">Instruction:</strong> <span id="cn-global-alarm-meal">After Food</span>
          <div id="cn-global-alarm-te-note" style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #cbd5e1; color: #0d7377; font-weight: 700; font-size: 12.5px;"></div>
        </div>
        <div style="margin-bottom: 10px;">
          <button type="button" id="cn-global-btn-speak-te" style="background: #ecfeff; border: 1px solid #a5f3fc; color: #0e7490; padding: 7px 14px; border-radius: 999px; font-weight: 700; font-size: 12.5px; cursor: pointer;">
            🔊 తెలుగులో సూచన వినండి (Speak Telugu)
          </button>
        </div>
        <div class="cn-alarm-actions">
          <button type="button" class="cn-btn-snooze" id="cn-global-btn-snooze">⏰ Snooze 5 Mins</button>
          <button type="button" class="cn-btn-take" id="cn-global-btn-take">✓ Take Medicine Now</button>
        </div>
        <button type="button" class="cn-btn-dismiss" id="cn-global-btn-dismiss">✕ Dismiss</button>
      </div>
    `;
    document.body.appendChild(wrap);

    document.getElementById('cn-global-btn-speak-te').onclick = () => {
      if (activeGlobalMed) speakAlarmMessage(activeGlobalMed, 'te');
    };
    document.getElementById('cn-global-btn-take').onclick = () => {
      if (activeGlobalMed) markGlobalMedTaken(activeGlobalMed);
      closeGlobalAlarm();
    };
    document.getElementById('cn-global-btn-snooze').onclick = () => {
      if (activeGlobalMed) scheduleSnooze(activeGlobalMed, 5);
      closeGlobalAlarm();
    };
    document.getElementById('cn-global-btn-dismiss').onclick = () => {
      closeGlobalAlarm();
    };
  }

  const recentTelegramAlerts = {};

  function sendTelegramAlarmNotification(med, opts = {}) {
    if (!med || !med.name) return;
    const key = String(med.id || med.name) + (opts.isTest ? '_test' : '');
    const now = Date.now();
    if (!opts.isTest && recentTelegramAlerts[key] && (now - recentTelegramAlerts[key]) < 15000) {
      return;
    }
    recentTelegramAlerts[key] = now;
    try {
      fetch(getApiUrl('/api/telegram/send-reminder'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: med.id,
          name: med.name,
          dose: med.dose || '1 Tablet',
          time: med.time || '',
          meal: med.meal || med.foodRelation || 'As prescribed',
          notes: med.notes || '',
          isTest: !!opts.isTest,
          isSnooze: !!opts.isSnooze
        })
      }).catch(() => {});
    } catch (e) {}
  }

  function showGlobalAlarm(med, opts = {}) {
    ensureGlobalAlarmModal();
    activeGlobalMed = med;
    isModalActive = true;
    const isTe = getActiveLanguage() === 'te';
    const teMeal = formatMealTelugu(med.meal || 'After Food');
    const teDose = formatDoseTelugu(med.dose || '1 Tablet');

    document.getElementById('cn-global-alarm-badge').textContent = isTe
      ? '🚨 మందుల అలారం మోగుతోంది'
      : '🚨 MEDICATION ALARM RINGING';
    document.getElementById('cn-global-time-label').textContent = isTe ? 'నిర్ణీత సమయం:' : 'Scheduled Time:';
    document.getElementById('cn-global-meal-label').textContent = isTe ? 'సూచన:' : 'Instruction:';
    document.getElementById('cn-global-btn-snooze').textContent = isTe ? '⏰ 5 నిమిషాలు స్నూజ్' : '⏰ Snooze 5 Mins';
    document.getElementById('cn-global-btn-take').textContent = isTe ? '✓ ఇప్పుడే మందు తీసుకోండి' : '✓ Take Medicine Now';
    document.getElementById('cn-global-btn-dismiss').textContent = isTe ? '✕ మూసివేయండి' : '✕ Dismiss';

    document.getElementById('cn-global-alarm-img').src = getMedPhotoSrc(med);
    document.getElementById('cn-global-alarm-name').textContent = med.name;
    document.getElementById('cn-global-alarm-dose').textContent = isTe ? teDose : (med.dose || '1 Tablet');
    document.getElementById('cn-global-alarm-time').textContent = med.time;
    document.getElementById('cn-global-alarm-meal').textContent = isTe ? teMeal : (med.meal || 'As prescribed');
    document.getElementById('cn-global-alarm-te-note').textContent = `🗣️ తెలుగు సూచన: ${med.name} (${teDose}) — ${teMeal}`;
    document.getElementById('carenest-global-alarm-modal').style.display = 'flex';

    startChimeLoop();
    speakAlarmMessage(med, isTe ? 'te' : 'en');
    sendDesktopNotification(med);
    startTitleFlash(med);
    vibrateDevice();
    sendTelegramAlarmNotification(med, opts);
  }

  function closeGlobalAlarm() {
    const modal = document.getElementById('carenest-global-alarm-modal');
    if (modal) modal.style.display = 'none';
    stopChimeLoop();
    stopSpeech();
    stopTitleFlash();
    activeGlobalMed = null;
    setModalActive(false);
  }

  function setModalActive(active) {
    isModalActive = active;
    if (!active && alarmQueue.length > 0) {
      const nextItem = alarmQueue.shift();
      setTimeout(() => dispatchAlarm(nextItem.med || nextItem, nextItem.opts || {}), 350);
    }
  }

  function dispatchAlarm(med, opts = {}) {
    if (!med) return;
    if (isModalActive) {
      if (!alarmQueue.some(q => (q.med ? q.med.id : q.id) === med.id)) {
        alarmQueue.push({ med, opts });
      }
      return;
    }
    if (typeof customAlarmHandler === 'function') {
      isModalActive = true;
      customAlarmHandler(med, opts);
    } else {
      showGlobalAlarm(med, opts);
    }
  }

  function checkScheduledAlarms() {
    const now = new Date();
    const todayKey = getLocalDateKey(now);
    const curMins = now.getHours() * 60 + now.getMinutes();
    const meds = getCurrentReminders();
    const triggeredMap = readTriggeredMap();
    const todayTriggered = triggeredMap[todayKey] || {};

    // 1. Check due Snoozed Alarms first
    const snoozes = readSnoozes();
    const nowMs = Date.now();
    const remainingSnoozes = [];
    let snoozesChanged = false;

    snoozes.forEach(sn => {
      if (nowMs >= sn.triggerAtMs) {
        snoozesChanged = true;
        const med = meds.find(m => m.id === sn.medId);
        if (med && (med.status || 'pending') === 'pending') {
          dispatchAlarm(med, { isSnooze: true });
        }
      } else {
        remainingSnoozes.push(sn);
      }
    });
    if (snoozesChanged) {
      writeSnoozes(remainingSnoozes);
      notifyStatusListeners();
    }

    // 2. Check Scheduled Medications
    if (Array.isArray(meds) && meds.length > 0) {
      meds.forEach(med => {
        if ((med.status || 'pending') !== 'pending') return;
        const medMins = parseMedTimeToMinutes(med.time);
        if (medMins === null) return;

        const fireKey = `${med.id}_${medMins}`;
        if (todayTriggered[fireKey]) return;

        const isExactMinute = (curMins === medMins);
        const isSessionCatchup = (
          sessionLastDateKey === todayKey &&
          sessionLastMinute !== null &&
          sessionLastMinute < medMins &&
          curMins > medMins &&
          (curMins - medMins) <= 5
        );

        if (isExactMinute || isSessionCatchup) {
          todayTriggered[fireKey] = Date.now();
          markAlarmTriggered(med, todayKey);
          dispatchAlarm(med);
        }
      });
    }

    sessionLastDateKey = todayKey;
    sessionLastMinute = curMins;
  }

  function initAutoUnlockGestures() {
    const onGesture = () => {
      unlockAudio(false, false);
      if (audioUnlocked) {
        document.removeEventListener('pointerdown', onGesture);
        document.removeEventListener('keydown', onGesture);
      }
    };
    document.addEventListener('pointerdown', onGesture, { passive: true });
    document.addEventListener('keydown', onGesture, { passive: true });
  }

  function startMonitor() {
    if (monitorInterval) return;

    const path = (window.location.pathname || '').toLowerCase();
    const isLoginPage = path.endsWith('/index.html') || path === '/';
    if (isLoginPage) return;

    initAutoUnlockGestures();
    syncBackgroundReminders();

    // Run check immediately and every 1 second
    checkScheduledAlarms();
    monitorInterval = setInterval(checkScheduledAlarms, 1000);

    // Refresh cached reminders occasionally on non-reminders pages
    setInterval(syncBackgroundReminders, 20000);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkScheduledAlarms();
      }
    });
    window.addEventListener('focus', checkScheduledAlarms);
  }

  window.CareNestAlarm = {
    TABLET_PHOTOS,
    getActiveLanguage,
    pickVoice,
    numberToTeluguWords,
    formatSpokenMedNameTelugu,
    formatSlotTelugu,
    formatTimeTelugu,
    formatTimeTeluguSpeech,
    formatDoseTelugu,
    formatDoseTeluguSpeech,
    formatMealTelugu,
    buildAlarmSpeechChunks,
    buildAlarmSpeechText,
    speakChunksSequentially,
    speakText,
    lastSpoken: null,
    getMedPhotoSrc,
    getLocalDateKey,
    parseMedTimeToMinutes,
    formatClockTime,
    formatDateToTimeShort,
    unlockAudio,
    playAlarmChime,
    startChimeLoop,
    stopChimeLoop,
    speakAlarmMessage,
    stopSpeech,
    startTitleFlash,
    stopTitleFlash,
    sendDesktopNotification,
    sendTelegramAlarmNotification,
    vibrateDevice,
    scheduleSnooze,
    removeSnoozeForMed,
    readSnoozes,
    markAlarmTriggered,
    clearTriggeredForMed,
    checkScheduledAlarms,
    setModalActive,
    getQueueLength: () => alarmQueue.length,
    onStatusChange: (fn) => {
      if (typeof fn === 'function') statusListeners.push(fn);
    },
    registerPageIntegration: ({ getReminders, onAlarmDue }) => {
      customRemindersProvider = getReminders;
      customAlarmHandler = onAlarmDue;
      checkScheduledAlarms();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startMonitor);
  } else {
    startMonitor();
  }
})();

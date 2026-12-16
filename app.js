/* Kavach — app logic. Plain JavaScript, no libraries. */
'use strict';

/* ---------- Words on screen, in both languages ---------- */
const T = {
  en: {
    skip: 'Skip to content', tagline: 'Your shield against scam messages',
    tabCheck: 'Check', tabLearn: 'Learn', tabQuiz: 'Practice', tabHelp: 'Got scammed?', tabHelpShort: 'Help',
    checkTitle: 'Got a strange message?',
    checkLead: 'Paste it below. Kavach checks it for common scam tricks in a second — right here on your phone. Nothing is sent anywhere.',
    msgLabel: 'The message (SMS, WhatsApp or email)', msgPh: 'Paste or type the message here…',
    paste: 'Paste', clear: 'Clear',
    senderToggle: 'Add who sent it (optional)', senderLabel: 'Sender number or name', senderPh: 'e.g. 98765 43210 or VM-SBIBNK',
    checkBtn: 'Check message', checking: 'Checking…', tryExample: 'Or try an example:',
    recent: 'Recent checks', clearAll: 'Clear all', savedNote: 'Saved only on this device.',
    learnTitle: '10 tricks scammers use in India', learnLead: 'Know the trick, and it stops working. Tap a card to see how it works and what to do.',
    how: 'How it works', spot: 'How to spot it', todo: 'What to do',
    quizTitle: 'Scam or real?', quizLead: 'Practise on 8 real-looking messages. Great to do together with parents.',
    helpTitle: 'Lost money or shared details?', helpLead: 'Don\'t feel ashamed — it happens to smart people every day. Act fast: the first hour matters most.',
    callTitle: 'Call the National Cyber Crime Helpline', callSub: 'Free, 24×7. Tap to call now.',
    rulesTitle: '6 golden rules',
    disclaimer: 'Kavach looks for common warning signs. It can miss new tricks and is not a guarantee. When in doubt, don\'t click, don\'t pay — ask someone you trust.',
    footer: 'Made for India · Works offline · Your messages never leave this device',
    installIOS: 'Tip: tap Share → Add to Home Screen to keep Kavach handy.', installMac: 'Tip: in Safari choose File → Add to Dock to keep Kavach handy.', installBtn: 'Install app',
    errEmpty: 'Please paste or type a message first.',
    errShort: 'That\'s very short. Paste the full message for a better check.',
    high: 'High risk — this looks like a scam', medium: 'Be careful — warning signs found', low: 'No common red flags found',
    highSub: 'Do not click, call back, pay or share anything.',
    mediumSub: 'Some parts look like known scam tricks. Verify before you act.',
    lowSub: 'That doesn\'t mean it\'s safe. If it asks for money, an OTP or a click, check with the company\'s official app or number.',
    meterLow: 'Low', meterMid: 'Careful', meterHigh: 'High',
    whyTitle: 'Why we think so', yourMsg: 'Your message (warning words highlighted)', nextTitle: 'What to do now',
    doHigh: ['Don\'t click any link or call any number in this message.', 'Never share an OTP, PIN, CVV or password — with anyone.', 'Block the sender and report it on Sanchar Saathi (Chakshu).', 'Already paid or shared details? Call 1930 right now.'],
    doMedium: ['Don\'t act in a hurry — a real company can wait.', 'Contact the company yourself using its official app or the number on your card/bill.', 'Ask a family member or friend to look at it too.'],
    doLow: ['Only use links and numbers you already trust.', 'If anything asks for money or an OTP later, check again.'],
    share: 'Warn family', more: n => `Show ${n} more reason${n > 1 ? 's' : ''}`, less: 'Show fewer', checkAnother: 'Check another', gotHelp: 'I already paid — help',
    shareText: (lvl, flags) => `Kavach check: ${lvl}.\n${flags ? 'Warning signs: ' + flags + '.\n' : ''}Never share OTP/PIN. Cyber fraud helpline: 1930.`,
    copied: 'Copied — paste it in your family group', copyFail: 'Could not copy. Please take a screenshot instead.',
    cleared: 'Recent checks cleared', clearConfirm: 'Delete all recent checks from this device?',
    pasteFail: 'Couldn\'t read the clipboard. Long-press in the box and choose Paste.',
    qOf: (i, n) => `Message ${i} of ${n}`, qScore: s => `Score: ${s}`,
    scamBtn: 'Scam', realBtn: 'Real', right: 'Correct!', wrong: 'Not quite.',
    wasScam: 'This was a scam.', wasReal: 'This was a real message.',
    next: 'Next message', seeScore: 'See my score',
    endTitle: (s, n) => `You got ${s} out of ${n}`,
    end: [ 'Keep practising — read the Learn cards and try again.', 'Good start! Read the Learn cards to sharpen your eye.', 'Very good! You spot most tricks.', 'Excellent! Scammers will have a hard time with you.' ],
    best: b => `Your best: ${b}`, again: 'Play again', newBest: 'New best score!',
    themeAuto: 'Theme: automatic', themeLight: 'Theme: light', themeDark: 'Theme: dark',
    ago: { now: 'just now', m: n => `${n} min ago`, h: n => `${n} h ago`, d: n => `${n} d ago` },
    level: { high: 'High risk', medium: 'Careful', low: 'Low' },
    steps: [
      ['Call 1930 immediately', 'Tell them the amount, time and the UPI ID or account it went to. Quick reports give the best chance of freezing the money.'],
      ['Report online at <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a>', 'Choose "Report Financial Fraud". Note down your complaint number.'],
      ['Call your bank and block cards / UPI', 'Use the number on the back of your card or in the bank\'s official app — never a number from the scam message.'],
      ['Uninstall unknown apps and change passwords', 'Remove AnyDesk, TeamViewer or any app installed because someone told you to. Change UPI PIN and net-banking password.'],
      ['Report the number on <a href="https://sancharsaathi.gov.in" target="_blank" rel="noopener">Sanchar Saathi (Chakshu)</a>', 'This helps the government block fraud numbers so others don\'t get the same call.'],
      ['Keep evidence', 'Take screenshots of messages, the caller\'s number and transaction IDs. Don\'t delete the chat.']
    ],
    golden: [
      ['🔑', 'Never share OTP, PIN, CVV or passwords — with anyone.'],
      ['📥', 'You never need a PIN or QR scan to RECEIVE money.'],
      ['👮', '"Digital arrest" is not real. Police don\'t arrest on video calls.'],
      ['🔗', 'Don\'t open links in unexpected messages. Use official apps.'],
      ['📵', 'Never install apps or share your screen because a caller asks.'],
      ['⏸️', 'Pause. Scammers rush you. Talk to family before you pay.']
    ]
  },
  hi: {
    skip: 'मुख्य भाग पर जाएँ', tagline: 'धोखाधड़ी वाले मैसेज से आपका कवच',
    tabCheck: 'जाँचें', tabLearn: 'सीखें', tabQuiz: 'अभ्यास', tabHelp: 'ठगी हुई?', tabHelpShort: 'मदद',
    checkTitle: 'कोई अजीब मैसेज आया है?',
    checkLead: 'उसे नीचे पेस्ट करें। कवच एक पल में आम धोखाधड़ी की चालें जाँचता है — यहीं आपके फ़ोन पर। कुछ भी कहीं नहीं भेजा जाता।',
    msgLabel: 'मैसेज (SMS, WhatsApp या ईमेल)', msgPh: 'मैसेज यहाँ पेस्ट या टाइप करें…',
    paste: 'पेस्ट', clear: 'हटाएँ',
    senderToggle: 'भेजने वाला जोड़ें (ज़रूरी नहीं)', senderLabel: 'भेजने वाले का नंबर या नाम', senderPh: 'जैसे 98765 43210 या VM-SBIBNK',
    checkBtn: 'मैसेज जाँचें', checking: 'जाँच हो रही है…', tryExample: 'या कोई उदाहरण आज़माएँ:',
    recent: 'हाल की जाँचें', clearAll: 'सब हटाएँ', savedNote: 'सिर्फ़ इसी डिवाइस पर सेव है।',
    learnTitle: 'भारत में ठगों की 10 चालें', learnLead: 'चाल पहचान ली, तो वह काम नहीं करती। कार्ड पर टैप करके देखें कि यह कैसे होता है और क्या करें।',
    how: 'यह कैसे होता है', spot: 'कैसे पहचानें', todo: 'क्या करें',
    quizTitle: 'धोखा या असली?', quizLead: '8 असली जैसे मैसेज पर अभ्यास करें। माता-पिता के साथ मिलकर करें।',
    helpTitle: 'पैसे गए या जानकारी दे दी?', helpLead: 'शर्मिंदा न हों — समझदार लोगों के साथ भी रोज़ होता है। जल्दी करें: पहला घंटा सबसे ज़रूरी है।',
    callTitle: 'राष्ट्रीय साइबर अपराध हेल्पलाइन पर कॉल करें', callSub: 'मुफ़्त, 24×7। अभी कॉल करने के लिए टैप करें।',
    rulesTitle: '6 सुनहरे नियम',
    disclaimer: 'कवच आम ख़तरे के संकेत ढूँढता है। नई चालें छूट सकती हैं, यह कोई गारंटी नहीं है। शक हो तो क्लिक न करें, पैसे न भेजें — किसी भरोसेमंद से पूछें।',
    footer: 'भारत के लिए · ऑफ़लाइन चलता है · आपके मैसेज इसी डिवाइस पर रहते हैं',
    installIOS: 'सुझाव: Share → Add to Home Screen दबाकर कवच को होम स्क्रीन पर रखें।', installMac: 'सुझाव: Safari में File → Add to Dock चुनकर कवच को Dock में रखें।', installBtn: 'ऐप इंस्टॉल करें',
    errEmpty: 'पहले कोई मैसेज पेस्ट या टाइप करें।',
    errShort: 'यह बहुत छोटा है। बेहतर जाँच के लिए पूरा मैसेज पेस्ट करें।',
    high: 'ज़्यादा ख़तरा — यह धोखाधड़ी लगती है', medium: 'सावधान — ख़तरे के संकेत मिले', low: 'आम ख़तरे के संकेत नहीं मिले',
    highSub: 'क्लिक न करें, वापस कॉल न करें, पैसे न भेजें, कुछ शेयर न करें।',
    mediumSub: 'कुछ हिस्से जानी-पहचानी ठगी जैसे हैं। कुछ करने से पहले पुष्टि करें।',
    lowSub: 'इसका मतलब यह नहीं कि यह सुरक्षित है। अगर पैसे, OTP या क्लिक माँगे, तो कंपनी के आधिकारिक ऐप या नंबर से पूछें।',
    meterLow: 'कम', meterMid: 'सावधान', meterHigh: 'ज़्यादा',
    whyTitle: 'हमें ऐसा क्यों लगा', yourMsg: 'आपका मैसेज (ख़तरे वाले शब्द हाइलाइट)', nextTitle: 'अब क्या करें',
    doHigh: ['इस मैसेज का कोई लिंक न खोलें, कोई नंबर न मिलाएँ।', 'OTP, PIN, CVV या पासवर्ड किसी को भी न दें।', 'भेजने वाले को ब्लॉक करें और संचार साथी (चक्षु) पर रिपोर्ट करें।', 'पैसे भेज दिए या जानकारी दे दी? अभी 1930 पर कॉल करें।'],
    doMedium: ['जल्दबाज़ी न करें — असली कंपनी इंतज़ार कर सकती है।', 'कंपनी के आधिकारिक ऐप या कार्ड/बिल पर लिखे नंबर से ख़ुद संपर्क करें।', 'परिवार या दोस्त को भी दिखाएँ।'],
    doLow: ['सिर्फ़ उन्हीं लिंक और नंबरों का इस्तेमाल करें जिन पर आपको पहले से भरोसा है।', 'आगे कभी पैसे या OTP माँगे, तो दोबारा जाँचें।'],
    share: 'परिवार को सावधान करें', more: n => `${n} और कारण देखें`, less: 'कम दिखाएँ', checkAnother: 'दूसरा जाँचें', gotHelp: 'पैसे चले गए — मदद',
    shareText: (lvl, flags) => `कवच जाँच: ${lvl}।\n${flags ? 'ख़तरे के संकेत: ' + flags + '।\n' : ''}OTP/PIN कभी शेयर न करें। साइबर फ़्रॉड हेल्पलाइन: 1930`,
    copied: 'कॉपी हो गया — परिवार के ग्रुप में पेस्ट करें', copyFail: 'कॉपी नहीं हो सका। कृपया स्क्रीनशॉट लें।',
    cleared: 'हाल की जाँचें हटा दी गईं', clearConfirm: 'इस डिवाइस से सारी हाल की जाँचें हटाएँ?',
    pasteFail: 'क्लिपबोर्ड नहीं पढ़ सके। बॉक्स में देर तक दबाएँ और Paste चुनें।',
    qOf: (i, n) => `मैसेज ${i} / ${n}`, qScore: s => `स्कोर: ${s}`,
    scamBtn: 'धोखा', realBtn: 'असली', right: 'सही!', wrong: 'नहीं।',
    wasScam: 'यह धोखाधड़ी थी।', wasReal: 'यह असली मैसेज था।',
    next: 'अगला मैसेज', seeScore: 'मेरा स्कोर देखें',
    endTitle: (s, n) => `${n} में से ${s} सही`,
    end: [ 'अभ्यास करते रहें — "सीखें" के कार्ड पढ़ें और फिर से खेलें।', 'अच्छी शुरुआत! "सीखें" के कार्ड पढ़कर नज़र और तेज़ करें।', 'बहुत बढ़िया! आप ज़्यादातर चालें पकड़ लेते हैं।', 'शानदार! ठगों के लिए आपको फँसाना मुश्किल है।' ],
    best: b => `आपका सबसे अच्छा: ${b}`, again: 'फिर से खेलें', newBest: 'नया सबसे अच्छा स्कोर!',
    themeAuto: 'थीम: अपने-आप', themeLight: 'थीम: लाइट', themeDark: 'थीम: डार्क',
    ago: { now: 'अभी', m: n => `${n} मिनट पहले`, h: n => `${n} घंटे पहले`, d: n => `${n} दिन पहले` },
    level: { high: 'ज़्यादा ख़तरा', medium: 'सावधान', low: 'कम' },
    steps: [
      ['तुरंत 1930 पर कॉल करें', 'रकम, समय और जिस UPI ID या खाते में पैसा गया, वह बताएँ। जल्दी रिपोर्ट करने से पैसा रोके जाने की संभावना सबसे ज़्यादा होती है।'],
      ['<a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a> पर ऑनलाइन शिकायत करें', '"Report Financial Fraud" चुनें। अपना शिकायत नंबर लिख लें।'],
      ['बैंक को फ़ोन करें, कार्ड / UPI ब्लॉक करवाएँ', 'कार्ड के पीछे या बैंक के आधिकारिक ऐप वाला नंबर ही इस्तेमाल करें — ठगी वाले मैसेज का नंबर कभी नहीं।'],
      ['अनजान ऐप हटाएँ और पासवर्ड बदलें', 'AnyDesk, TeamViewer या किसी के कहने पर डाला गया ऐप हटाएँ। UPI PIN और नेट-बैंकिंग पासवर्ड बदलें।'],
      ['<a href="https://sancharsaathi.gov.in" target="_blank" rel="noopener">संचार साथी (चक्षु)</a> पर नंबर रिपोर्ट करें', 'इससे सरकार फ़्रॉड नंबर बंद कर पाती है, ताकि दूसरों को वही कॉल न आए।'],
      ['सबूत सँभालकर रखें', 'मैसेज, कॉल करने वाले का नंबर और ट्रांज़ैक्शन ID के स्क्रीनशॉट लें। चैट डिलीट न करें।']
    ],
    golden: [
      ['🔑', 'OTP, PIN, CVV या पासवर्ड किसी को भी न दें।'],
      ['📥', 'पैसे पाने के लिए कभी PIN या QR स्कैन की ज़रूरत नहीं होती।'],
      ['👮', '"डिजिटल अरेस्ट" असली नहीं है। पुलिस वीडियो कॉल पर गिरफ़्तार नहीं करती।'],
      ['🔗', 'अनचाहे मैसेज के लिंक न खोलें। आधिकारिक ऐप इस्तेमाल करें।'],
      ['📵', 'किसी कॉल करने वाले के कहने पर ऐप इंस्टॉल या स्क्रीन शेयर न करें।'],
      ['⏸️', 'रुकें। ठग जल्दी मचाते हैं। पैसे भेजने से पहले परिवार से बात करें।']
    ]
  }
};

/* ---------- Small helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem('kavach.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('kavach.' + k, JSON.stringify(v)); } catch { /* private mode / full */ } }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let lang = store.get('lang', null) || ((navigator.language || '').toLowerCase().startsWith('hi') ? 'hi' : 'en');
const t = k => T[lang][k];

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('.seg-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.title = lang === 'hi' ? 'कवच — धोखाधड़ी वाले मैसेज जाँचें' : 'Kavach — Check scam messages';
  renderSamples();
  renderHistory();
  renderLearn();
  renderHelp();
  renderQuiz();
  if (lastResult) renderResult(lastResult, false);
  updateThemeBtn();
  renderInstall();
}

/* ---------- Theme ---------- */
const THEMES = ['auto', 'light', 'dark'];
let theme = store.get('theme', 'auto');
function applyTheme() {
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  updateThemeBtn();
}
function updateThemeBtn() {
  const b = $('#themeBtn');
  b.dataset.mode = theme;
  const label = t('theme' + theme[0].toUpperCase() + theme.slice(1));
  b.setAttribute('aria-label', label);
  b.title = label;
}

/* ---------- Router (tabs) ---------- */
const VIEWS = ['check', 'learn', 'quiz', 'help'];
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'check';
  VIEWS.forEach(name => { $('#view-' + name).hidden = name !== v; });
  $$('.tab').forEach(a => { if (a.dataset.view === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  return v;
}
window.addEventListener('hashchange', () => {
  route();
  window.scrollTo(0, 0);
  $('#main').focus({ preventScroll: true });
});

/* ---------- Check screen ---------- */
const msgEl = $('#msg');
const senderEl = $('#sender');
const errEl = $('#msgErr');
let lastResult = null;

function setErr(msg) {
  errEl.textContent = msg || '';
  errEl.hidden = !msg;
  if (msg) msgEl.setAttribute('aria-invalid', 'true'); else msgEl.removeAttribute('aria-invalid');
}
function syncTools() {
  $('#clearBtn').hidden = !msgEl.value;
  $('#pasteBtn').hidden = !!msgEl.value || !(navigator.clipboard && navigator.clipboard.readText);
}

function renderSamples() {
  $('#sampleChips').innerHTML = SAMPLES.map(s =>
    `<button type="button" class="chip${s.id === 'real' ? ' real' : ''}" data-sample="${s.id}">${esc(s[lang])}</button>`).join('');
}

function highlight(text, ranges) {
  // merge overlapping ranges
  const r = ranges.map(x => [x[0], x[1]]).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const x of r) {
    const last = merged[merged.length - 1];
    if (last && x[0] <= last[1]) last[1] = Math.max(last[1], x[1]);
    else merged.push(x);
  }
  let out = '', i = 0;
  for (const [s, e] of merged) {
    out += esc(text.slice(i, s)) + '<mark>' + esc(text.slice(s, e)) + '</mark>';
    i = e;
  }
  return out + esc(text.slice(i));
}

const ICONS = {
  high: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".5" fill="currentColor"/></svg>',
  medium: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><circle cx="12" cy="16.5" r=".5" fill="currentColor"/></svg>',
  low: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.5 9.5"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
  again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>'
};

function renderResult(res, animate = true) {
  const { text, sender, out } = res;
  const lvl = out.level;
  const specificLink = out.flags.some(f => ['short', 'tld', 'lookalike', 'ip', 'apk', 'chat'].includes(f.id));
  const shown = out.flags.filter(f => !(f.id === 'link' && specificLink));
  const extra = Math.max(0, shown.length - 3);
  const flagsHtml = shown.map((f, i) => {
    const [title, desc] = f[lang];
    return `<li class="flag ${f.w >= 20 ? 'sev-high' : 'sev-mid'}"${i >= 3 ? ' data-extra hidden' : ''}><span class="flag-dot" aria-hidden="true">!</span><div><p class="flag-title">${esc(title)}</p><p class="flag-desc">${esc(desc)}</p></div></li>`;
  }).join('');
  const todo = t(lvl === 'high' ? 'doHigh' : lvl === 'medium' ? 'doMedium' : 'doLow');
  const pos = Math.max(3, Math.min(97, out.score));
  const box = $('#result');
  box.innerHTML = `
    <article class="verdict ${lvl}" aria-labelledby="v-title">
      <div class="v-head">
        <div class="v-icon">${ICONS[lvl]}</div>
        <div>
          <h2 class="v-title" id="v-title">${esc(t(lvl))}</h2>
          <p class="v-sub">${esc(t(lvl + 'Sub'))}</p>
        </div>
      </div>
      <div class="meter" role="img" aria-label="${esc(t('level')[lvl])}: ${out.score}/100">
        <div class="meter-track"><span class="meter-dot" style="left:${animate ? 0 : pos}%"></span></div>
        <div class="meter-labels" aria-hidden="true"><span style="left:10%">${esc(t('meterLow'))}</span><span style="left:35%">${esc(t('meterMid'))}</span><span style="left:75%">${esc(t('meterHigh'))}</span></div>
      </div>
      <div class="v-body">
        ${out.flags.length ? `<section><h3 class="v-section-title">${esc(t('whyTitle'))}</h3><ul class="flags">${flagsHtml}</ul>${extra ? `<button type="button" class="link-btn more-btn" data-act="more" aria-expanded="false">${esc(t('more')(extra))}</button>` : ''}</section>` : ''}
        ${out.ranges.length ? `<section><h3 class="v-section-title">${esc(t('yourMsg'))}</h3><blockquote class="quote">${highlight(text, out.ranges)}</blockquote></section>` : ''}
        <section><h3 class="v-section-title">${esc(t('nextTitle'))}</h3><ol class="todo">${todo.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>
        <div class="v-actions">
          ${lvl !== 'low' ? `<button type="button" class="btn primary" data-act="share">${ICONS.share}<span>${esc(t('share'))}</span></button>` : ''}
          <button type="button" class="btn ghost" data-act="another">${ICONS.again}<span>${esc(t('checkAnother'))}</span></button>
          ${lvl === 'high' ? `<a class="btn ghost" href="#help">${ICONS.phone}<span>${esc(t('gotHelp'))}</span></a>` : ''}
        </div>
      </div>
    </article>`;
  if (animate) requestAnimationFrame(() => requestAnimationFrame(() => { const d = $('.meter-dot', box); if (d) d.style.left = pos + '%'; }));
}

function runCheck(e) {
  if (e) e.preventDefault();
  const text = msgEl.value.trim();
  const sender = senderEl.value.trim();
  if (!text) { setErr(t('errEmpty')); msgEl.focus(); return; }
  if (text.replace(/\s/g, '').length < 12) { setErr(t('errShort')); msgEl.focus(); return; }
  setErr('');
  const btn = $('#checkBtn');
  btn.disabled = true;
  $('span', btn).textContent = t('checking');
  // A short pause so the check feels deliberate and the button gives feedback.
  setTimeout(() => {
    const out = analyze(text, sender);
    lastResult = { text, sender, out };
    renderResult(lastResult);
    saveHistory(text, sender, out);
    btn.disabled = false;
    $('span', btn).textContent = t('checkBtn');
    const r = $('#result');
    // Only scroll when the result's top is out of view, so the page doesn't jump needlessly.
    if (r.getBoundingClientRect().top > innerHeight * 0.55) r.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    r.focus({ preventScroll: true });
  }, 350);
}

/* ---------- History ---------- */
function saveHistory(text, sender, out) {
  let h = store.get('history', []);
  h = h.filter(x => x.text !== text);
  h.unshift({ id: Date.now(), text, sender, score: out.score, level: out.level, at: Date.now() });
  store.set('history', h.slice(0, 20));
  renderHistory();
}
function ago(ts) {
  const a = t('ago'), s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return a.now;
  if (s < 3600) return a.m(Math.floor(s / 60));
  if (s < 86400) return a.h(Math.floor(s / 3600));
  return a.d(Math.floor(s / 86400));
}
function renderHistory() {
  const h = store.get('history', []);
  $('#historyBox').hidden = !h.length;
  $('#historyList').innerHTML = h.map(x => `
    <li><button type="button" class="h-item" data-hid="${x.id}">
      <span class="h-badge ${x.level}">${esc(t('level')[x.level])}</span>
      <span class="h-text">${esc(x.text.replace(/\s+/g, ' '))}</span>
      <span class="h-time">${esc(ago(x.at))}</span>
    </button></li>`).join('');
}

/* ---------- Learn ---------- */
function renderLearn() {
  const open = new Set($$('.l-card.open').map(c => c.dataset.id));
  $('#learnGrid').innerHTML = SCAM_TYPES.map(s => {
    const c = s[lang], isOpen = open.has(s.id);
    return `<article class="card l-card${isOpen ? ' open' : ''}" data-id="${s.id}">
      <button type="button" class="l-head" aria-expanded="${isOpen}" aria-controls="lb-${s.id}">
        <span class="l-emoji" aria-hidden="true">${s.icon}</span>
        <span class="l-title">${esc(c.t)}</span>
        <svg class="l-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="l-body" id="lb-${s.id}" ${isOpen ? '' : 'inert'}><div class="l-inner"><dl>
        <dt>${esc(t('how'))}</dt><dd>${esc(c.how)}</dd>
        <dt>${esc(t('spot'))}</dt><dd>${esc(c.spot)}</dd>
        <dt>${esc(t('todo'))}</dt><dd class="do">${esc(c.do)}</dd>
      </dl></div></div>
    </article>`;
  }).join('');
}

/* ---------- Quiz ---------- */
const QUIZ_LEN = 8;
let quiz = null;
function newQuiz() {
  // Always a fair mix: 3 real messages and 5 scams, shuffled.
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const idx = QUIZ.map((q, i) => i);
  const real = shuffle(idx.filter(i => !QUIZ[i].scam)).slice(0, 3);
  const scam = shuffle(idx.filter(i => QUIZ[i].scam)).slice(0, QUIZ_LEN - real.length);
  const pool = shuffle([...real, ...scam]);
  quiz = { order: pool, i: 0, score: 0, answered: null, newBest: false };
}
function renderQuiz() {
  if (!quiz) newQuiz();
  const box = $('#quizBox');
  const n = quiz.order.length;
  if (quiz.i >= n) {
    const s = quiz.score, best = store.get('quizBest', 0);
    const msgIdx = s <= 3 ? 0 : s <= 5 ? 1 : s <= 7 ? 2 : 3;
    box.innerHTML = `<div class="q-end">
      <div aria-hidden="true" style="font-size:44px">${s === n ? '🏆' : s >= 6 ? '🛡️' : '📚'}</div>
      <div class="q-big">${s}/${n}</div>
      <h2 class="h2">${esc(t('endTitle')(s, n))}</h2>
      <p>${esc(t('end')[msgIdx])}<br><span class="muted small">${esc(quiz.newBest ? t('newBest') : t('best')(best))}</span></p>
      <button type="button" class="btn primary" data-q="again">${ICONS.again}<span>${esc(t('again'))}</span></button>
    </div>`;
    return;
  }
  const q = QUIZ[quiz.order[quiz.i]];
  const a = quiz.answered;
  const correct = a != null && a === q.scam;
  box.innerHTML = `
    <div class="q-top"><span class="q-count">${esc(t('qOf')(quiz.i + 1, n))}</span><span class="q-score">${esc(t('qScore')(quiz.score))}</span></div>
    <div class="q-progress" aria-hidden="true"><span style="width:${(quiz.i / n) * 100}%"></span></div>
    <div class="bubble" lang="${/[ऀ-ॿ]/.test(q.text) ? 'hi' : 'en'}">${esc(q.text)}</div>
    <div class="q-btns">
      <button type="button" class="q-btn scam${a === true ? ' chosen' : ''}" data-q="scam" ${a != null ? 'disabled' : ''}>${ICONS.high}<span>${esc(t('scamBtn'))}</span></button>
      <button type="button" class="q-btn real${a === false ? ' chosen' : ''}" data-q="real" ${a != null ? 'disabled' : ''}>${ICONS.low}<span>${esc(t('realBtn'))}</span></button>
    </div>
    ${a != null ? `<div class="q-feedback ${correct ? 'right' : 'wrong'}" role="status">
        <strong>${esc(correct ? t('right') : t('wrong'))} ${esc(q.scam ? t('wasScam') : t('wasReal'))}</strong>
        <p>${esc(q[lang])}</p>
      </div>
      <button type="button" class="btn primary q-next" data-q="next">${esc(quiz.i + 1 >= n ? t('seeScore') : t('next'))}</button>` : ''}`;
}
function answerQuiz(isScam) {
  if (quiz.answered != null) return;
  const q = QUIZ[quiz.order[quiz.i]];
  quiz.answered = isScam;
  if (isScam === q.scam) quiz.score++;
  renderQuiz();
  const next = $('[data-q="next"]');
  if (next) next.focus({ preventScroll: true });
  const fb = $('.q-feedback');
  if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function nextQuiz() {
  quiz.i++;
  quiz.answered = null;
  if (quiz.i >= quiz.order.length) {
    const best = store.get('quizBest', 0);
    if (quiz.score > best) { store.set('quizBest', quiz.score); quiz.newBest = true; }
  }
  renderQuiz();
  const first = $('#quizBox button');
  if (first) first.focus({ preventScroll: true });
}

/* ---------- Help ---------- */
function renderHelp() {
  $('#helpSteps').innerHTML = t('steps').map(([h, p]) => `<li><div><h3>${h}</h3><p>${esc(p)}</p></div></li>`).join('');
  $('#goldenRules').innerHTML = t('golden').map(([i, s]) => `<li><span aria-hidden="true">${i}</span><span>${esc(s)}</span></li>`).join('');
}

/* ---------- Share ---------- */
async function shareResult() {
  if (!lastResult) return;
  const out = lastResult.out;
  const flags = out.flags.slice(0, 3).map(f => f[lang][0]).join(', ');
  const text = t('shareText')(t(out.level), flags);
  if (navigator.share) {
    try { await navigator.share({ text }); return; } catch (err) { if (err && err.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); toast(t('copied')); }
  catch { toast(t('copyFail')); }
}

/* ---------- Install hint ---------- */
let installEvt = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; renderInstall(); });
function renderInstall() {
  const box = $('#installHint'), txt = $('#installText'), btn = $('#installBtn');
  if (standalone) { box.hidden = true; return; }
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMacSafari = /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua) && !isIOS;
  if (installEvt) { txt.textContent = ''; btn.textContent = t('installBtn'); btn.hidden = false; box.hidden = false; }
  else if (isIOS) { txt.textContent = t('installIOS'); btn.hidden = true; box.hidden = false; }
  else if (isMacSafari) { txt.textContent = t('installMac'); btn.hidden = true; box.hidden = false; }
  else box.hidden = true;
}
$('#installBtn').addEventListener('click', async () => {
  if (!installEvt) return;
  installEvt.prompt();
  try { await installEvt.userChoice; } catch {}
  installEvt = null; renderInstall();
});

/* ---------- Events ---------- */
$('#checkForm').addEventListener('submit', runCheck);
msgEl.addEventListener('input', () => { syncTools(); if (!errEl.hidden) setErr(''); });
msgEl.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) runCheck(e); });
$('#clearBtn').addEventListener('click', () => {
  msgEl.value = ''; senderEl.value = ''; setErr(''); syncTools();
  $('#result').innerHTML = ''; lastResult = null; msgEl.focus();
});
$('#pasteBtn').addEventListener('click', async () => {
  try { const s = await navigator.clipboard.readText(); if (s) { msgEl.value = s; syncTools(); msgEl.focus(); } }
  catch { toast(t('pasteFail')); msgEl.focus(); }
});
$('#sampleChips').addEventListener('click', e => {
  const b = e.target.closest('[data-sample]');
  if (!b) return;
  const s = SAMPLES.find(x => x.id === b.dataset.sample);
  msgEl.value = s.text;
  senderEl.value = s.sender || '';
  $('#senderBox').open = !!s.sender;
  syncTools();
  runCheck();
});
$('#result').addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  if (b.dataset.act === 'share') shareResult();
  if (b.dataset.act === 'more') {
    const open = b.getAttribute('aria-expanded') !== 'true';
    $$('[data-extra]', $('#result')).forEach(li => { li.hidden = !open; });
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? t('less') : t('more')($$('[data-extra]', $('#result')).length);
  }
  if (b.dataset.act === 'another') {
    msgEl.value = ''; senderEl.value = ''; syncTools();
    $('#result').innerHTML = ''; lastResult = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    msgEl.focus({ preventScroll: true });
  }
});
$('#historyList').addEventListener('click', e => {
  const b = e.target.closest('[data-hid]');
  if (!b) return;
  const x = store.get('history', []).find(h => String(h.id) === b.dataset.hid);
  if (!x) return;
  msgEl.value = x.text; senderEl.value = x.sender || '';
  $('#senderBox').open = !!x.sender;
  syncTools(); runCheck();
});
$('#clearHistory').addEventListener('click', () => {
  if (!confirm(t('clearConfirm'))) return;
  store.set('history', []); renderHistory(); toast(t('cleared'));
});
$('#learnGrid').addEventListener('click', e => {
  const head = e.target.closest('.l-head');
  if (!head) return;
  const card = head.closest('.l-card');
  const open = !card.classList.contains('open');
  card.classList.toggle('open', open);
  head.setAttribute('aria-expanded', String(open));
  const body = $('.l-body', card);
  if (open) body.removeAttribute('inert'); else body.setAttribute('inert', '');
});
$('#quizBox').addEventListener('click', e => {
  const b = e.target.closest('[data-q]');
  if (!b) return;
  const k = b.dataset.q;
  if (k === 'scam') answerQuiz(true);
  else if (k === 'real') answerQuiz(false);
  else if (k === 'next') nextQuiz();
  else if (k === 'again') { newQuiz(); renderQuiz(); $('#quizBox button').focus({ preventScroll: true }); }
});
$$('.seg-btn').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; store.set('lang', lang); applyLang();
}));
$('#themeBtn').addEventListener('click', () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
  store.set('theme', theme); applyTheme(); toast($('#themeBtn').title);
});

/* ---------- Start ---------- */
route();
applyTheme();
applyLang();
syncTools();

// Links like ?example=kyc open the app with that example already checked (handy for sharing a demo).
const ex = new URLSearchParams(location.search).get('example');
const exSample = SAMPLES.find(s => s.id === ex);
if (exSample) {
  msgEl.value = exSample.text; senderEl.value = exSample.sender || '';
  $('#senderBox').open = !!exSample.sender;
  syncTools(); runCheck();
}

// Offline support (works when served over https or localhost)
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

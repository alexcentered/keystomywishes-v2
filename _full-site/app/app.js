/* Keys To My Wishes demo. localStorage only. No network, no passwords stored. */
(function () {
  var KEY = 'ktmw-demo-v3';
  var REAL = 'https://keystomywishes.com/login';
  var embed = new URLSearchParams(location.search).get('embed');
  var ui = { editing: null, id: null, files: [], album: null };
  var state;

  var SUGGESTIONS = ['Employment info','Passwords','Health insurance','Doctor','Medications','Life insurance','Funeral preferences','Heirlooms','Subscriptions','Social media accounts'];
  var FREQS = [
    { id: 'daily', label: 'Daily' },
    { id: 'mwf', label: 'Mon · Wed · Fri' },
    { id: 'tts', label: 'Tue · Thu · Sat' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'quarterly', label: 'Quarterly' },
    { id: 'yearly', label: 'Yearly' }
  ];
  var ORG = [
    ['newly-added','Newly Added','Anything you thought of after the last time you sat down with this.'],
    ['my-story','My Story','A short account of your life, in your own words.'],
    ['organizer','Personal Affairs Organizer','How to use this booklet and where the newest copy lives.'],
    ['why','Why This Organizer','Why you filled it out, and what you hope it saves your people.'],
    ['mission','Our Mission','A note about Keys To My Wishes, if you want your family to know who holds the digital copy.'],
    ['ice','In Case of Emergency','Who to call first, allergies, medicines, and where the ICE sheet is posted.'],
    ['me','My Information','Legal name, birthday, IDs, and how to reach you.'],
    ['children','Children','Guardians you would want, schools, doctors, and routines.'],
    ['pets','Pets','Vet, food, medicines, and who should take each animal.'],
    ['employment','Employment','Employer, benefits contact, and where pay stubs are.'],
    ['poa','Power of Attorney','Who holds it, and which drawer or vault the original is in.'],
    ['attorney','Attorney','Name, firm, and what they already have on file.'],
    ['insurance','Insurance','Health, life, home, and auto policies and where the cards are.'],
    ['banks','Bank Accounts','Institutions and where to find account numbers. Do not put a full live password here.'],
    ['digital','Password/Digital Accounts','Where the password manager lives, and the recovery plan.'],
    ['cards','Credit Cards','Issuers and who should be told to close them.'],
    ['cars','Automobiles','Title location, loans, and where the keys are.'],
    ['business','Business Owned','Entities, partners, and who can keep the doors open.'],
    ['jewelry','Jewelry','What matters, what is insured, and where it is kept.'],
    ['heirlooms','Heirlooms','Who should receive each piece, and the story that goes with it.'],
    ['collectibles','Collectibles','What is valuable and what is only sentimental.'],
    ['property','Real Estate','Deeds, mortgages, and property managers.'],
    ['upon-death','Upon My Death Do This','The first week: who to call, what to cancel, what not to throw away.'],
    ['trust','Trust','Trustee, date, and where the signed copy is.'],
    ['will','Will','Date, attorney, and where the original is stored.'],
    ['incap','Incapacitation','Who may speak for you, and what “incapacitated” means to you.'],
    ['people','Friends and Family','People to tell, with the phone numbers your executor will not have.'],
    ['cherished','Cherished Memories With','The stories you do not want reduced to a form.'],
    ['obituary','Obituary','A draft, or the facts you want included.'],
    ['final','My Final Wishes','Service, burial or cremation, music, and what you do not want.']
  ];
  var FAQ = [
    ['What is a check-in?','You pick how often Keys To My Wishes should hear from you. One tap on Check-In says you are OK. This demo records that tap only in this browser.'],
    ['What if I miss a check-in?','In the real product, a missed check-in starts Break the Glass: a text to you, then a call, then your emergency contacts in the order you set. Nothing is released until that process confirms a catastrophic event.'],
    ['What is Break the Glass?','The escalation used before any wish is released. You are contacted first. Emergency contacts are contacted only if you cannot be reached. Release happens only after confirmation.'],
    ['Will you text me before calling?','Yes. The timeline in this demo is text, then call, then emergency contacts. The hours between those steps are settings you can change.'],
    ['What is the difference between Share and Release?','Share lets a chosen person see a wish while you are alive, if you give them access. Release happens only after incapacity or death is confirmed, on the timing you set for that wish.'],
    ['Can emergency contacts see my vault?','No. Being an emergency contact does not open your wishes. They see an item only if you shared it or it was released to them.'],
    ['How many emergency contacts can I name?','Up to three, shown in the order they would be called. Phone or email is required for every contact.'],
    ['Can I leave something to a friend without my family knowing?','Yes. Only the people you mark on that wish are told about it.'],
    ['Are passwords in wishes encrypted?','In the real app, wish contents are stored with 256-bit encryption and Keys To My Wishes cannot read them. This demo never sends them anywhere. It also refuses to save a password unless the text starts with “demo”, so a real password is not kept.'],
    ['Is this the real app?','No. This is a static preview. Use “Open the real app” to go to keystomywishes.com. Do not type a real password here.'],
    ['How does the 14-day trial work?','Every service plan starts with 14 days free. This demo shows a sample trial clock. It cannot bill you.'],
    ['What is the printable organizer?','The same sections as the 36-page Personal Affairs Organizer: a checklist here, and a print view for paper. The books and PDF are sold separately.'],
    ['Can my profile use a country other than the United States?','Yes. Country is its own field. State, province, or region is free text.'],
    ['Does this replace 911?','No. In an emergency, call your local emergency number. Check-ins are not a monitoring service.'],
    ['What does two-factor authentication do?','A second step at sign-in. The switch in this demo only shows that choice. It does not enroll a real device.'],
    ['Can someone request access while I am alive?','They can request shared access with a code you give them. That is not the same as release, which waits for confirmation that you are incapacitated or have died.'],
    ['How do incapacity and death differ on a wish?','Each wish has both timings: do nothing, immediately, or after a number of days. You can release to different people by sharing the wish only with them.'],
    ['How are memories different from wishes?','Memories are albums of photos, video, and notes about how you want to be remembered, with the same release rules.'],
    ['Can I change the check-in schedule?','Yes. Daily, three times a week, weekly, monthly, quarterly, or yearly. The next due date updates from your last check-in.'],
    ['Who operates Keys To My Wishes?','Keys To My Wishes was started by software developer Randall Arnwine. Support is support@keystomywishes.com and 747-774-0966.']
  ];
  var HELP = {
    dashboard: 'Your readiness score is the share of setup steps this demo can see. It is not a legal or medical score.',
    wishes: 'Name the wish, optionally use a suggestion, then set instructions, release timing, a file name, and who it is shared with. Save stays off until the wish has a name.',
    contacts: 'Phone or email is required. At most three people can be emergency contacts, in the order shown.',
    memories: 'An album is a set of memory names plus release rules. Files are not uploaded.',
    checkin: 'Check-In records the time in this browser and moves the next due date. Nothing is texted.',
    glass: 'This timeline is a preview of the real escalation. Changing the hours does not contact anyone.',
    shared: 'An empty state is normal. The demo code DEMO-SHARE opens one example from a fictional household.',
    released: 'Nothing is released until a code is entered. The demo code is DEMO-RELEASE.',
    organizer: 'Check a section when the paper or PDF copy has it. Print view is the checklist, not the bound book.',
    profile: 'Country is not limited to the United States. This record stays on this device.',
    security: 'Password rules are shown so you can test them. The value is cleared and is not saved.',
    plan: 'Prices match the public site. The card form is a demo and is not stored.',
    invite: 'Invitations are listed here only. No message is sent.',
    issue: 'Reports stay in this browser. For a real issue, email support@keystomywishes.com.',
    help: 'Short answers for the demo. The live Privacy Policy and Terms are on keystomywishes.com and are still the 2021 pages.'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() { return Math.random().toString(36).slice(2, 10); }
  function daysAgo(n) { return new Date(Date.now() - n * 86400000).toISOString(); }
  function seed() {
    return {
      v: 3,
      entered: false,
      profile: {
        first: 'Jordan', last: 'Hale', phone: '747-555-0142', email: 'jordan.hale.demo@example.com',
        address: '1842 Laurel Canyon Blvd', address2: 'Demo unit', city: 'Los Angeles', state: 'CA',
        country: 'United States', zip: '90046', timezone: 'America/Los_Angeles',
        notes: 'Demo profile. These are not a real customer’s details.'
      },
      contacts: [
        { id: 'c1', first: 'Sam', last: 'Hale', phone: '747-555-0198', email: 'sam.hale.demo@example.com', emergency: true, emergencyOrder: 1 },
        { id: 'c2', first: 'Priya', last: 'Shah', phone: '747-555-0174', email: 'priya.shah.demo@example.com', emergency: true, emergencyOrder: 2 },
        { id: 'c3', first: 'Chris', last: 'Nguyen', phone: '', email: 'chris.nguyen.demo@example.com', emergency: true, emergencyOrder: 3 },
        { id: 'c4', first: 'Riley', last: 'Chen', phone: '747-555-0119', email: 'riley.chen.demo@example.com', emergency: false, emergencyOrder: 0 }
      ],
      wishes: [
        {
          id: 'w1', title: 'Everyday checking account', instructions: 'The folder labeled Household is in the top desk drawer. The credit union already has Sam as payable on death.',
          fields: { business: 'First Community Credit Union (demo)', account: 'ending 0142 · demo', address: '100 Demo Street', city: 'Los Angeles', state: 'CA', zip: '90046', url: 'https://example.com', username: 'jordan.demo', password: 'demo-not-a-real-password', contact: 'Member services, demo line' },
          incap: { release: 'immediately', days: 0 }, deceased: { release: 'days', days: 3 },
          sharedWith: ['c1'], attachments: [{ id: 'f1', name: 'voided-check-demo.pdf' }]
        },
        {
          id: 'w2', title: 'Doctor and medications', instructions: 'Dr. Patel at the clinic on Vine. The current list is on the fridge and in this wish.',
          fields: { business: 'Vine Clinic (demo)', account: '', address: '', city: 'Los Angeles', state: 'CA', zip: '', url: '', username: '', password: '', contact: 'Ask for the demo nurse line' },
          incap: { release: 'days', days: 1 }, deceased: { release: 'immediately', days: 0 },
          sharedWith: ['c2'], attachments: []
        }
      ],
      albums: [
        {
          id: 'a1', name: 'Summer trips', notes: 'Demo album. These are file names, not uploaded photos.',
          incap: true, incapRelease: 'immediately', incapDays: 0, deceased: true, deceasedRelease: 'days', deceasedDays: 7,
          items: [{ id: 'm1', name: 'coast-road-demo.jpg', kind: 'photo' }, { id: 'm2', name: 'birthday-note-demo.mp4', kind: 'video' }]
        }
      ],
      checkin: { frequency: 'weekly', last: daysAgo(2), streak: 4 },
      glass: { textHours: 2, callHours: 8, contactHours: 24 },
      unlocked: { share: false, release: false },
      organizer: { checks: { ice: true, me: true }, notes: {} },
      security: { twoFactor: false },
      plan: { trialStart: daysAgo(3), trialDays: 14 },
      invites: [],
      issues: [],
      prefs: { wishes: 'grid', contacts: 'list' }
    };
  }
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.v === 3 && raw.profile && raw.wishes) return raw;
    } catch (e) { /* fresh seed */ }
    var s = seed();
    localStorage.setItem(KEY, JSON.stringify(s));
    return s;
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.hidden = false;
    t.textContent = msg;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 4200);
  }
  function closeModal() {
    var m = document.getElementById('modal');
    m.hidden = true;
    m.innerHTML = '';
  }
  function openModal(html) {
    var m = document.getElementById('modal');
    m.hidden = false;
    m.innerHTML = '<div class="modal-back" data-action="close-modal"></div><div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    var f = m.querySelector('input, textarea, select, button');
    if (f) f.focus();
    var form = m.querySelector('form');
    if (form) updateForm(form);
  }
  function route() {
    var h = (location.hash || '#dashboard').slice(1);
    var known = ['dashboard','wishes','contacts','memories','checkin','glass','shared','released','organizer','profile','security','plan','invite','issue','help'];
    return known.indexOf(h) === -1 ? 'dashboard' : h;
  }
  function go(hash) {
    if (location.hash !== hash) location.hash = hash;
    else render();
  }
  function nameOf(id) {
    var c = state.contacts.find(function (x) { return x.id === id; });
    return c ? c.first + ' ' + c.last : 'Someone';
  }
  function emergencies() {
    return state.contacts.filter(function (c) { return c.emergency; }).sort(function (a, b) { return a.emergencyOrder - b.emergencyOrder; });
  }
  function renumber() {
    emergencies().forEach(function (c, i) { c.emergencyOrder = i + 1; });
  }
  function nextDue(last, freq) {
    var d = new Date(last);
    if (freq === 'daily') d.setDate(d.getDate() + 1);
    else if (freq === 'weekly') d.setDate(d.getDate() + 7);
    else if (freq === 'monthly') d.setMonth(d.getMonth() + 1);
    else if (freq === 'quarterly') d.setMonth(d.getMonth() + 3);
    else if (freq === 'yearly') d.setFullYear(d.getFullYear() + 1);
    else {
      var set = freq === 'tts' ? [2, 4, 6] : [1, 3, 5];
      d.setDate(d.getDate() + 1);
      var guard = 0;
      while (set.indexOf(d.getDay()) === -1 && guard < 8) { d.setDate(d.getDate() + 1); guard++; }
    }
    return d;
  }
  function fmt(d) {
    return new Date(d).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  function releaseLabel(r) {
    if (!r || r.release === 'none') return 'Do not release';
    if (r.release === 'immediately') return 'Immediately';
    return 'After ' + (r.days || 0) + ' days';
  }
  function trialLeft() {
    var end = new Date(state.plan.trialStart).getTime() + state.plan.trialDays * 86400000;
    return Math.max(0, Math.ceil((end - Date.now()) / 86400000));
  }
  function readiness() {
    var p = state.profile;
    var em = emergencies().length;
    var done = ORG.filter(function (s) { return state.organizer.checks[s[0]]; }).length;
    var parts = [
      [!!(p.first && p.last && p.country && (p.phone || p.email)), 12, 'Profile with a way to reach you'],
      [em >= 1, 12, 'At least one emergency contact'],
      [em >= 2, 6, 'A second emergency contact'],
      [state.wishes.length >= 1, 12, 'At least one wish'],
      [state.wishes.some(function (w) { return w.sharedWith.length; }), 8, 'A wish shared with someone'],
      [state.wishes.some(function (w) { return w.incap.release !== 'none' || w.deceased.release !== 'none'; }), 8, 'A release rule on a wish'],
      [!!state.checkin.frequency, 8, 'A check-in schedule'],
      [!!state.checkin.last, 8, 'A recorded check-in'],
      [state.albums.length >= 1, 6, 'A memory album'],
      [done >= 8, 10, 'Eight organizer sections filled'],
      [!!state.security.twoFactor, 10, 'Two-factor authentication']
    ];
    var score = parts.reduce(function (n, x) { return n + (x[0] ? x[1] : 0); }, 0);
    return { score: score, parts: parts };
  }
  function guardSecret(v) {
    var t = (v || '').trim();
    if (!t) return '';
    if (/^demo\b/i.test(t)) return t;
    toast('That password was not saved. This demo only keeps a value that starts with “demo”.');
    return '';
  }
  function passRules(v) {
    var special = /[!@#$%^\-_~+.]/;
    return [
      [v.length >= 8, 'At least 8 characters'],
      [v.length > 0 && !/^[0-9!@#$%^\-_~+.]/.test(v), 'Does not start with a number or symbol'],
      [/[A-Z]/.test(v), 'One uppercase letter'],
      [/[a-z]/.test(v), 'One lowercase letter'],
      [/[0-9]/.test(v), 'One number'],
      [special.test(v), 'One symbol from ! @ # $ % ^ - _ ~ + .']
    ];
  }

  function field(label, name, value, extra) {
    return '<label class="fld"><span>' + esc(label) + '</span><input name="' + esc(name) + '" value="' + esc(value || '') + '" ' + (extra || '') + '></label>';
  }
  function area(label, name, value) {
    return '<label class="fld"><span>' + esc(label) + '</span><textarea name="' + esc(name) + '">' + esc(value || '') + '</textarea></label>';
  }
  function releaseSelect(name, current) {
    var opts = [['none','Do not release'],['immediately','Immediately'],['days','After a number of days']];
    return '<select name="' + name + '">' + opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (current === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('') + '</select>';
  }

  function renderGate() {
    document.body.classList.add('is-gate');
    document.querySelector('.app-shell').hidden = true;
    var g = document.getElementById('gate');
    if (!g) {
      g = document.createElement('div');
      g.id = 'gate';
      g.className = 'gate';
      document.body.appendChild(g);
    }
    g.hidden = false;
    g.innerHTML = '<div class="card"><p class="eyebrow">Demo · no password</p><h1>Look around Keys To My Wishes.</h1><p class="muted">This is a sample household already filled in. Continue to open it. There is no password field, and nothing you type here can become an account.</p><div class="btn-row"><button class="btn btn-primary" type="button" data-action="enter">Continue to demo</button><a class="btn btn-ghost" href="' + REAL + '">Open the real app</a></div><p class="fine">The real sign-up is on keystomywishes.com. This preview never asks for a password.</p></div>';
  }

  function ring(score) {
    var c = 2 * Math.PI * 52;
    var off = c * (1 - score / 100);
    return '<div class="ring" role="img" aria-label="Readiness ' + score + ' out of 100"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="track" cx="60" cy="60" r="52"/><circle class="val" cx="60" cy="60" r="52" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg><strong>' + score + '</strong></div>';
  }

  function viewDashboard() {
    var r = readiness();
    var due = state.checkin.last ? nextDue(state.checkin.last, state.checkin.frequency) : null;
    var next = r.parts.filter(function (p) { return !p[0]; });
    return '<div class="page-head"><div><p class="eyebrow">Home</p><h1>Good to see you, ' + esc(state.profile.first) + '.</h1><p class="muted">Demo household. ' + trialLeft() + ' days left in the sample 14-day trial.</p></div><a class="btn btn-primary" href="#checkin">Check in</a></div>' +
      '<div class="dash"><section class="score">' + ring(r.score) + '<div><h2 style="font-size:1.15rem">Readiness</h2><p class="fine">Filled from this browser’s demo data.</p></div></section><section class="card"><h2 style="font-size:1.15rem">Next steps</h2><ul class="check">' +
      (next.length ? next.map(function (p) { return '<li>' + esc(p[2]) + '</li>'; }).join('') : '<li>The sample setup is complete. You can still edit any section.</li>') +
      '</ul></section></div><div class="split" style="margin-top:16px"><section class="card"><h2 style="font-size:1.05rem">Emergency contacts, in order</h2>' +
      (emergencies().map(function (c, i) { return '<p><strong>' + (i + 1) + '. ' + esc(c.first + ' ' + c.last) + '</strong><br><span class="muted">' + esc(c.phone || c.email) + '</span></p>'; }).join('') || '<p class="muted">None yet.</p>') +
      '<a href="#contacts">Edit contacts</a></section><section class="card"><h2 style="font-size:1.05rem">Next check-in</h2><p>' + (due ? esc(fmt(due)) : 'Pick a frequency') + '</p><p class="streak">Streak · ' + state.checkin.streak + '</p><a href="#glass">Break the Glass timeline</a></section></div>' +
      '<h2 style="margin-top:22px;font-size:1.15rem">What the score counts</h2><ul class="parts">' + r.parts.map(function (p) {
        return '<li class="' + (p[0] ? 'ok' : '') + '"><span>' + esc(p[2]) + '</span><span>' + (p[0] ? p[1] : 0) + '/' + p[1] + '</span></li>';
      }).join('') + '</ul>';
  }

  function wishCard(w) {
    var chips = w.sharedWith.map(function (id) { return '<span class="chip on">' + esc(nameOf(id)) + '</span>'; }).join('');
    return '<button type="button" class="item" data-action="open-wish" data-id="' + esc(w.id) + '"><h3>' + esc(w.title) + '</h3><p>' + esc(w.instructions || 'No instructions yet') + '</p><div class="chips"><span class="chip">Incapacitated · ' + esc(releaseLabel(w.incap)) + '</span><span class="chip">Deceased · ' + esc(releaseLabel(w.deceased)) + '</span>' + chips + '</div></button>';
  }
  function viewWishes() {
    if (ui.editing === 'wish') return wishForm();
    var q = (document.getElementById('q') && document.getElementById('q').value || '').trim().toLowerCase();
    var list = state.wishes.filter(function (w) { return !q || (w.title + ' ' + w.instructions).toLowerCase().indexOf(q) !== -1; });
    return '<div class="page-head"><div><p class="eyebrow">Wishes</p><h1>What should be found.</h1></div><div class="row"><button class="btn btn-ghost" type="button" data-action="layout" data-which="wishes">' + (state.prefs.wishes === 'grid' ? 'List' : 'Grid') + '</button><button class="btn btn-primary" type="button" data-action="open-wish">Add wish</button></div></div>' +
      '<div class="chips" style="margin-bottom:12px">' + SUGGESTIONS.map(function (s) { return '<button type="button" class="chip" data-action="suggest" data-title="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>' +
      (list.length ? '<div class="cards ' + state.prefs.wishes + '">' + list.map(wishCard).join('') + '</div>' : '<div class="empty"><h2>No wishes match.</h2><p class="muted">Add one, or clear the search. A wish needs a name before it can be saved.</p></div>');
  }
  function wishForm() {
    var w = state.wishes.find(function (x) { return x.id === ui.id; }) || {
      title: ui.prefill || '', instructions: '', fields: {}, incap: { release: 'none', days: 1 }, deceased: { release: 'none', days: 1 }, sharedWith: [], attachments: []
    };
    var f = w.fields || {};
    var shares = state.contacts.map(function (c) {
      var on = w.sharedWith.indexOf(c.id) !== -1;
      return '<label class="chip' + (on ? ' on' : '') + '"><input type="checkbox" data-share value="' + esc(c.id) + '"' + (on ? ' checked' : '') + '> ' + esc(c.first + ' ' + c.last) + '</label>';
    }).join('');
    var files = (ui.files || []).map(function (file) {
      return '<span class="chip">' + esc(file.name) + ' <button type="button" data-action="drop-file" data-id="' + esc(file.id) + '" aria-label="Remove ' + esc(file.name) + '">×</button></span>';
    }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Wish</p><h1>' + (w.id ? 'Edit wish' : 'New wish') + '</h1></div><button class="btn btn-ghost" type="button" data-action="close-wish">Back</button></div>' +
      '<form data-form="wish" class="card"><p class="hint" data-hint hidden>Add a name for this wish before saving.</p>' +
      field('What is your wish item?', 'title', w.title, 'required') +
      '<p class="fine">Suggestions fill the name. You can rewrite it.</p>' + area('Instructions', 'instructions', w.instructions) +
      '<h2 style="font-size:1rem">Optional details</h2><div class="form-grid two">' +
      field('Business name', 'business', f.business) + field('Account #', 'account', f.account) + field('Address', 'address', f.address) +
      field('City', 'city', f.city) + field('State / province', 'state', f.state) + field('Zip / postal code', 'zip', f.zip) +
      field('URL', 'url', f.url) + field('User name', 'username', f.username) +
      '</div>' + field('Password or where it is kept', 'password', f.password, 'autocomplete="off" placeholder="Do not enter a real password"') +
      '<p class="fine">The real app encrypts this field with 256-bit encryption. This demo saves it only if it starts with “demo”, and only in this browser.</p>' +
      area('Contact info', 'contact', f.contact) +
      '<h2 style="font-size:1rem">If you are incapacitated</h2><div class="form-grid two"><label class="fld"><span>Release</span>' + releaseSelect('incRelease', w.incap.release) + '</label>' +
      '<label class="fld" data-days="inc"' + (w.incap.release === 'days' ? '' : ' hidden') + '><span>Days</span><input name="incDays" type="number" min="1" value="' + esc(w.incap.days || 1) + '"></label></div>' +
      '<h2 style="font-size:1rem">If you have died</h2><div class="form-grid two"><label class="fld"><span>Release</span>' + releaseSelect('decRelease', w.deceased.release) + '</label>' +
      '<label class="fld" data-days="dec"' + (w.deceased.release === 'days' ? '' : ' hidden') + '><span>Days</span><input name="decDays" type="number" min="1" value="' + esc(w.deceased.days || 1) + '"></label></div>' +
      '<h2 style="font-size:1rem">Shared with</h2><div class="chips">' + (shares || '<span class="fine">Add a contact first.</span>') + '</div>' +
      '<h2 style="font-size:1rem;margin-top:14px">Attachments</h2><p class="fine">UI only. The file stays on your device. The demo stores the file name.</p><input id="attach" type="file"><div class="chips" id="file-chips">' + files + '</div>' +
      '<div class="btn-row" style="margin-top:14px"><button class="btn btn-primary" type="submit" disabled>Save wish</button>' +
      (w.id ? '<button class="btn btn-ghost" type="button" data-action="delete-wish" data-id="' + esc(w.id) + '">Delete</button>' : '') + '</div></form>';
  }

  function viewContacts() {
    var em = emergencies();
    var head = em.length ? '<div class="em-order">' + em.map(function (c) {
      return '<article><strong>Emergency ' + c.emergencyOrder + '</strong><br>' + esc(c.first + ' ' + c.last) +
        '<div class="row" style="margin-top:8px"><button class="btn btn-ghost" type="button" data-action="move-em" data-id="' + c.id + '" data-dir="-1">Earlier</button><button class="btn btn-ghost" type="button" data-action="move-em" data-id="' + c.id + '" data-dir="1">Later</button></div></article>';
    }).join('') + '</div>' : '<p class="hint">No emergency contacts yet. You can name up to three.</p>';
    var cards = state.contacts.map(function (c) {
      return '<button type="button" class="item" data-action="edit-contact" data-id="' + c.id + '"><h3>' + esc(c.first + ' ' + c.last) + '</h3><p>' + esc(c.phone || 'No phone') + ' · ' + esc(c.email || 'No email') + '</p>' +
        (c.emergency ? '<span class="chip on">Emergency ' + c.emergencyOrder + '</span>' : '') + '</button>';
    }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Contacts</p><h1>People who should be called.</h1></div><button class="btn btn-primary" type="button" data-action="edit-contact">Add contact</button></div>' + head +
      '<div class="cards ' + (state.prefs.contacts === 'grid' ? 'grid' : '') + '">' + cards + '</div>';
  }
  function contactModal(id) {
    var c = state.contacts.find(function (x) { return x.id === id; }) || { first: '', last: '', phone: '', email: '', emergency: false };
    openModal('<h2>' + (c.id ? 'Edit contact' : 'Contact person') + '</h2><form data-form="contact">' +
      '<input type="hidden" name="id" value="' + esc(c.id || '') + '">' +
      '<label class="chip' + (c.emergency ? ' on' : '') + '"><input type="checkbox" name="emergency"' + (c.emergency ? ' checked' : '') + '> Emergency contact</label>' +
      '<p class="fine">Up to 3, shown in call order. Phone or email is required.</p>' +
      '<p class="hint" data-hint hidden>Add a phone number or an email so this person can be reached.</p>' +
      '<div class="form-grid two">' + field('First name', 'first', c.first) + field('Last name', 'last', c.last) +
      '<label class="fld"><span>Phone</span><span class="row"><select name="cc" aria-label="Country code"><option>+1</option><option>+44</option><option>+61</option><option>+52</option><option>+33</option></select><input name="phone" value="' + esc(c.phone || '') + '" inputmode="tel" style="flex:1"></span></label>' +
      field('Email', 'email', c.email, 'type="email"') + '</div>' +
      '<div class="btn-row"><button class="btn btn-primary" type="submit" disabled>Save</button><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button>' +
      (c.id ? '<button class="btn btn-ghost" type="button" data-action="delete-contact" data-id="' + esc(c.id) + '">Delete</button>' : '') + '</div></form>');
  }

  function viewMemories() {
    if (ui.album) return albumForm();
    var cards = state.albums.map(function (a) {
      return '<button type="button" class="item" data-action="open-album" data-id="' + a.id + '"><h3>' + esc(a.name) + '</h3><p>' + esc(a.notes || '') + '</p><span class="chip">' + a.items.length + ' items</span></button>';
    }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Memories</p><h1>How do you want to be remembered?</h1></div><button class="btn btn-primary" type="button" data-action="open-album">New memory</button></div>' +
      (cards ? '<div class="cards grid">' + cards + '</div>' : '<div class="empty"><h2>No albums yet.</h2><p>Add a name, a note, and release rules. Photos stay listed by file name only.</p></div>');
  }
  function albumForm() {
    var a = state.albums.find(function (x) { return x.id === ui.album; }) || {
      name: '', notes: '', incap: false, incapRelease: 'immediately', incapDays: 1, deceased: false, deceasedRelease: 'immediately', deceasedDays: 1, items: []
    };
    ui.albumItems = ui.albumItems || a.items.map(function (it) { return { id: it.id, name: it.name, kind: it.kind }; });
    var items = ui.albumItems.map(function (it) {
      return '<span class="chip">' + esc(it.kind) + ' · ' + esc(it.name) + '</span>';
    }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Album</p><h1>' + (a.id ? esc(a.name) : 'New memory') + '</h1></div><button class="btn btn-ghost" type="button" data-action="close-album">Back</button></div>' +
      '<form data-form="album" class="card"><p class="hint" data-hint hidden>Name the album before saving.</p>' +
      field('Album name', 'name', a.name) + area('Album notes', 'notes', a.notes) +
      '<p class="fine">Cover photo is a name only in this demo. Choose a file to record its name, not to upload it.</p><input id="cover" type="file" accept="image/*">' +
      '<label class="chip"><input type="checkbox" name="incap"' + (a.incap ? ' checked' : '') + '> Use this album if I am incapacitated</label>' +
      '<label class="fld"><span>Release then</span>' + releaseSelect('incapRelease', a.incapRelease) + '</label>' + field('Days, if after a number of days', 'incapDays', a.incapDays, 'type="number" min="0"') +
      '<label class="chip"><input type="checkbox" name="deceased"' + (a.deceased ? ' checked' : '') + '> Use this album if I have died</label>' +
      '<label class="fld"><span>Release then</span>' + releaseSelect('deceasedRelease', a.deceasedRelease) + '</label>' + field('Days, if after a number of days', 'deceasedDays', a.deceasedDays, 'type="number" min="0"') +
      '<h2 style="font-size:1rem">Photos and videos</h2><div class="chips" id="album-chips">' + (items || '<span class="fine">None yet.</span>') + '</div>' +
      '<label class="fld"><span>Add an item by name</span><input name="itemName" placeholder="letter-demo.jpg"></label>' +
      '<div class="btn-row"><button class="btn btn-primary" type="submit" disabled>Save album</button>' +
      (a.id ? '<button class="btn btn-ghost" type="button" data-action="delete-album" data-id="' + esc(a.id) + '">Delete</button>' : '') + '</div></form>';
  }

  function viewCheckin() {
    var due = state.checkin.last ? nextDue(state.checkin.last, state.checkin.frequency) : null;
    var overdue = due && Date.now() > due.getTime();
    var freqs = FREQS.map(function (f) {
      return '<button type="button" class="chip' + (state.checkin.frequency === f.id ? ' on' : '') + '" data-action="freq" data-id="' + f.id + '">' + esc(f.label) + '</button>';
    }).join('');
    return '<div class="checkin-hero"><p class="eyebrow">Keep In Touch</p><h1>I’m OK.</h1>' +
      (overdue ? '<p class="hint">This check-in is overdue. In the real app, Break the Glass would start. Nothing is sent from this demo.</p>' : '<p class="muted">One tap tells the schedule you are OK.</p>') +
      '<p>Next due · <strong>' + (due ? esc(fmt(due)) : 'not set') + '</strong></p><p class="streak">Streak · ' + state.checkin.streak + '</p>' +
      '<button class="checkin-btn" type="button" data-action="checkin">Check in</button><div class="chips" aria-label="Frequency">' + freqs + '</div>' +
      (embed ? '' : '<button class="btn btn-ghost" type="button" data-action="make-overdue">Preview an overdue check-in</button>') +
      '</div>';
  }
  function viewGlass() {
    var due = state.checkin.last ? nextDue(state.checkin.last, state.checkin.frequency) : new Date();
    var t0 = new Date(due);
    function plus(h) { return fmt(new Date(t0.getTime() + h * 3600000)); }
    var em = emergencies();
    return '<div class="page-head"><div><p class="eyebrow">Break the Glass</p><h1>You first. Then the people you named.</h1></div></div>' +
      '<p class="muted">If a check-in is missed, or someone tells us something has happened, this is the order. This preview sends nothing.</p>' +
      '<ol class="timeline"><li><strong>Missed check-in</strong><br>' + esc(fmt(t0)) + '</li>' +
      '<li><strong>Text you</strong><br>' + esc(plus(state.glass.textHours)) + ' · ' + state.glass.textHours + ' hours later</li>' +
      '<li><strong>Call you</strong><br>' + esc(plus(state.glass.callHours)) + ' · ' + state.glass.callHours + ' hours after the miss</li>' +
      '<li><strong>Emergency contacts, in order</strong><br>' + esc(plus(state.glass.contactHours)) + '<br>' +
      (em.length ? em.map(function (c, i) { return (i + 1) + '. ' + esc(c.first + ' ' + c.last); }).join('<br>') : 'Add emergency contacts to name who is called.') +
      '</li><li><strong>Release only what you designated</strong><br>After a catastrophic event is confirmed. Shared access is a different, earlier choice.</li></ol>' +
      (embed ? '' : '<form data-form="glass" class="card" style="margin-top:16px"><h2 style="font-size:1.05rem">Timing</h2><div class="form-grid two">' +
        field('Hours until the text', 'textHours', state.glass.textHours, 'type="number" min="0"') +
        field('Hours until the call', 'callHours', state.glass.callHours, 'type="number" min="0"') +
        field('Hours until emergency contacts', 'contactHours', state.glass.contactHours, 'type="number" min="0"') +
        '</div><button class="btn btn-primary" type="submit">Save timing</button></form>');
  }

  function viewShared() {
    var body = state.unlocked.share
      ? '<article class="card"><p class="example-flag">Demo</p><h2>Everyday checking, shared by Aunt Maya</h2><p>Demo household, not your wishes. Aunt Maya shared this while alive. The note says the folder is in her desk.</p><span class="chip on">Shared · not released</span></article>'
      : '<div class="empty"><h2>Nothing is shared with you yet.</h2><p>When someone shares a wish, it shows up here. Guests are not charged to view what was shared.</p><p class="fine">Demo code: <strong>DEMO-SHARE</strong></p></div>';
    return '<div class="page-head"><div><p class="eyebrow">Shared with me</p><h1>Access someone gave you.</h1></div></div>' + body + codeForm('share', 'DEMO-SHARE');
  }
  function viewReleased() {
    var body = state.unlocked.release
      ? '<article class="card"><p class="example-flag">Demo</p><h2>Where the will is kept</h2><p>Demo release. The sample rule was “3 days after death is confirmed.” The original is with the estate attorney in this fiction.</p><span class="chip on">Released</span></article>'
      : '<div class="empty"><h2>No wishes have been released to you.</h2><p>Release waits for confirmation. An access code opens only what was designated for you.</p><p class="fine">Demo code: <strong>DEMO-RELEASE</strong></p></div>';
    return '<div class="page-head"><div><p class="eyebrow">Released to me</p><h1>What confirmation unlocked.</h1></div></div>' + body + codeForm('release', 'DEMO-RELEASE');
  }
  function codeForm(which, code) {
    return '<form data-form="code" class="card" style="margin-top:16px"><h2 style="font-size:1.05rem">Enter access code</h2><p class="hint" data-hint hidden>That code is not in this demo. Try ' + code + '.</p>' +
      field('Access code', 'code', '') + '<button class="btn btn-primary" type="submit" data-which="' + which + '">Continue</button></form>';
  }

  function viewOrganizer() {
    var done = ORG.filter(function (s) { return state.organizer.checks[s[0]]; }).length;
    var rows = ORG.map(function (s) {
      var on = !!state.organizer.checks[s[0]];
      var note = state.organizer.notes[s[0]] || '';
      return '<article class="item" style="cursor:default"><label class="chip' + (on ? ' on' : '') + '"><input type="checkbox" data-action="org-check" data-id="' + s[0] + '"' + (on ? ' checked' : '') + '> ' + (on ? 'Started' : 'Not yet') + '</label><h3>' + esc(s[1]) + '</h3><p>' + esc(s[2]) + '</p><label class="fld"><span class="sr-only">Notes for ' + esc(s[1]) + '</span><textarea data-org-note="' + s[0] + '" placeholder="Notes for the print copy">' + esc(note) + '</textarea></label></article>';
    }).join('');
      return '<div class="page-head"><div><p class="eyebrow">Printable organizer</p><h1>' + done + ' of ' + ORG.length + ' sections started.</h1><p class="muted">The print book is described as 25 fill-in templates. This checklist also includes the front matter from the booklet, so the emergency sheet, your story, and the final wishes are not skipped.</p></div><button class="btn btn-primary no-print" type="button" data-action="print">Print checklist</button></div><div class="cards">' + rows + '</div>';
  }

  function viewProfile() {
    var p = state.profile;
    var countries = ['United States','Canada','United Kingdom','Australia','Mexico','India','Germany','Other'];
    var zones = ['America/Los_Angeles','America/Denver','America/Chicago','America/New_York','America/Toronto','Europe/London','Australia/Sydney','Other'];
    return '<div class="page-head"><div><p class="eyebrow">Profile</p><h1>How to find you.</h1></div></div><form data-form="profile" class="card"><div class="form-grid two">' +
      field('First name', 'first', p.first) + field('Last name', 'last', p.last) + field('Phone', 'phone', p.phone) + field('Email', 'email', p.email, 'type="email"') +
      field('Address', 'address', p.address) + field('Address 2', 'address2', p.address2) + field('City', 'city', p.city) +
      field('State / province / region', 'state', p.state) +
      '<label class="fld"><span>Country</span><select name="country">' + countries.map(function (c) { return '<option' + (c === p.country ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      field('Zip / postal code', 'zip', p.zip) +
      '<label class="fld"><span>Timezone</span><select name="timezone">' + zones.map(function (c) { return '<option' + (c === p.timezone ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      '</div>' + area('Notes', 'notes', p.notes) + '<p class="hint" data-hint hidden>First and last name are required.</p><button class="btn btn-primary" type="submit">Save profile</button></form>';
  }

  function viewSecurity() {
    var rules = passRules('').map(function (r) { return '<li>' + r[1] + '</li>'; }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Security</p><h1>Private until it is needed.</h1></div></div>' +
      '<section class="card"><h2 style="font-size:1.1rem">Two-factor authentication</h2><p class="muted">Optional in the real app, as a second step at sign-in. This switch does not text you or enroll a device.</p><button class="btn ' + (state.security.twoFactor ? 'btn-primary' : 'btn-ghost') + '" type="button" data-action="toggle-2fa">' + (state.security.twoFactor ? 'On in this demo' : 'Off') + '</button></section>' +
      '<section class="card" style="margin-top:12px"><h2 style="font-size:1.1rem">Password rules</h2><p class="fine">8 or more characters, not starting with a number or symbol, with upper and lower case, a number, and a symbol from ! @ # $ % ^ - _ ~ + .</p><ul class="rules" id="rules">' + rules + '</ul><form data-form="password"><label class="fld"><span>Try a password</span><input name="pw" type="text" autocomplete="off" placeholder="It will be checked, then cleared"></label><button class="btn btn-primary" type="submit">Check rules</button><p class="fine">Not saved. There is no password on the demo sign-in.</p></form></section>' +
      '<section class="card" style="margin-top:12px"><h2 style="font-size:1.1rem">Encryption</h2><p>The real vault uses 256-bit encryption. Keys To My Wishes cannot read what you store. Wish fields that look like passwords are covered by that same protection, and emergency contacts do not bypass it.</p><p class="muted">This demo keeps example data in local storage on your device and does not send it. Do not put a real password in a wish. A value is kept only when it starts with “demo”.</p></section>';
  }

  function viewPlan() {
    var left = trialLeft();
    return '<div class="page-head"><div><p class="eyebrow">Plan &amp; billing</p><h1>' + (left ? left + ' days left in the trial.' : 'The sample trial has ended.') + '</h1></div></div>' +
      '<article class="card"><span class="chip on">Demo trial</span><h2>Yearly Break the Glass plan</h2><p class="amount" style="font-size:2rem;font-weight:800">$60.00 <small style="font-size:1rem;color:var(--muted)">/ year</small></p><ul class="check"><li>Secure digital storage (2 GB)</li><li>Keep In Touch check-ins</li><li>Release to the people you choose</li><li>3 emergency cards</li></ul><p class="fine">Every service plan starts with a free 14-day trial. This clock is a sample.</p></article>' +
      '<h2 style="margin-top:18px;font-size:1.15rem">Organizer, same prices as the site</h2><ul class="parts"><li><span>Interactive PDF</span><b>$12.99</b></li><li><span>Print book</span><b>$16.99</b></li><li><span>Binder</span><b>$26.99</b></li><li><span>PDF + plan</span><b>$72.99</b></li><li><span>Book + plan</span><b>$76.99</b></li><li><span>Binder + plan</span><b>$86.99</b></li></ul>' +
      '<p><a href="../index.html#pricing">See pricing on the marketing site</a></p>' +
      '<form data-form="pay" class="card" style="margin-top:12px"><h2 style="font-size:1.05rem">Payment form · demo</h2><p class="hint">Demo form. No payment is taken. Do not enter a real card. Nothing on this form is saved.</p>' +
      field('Name on card', 'name', '') + field('Card number', 'number', '', 'inputmode="numeric" autocomplete="off" placeholder="Demo only"') +
      '<div class="form-grid two">' + field('Expiry', 'exp', '', 'placeholder="MM/YY"') + field('CVC', 'cvc', '', 'autocomplete="off"') + '</div>' +
      '<button class="btn btn-primary" type="submit">Submit demo payment</button></form>';
  }

  function viewInvite() {
    var opts = '<option value="">Type a name, or pick a contact</option>' + state.contacts.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.first + ' ' + c.last) + '</option>';
    }).join('');
    var list = state.invites.map(function (i) { return '<li>' + esc(i.name) + ' · ' + esc(i.phone || i.email) + ' · not sent</li>'; }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Invite</p><h1>Ask someone to take a look.</h1></div></div><form data-form="invite" class="card"><p class="hint" data-hint hidden>Add a name, and a phone or email.</p><label class="fld"><span>Pick a contact</span><select name="pick">' + opts + '</select></label>' +
      field('Name', 'name', '') + field('Phone', 'phone', '') + field('Email', 'email', '') +
      '<button class="btn btn-primary" type="submit" disabled>Save invitation</button><p class="fine">Saved in this demo only. No email or text is sent.</p></form>' +
      (list ? '<h2 style="font-size:1rem;margin-top:16px">Waiting in the demo</h2><ul class="check">' + list + '</ul>' : '');
  }
  function viewIssue() {
    var list = state.issues.map(function (i) { return '<li>' + esc(i.text) + '</li>'; }).join('');
    return '<div class="page-head"><div><p class="eyebrow">Report an issue</p><h1>Tell us what broke.</h1></div></div><form data-form="issue" class="card"><p class="hint" data-hint hidden>Write at least a short sentence so the note is useful.</p>' +
      area('What happened?', 'text', '') + '<button class="btn btn-primary" type="submit" disabled>Save report</button><p class="fine">Stays in this browser. Email support@keystomywishes.com for a real report.</p></form>' +
      (list ? '<h2 style="font-size:1rem">Saved here</h2><ul class="check">' + list + '</ul>' : '');
  }
  function viewHelp() {
    return '<div class="page-head"><div><p class="eyebrow">Help</p><h1>Questions, answered.</h1></div></div><div class="faq">' + FAQ.map(function (qa) {
      return '<details><summary>' + esc(qa[0]) + '</summary><div class="a"><p>' + esc(qa[1]) + '</p></div></details>';
    }).join('') + '</div><section class="card" style="margin-top:16px"><h2 style="font-size:1.05rem">Privacy and terms</h2><p>The pages on keystomywishes.com are dated November 2021 and are still the live policies. This preview, dated November 28, 2026, does not replace them and is not legal advice.</p><p><a href="https://keystomywishes.com/privacy-policy">Privacy Policy</a> · <a href="https://keystomywishes.com/terms-of-use">Terms of Use</a></p><p class="fine">In this demo: data stays in your browser, there are no trackers, and a password is never required to look around.</p></section>';
  }

  var VIEWS = {
    dashboard: viewDashboard, wishes: viewWishes, contacts: viewContacts, memories: viewMemories,
    checkin: viewCheckin, glass: viewGlass, shared: viewShared, released: viewReleased,
    organizer: viewOrganizer, profile: viewProfile, security: viewSecurity, plan: viewPlan,
    invite: viewInvite, issue: viewIssue, help: viewHelp
  };
  var TITLES = {
    dashboard: 'Dashboard', wishes: 'Wishes', contacts: 'Contacts', memories: 'Memories',
    checkin: 'Keep In Touch', glass: 'Break the Glass', shared: 'Shared with me', released: 'Released to me',
    organizer: 'Organizer', profile: 'Profile', security: 'Security', plan: 'Plan and billing',
    invite: 'Invite', issue: 'Report an issue', help: 'Help'
  };

  function render() {
    closeModal();
    var pop = document.getElementById('search-pop');
    if (pop) pop.hidden = true;
    var r = embed === 'checkin' ? 'checkin' : embed === 'glass' ? 'glass' : route();
    if (!state.entered && !embed) { renderGate(); return; }
    var gate = document.getElementById('gate');
    if (gate) gate.hidden = true;
    document.querySelector('.app-shell').hidden = false;
    document.body.classList.remove('is-gate');
    document.body.classList.remove('nav-open');
    var menu = document.querySelector('.app-menu');
    if (menu) menu.setAttribute('aria-expanded', 'false');
    if (r !== 'wishes') ui.editing = null;
    if (r !== 'memories') { ui.album = null; ui.albumItems = null; }
    document.querySelectorAll('.app-side a[href^="#"]').forEach(function (a) {
      var on = a.getAttribute('href') === '#' + r;
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.getElementById('view').innerHTML = VIEWS[r]();
    document.title = TITLES[r] + ' · Keys To My Wishes demo';
    var user = document.getElementById('side-user');
    if (user) user.innerHTML = '<strong>' + esc(state.profile.first + ' ' + state.profile.last) + '</strong>Demo account';
    var q = document.getElementById('q');
    if (q && r === 'wishes' && ui.editing === 'wish') { /* keep search */ }
    syncFormButtons(document.getElementById('view'));
  }

  function syncFormButtons(root) {
    root.querySelectorAll('form').forEach(function (form) { updateForm(form); });
  }
  function updateForm(form) {
    var btn = form.querySelector('button[type="submit"]');
    var hint = form.querySelector('[data-hint]');
    if (!btn) return;
    var ok = true;
    var kind = form.getAttribute('data-form');
    if (kind === 'wish' || kind === 'album') ok = !!(form.elements.name || form.elements.title).value.trim();
    if (kind === 'wish') ok = !!form.elements.title.value.trim();
    if (kind === 'contact') ok = !!(form.elements.phone.value.trim() || form.elements.email.value.trim());
    if (kind === 'profile') ok = !!(form.elements.first.value.trim() && form.elements.last.value.trim());
    if (kind === 'invite') ok = !!form.elements.name.value.trim() && !!(form.elements.phone.value.trim() || form.elements.email.value.trim());
    if (kind === 'issue') ok = form.elements.text.value.trim().length >= 8;
    btn.disabled = !ok;
    if (hint) hint.hidden = ok;
  }

  function saveWish(form) {
    var fd = new FormData(form);
    var id = ui.id && ui.id !== 'new' ? ui.id : uid();
    var wish = {
      id: id,
      title: fd.get('title').trim(),
      instructions: fd.get('instructions').trim(),
      fields: {
        business: fd.get('business').trim(), account: fd.get('account').trim(), address: fd.get('address').trim(),
        city: fd.get('city').trim(), state: fd.get('state').trim(), zip: fd.get('zip').trim(), url: fd.get('url').trim(),
        username: fd.get('username').trim(), password: guardSecret(fd.get('password')), contact: fd.get('contact').trim()
      },
      incap: { release: fd.get('incRelease'), days: Number(fd.get('incDays') || 0) },
      deceased: { release: fd.get('decRelease'), days: Number(fd.get('decDays') || 0) },
      sharedWith: [].map.call(form.querySelectorAll('[data-share]:checked'), function (el) { return el.value; }),
      attachments: (ui.files || []).slice()
    };
    var i = state.wishes.findIndex(function (w) { return w.id === id; });
    if (i === -1) state.wishes.unshift(wish);
    else state.wishes[i] = wish;
    ui.editing = null;
    ui.prefill = '';
    save();
    toast('Wish saved in this demo.');
    render();
  }
  function saveContact(form) {
    var fd = new FormData(form);
    var id = fd.get('id') || uid();
    var existing = state.contacts.find(function (c) { return c.id === id; });
    var wantEm = !!form.querySelector('[name="emergency"]').checked;
    if (wantEm && (!existing || !existing.emergency) && emergencies().length >= 3) {
      toast('You can name up to 3 emergency contacts. Uncheck one first.');
      return;
    }
    var contact = {
      id: id,
      first: fd.get('first').trim(),
      last: fd.get('last').trim(),
      phone: (function () {
        var raw = fd.get('phone').trim();
        if (!raw || raw.charAt(0) === '+') return raw;
        return (fd.get('cc') + ' ' + raw).trim();
      })(),
      email: fd.get('email').trim(),
      emergency: wantEm,
      emergencyOrder: existing && existing.emergency ? existing.emergencyOrder : (wantEm ? emergencies().length + 1 : 0)
    };
    if (!existing) state.contacts.push(contact);
    else state.contacts[state.contacts.indexOf(existing)] = contact;
    if (!wantEm) contact.emergencyOrder = 0;
    renumber();
    save();
    closeModal();
    toast('Contact saved in this demo.');
    render();
  }

  document.body.addEventListener('click', function (e) {
    var hashLink = e.target.closest('a[href^="#"]');
    if (hashLink) {
      ui.editing = null;
      ui.album = null;
      ui.albumItems = null;
      ui.prefill = '';
      if (location.hash === hashLink.getAttribute('href')) render();
    }
    var t = e.target.closest('[data-action]');
    if (!t) {
      if (!e.target.closest('.search')) {
        var pop = document.getElementById('search-pop');
        if (pop) pop.hidden = true;
      }
      return;
    }
    var action = t.getAttribute('data-action');
    if (action === 'toggle-nav') {
      var open = document.body.classList.toggle('nav-open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    if (action === 'close-nav') {
      document.body.classList.remove('nav-open');
      var mbtn = document.querySelector('.app-menu');
      if (mbtn) mbtn.setAttribute('aria-expanded', 'false');
      return;
    }
    if (action === 'close-modal') { closeModal(); return; }
    if (action === 'enter') { state.entered = true; save(); render(); return; }
    if (action === 'logout') { state.entered = false; save(); render(); return; }
    if (action === 'reset') {
      var entered = true;
      state = seed();
      state.entered = entered;
      save();
      toast('Demo data reset.');
      go('#dashboard');
      return;
    }
    if (action === 'help') {
      var r = route();
      openModal('<h2>Help</h2><p>' + esc(HELP[r] || HELP.help) + '</p><a href="#help">All questions</a><div class="btn-row" style="margin-top:12px"><button class="btn btn-primary" type="button" data-action="close-modal">Close</button></div>');
      return;
    }
    if (action === 'open-wish') { openWish(t.getAttribute('data-id')); return; }
    if (action === 'suggest') { openWish(null, t.getAttribute('data-title')); return; }
    if (action === 'close-wish') { ui.editing = null; render(); return; }
    if (action === 'delete-wish') {
      state.wishes = state.wishes.filter(function (w) { return w.id !== t.getAttribute('data-id'); });
      ui.editing = null; save(); toast('Wish removed from the demo.'); render(); return;
    }
    if (action === 'drop-file') {
      ui.files = (ui.files || []).filter(function (f) { return f.id !== t.getAttribute('data-id'); });
      var chip = t.closest('.chip');
      if (chip) chip.remove();
      return;
    }
    if (action === 'layout') {
      var which = t.getAttribute('data-which');
      state.prefs[which] = state.prefs[which] === 'grid' ? 'list' : 'grid';
      save(); render(); return;
    }
    if (action === 'edit-contact') { contactModal(t.getAttribute('data-id')); return; }
    if (action === 'delete-contact') {
      var id = t.getAttribute('data-id');
      state.contacts = state.contacts.filter(function (c) { return c.id !== id; });
      state.wishes.forEach(function (w) { w.sharedWith = w.sharedWith.filter(function (x) { return x !== id; }); });
      renumber(); save(); closeModal(); toast('Contact removed from the demo.'); render(); return;
    }
    if (action === 'move-em') {
      var list = emergencies();
      var i = list.findIndex(function (c) { return c.id === t.getAttribute('data-id'); });
      var j = i + Number(t.getAttribute('data-dir'));
      if (j < 0 || j >= list.length) return;
      var tmp = list[i].emergencyOrder;
      list[i].emergencyOrder = list[j].emergencyOrder;
      list[j].emergencyOrder = tmp;
      save(); render(); return;
    }
    if (action === 'open-album') {
      ui.album = t.getAttribute('data-id') || 'new';
      ui.albumItems = null;
      go('#memories');
      return;
    }
    if (action === 'close-album') { ui.album = null; ui.albumItems = null; render(); return; }
    if (action === 'delete-album') {
      state.albums = state.albums.filter(function (a) { return a.id !== t.getAttribute('data-id'); });
      ui.album = null; save(); toast('Album removed from the demo.'); render(); return;
    }
    if (action === 'freq') {
      state.checkin.frequency = t.getAttribute('data-id');
      save(); render(); return;
    }
    if (action === 'checkin') {
      var due = state.checkin.last ? nextDue(state.checkin.last, state.checkin.frequency) : null;
      var missed = due && Date.now() > due.getTime();
      state.checkin.streak = (!state.checkin.last || missed) ? 1 : state.checkin.streak + 1;
      state.checkin.last = new Date().toISOString();
      save();
      toast(missed ? 'Checked in. The streak restarted because the last one was overdue.' : 'Checked in. In the real app your circle can be told you are OK.');
      render(); return;
    }
    if (action === 'make-overdue') {
      state.checkin.last = daysAgo(40);
      save(); toast('The sample check-in is now overdue. Still nothing is sent.'); render(); return;
    }
    if (action === 'toggle-2fa') {
      state.security.twoFactor = !state.security.twoFactor;
      save(); toast(state.security.twoFactor ? 'Two-factor is on in this demo only.' : 'Two-factor is off in this demo.'); render(); return;
    }
    if (action === 'print') { window.print(); return; }
    if (action === 'org-check') {
      state.organizer.checks[t.getAttribute('data-id')] = t.checked;
      save();
      var head = document.querySelector('#view h1');
      if (head) {
        var done = ORG.filter(function (s) { return state.organizer.checks[s[0]]; }).length;
        head.textContent = done + ' of ' + ORG.length + ' sections started.';
      }
      return;
    }
  });

  document.body.addEventListener('input', function (e) {
    var form = e.target.closest('form');
    if (form) updateForm(form);
    if (e.target.id === 'q') showSearch(e.target.value);
    if (e.target.hasAttribute('data-org-note')) {
      state.organizer.notes[e.target.getAttribute('data-org-note')] = e.target.value;
      save();
    }
    if (e.target.name === 'pw') {
      var rules = passRules(e.target.value);
      var list = document.getElementById('rules');
      if (list) list.innerHTML = rules.map(function (r) { return '<li class="' + (r[0] ? 'met' : '') + '">' + r[1] + '</li>'; }).join('');
    }
  });
  document.body.addEventListener('change', function (e) {
    var form = e.target.closest('form');
    if (e.target.name === 'incRelease' || e.target.name === 'decRelease') {
      var key = e.target.name === 'incRelease' ? 'inc' : 'dec';
      var box = form.querySelector('[data-days="' + key + '"]');
      if (box) box.hidden = e.target.value !== 'days';
    }
    if (e.target.name === 'pick' && form && form.getAttribute('data-form') === 'invite') {
      var c = state.contacts.find(function (x) { return x.id === e.target.value; });
      if (c) {
        form.elements.name.value = c.first + ' ' + c.last;
        form.elements.phone.value = c.phone;
        form.elements.email.value = c.email;
        updateForm(form);
      }
    }
    if (e.target.id === 'attach' && e.target.files && e.target.files[0]) {
      ui.files = ui.files || [];
      var added = { id: uid(), name: e.target.files[0].name };
      ui.files.push(added);
      e.target.value = '';
      var chips = document.getElementById('file-chips');
      if (chips) chips.insertAdjacentHTML('beforeend', '<span class="chip">' + esc(added.name) + ' <button type="button" data-action="drop-file" data-id="' + added.id + '" aria-label="Remove ' + esc(added.name) + '">×</button></span>');
    }
    if (e.target.id === 'cover' && e.target.files && e.target.files[0]) {
      ui.albumItems = ui.albumItems || [];
      var photo = { id: uid(), name: e.target.files[0].name, kind: 'photo' };
      ui.albumItems.push(photo);
      e.target.value = '';
      var box = document.getElementById('album-chips');
      if (box) box.insertAdjacentHTML('beforeend', '<span class="chip">photo · ' + esc(photo.name) + '</span>');
    }
    if (e.target.hasAttribute('data-share')) e.target.parentElement.classList.toggle('on', e.target.checked);
    if (form) updateForm(form);
  });
  document.body.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.getAttribute || !form.getAttribute('data-form')) return;
    e.preventDefault();
    var kind = form.getAttribute('data-form');
    updateForm(form);
    if (form.querySelector('button[type="submit"]').disabled) return;
    if (kind === 'wish') return saveWish(form);
    if (kind === 'contact') return saveContact(form);
    if (kind === 'album') return saveAlbum(form);
    if (kind === 'glass') {
      state.glass.textHours = Number(form.elements.textHours.value || 0);
      state.glass.callHours = Number(form.elements.callHours.value || 0);
      state.glass.contactHours = Number(form.elements.contactHours.value || 0);
      save(); toast('Timing saved in this demo. Nobody is contacted.'); render(); return;
    }
    if (kind === 'profile') {
      ['first','last','phone','email','address','address2','city','state','country','zip','timezone','notes'].forEach(function (k) {
        state.profile[k] = form.elements[k].value.trim();
      });
      save(); toast('Profile saved in this demo.'); render(); return;
    }
    if (kind === 'password') {
      var rules = passRules(form.elements.pw.value);
      var ok = rules.every(function (r) { return r[0]; });
      form.elements.pw.value = '';
      passRules('');
      var list = document.getElementById('rules');
      if (list) list.innerHTML = passRules('').map(function (r) { return '<li>' + r[1] + '</li>'; }).join('');
      toast(ok ? 'Those rules pass. The password was cleared and not saved.' : 'Some rules are still unmet. The password was cleared and not saved.');
      return;
    }
    if (kind === 'pay') {
      form.reset();
      toast('Demo only. Nothing was charged and the card was not saved.');
      return;
    }
    if (kind === 'invite') {
      state.invites.unshift({ name: form.elements.name.value.trim(), phone: form.elements.phone.value.trim(), email: form.elements.email.value.trim() });
      save(); toast('Invitation kept in the demo. Nothing was sent.'); render(); return;
    }
    if (kind === 'issue') {
      state.issues.unshift({ text: form.elements.text.value.trim(), at: new Date().toISOString() });
      save(); toast('Report saved in this browser only.'); render(); return;
    }
    if (kind === 'code') {
      var which = form.querySelector('button[type="submit"]').getAttribute('data-which');
      var code = form.elements.code.value.trim().toUpperCase();
      var expect = which === 'share' ? 'DEMO-SHARE' : 'DEMO-RELEASE';
      if (code === expect) {
        state.unlocked[which] = true;
        save(); toast('Demo access opened.'); render();
      } else {
        var hint = form.querySelector('[data-hint]');
        if (hint) hint.hidden = false;
      }
    }
  });

  function saveAlbum(form) {
    var fd = new FormData(form);
    var extra = (fd.get('itemName') || '').trim();
    var items = (ui.albumItems || []).slice();
    if (extra) items.push({ id: uid(), name: extra, kind: 'note' });
    var id = ui.album && ui.album !== 'new' ? ui.album : uid();
    var album = {
      id: id, name: fd.get('name').trim(), notes: fd.get('notes').trim(),
      incap: !!form.querySelector('[name="incap"]').checked,
      incapRelease: fd.get('incapRelease'), incapDays: Number(fd.get('incapDays') || 0),
      deceased: !!form.querySelector('[name="deceased"]').checked,
      deceasedRelease: fd.get('deceasedRelease'), deceasedDays: Number(fd.get('deceasedDays') || 0),
      items: items
    };
    var i = state.albums.findIndex(function (a) { return a.id === id; });
    if (i === -1) state.albums.unshift(album); else state.albums[i] = album;
    ui.album = null; ui.albumItems = null; save(); toast('Album saved in this demo.'); render();
  }
  function openWish(id, prefill) {
    ui.editing = 'wish';
    ui.id = id || 'new';
    ui.prefill = prefill || '';
    var w = id && state.wishes.find(function (x) { return x.id === id; });
    ui.files = w ? w.attachments.map(function (a) { return { id: a.id, name: a.name }; }) : [];
    go('#wishes');
  }

  function showSearch(q) {
    var pop = document.getElementById('search-pop');
    var query = q.trim().toLowerCase();
    if (!query) { pop.hidden = true; pop.innerHTML = ''; return; }
    var hits = [];
    state.wishes.forEach(function (w) {
      if ((w.title + w.instructions).toLowerCase().indexOf(query) !== -1) hits.push(['#wishes', 'Wish', w.title]);
    });
    state.contacts.forEach(function (c) {
      var n = c.first + ' ' + c.last;
      if (n.toLowerCase().indexOf(query) !== -1) hits.push(['#contacts', 'Contact', n]);
    });
    state.albums.forEach(function (a) {
      if (a.name.toLowerCase().indexOf(query) !== -1) hits.push(['#memories', 'Memory', a.name]);
    });
    ORG.forEach(function (s) {
      if (s[1].toLowerCase().indexOf(query) !== -1) hits.push(['#organizer', 'Organizer', s[1]]);
    });
    FAQ.forEach(function (qa) {
      if (qa[0].toLowerCase().indexOf(query) !== -1) hits.push(['#help', 'Help', qa[0]]);
    });
    hits = hits.slice(0, 8);
    pop.hidden = false;
    pop.innerHTML = hits.length ? hits.map(function (h) {
      return '<a href="' + h[0] + '"><small>' + esc(h[1]) + '</small>' + esc(h[2]) + '</a>';
    }).join('') : '<p class="fine" style="padding:12px">No matches in the demo.</p>';
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      document.body.classList.remove('nav-open');
      var pop = document.getElementById('search-pop');
      if (pop) pop.hidden = true;
    }
  });
  window.addEventListener('hashchange', render);
  document.getElementById('search').addEventListener('submit', function (e) { e.preventDefault(); });

  if (embed) document.body.classList.add('is-embed');
  state = load();
  if (!location.hash && !embed) location.hash = '#dashboard';
  render();
})();

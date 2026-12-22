/*
 * Little Explorers Kids Activity Center — Website #25 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, programs, events,
 * registration, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: registrations show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function rs(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Programs filter by age group (programs page) -------------------- */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var ages = (card.getAttribute('data-ages') || '').split(' ');
          var show = f === 'all' || ages.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 6 programs — every program starts with a free trial class.'
            : 'Showing ' + shown + ' program' + (shown === 1 ? '' : 's') +
              ' for ages ' + f.replace('-', '–') + ' — every program starts with a free trial class.';
        }
      });
    });
  }

  /* --- Age checker: which program fits your child? (events page) ------- */
  // Program age ranges from the programs page.
  var ageForm = $('ageForm'), ageResult = $('ageResult');
  if (ageForm && ageResult) {
    ageForm.addEventListener('submit', function (e) {
      e.preventDefault();
      ageResult.textContent = '';
      var birth = $('ageBirth').value;
      if (!birth) {
        ageResult.className = 'success show';
        ageResult.style.borderColor = '#d97706';
        ageResult.textContent = 'Please pick your child\u2019s birth date first.';
        return;
      }
      var b = new Date(birth + 'T00:00:00'), now = new Date();
      var age = now.getFullYear() - b.getFullYear();
      var m = now.getMonth() - b.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
      var next = '';
      if (age < 3) next = 'Your child is a little young for our programs just yet — most start at age 3. Come and visit the play zone together, and join us when they turn 3!';
      else if (age <= 5) next = 'Perfect fit: Story & Reading Club (Rs. 4,500/month), Adventure Play Zone (Rs. 5,000/month), Art & Craft Studio (Rs. 6,000/month) and Music & Rhythm (Rs. 6,500/month). Don\u2019t miss the free Saturday Storytelling Morning!';
      else if (age <= 7) next = 'Perfect fit: Story & Reading Club (Rs. 4,500/month), Art & Craft Studio (Rs. 6,000/month), Music & Rhythm (Rs. 6,500/month), Little Kickers Football (Rs. 7,500/month) and the Adventure Play Zone (Rs. 5,000/month).';
      else if (age <= 8) next = 'Perfect fit: Art & Craft Studio (Rs. 6,000/month), Music & Rhythm (Rs. 6,500/month), Little Kickers Football (Rs. 7,500/month), Young Scientists Lab (Rs. 8,000/month) and the Adventure Play Zone (Rs. 5,000/month).';
      else if (age <= 10) next = 'Perfect fit: Little Kickers Football (Rs. 7,500/month), Music & Rhythm (Rs. 6,500/month), Young Scientists Lab (Rs. 8,000/month) and the Adventure Play Zone (Rs. 5,000/month). The Winter Science Fair on 5 December is made for this age!';
      else if (age <= 12) next = 'Perfect fit: Young Scientists Lab (Rs. 8,000/month) and the Adventure Play Zone (Rs. 5,000/month) — plus the Winter Science Fair on 5 December and the Kids Talent Show on 12 December.';
      else next = 'Our programs run up to age 12, so your child has just grown out of Little Explorers — but our birthday parties and family events are still open to everyone!';
      ageResult.className = 'success show';
      ageResult.style.borderColor = '#22a06b';
      var bb = document.createElement('b');
      bb.textContent = 'Your child is about ' + age + ' year' + (age === 1 ? '' : 's') + ' old. ';
      ageResult.appendChild(bb);
      ageResult.appendChild(document.createTextNode(next));
    });
  }

  /* --- Registration form + live fee summary + reference + WhatsApp ----- */
  var ageGroup = '3–5';
  var agePick = $('agePick');
  var program = $('program'), childrenEl = $('children'), dateEl = $('date'), timeEl = $('time');
  var childName = $('childName'), parentName = $('parentName'), phone = $('phone');
  var sumChild = $('sumChild'), sumAge = $('sumAge'), sumProgram = $('sumProgram');
  var sumChildren = $('sumChildren'), sumFee = $('sumFee'), sumDiscount = $('sumDiscount');
  var sumReg = $('sumReg'), sumDate = $('sumDate'), sumTotal = $('sumTotal');
  var REG_FEE = 2000;
  if (program && agePick) {
    var today = new Date();
    if (dateEl) dateEl.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function calc() {
      var fee = Number(program.value), n = Number(childrenEl.value);
      var gross = fee * n;
      var discount = n >= 2 ? Math.round(gross * 0.10) : 0;
      return { fee: fee, n: n, gross: gross, discount: discount, total: gross - discount + REG_FEE };
    }
    function update() {
      var c = calc();
      if (sumChild) sumChild.textContent = childName && childName.value.trim() ? childName.value.trim() : '—';
      if (sumAge) sumAge.textContent = ageGroup;
      var opt = program.options[program.selectedIndex];
      if (sumProgram) sumProgram.textContent = opt.getAttribute('data-label');
      if (sumChildren) sumChildren.textContent = c.n;
      if (sumFee) sumFee.textContent = rs(c.gross) + (c.n > 1 ? ' (' + rs(c.fee) + ' × ' + c.n + ')' : '');
      if (sumDiscount) sumDiscount.textContent = c.discount ? '− ' + rs(c.discount) : '—';
      if (sumReg) sumReg.textContent = rs(REG_FEE);
      if (sumDate && dateEl) sumDate.textContent = fmtDate(dateEl.value);
      if (sumTotal) sumTotal.textContent = rs(c.total);
    }
    agePick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      agePick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      ageGroup = e.target.getAttribute('data-age');
      update();
    });
    [program, childrenEl, dateEl, timeEl].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    if (childName) childName.addEventListener('input', update);
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var bookForm = $('bookForm');
    if (bookForm) bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!childName.value.trim() || !parentName.value.trim() || !phone.value.trim() || !dateEl.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your child\u2019s name, your name, mobile number and a preferred start date, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Registration reference, e.g. LE-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'LE-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Registration request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + parentName.value.trim() + '! '));
      box.appendChild(msgEl('b', childName.value.trim()));
      box.appendChild(msgText(' (ages ' + ageGroup + ') is registered for '));
      box.appendChild(msgEl('b', sumProgram.textContent));
      box.appendChild(msgText(' starting '));
      box.appendChild(msgEl('b', fmtDate(dateEl.value)));
      box.appendChild(msgText(' at '));
      box.appendChild(msgEl('b', timeEl.value));
      box.appendChild(msgText('. First month total: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText(' — and remember, the first trial class is free! Your registration reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm. Questions? Call '));
      var callLink = msgEl('a'); callLink.href = 'tel:+923009876543';
      callLink.appendChild(msgEl('b', '0300 987 6543'));
      box.appendChild(callLink);
      box.appendChild(msgText('.'));
      // WhatsApp confirmation: opens a pre-filled message to the center.
      if (waWrap && waLink) {
        var msg = 'Hello Little Explorers! I would like to confirm registration ' + ref + ': ' +
          childName.value.trim() + ' (ages ' + ageGroup + ') — ' + sumProgram.textContent +
          ' starting ' + fmtDate(dateEl.value) + ' at ' + timeEl.value +
          '. First month total: ' + sumTotal.textContent + '. My name is ' + parentName.value.trim() + '.';
        waLink.href = 'https://wa.me/923009876543?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during center hours. You can also call us on 0300 987 6543.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Center Open Now" only during the center's own ---- */
  /* opening hours (see the hours table). Times are minutes after        */
  /* midnight: 15:00=900, 20:00=1200, Sat/Sun 10:00=600 to 20:00=1200.    */
  function centerOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0 || dow === 6) return within(600, 1200); // Sat–Sun 10:00 AM – 8:00 PM
    return within(900, 1200);                             // Mon–Fri 3:00 PM – 8:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = centerOpenAt(new Date());
      statusTitle.textContent = open ? 'Center Open Now' : 'Center Closed — See You Soon!';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();

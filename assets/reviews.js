/* Отзывы «Бортового журнала»: своя форма на странице, без входа.
   Отправка — в Google-форму «Оставить отзыв» (игроки её не видят),
   показ — из таблицы ответов этой формы. */
(function () {
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfEL7EglC2kznL4DyH2e_4TKMQKpgP6JS-ML7fyX0ZNzA-CHA/formResponse';
  var F = { member: 'entry.598577399', name: 'entry.1310727353', game: 'entry.80322212', text: 'entry.1137177419', stars: 'entry.351684528' };
  // ID таблицы ответов (из её ссылки docs.google.com/spreadsheets/d/<ID>/...). Пусто — отзывы не показываются, форма работает.
  var SHEET_ID = '1fHhWI_Z-gSVcfU3qCijGNX1WKtaPeuHhk6LaiiJXQw8';

  // Убранные с сайта отзывы: «отметка времени|имя» из таблицы.
  var HIDDEN = ['19.12.2026 19:12:12|Пабло 2'];

  var box = document.getElementById('bj-reviews');
  if (!box) return;
  var page = box.getAttribute('data-page') || '';
  var title = box.getAttribute('data-title') || document.title;
  // Игра с несколькими столами: data-branches="ветка вампиров — ARTEMIO LAO|ветка оборотней — Чайка". Отзывы без ветки относятся к первой.
  // Стол один, а мастеров несколько: data-branches="мастер ARTEMIO LAO|мастер Несквик с пивом".
  var BR = (box.getAttribute('data-branches') || '').split('|').filter(Boolean).map(function (x) { var p = x.split(' — '); return { key: p[0], master: p[1] || '' }; });
  function gameValue(k) { return title + (BR.length ? ', ' + BR[k].key : '') + ' (' + page + ')'; }
  function branchOf(g) { g = String(g).toLowerCase(); for (var i = 0; i < BR.length; i++) if (g.indexOf(BR[i].key.toLowerCase()) >= 0) return i; return 0; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ''); }

  var css = document.createElement('style');
  css.textContent = [
    '.bjr{background:#fff;padding:28px 0 44px;font-family:Oswald,Arial,sans-serif}',
    '.bjr .in{max-width:860px;margin:0 auto;padding:0 20px}',
    '.bjr h2{font-weight:300;font-size:32px;line-height:1.1;text-transform:uppercase;margin:0 0 4px;color:#212121}',
    '.bjr .lead{font-weight:300;font-size:15px;color:#47606c;margin:0 0 18px}',
    '.bjr form{background:linear-gradient(180deg,#eaf5f9,#f7fbfd);border:1px solid #d3e4ec;border-radius:12px;padding:18px;display:grid;gap:14px}',
    '.bjr label{display:block;font-size:15px;font-weight:400;color:#0d3859;margin-bottom:6px}',
    '.bjr input[type=text],.bjr textarea{width:100%;box-sizing:border-box;font:300 16px/1.45 Oswald,Arial,sans-serif;padding:10px 12px;border:1px solid #b9d2de;border-radius:8px;background:#fff;color:#212121}',
    '.bjr textarea{min-height:110px;resize:vertical}',
    '.bjr input:focus,.bjr textarea:focus{outline:2px solid #48acf9;outline-offset:1px}',
    '.bjr .seg{display:flex;gap:8px;flex-wrap:wrap}',
    '.bjr .seg label{display:inline-flex;align-items:center;gap:6px;margin:0;font-weight:300;color:#212121;background:#fff;border:1px solid #b9d2de;border-radius:999px;padding:8px 14px;cursor:pointer;min-height:44px;box-sizing:border-box}',
    '.bjr .seg input{accent-color:#0d3859}',
    '.bjr .stars{display:flex;gap:2px;flex-wrap:wrap}',
    '.bjr .stars button{border:0;background:none;cursor:pointer;font-size:28px;line-height:1;padding:4px 2px;color:#c7d6dd;min-width:30px;min-height:44px}',
    '@media (max-width:480px){.bjr .stars button{font-size:23px;min-width:26px;padding:4px 1px}.bjr .stars .val{flex-basis:100%;margin:2px 0 0}}',
    '.bjr .stars button.on{color:#f2b01e}',
    '.bjr .stars .val{align-self:center;margin-left:8px;font-size:15px;color:#47606c}',
    '.bjr .send{justify-self:start;background:#0d3859;color:#fff;border:0;border-radius:8px;padding:11px 26px;font:400 16px Oswald,Arial,sans-serif;cursor:pointer;min-height:44px}',
    '.bjr .send:hover{background:#164d78}.bjr .send[disabled]{opacity:.6;cursor:default}',
    '.bjr .msg{font-size:15px;color:#274e13}.bjr .msg.err{color:#a01818}',
    '.bjr .list{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:12px}',
    '.bjr .rv{border:1px solid #d9e4ea;border-radius:10px;padding:14px 16px;background:#fff}',
    '.bjr .rv .hd{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:baseline;margin-bottom:6px}',
    '.bjr .rv .who{font-size:17px;font-weight:400;color:#0d3859}',
    '.bjr .rv .st{color:#f2b01e;font-size:15px;letter-spacing:1px}',
    '.bjr .rv .st i{font-style:normal}',
    '.bjr .rv .sn{font-size:15px;color:#0d3859;margin-left:-6px}',
    '.bjr .rv .dt{font-size:13px;color:#7b8f99;margin-left:auto}',
    '@media(min-width:1024px){.bjr .rv .tx{font-size:24px!important;line-height:1.45!important}}',
    '.bjr .rv .tx{font-weight:300;font-size:16px;line-height:1.55;white-space:pre-wrap;color:#212121}',
    '.bjr .rv .tag{font-size:12px;color:#47606c;background:#eaf5f9;border-radius:999px;padding:2px 8px}',
    '.bjr .empty{color:#7b8f99;font-weight:300;font-size:15px;margin-top:18px}',
    '.bjr .list h3{margin:14px 0 0;font:400 22px/1.3 Oswald,Arial,sans-serif;color:inherit}.bjr .list .none{font-weight:300;font-size:16px;opacity:.75}',
    '.bjr .hp{position:absolute;left:-5000px}'
  ].join('\n');
  document.head.appendChild(css);

  box.classList.add('bjr');
  box.innerHTML =
    '<div class="in">' +
    '<h2>Отзывы</h2>' +
    '<form novalidate>' +
    '<div><label>Вы участник штурвала?</label><div class="seg">' +
    '<label><input type="radio" name="member" value="Да" required> Да</label>' +
    '<label><input type="radio" name="member" value="Нет, зашел на сайт до вступления"> Нет, зашёл на сайт до вступления</label></div></div>' +
    (BR.length ? '<div><label>Какому мастеру отзыв?</label><div class="seg">' + BR.map(function (b, k) { return '<label><input type="radio" name="branch" value="' + k + '"> ' + esc(b.key.charAt(0).toUpperCase() + b.key.slice(1)) + (b.master ? ', мастер ' + esc(b.master) : '') + '</label>'; }).join('') + '</div></div>' : '') +
    '<div><label for="bjr-name">Как к вам обращаться?</label><input id="bjr-name" type="text" maxlength="60" placeholder="Никнейм или «Аноним»" required></div>' +
    '<div><label for="bjr-text">Отзыв</label><textarea id="bjr-text" maxlength="4000" required></textarea></div>' +
    '<div><label id="bjr-stars-l">Сколько морских звёзд?</label><div class="stars" role="radiogroup" aria-labelledby="bjr-stars-l"></div></div>' +
    '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button class="send" type="submit">Отправить отзыв</button><div class="msg" aria-live="polite"></div>' +
    '</form><ul class="list"></ul><div class="empty" hidden>Пока отзывов нет. Будь первым!</div></div>';

  var form = box.querySelector('form'), starsBox = box.querySelector('.stars'), msg = box.querySelector('.msg'), list = box.querySelector('.list'), empty = box.querySelector('.empty');
  var stars = 0, val = document.createElement('span'); val.className = 'val';
  for (var i = 1; i <= 10; i++) (function (n) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = '★';
    b.setAttribute('role', 'radio'); b.setAttribute('aria-label', n + ' из 10');
    b.addEventListener('click', function () { stars = n; paint(); });
    starsBox.appendChild(b);
  })(i);
  starsBox.appendChild(val);
  function paint() {
    [].forEach.call(starsBox.querySelectorAll('button'), function (b, k) { b.classList.toggle('on', k < stars); b.setAttribute('aria-checked', k + 1 === stars); });
    val.textContent = stars ? stars + ' / 10' : '';
  }

  function render(items) {
    function card(r) {
      var n = parseInt(r.stars, 10) || 0;
      return '<li class="rv"><div class="hd"><span class="who">' + esc(r.name || 'Аноним') + '</span>' +
        (n ? '<span class="st" aria-label="' + n + ' из 10">' + '<i>★</i>'.repeat(n) + '</span><span class="sn">' + n + '/10</span>' : '') +
        (r.member && r.member !== 'Да' ? '<span class="tag">гость</span>' : '') +
        (r.date ? '<span class="dt">' + esc(r.date) + '</span>' : '') +
        '</div><div class="tx">' + esc(r.text) + '</div></li>';
    }
    list.innerHTML = !BR.length ? items.map(card).join('') : !items.length ? '' : BR.map(function (b, k) {
      var own = items.filter(function (r) { return (r.branch || 0) === k; });
      return '<li><h3>' + esc(b.key.charAt(0).toUpperCase() + b.key.slice(1)) + (b.master ? ', мастер ' + esc(b.master) : '') + '</h3></li>' + (own.map(card).join('') || '<li class="none">Отзывов пока нет</li>');
    }).join('');
    empty.hidden = items.length > 0 || !SHEET_ID;
  }

  var shown = [];
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.website.value) return;                       // бот
    var member = (form.querySelector('input[name=member]:checked') || {}).value;
    var name = box.querySelector('#bjr-name').value.trim(), text = box.querySelector('#bjr-text').value.trim();
    var bi = BR.length ? (form.querySelector('input[name=branch]:checked') || {}).value : 0;
    msg.className = 'msg';
    if (!member || !name || !text || !stars || bi === undefined) { msg.className = 'msg err'; msg.textContent = 'Заполните все поля и выберите число звёзд.'; return; }
    var body = new URLSearchParams();
    body.append(F.member, member); body.append(F.name, name); body.append(F.game, gameValue(+bi)); body.append(F.text, text); body.append(F.stars, String(stars));
    var btn = form.querySelector('.send'); btn.disabled = true; msg.textContent = 'Отправляю…';
    fetch(FORM, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
      msg.textContent = 'Спасибо! Отзыв отправлен.';
      shown.unshift({ name: name, text: text, stars: stars, member: member, date: 'только что', branch: +bi }); render(shown);
      form.reset(); stars = 0; paint();
    }).catch(function () {
      msg.className = 'msg err'; msg.textContent = 'Не получилось отправить. Проверьте интернет и попробуйте ещё раз.';
    }).then(function () { btn.disabled = false; });
  });

  // ---- показ отзывов из таблицы ответов ----
  function parseCSV(t) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  if (SHEET_ID) {
    var titleKey = norm(title);
    fetch('https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:csv&headers=1')
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var rows = parseCSV(t), head = rows.shift() || [];
        function col(re) { for (var i = 0; i < head.length; i++) if (re.test(head[i])) return i; return -1; }
        var cDate = col(/отметка|timestamp|врем/i), cMem = col(/участник/i), cName = col(/обращат/i), cGame = col(/игр/i), cText = col(/^отзыв/i), cStar = col(/звезд|звёзд/i), cHide = col(/скрыт|hide/i);
        var items = rows.filter(function (r) {
          var g = r[cGame] || '';
          if (cHide >= 0 && r[cHide]) return false;
          if (HIDDEN.indexOf((r[cDate] || '') + '|' + (r[cName] || '')) >= 0) return false;
          return g.indexOf('(' + page + ')') >= 0;   // только отзывы из новой формы (старые уже стоят на страницах)
        }).map(function (r) {
          return { date: (r[cDate] || '').split(' ')[0], member: r[cMem], name: r[cName], text: r[cText], stars: r[cStar], branch: branchOf(r[cGame]) };
        }).reverse();
        shown = shown.concat(items); render(shown);
      })
      .catch(function () { /* таблица недоступна — просто не показываем */ });
  }
})();

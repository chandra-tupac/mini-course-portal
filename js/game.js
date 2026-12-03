// "Airline Start-Up" board game: three teams clear a fixed sequence of regulatory steps by answering scenario questions.
// Content lives in js/game-data.js. Rules are shown in the "How to play" box on the Game tab.
(function () {
  var REWARD = { 1: 10, 2: 25, 3: 50 };
  var PENALTY = { 1: 10, 2: 25, 3: 40 };
  var BUDGET_COST = { 1: 1, 2: 1, 3: 2 };
  var TIER_NAMES = { 1: 'Foundation', 2: 'Operational', 3: 'Chief Engineer Synthesis' };
  var SEALS = GAME_HUBS.filter(function (h) { return h.id !== 'aoc'; });

  var teams = [];
  var turn = 0;
  var challenge = null;
  var gameOver = false;

  function $(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function log(text, cls) {
    var entry = el('div', 'g-log-entry ' + (cls || ''), new Date().toLocaleTimeString() + '  ' + text);
    var box = $('game-log');
    box.insertBefore(entry, box.firstChild);
  }

  function reset() {
    var names = ['Merlion Air', 'Temasek Wings', 'Changi Express'];
    teams = names.map(function (n, i) {
      return { name: 'Team ' + (i + 1) + ': ' + n, cp: 100, budget: 10, seals: [], grounded: false, lifeline: true };
    });
    turn = 0;
    gameOver = false;
    challenge = null;
    $('game-log').textContent = '';
    $('game-modal').hidden = true;
    $('game-win').hidden = true;
    log('New game. Every team starts with 100 compliance points (CP) and $10M. Clear Phase 1 (registration) before anything else.', 'warn');
    render();
  }

  function render() {
    renderTeams();
    renderBoard();
  }

  function renderTeams() {
    var box = $('game-teams');
    box.textContent = '';
    teams.forEach(function (t, i) {
      var card = el('div', 'g-team' + (i === turn ? ' active' : '') + (t.grounded ? ' grounded' : ''));
      var head = el('div', 'g-team-head');
      head.appendChild(el('strong', '', t.name));
      if (t.grounded) head.appendChild(el('span', 'g-badge bad', 'GROUNDED'));
      else if (i === turn) head.appendChild(el('span', 'g-badge', 'Your turn'));
      card.appendChild(head);
      card.appendChild(el('div', 'g-stats', 'Compliance: ' + t.cp + ' CP · Budget: $' + t.budget + 'M · Seals: ' + t.seals.length + '/5'));
      var pills = el('div', 'g-pills');
      SEALS.forEach(function (h) {
        var earned = t.seals.indexOf(h.id) !== -1;
        pills.appendChild(el('span', 'g-pill' + (earned ? ' earned' : ''), (earned ? '✓ ' : '') + h.label));
      });
      card.appendChild(pills);
      box.appendChild(card);
    });
  }

  function renderBoard() {
    var team = teams[turn];
    var box = $('game-board');
    box.textContent = '';
    GAME_HUBS.forEach(function (hub) {
      var missing = hub.requires.filter(function (r) { return team.seals.indexOf(r) === -1; });
      var locked = missing.length > 0;
      var done = team.seals.indexOf(hub.id) !== -1;
      var node = el('div', 'g-hub' + (locked ? ' locked' : ''));
      node.style.borderLeftColor = hub.color;
      var info = el('div', 'g-hub-info');
      info.appendChild(el('div', 'g-hub-step', hub.step));
      var title = el('div', 'g-hub-title', hub.title);
      if (done) title.appendChild(el('span', 'g-ok', ' ✓ Seal unlocked'));
      else if (locked) {
        var names = missing.map(function (m) {
          return GAME_HUBS.filter(function (h) { return h.id === m; })[0].label;
        });
        title.appendChild(el('span', 'g-locked', ' 🔒 Clear first: ' + names.join(', ')));
      }
      info.appendChild(title);
      info.appendChild(el('div', 'g-hub-desc', hub.desc));
      node.appendChild(info);
      var btns = el('div', 'g-tiers');
      [1, 2, 3].forEach(function (tier) {
        var b = el('button', '', 'Tier ' + tier + ' (+' + REWARD[tier] + ' CP)');
        b.type = 'button';
        var noBudget = team.budget < BUDGET_COST[tier];
        var aocTooEasy = hub.id === 'aoc' && tier < 3;
        b.disabled = locked || gameOver || noBudget || aocTooEasy;
        if (aocTooEasy) b.title = 'The final audit can only be won at Tier 3';
        if (noBudget && !locked) b.title = 'Not enough budget for this tier';
        b.addEventListener('click', function () { startChallenge(hub.id, tier); });
        btns.appendChild(b);
      });
      node.appendChild(btns);
      box.appendChild(node);
    });
  }

  function nextTurn() {
    if (gameOver) return;
    turn = (turn + 1) % teams.length;
    var team = teams[turn];
    if (team.grounded) {
      team.grounded = false;
      log(team.name + ' served its 1-turn grounding and is cleared again.', 'warn');
      turn = (turn + 1) % teams.length;
    }
    log('Turn passed to ' + teams[turn].name + '.');
    render();
  }

  function shuffle(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[k]; a[k] = t;
    }
    return a;
  }

  function startChallenge(hubId, tier) {
    var hub = GAME_HUBS.filter(function (h) { return h.id === hubId; })[0];
    open({ hubId: hubId, tier: tier, q: GAME_QUESTIONS[hubId][tier], ramp: false },
      hub.title, 'Tier ' + tier + ': ' + TIER_NAMES[tier]);
  }

  function startRamp() {
    if (gameOver) return;
    var team = teams[turn];
    var q = GAME_RAMP_EVENTS[Math.floor(Math.random() * GAME_RAMP_EVENTS.length)];
    open({ hubId: 'ramp', tier: 2, q: q, ramp: true },
      'Surprise ramp inspection: ' + team.name, 'Tier 2 (+25 / -25 CP)');
  }

  function open(c, hubText, tierText) {
    var team = teams[turn];
    c.order = shuffle(c.q.options.length);
    challenge = c;
    $('game-modal-hub').textContent = hubText;
    $('game-modal-tier').textContent = tierText;
    $('game-scenario').textContent = c.q.scenario;
    $('game-question').textContent = c.q.question;
    var opts = $('game-options');
    opts.textContent = '';
    c.order.forEach(function (orig, pos) {
      var li = el('li');
      var b = el('button', 'g-option');
      b.type = 'button';
      b.dataset.orig = orig;
      b.appendChild(el('strong', '', String.fromCharCode(65 + pos) + ') '));
      b.appendChild(document.createTextNode(c.q.options[orig]));
      b.addEventListener('click', function () { answer(orig); });
      li.appendChild(b);
      opts.appendChild(li);
    });
    var fb = $('game-feedback');
    fb.hidden = true;
    fb.textContent = '';
    var life = $('game-lifeline');
    life.hidden = false;
    life.disabled = !team.lifeline;
    life.textContent = team.lifeline ? 'Use lifeline (remove 2 wrong answers)' : 'Lifeline used';
    $('game-continue').hidden = true;
    $('game-modal').hidden = false;
    $('game-modal-box').scrollTop = 0;
  }

  function lifeline() {
    var team = teams[turn];
    if (!team.lifeline || !challenge) return;
    team.lifeline = false;
    var life = $('game-lifeline');
    life.disabled = true;
    life.textContent = 'Lifeline used';
    var wrong = Array.prototype.filter.call(document.querySelectorAll('.g-option'), function (b) {
      return Number(b.dataset.orig) !== challenge.q.correct;
    });
    wrong.sort(function () { return Math.random() - 0.5; }).slice(0, 2).forEach(function (b) {
      b.disabled = true;
      b.classList.add('removed');
    });
    log(team.name + ' used its lifeline (2 wrong options removed).', 'warn');
    renderTeams();
  }

  function answer(orig) {
    var team = teams[turn];
    var tier = challenge.tier;
    var q = challenge.q;
    var hubId = challenge.hubId;
    var buttons = document.querySelectorAll('.g-option');
    Array.prototype.forEach.call(buttons, function (b) {
      b.disabled = true;
      if (Number(b.dataset.orig) === q.correct) b.classList.add('right');
      if (Number(b.dataset.orig) === orig && orig !== q.correct) b.classList.add('wrong');
    });
    $('game-lifeline').hidden = true;

    var fb = $('game-feedback');
    fb.textContent = '';
    fb.hidden = false;
    var head = el('strong');
    var extra = '';
    var won = false;

    if (orig === q.correct) {
      team.cp += REWARD[tier];
      if (hubId === 'aoc') {
        if (tier === 3 && team.cp >= 70) {
          won = true;
          head.textContent = '🏆 AOC GRANTED! ' + team.name + ' is cleared for takeoff with ' + team.cp + ' CP.';
          log('🏆 ' + team.name + ' earned its Air Operator Certificate with ' + team.cp + ' CP!', 'pass');
        } else {
          head.textContent = '⚠️ Correct, but ' + team.cp + ' CP is below the 70 CP needed for the AOC. Earn more CP and try again.';
        }
      } else {
        head.textContent = '✅ Audit passed (+' + REWARD[tier] + ' CP)!';
        if (!challenge.ramp && team.seals.indexOf(hubId) === -1) {
          team.seals.push(hubId);
          extra = ' 🎖️ Sector Seal unlocked!';
        }
        log('✅ ' + team.name + ' cleared ' + (challenge.ramp ? 'a ramp inspection' : hubId.toUpperCase() + ' (Tier ' + tier + ')') + ' [+' + REWARD[tier] + ' CP].', 'pass');
      }
    } else {
      team.cp = Math.max(0, team.cp - PENALTY[tier]);
      team.budget = Math.max(0, team.budget - BUDGET_COST[tier]);
      head.textContent = '❌ Non-compliance (-' + PENALTY[tier] + ' CP, -$' + BUDGET_COST[tier] + 'M).';
      if (tier >= 2) {
        team.grounded = true;
        extra = ' 🚨 Audit finding: the fleet is grounded for 1 turn.';
      }
      log('❌ ' + team.name + ' failed ' + (challenge.ramp ? 'a ramp inspection' : hubId.toUpperCase() + ' (Tier ' + tier + ')') + ' [-' + PENALTY[tier] + ' CP].' + (tier >= 2 ? ' GROUNDED!' : ''), 'fail');
    }
    fb.appendChild(head);
    if (extra) fb.appendChild(document.createTextNode(extra));
    fb.appendChild(el('p', '', 'Why: ' + q.explanation));

    challenge.won = won;
    var cont = $('game-continue');
    cont.hidden = false;
    cont.textContent = won ? 'See the result' : (challenge.ramp ? 'Back to the board' : 'Continue (end turn)');
    if (challenge.ramp && team.grounded) cont.textContent = 'Continue (end turn)';
    render();
  }

  function close() {
    $('game-modal').hidden = true;
    if (!challenge) return;
    var c = challenge;
    challenge = null;
    if (c.won) {
      gameOver = true;
      $('game-win-text').textContent = teams[turn].name + ' wins the Air Operator Certificate with ' + teams[turn].cp + ' compliance points!';
      $('game-win').hidden = false;
      render();
    } else if (c.ramp && !teams[turn].grounded) {
      render();
    } else {
      nextTurn();
    }
  }

  $('game-lifeline').addEventListener('click', lifeline);
  $('game-continue').addEventListener('click', close);
  $('game-ramp').addEventListener('click', function () {
    if (teams[turn].grounded) { log(teams[turn].name + ' is grounded and cannot be inspected right now.', 'warn'); return; }
    startRamp();
  });
  $('game-next').addEventListener('click', nextTurn);
  $('game-reset').addEventListener('click', reset);
  $('game-again').addEventListener('click', reset);
  reset();
})();

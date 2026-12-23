'use strict';
// Working figures for "Sub-Riemannian Control Geometry of Quantum Monotone Metrics".
// regimes:        growth of the leading cost rates as q falls (Theorems 2.1, 3.1 and 4.1).
// discrimination: the gap |b_{f_0}(r) - b_{f_q}(r)| at a fixed radius and at r = 2/q (Proposition 5.3).
// Rates carry no constants: the paper proves that these exist and does not compute them.
function createPlateControls($, element) {
  const SVG = 'http://www.w3.org/2000/svg', READ = 'paper/quantum-control-geometry/read/';
  let current = null;

  function drawn(name, attributes, text) {
    const el = document.createElementNS(SVG, name);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  const path = (points, cls) => drawn('path', { d: 'M' + points.map(p => p.map(v => v.toFixed(2)).join(' ')).join('L'), class: cls });
  // A row of buttons of which one is pressed. The buttons stay, and only their state changes.
  function choice(row, items, get, set) {
    row.append(...items.map(([value, label]) => {
      const b = element('button', label);
      b.type = 'button';
      b.dataset.value = String(value);
      b.onclick = () => { set(value); current.draw(); };
      return b;
    }));
    return () => { for (const b of row.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.value === String(get()))); };
  }
  // Three significant digits, with a power of ten outside 0.001 to 99999.
  const SUPER = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function written(x) {
    if (x >= 1e-3 && x < 99999.5) return String(Number(x.toPrecision(3)));
    const [m, e] = x.toExponential(2).split('e');
    return (Number(m) === 1 ? '' : Number(m) + '\u00a0·\u00a0') + '10' + [...String(Number(e))].map(c => SUPER[c]).join('');
  }

  // ---- regimes

  const DEPTHS = [1, 3, 5, 7], FRACTION = { 1: '0', 3: '2/3', 5: '4/5', 7: '6/7' };
  const exponent = (depth, route) => depth === 1 ? 0 : route === 'bounded' ? 2 : 1 - 1 / depth;

  function regimes(box) {
    box.innerHTML =
      '<p>Choose the bracket depth of the target and make q smaller. How fast does the cost of reaching it from I/n grow?</p>' +
      '<div class="figure-controls" id="depth" role="group" aria-label="Bracket depth of the target"></div>' +
      '<div class="figure-controls" id="route" role="group" aria-label="Routes allowed"></div>' +
      '<svg class="rg-svg" viewBox="0 -22 460 290" role="img"></svg>' +
      '<div class="figure-controls"><label for="small">Exponent q</label>' +
      '<input id="small" type="range" min="0" max="40" step="1"><span id="smallValue"></span></div>' +
      '<p id="result" class="figure-result" role="status"></p>' +
      '<table><thead><tr><th>Depth</th><th>Rate, any route</th><th>q ten times smaller</th></tr></thead><tbody id="rates"></tbody></table>' +
      '<p id="rule"></p>' +
      '<p><a data-passage href="' + READ + '#proof-thm:bracket-depth-hierarchy">Read the proof of the hierarchy →</a></p>';
    let depth = 3, route = 'any', small = 20;
    const el = id => box.querySelector('#' + id);
    const pressed = [
      choice(el('depth'), DEPTHS.map(d => [d, 'Depth ' + d]), () => depth, value => { depth = value; }),
      choice(el('route'), [['any', 'Any route'], ['bounded', 'Bounded region']], () => route, value => { route = value; }),
    ];
    el('small').oninput = () => { small = Number(el('small').value); draw(); };

    // Decades of 1/q across, decades of growth upwards. One decade of 1/q is 88 units and one of growth is 27.
    const X = d => 48 + 88 * d, Y = g => 232 - 27 * g;
    function draw() {
      for (const update of pressed) update();
      const decades = small / 10, q = 10 ** -decades, power = exponent(depth, route), growth = 10 ** (power * decades);
      const svg = box.querySelector('.rg-svg');
      svg.replaceChildren();
      for (let d = 0; d <= 4; d++) svg.append(path([[X(d), Y(0)], [X(d), Y(8)]], 'grid'),
        drawn('text', { x: X(d), y: 252, class: 'cap mid' }, d ? '10' + (d > 1 ? SUPER[d] : '') : '1'));
      for (let g = 0; g <= 8; g += 2) svg.append(path([[X(0), Y(g)], [X(4), Y(g)]], 'grid'),
        drawn('text', { x: 40, y: Y(g) + 5, class: 'cap end' }, g ? '10' + SUPER[g] : '1'));
      svg.append(path([[X(0), Y(8)], [X(0), Y(0)], [X(4), Y(0)]], 'axis'),
        drawn('text', { x: X(4) + 22, y: 252, class: 'cap' }, '1/q'),
        drawn('text', { x: X(0), y: -4, class: 'cap' }, 'growth of the rate'), drawn('text', { x: X(4) + 2, y: Y(4.2), class: 'cap' }, 'depth'));
      const line = (d, where) => path([[X(0), Y(0)], [X(4), Y(4 * exponent(d, where))]],
        (where === 'bounded' ? 'bounded' : 'law') + (where === route && d === depth || where === 'bounded' && route === 'bounded' && depth > 1 ? ' chosen' : ''));
      svg.append(line(3, 'bounded'));
      const chosen = depth === 1 ? line(1, 'any') : null;
      for (const d of DEPTHS) if (!(d === 1 && depth === 1)) svg.append(line(d, 'any'));
      if (chosen) { chosen.setAttribute('class', 'law chosen'); svg.append(chosen); }
      svg.append(drawn('text', { x: X(1.92), y: Y(7), class: 'cap end' }, 'at least q⁻²'),
        drawn('text', { x: X(4) + 6, y: Y(4 * 6 / 7) - 1 }, '7'), drawn('text', { x: X(4) + 18, y: Y(4 * 4 / 5) + 6 }, '5'),
        drawn('text', { x: X(4) + 6, y: Y(4 * 2 / 3) + 9 }, '3'), drawn('text', { x: X(4) + 6, y: Y(0) - 3 }, '1'),
        path([[X(decades), Y(0)], [X(decades), Y(8)]], 'now'),
        drawn('circle', { cx: X(decades), cy: Y(power * decades), r: 5, class: route === 'bounded' && depth > 1 ? 'dot warm' : 'dot' }));
      svg.setAttribute('aria-label', 'Growth of the cost rate against 1/q on logarithmic scales. Any route gives slopes 0, 2/3, 4/5 and 6/7 for depths 1, 3, 5 and 7. In a bounded region the lower bound for the last three has slope 2. The point marks depth ' + depth + ' at q = ' + written(q) + '.');
      el('small').value = small;
      el('smallValue').textContent = 'q = ' + written(q);
      el('small').setAttribute('aria-valuetext', 'q = ' + written(q));
      const warm = route === 'bounded' && depth > 1;
      el('result').classList.toggle('figure-warm', warm);
      el('result').classList.toggle('figure-cool', !warm);
      if (power === 0) el('result').textContent = 'Depth 1: the cost stays bounded. Its rate is the same at every q.';
      else el('result').replaceChildren('Depth ' + depth + (warm ? ': the lower bound q' : ': the rate q'), element('sup', '−' + (warm ? '2' : FRACTION[depth])), ' is ' + written(growth) + ' at q = ' + written(q) + '.');
      el('rates').replaceChildren(...DEPTHS.map(d => {
        const row = element('tr', '');
        if (d === depth) row.className = 'now';
        const rate = element('td', d === 1 ? 'constant' : 'q');
        if (d > 1) rate.append(element('sup', '−' + FRACTION[d]));
        row.append(element('td', String(d)), rate, element('td', d === 1 ? 'no change' : '× ' + (10 ** (1 - 1 / d)).toFixed(2)));
        return row;
      }));
      el('rule').textContent = depth === 1
        ? 'Depth 1 means that the target lies on the leaf of the score space P itself. The straight path reaches it and stays bounded.'
        : warm
          ? 'With the traceless part of log ρ kept in a fixed ball, every target off the leaf costs at least a multiple of q⁻². This lower bound grows a hundredfold when q is ten times smaller. With two observables, targets with a component along i[B, A] cost at least a multiple of q⁻⁴.'
          : 'Deeper targets need longer brackets and cost more. The rate always stays below q⁻¹, but the best routes leave every bounded region as q falls.';
    }
    return { draw, save: () => ({ depth, route, small }), restore: state => { ({ depth, route, small } = state); draw(); } };
  }

  // ---- discrimination

  const ALPHA = .05;
  // b(r) for the BKM metric is r. For the power metric it is (2/q) tanh(qr/2). For small x the series avoids cancellation.
  const lag = x => x < .02 ? x ** 3 / 3 - 2 * x ** 5 / 15 : x - Math.tanh(x);
  const gap = (q, r) => 2 / q * lag(q * r / 2);
  const loopsNeeded = d => 8 * Math.log(2 / ALPHA) / d ** 2;

  function discrimination(box) {
    box.innerHTML =
      '<p>The holonomy of a loop with outer radius r reveals the function b(r) of the metric, up to noise. How many loops tell the power metric from the Bogoliubov–Kubo–Mori (BKM) metric as q falls?</p>' +
      '<div class="figure-controls" id="radius" role="group" aria-label="Radius of the loop"></div>' +
      '<svg class="ds-svg" viewBox="0 0 460 252" role="img"></svg>' +
      '<div class="figure-controls"><label for="small">Exponent q</label>' +
      '<input id="small" type="range" min="0" max="20" step="1"><span id="smallValue"></span></div>' +
      '<p id="result" class="figure-result" role="status"></p>' +
      '<table><thead><tr><th>q</th><th>Loops, r = 1</th><th>Loops, r = 2/q</th></tr></thead><tbody id="counts"></tbody></table>' +
      '<p id="rule"></p>' +
      '<p><a data-passage href="' + READ + '#proof-prop:holonomy-sample-complexity">Read the proof of the sample count →</a></p>';
    let radius = 'fixed', small = 5;
    const el = id => box.querySelector('#' + id);
    const pressed = choice(el('radius'), [['fixed', 'Fixed, r = 1'], ['growing', 'Growing, r = 2/q']], () => radius, value => { radius = value; });
    el('small').oninput = () => { small = Number(el('small').value); draw(); };
    // Rounded up, so that the number shown is still sufficient.
    const count = n => {
      if (n <= 1) return '1';
      const unit = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 2);
      return written(Math.ceil(n / unit) * unit);
    };
    // Both axes are in units of 2/q, where the two curves are x and tanh x for every q.
    const X = x => 50 + 250 * x, Y = y => 214 - 135 * y;
    function draw() {
      pressed();
      const q = 10 ** (-small / 10), r = radius === 'fixed' ? 1 : 2 / q, x = q * r / 2, d = gap(q, r), n = loopsNeeded(d);
      const svg = box.querySelector('.ds-svg'), curve = f => Array.from({ length: 71 }, (_, i) => [X(i / 50), Y(f(i / 50))]);
      svg.replaceChildren(path([[X(0), Y(1.45)], [X(0), Y(0)], [X(1.45), Y(0)]], 'axis'),
        path([[X(1), Y(0)], [X(1), Y(1.45)]], 'grid'), path([[X(0), Y(1)], [X(1.45), Y(1)]], 'grid'),
        drawn('text', { x: X(1), y: 234, class: 'cap mid' }, '2/q'), drawn('text', { x: X(1.45), y: 234, class: 'cap mid' }, 'r'),
        drawn('text', { x: 42, y: Y(1) + 5, class: 'cap end' }, '2/q'), drawn('text', { x: 42, y: Y(1.4) + 5, class: 'cap end' }, 'b(r)'),
        path(curve(t => t), 'bkm'), path(curve(Math.tanh), 'power'),
        drawn('text', { x: X(1.24), y: Y(1.38), class: 'end' }, 'BKM'), drawn('text', { x: X(1.45), y: Y(.89) + 34, class: 'end' }, 'power metric'),
        path([[X(x), Y(0)], [X(x), Y(1.45)]], 'now'), path([[X(x), Y(x)], [X(x), Y(Math.tanh(x))]], 'gap'),
        drawn('circle', { cx: X(x), cy: Y(x), r: 4, class: 'dot warm' }), drawn('circle', { cx: X(x), cy: Y(Math.tanh(x)), r: 4, class: 'dot' }));
      svg.setAttribute('aria-label', 'The function b(r) for the BKM metric, a straight line, and for the power metric, which levels off at 2/q. The loop of radius ' + written(r) + ' sees a gap of ' + written(d) + '.');
      el('small').value = small;
      el('smallValue').textContent = 'q = ' + written(q);
      el('small').setAttribute('aria-valuetext', 'q = ' + written(q));
      el('result').classList.toggle('figure-warm', radius === 'fixed');
      el('result').classList.toggle('figure-cool', radius !== 'fixed');
      el('result').textContent = 'At r = ' + written(r) + ' the curves differ by ' + written(d) + '. Enough loops: ' + count(n) + '.';
      el('counts').replaceChildren(...[1, .1, .01].map(value => {
        const row = element('tr', '');
        if (Math.abs(q / value - 1) < 1e-9) row.className = 'now';
        row.append(...[written(value), count(loopsNeeded(gap(value, 1))), count(loopsNeeded(gap(value, 2 / value)))].map(cell => element('td', cell)));
        return row;
      }));
      el('rule').textContent = radius === 'fixed'
        ? 'At a fixed radius the loop slides into the corner where the curves agree. Each tenfold drop in q asks for about ten thousand times as many loops.'
        : 'At r = 2/q the loop stays where the curves are apart. The gap grows like 1/q, and the sufficient number of loops falls to one.';
    }
    return { draw, save: () => ({ radius, small }), restore: state => { ({ radius, small } = state); draw(); } };
  }

  const scenes = { regimes, discrimination };
  const captions = {
    regimes: 'Both scales are logarithmic, and every rate is set to 1 at q = 1. The exponents are those of the theorems. The laws hold for small q up to constants that depend on the target and are not computed, so the picture compares rates and not actual costs. The qutrit pair of the paper has targets at all four depths. The dashed line is q⁻², a lower bound off the leaf in a bounded region. If the region is large enough, targets in the orbit span are reached at this rate up to an error of order q², and with no error if the orbit span is the whole space. For the qutrit pair it is not, since the direction i[B, A] is missing.',
    discrimination: 'Both axes are measured in units of 2/q, so the curves look the same for every q and only the loop moves. The counts evaluate the sufficient bound of the proposition for noise size σ = 1 and error probability at most 0.05, with the inner radius of the loop small enough for that bound. They are not the least possible numbers.',
  };
  return {
    show(scene) {
      current = null;
      if (!scenes[scene]) return;
      const box = element('div', '', 'figure-body qcg');
      $('model').replaceChildren(box);
      $('caption').textContent = captions[scene];
      current = scenes[scene](box);
      current.scene = scene;
      current.draw();
    },
    save: () => current ? { scene: current.scene, state: current.save() } : null,
    restore(scene, saved) { if (current && saved?.scene === scene) current.restore(saved.state); },
  };
}

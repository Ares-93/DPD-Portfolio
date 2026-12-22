(() => {
  const body = document.body;
  const strip = document.querySelector('.net-strip .net-inner');
  const hero = document.querySelector('.portfolio-hero,.about-hero,.case-intro,.terminal-dmc .hero');
  if (!strip || !hero) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'dpd-wireframe-motion';
  const routes = [
    'M12 -20V79l20 20v76l35 35v118l24 24v100','M46 -20V70l18 18v67l34 34v102l35 35v223',
    'M81 -20v56l16 16v87l44 44v83l55 55v180','M119 -20v86l-7 7v57l59 59v70l48 48v275',
    'M152 -20v47l21 21v68l30 30v97l55 55v133','M190 -20v52l26 26v72l23 23v74l30 30v139l50 50v128',
    'M226 -20v38l24 24v61l34 34v81l18 18v96l49 49v114','M269 -20v60l24 24v71l34 34v97l39 39v97',
    'M308 -20v94l28 28v87l25 25v56l49 49v251','M345 -20v87l21 21v65l33 33v88l47 47v167',
    'M387 -20v64l18 18v65l31 31v111l41 41v262','M430 -20v79l23 23v104l41 41v124'
  ];
  // Keep the original hero artwork. Side rails share an endpoint so both
  // traces reach the same part of the viewport fade.
  const sideRoutes = new Map([
    [0, 'M12 -20V79l20 20v76l35 35v118l24 24V590'],
    [8, 'M308 -20v94l28 28v87l25 25v56l49 49V590']
  ]);
  const svg = (name, attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [attr, value] of Object.entries(attrs)) el.setAttribute(attr, value);
    return el;
  };
  function circuit(kind) {
    const frame = svg('svg', {class: 'terminal-circuit ' + kind, viewBox: '0 0 500 600', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: kind === 'circuit-hero' ? 'xMaxYMin slice' : 'none'});
    routes.forEach((heroRoute, i) => {
      const d = kind === 'circuit-hero' ? heroRoute : sideRoutes.get(i);
      if (!d) return;
      const backbone = svg('path', {d, class: 'circuit-line'});
      const signal = svg('path', {d, class: 'circuit-signal', pathLength: '100'});
      signal.style.setProperty('--signal-time', (5.2 + (i % 5) * 1.13) + 's');
      signal.style.setProperty('--signal-offset', (-i * .83 - (kind === 'circuit-left' ? 1.4 : .4)) + 's');
      frame.append(backbone, signal);
      if (kind === 'circuit-hero') {
        const end = backbone.getPointAtLength(backbone.getTotalLength());
        frame.append(svg('circle', {cx: end.x, cy: end.y, r: 2.2, class: 'circuit-junction'}));
      }
    });
    return frame;
  }
  hero.prepend(circuit('circuit-hero'));
  body.append(circuit('circuit-left'), circuit('circuit-right'));
  let paused = false;
  try { paused = localStorage.getItem(key) === 'paused'; } catch {}
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'circuit-toggle';
  strip.parentElement.removeAttribute('aria-hidden');
  for (const child of strip.children) child.setAttribute('aria-hidden', 'true');
  strip.append(btn);
  function sync() {
    body.classList.toggle('circuit-paused', paused || motion.matches);
    btn.hidden = motion.matches;
    btn.textContent = paused ? 'Resume Wireframes' : 'Pause Wireframes';
  }
  btn.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem(key, paused ? 'paused' : 'playing'); } catch {}
    sync();
  });
  motion.addEventListener('change', sync);
  sync();
})();

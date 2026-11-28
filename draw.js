// Wrapper added inside characters.js (see rebuild script). Uses the studio's own functions.
// desc: text description; pose: stand|sit|mat|sleep; set: optional exact overrides (colors, outfit...) saved in the library;
// mood: optional expression for this shot (happy, sad, angry, surprised, serious, crying)
window.drawCharacter = function (desc, pose, set, mood) {
  var p = parse(desc || '');
  S = Object.assign({}, DEF, { anim: 'idle' }, p);
  if (set) Object.keys(set).forEach(function (k) { S[k] = set[k]; });
  if (mood) {
    var mp = parse(String(mood));
    if (mp.expr) S.expr = mp.expr; else if (/happy/i.test(mood)) S.expr = 'happy';
  }
  S.scene = 'plain';
  if (pose === 'stand') { S.sitting = false; S.mat = false; S.sleeping = false; }
  if (pose === 'sit')   { S.sitting = true;  S.mat = false;  S.sleeping = false; }
  if (pose === 'mat')   { S.mat = true;      S.sitting = false; S.sleeping = false; }
  if (pose === 'sleep') { S.sleeping = true; S.sitting = false; S.mat = false; }

  svg.innerHTML = build();
  rot(q('arm0'), 4);
  rot(q('arm1'), -4);
  rot(q('head'), 0);
  window.lastCharState = Object.assign({}, S);

  var cls = S.toon ? ' class="ch-ol"' : '';
  var css = '<style>.ch-ol #all :is(path,rect,ellipse,circle):not(.nl){stroke:#2b1b1b;stroke-width:2.5;stroke-linejoin:round}.ch-ol #all .eye ellipse{stroke-width:1.5}</style>';
  return '<svg' + cls + ' xmlns="http://www.w3.org/2000/svg" viewBox="50 10 300 480">' + css + svg.innerHTML + '</svg>';
};

// The studio's own animation maths (idle, wave, walk, dance, jump, talk), applied to one character's <svg>.
window.animateCharacter = function (root, st, anim, t, talking) {
  var qq = function (id) { return root.querySelector('#' + id); };
  var all = qq('all');
  if (!all) return;
  var a = anim || 'idle';
  if (st.sleeping) a = 'idle';
  if (talking && a === 'idle') a = 'talk';
  var mat = st.mat && !st.sleeping, sit = st.sitting && !st.sleeping && !st.mat, still = sit || mat;
  if (still && (a === 'walk' || a === 'jump' || a === 'dance')) a = 'idle';

  var bob = Math.sin(t * 2) * 2, sway = 0, lA = 4 + Math.sin(t * 2) * 3, rA = -lA, lL = 0, rL = 0, jump = 0, m = 1, sh = 1, p, j;
  if (a === 'wave') rA = -150 + Math.sin(t * 9) * 18;
  if (a === 'walk') { p = Math.sin(t * 6); lL = p * 26; rL = -p * 26; lA = -p * 30 + 4; rA = -p * 30 - 4; bob = -Math.abs(Math.cos(t * 6)) * 5; }
  if (a === 'dance') { p = Math.sin(t * 5); bob = -Math.abs(p) * 10; sway = p * 6; lA = 130 + Math.sin(t * 10) * 25; rA = -130 - Math.cos(t * 10) * 25; lL = p * 14; rL = -p * 14; }
  if (a === 'jump') { j = Math.abs(Math.sin(t * 3)); jump = -j * 70; lA = 140 * j; rA = -140 * j; lL = j * 15; rL = -j * 15; sh = 1 - j * 0.4; }
  if (a === 'talk') { rA = -35 + Math.sin(t * 3) * 15; }

  var k = (t % 3.5) < 0.15 ? 0.1 : 1;
  all.setAttribute('transform', 'translate(0 ' + (bob + (still ? 0 : jump)) + ') rotate(' + sway + ' 200 460)');
  rot(qq('arm0'), lA);
  rot(qq('arm1'), rA);
  var lk = ['saree', 'lungi', 'fatua'].indexOf(st.outfit) > -1 ? 0.45 : 1;
  rot(qq('leg0'), still ? 0 : lL * lk);
  rot(qq('leg1'), still ? 0 : rL * lk);
  var head = qq('head');
  if (head) rot(head, head.dataset.nr ? 0 : Math.sin(t * 2) * 2 + sway * 0.5);
  root.querySelectorAll('.eye').forEach(function (e) { e.setAttribute('transform', 'translate(0 152) scale(1 ' + k + ') translate(0 -152)'); });
  // Talking mouth: closed line <-> open mouth, for every expression (the studio's angry/sad/neutral mouths are only lines)
  var mo = qq('mouth');
  if (mo) {
    if (mo._orig === undefined) mo._orig = mo.innerHTML;
    if (talking) {
      var o = Math.abs(Math.sin(t * 9)) * (0.65 + 0.35 * Math.abs(Math.sin(t * 3.7)));
      var lvl = Math.round(o * 3) / 3;
      var ry = 2 + lvl * 6;
      if (lvl === 0) {
        mo.innerHTML = '<path d="M191 180H209" stroke="#6b2a2a" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
      } else {
        mo.innerHTML = '<ellipse cx="200" cy="181" rx="' + (7 + lvl * 3) + '" ry="' + ry + '" fill="#6b2a2a"/>' +
          (lvl > 0.5 ? '<ellipse class="nl" cx="200" cy="' + (181 + ry * 0.5) + '" rx="5" ry="2.5" fill="#d9697a"/>' : '');
      }
      mo._talk = true;
    } else if (mo._talk) {
      mo.innerHTML = mo._orig;
      mo._talk = false;
    }
    mo.removeAttribute('transform');
  }
  var shd = qq('shadow');
  if (shd) shd.setAttribute('rx', 70 * sh);
};

// Option lists for the library editor page
window.studioMeta = { SEL: SEL, LBL: LBL, CK: CK, DEF: DEF, COL: COL };

// Extra backgrounds + props for the owl story. Loaded after scenes.js; adds to window.BACKGROUNDS / window.PROPS.
(function () {
  var B = window.BACKGROUNDS = window.BACKGROUNDS || {};
  var P = window.PROPS = window.PROPS || {};

  var STARS = [[60,60,2],[150,120,1.6],[240,50,2],[330,150,1.5],[420,70,2],[500,200,1.6],[650,90,2],[90,230,1.5],[620,240,1.6],[300,260,1.4],[690,310,1.6],[40,340,1.5],[470,40,1.6],[560,150,1.4]]
    .map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" fill="#fff"/>'; }).join('');

  // Banyan tree centred on x=360, trunk base at y=700; moved/scaled with a transform.
  function banyan(cx, s, night) {
    var trunk = night ? '#4a2e1a' : '#6b4a2f', bark = night ? '#3a2314' : '#573b24';
    var c1 = night ? '#1f4a2c' : '#3f8a3a', c2 = night ? '#28603a' : '#4f9d45', c3 = night ? '#173a22' : '#35732f';
    var root = night ? '#3a2a18' : '#5a4228';
    var g = '<g transform="translate(' + cx + ' 700) scale(' + s + ') translate(-360 -700)">';
    g += '<path d="M296 700C308 620 320 520 322 400L398 400C400 520 412 620 424 700Z" fill="' + trunk + '"/>';
    g += '<path d="M324 560C338 600 342 650 338 700M396 560C382 600 378 650 382 700M360 430V700" stroke="' + bark + '" stroke-width="6" fill="none"/>';
    [[190,640],[235,600],[290,660],[430,650],[485,610],[535,645]].forEach(function (r) {
      g += '<path d="M' + r[0] + ' 380V' + r[1] + '" stroke="' + root + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    });
    [[360,300,150,c1],[220,340,110,c2],[500,340,110,c2],[290,210,100,c3],[430,210,100,c3],[360,170,90,c2],[160,400,70,c1],[560,400,70,c1],[250,300,80,c1],[470,300,80,c1]].forEach(function (c) {
      g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + c[3] + '"/>';
    });
    return g + '</g>';
  }

  B.banyanNight = function () {
    return '<svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d2e"/><stop offset="1" stop-color="#1d2a5c"/></linearGradient></defs>' +
      '<rect width="720" height="900" fill="url(#bnsky)"/><circle cx="600" cy="120" r="48" fill="#fff6c8"/>' + STARS +
      '<rect y="680" width="720" height="220" fill="#2b3a1f"/><path d="M250 680H470L640 900H80Z" fill="#3d3a2c"/>' + banyan(360, 1.2, true) + '</svg>';
  };

  B.banyanDay = function () {
    return '<svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#87ceeb"/><stop offset="1" stop-color="#eef2dc"/></linearGradient></defs>' +
      '<rect width="720" height="900" fill="url(#bdsky)"/><circle cx="120" cy="120" r="46" fill="#ffd95a"/><ellipse cx="560" cy="110" rx="70" ry="18" fill="#fff" opacity=".85"/>' +
      '<rect y="680" width="720" height="220" fill="#8fbf4a"/><path d="M250 680H470L640 900H80Z" fill="#b79866"/>' + banyan(360, 1.2, false) + '</svg>';
  };

  B.yardNight = function () {
    return '<svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ynsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d2e"/><stop offset="1" stop-color="#1d2a5c"/></linearGradient></defs>' +
      '<rect width="720" height="900" fill="url(#ynsky)"/><circle cx="150" cy="130" r="48" fill="#fff6c8"/>' + STARS +
      '<rect y="670" width="720" height="230" fill="#2f4326"/><path d="M240 670H420L600 900H60Z" fill="#3d3a2c"/>' +
      '<g><rect x="30" y="500" width="250" height="170" fill="#5a3a30"/><polygon points="10,500 155,380 300,500" fill="#2a4422"/><rect x="190" y="570" width="60" height="100" fill="#1c2a55"/><rect x="70" y="545" width="80" height="60" fill="#f2c94c"/><path d="M110 545V605M70 575H150" stroke="#5a3a30" stroke-width="5"/></g>' +
      banyan(600, 0.8, true) + '</svg>';
  };

  B.teaShop = function () {
    var jars = [[230,'#c0392b'],[290,'#e0b030'],[350,'#43a047'],[410,'#8e6bbf'],[470,'#1e88e5']].map(function (j) {
      return '<rect x="' + j[0] + '" y="368" width="34" height="42" rx="6" fill="' + j[1] + '"/><rect x="' + (j[0] + 6) + '" y="360" width="22" height="10" fill="#6b4a2f"/>';
    }).join('');
    return '<svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="tssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9ea"/><stop offset="1" stop-color="#eef2dc"/></linearGradient></defs>' +
      '<rect width="720" height="900" fill="url(#tssky)"/><rect y="670" width="720" height="230" fill="#6f9f4c"/><path d="M200 670H520L700 900H20Z" fill="#b79866"/>' +
      '<rect x="80" y="320" width="560" height="350" fill="#b98f6a"/><path d="M130 320V670M200 320V670M270 320V670M340 320V670M410 320V670M480 320V670M550 320V670M610 320V670" stroke="#9c7650" stroke-width="3"/>' +
      '<polygon points="40,330 680,330 610,230 110,230" fill="#c9a24b"/><path d="M60 322H660M80 300H640M100 278H620M120 256H600" stroke="#8f6f2a" stroke-width="4"/>' +
      '<rect x="200" y="408" width="320" height="10" fill="#6b3f1f"/>' + jars +
      '<rect x="70" y="320" width="22" height="350" fill="#6b3f1f"/><rect x="628" y="320" width="22" height="350" fill="#6b3f1f"/>' +
      '<rect x="150" y="560" width="420" height="110" fill="#8a5a2c"/><rect x="138" y="545" width="444" height="20" rx="4" fill="#6b3f1f"/>' +
      '<g><path d="M300 545V515Q300 480 340 480H380Q420 480 420 515V545Z" fill="#b8c0c8"/><path d="M420 500Q460 490 470 470" stroke="#b8c0c8" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="335" y="468" width="50" height="12" rx="5" fill="#8d959c"/></g>' +
      '<rect x="270" y="262" width="180" height="50" rx="8" fill="#fff6d6"/><text x="360" y="298" font-size="34" text-anchor="middle" fill="#7a2b1b" font-family="Noto Sans Bengali, Hind Siliguri, Nirmala UI, sans-serif" font-weight="700">চা</text>' +
      '</svg>';
  };

  B.barnInside = function () {
    var planks = '';
    for (var x = 60; x < 720; x += 60) planks += 'M' + x + ' 0V660';
    return '<svg viewBox="0 0 720 900" xmlns="http://www.w3.org/2000/svg"><rect width="720" height="900" fill="#5a3d26"/>' +
      '<path d="' + planks + '" stroke="#3d2817" stroke-width="4"/><rect width="720" height="60" fill="#3d2817"/><rect y="300" width="720" height="22" fill="#3d2817"/>' +
      '<polygon points="470,0 640,0 540,660 300,660" fill="#f6e3a1" opacity=".16"/>' +
      '<rect y="660" width="720" height="240" fill="#3f2b1a"/><path d="M40 720L90 700M200 760L260 740M420 710L480 730M600 780L660 760M120 840L180 820M520 850L580 830" stroke="#c9a24b" stroke-width="4" stroke-linecap="round"/></svg>';
  };

  // ---------- props ----------
  P.owl = function () {
    return '<svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="80" cy="125" rx="56" ry="68" fill="#8a6a45"/><ellipse cx="80" cy="140" rx="36" ry="50" fill="#d9c29a"/>' +
      '<path d="M70 120l5 8 5-8M82 135l5 8 5-8M62 142l5 8 5-8M76 155l5 8 5-8" stroke="#a88a5c" stroke-width="3" fill="none"/>' +
      '<ellipse cx="30" cy="130" rx="18" ry="48" fill="#6f5233"/><ellipse cx="130" cy="130" rx="18" ry="48" fill="#6f5233"/>' +
      '<circle cx="80" cy="72" r="48" fill="#8a6a45"/><polygon points="40,38 48,12 66,36" fill="#6f5233"/><polygon points="120,38 112,12 94,36" fill="#6f5233"/>' +
      '<circle cx="60" cy="72" r="20" fill="#f4ead2"/><circle cx="100" cy="72" r="20" fill="#f4ead2"/>' +
      '<circle cx="60" cy="72" r="11" fill="#f2b61e"/><circle cx="100" cy="72" r="11" fill="#f2b61e"/><circle cx="60" cy="72" r="5.5" fill="#111"/><circle cx="100" cy="72" r="5.5" fill="#111"/>' +
      '<polygon points="72,84 88,84 80,102" fill="#e8892b"/><path d="M62 190l-6 10M72 190l0 10M88 190l0 10M98 190l6 10" stroke="#e8892b" stroke-width="4" stroke-linecap="round"/></svg>';
  };

  P.owlEyes = function () {
    return '<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="oeg"><stop offset="0" stop-color="#ffe94a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe94a" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="40" cy="30" r="30" fill="url(#oeg)"/><circle cx="120" cy="30" r="30" fill="url(#oeg)"/>' +
      '<circle cx="40" cy="30" r="17" fill="#ffe94a"/><circle cx="120" cy="30" r="17" fill="#ffe94a"/>' +
      '<ellipse cx="40" cy="30" rx="5" ry="13" fill="#111"/><ellipse cx="120" cy="30" rx="5" ry="13" fill="#111"/></svg>';
  };

  function rat(x, y, s, flip) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"><path d="M-26 2C-52 10 -50 -14 -72 -6" stroke="#e8a0a0" stroke-width="3" fill="none"/>' +
      '<ellipse cx="0" cy="0" rx="26" ry="14" fill="#8d8d8d"/><circle cx="24" cy="-4" r="11" fill="#8d8d8d"/><circle cx="20" cy="-14" r="6" fill="#b7b7b7"/><circle cx="31" cy="-6" r="2" fill="#222"/><circle cx="36" cy="0" r="3" fill="#e8a0a0"/>' +
      '<rect x="-12" y="10" width="6" height="8" fill="#6f6f6f"/><rect x="10" y="10" width="6" height="8" fill="#6f6f6f"/></g>';
  }
  P.rat = function () { return '<svg viewBox="0 0 120 50" xmlns="http://www.w3.org/2000/svg">' + rat(80, 26, 1, false) + '</svg>'; };
  P.ratPack = function () {
    var pos = [[60,70,1,0],[150,40,.9,1],[230,85,1.1,0],[310,50,.9,1],[390,95,1,0],[470,45,1,1],[550,80,1.1,0],[620,40,.9,1],[690,90,1,0],[760,55,1,1],[110,110,.8,1],[330,115,.8,0],[520,118,.8,1],[700,120,.8,0]];
    return '<svg viewBox="0 0 840 140" xmlns="http://www.w3.org/2000/svg">' + pos.map(function (p) { return rat(p[0] + 30, p[1] + 10, p[2], p[3]); }).join('') + '</svg>';
  };

  P.sack = function () {
    var grain = '';
    [[110,134],[124,140],[138,136],[148,142],[118,146],[132,148],[144,130]].forEach(function (g) { grain += '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="3.5" fill="#e6c35a"/>'; });
    return '<svg viewBox="0 0 170 160" xmlns="http://www.w3.org/2000/svg"><path d="M26 150C6 108 16 52 52 32L104 32C140 52 150 108 132 150Z" fill="#cdb27a"/>' +
      '<path d="M52 32L60 14L96 14L104 32Z" fill="#b99c60"/><rect x="50" y="30" width="56" height="7" rx="3" fill="#8f6f2a"/>' +
      '<path d="M78 82L106 78L114 104L92 118L74 104Z" fill="#4a3520"/>' + grain + '</svg>';
  };

  P.torch = function () {
    return '<svg viewBox="0 0 70 220" xmlns="http://www.w3.org/2000/svg"><circle cx="35" cy="52" r="48" fill="#ffb347" opacity=".25"/>' +
      '<rect x="30" y="76" width="10" height="144" rx="4" fill="#6b4a2f"/><path d="M35 4C62 34 64 60 35 80C6 60 8 34 35 4Z" fill="#ff8a1f"/><path d="M35 28C50 44 50 62 35 74C20 62 20 44 35 28Z" fill="#ffd54a"/></svg>';
  };
})();

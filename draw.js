window.drawCharacter = function (desc, pose) {
    var p = parse(desc || '');
    S = Object.assign({}, DEF, { anim: 'idle' }, p);
    S.scene = 'plain';
    if (pose === 'stand') { S.sitting = false; S.mat = false; S.sleeping = false; }
    if (pose === 'sit') { S.sitting = true; S.mat = false; S.sleeping = false; }
    if (pose === 'mat') { S.mat = true; S.sitting = false; S.sleeping = false; }
    if (pose === 'sleep') { S.sleeping = true; S.sitting = false; S.mat = false; }

    svg.innerHTML = build();
    rot(q('arm0'), 4);
    rot(q('arm1'), -4);
    rot(q('head'), 0);

    var cls = S.toon ? ' class="ch-ol"' : '';
    var css = '<style>.ch-ol #all :is(path,rect,ellipse,circle):not(.nl){stroke:#2b1b1b;stroke-width:2.5;stroke-linejoin:round}.ch-ol #all .eye ellipse{stroke-width:1.5}</style>';
    return '<svg' + cls + ' xmlns="http://www.w3.org/2000/svg" viewBox="50 10 300 480">' + css + svg.innerHTML + '</svg>';
};
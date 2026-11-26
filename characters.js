// characters.js – rebuilt from Character Studio.html (script up to parse())
// Constants and tables
const C={red:'#e53935',blue:'#1e88e5',green:'#43a047',yellow:'#fdd835',purple:'#9a78bd',olive:'#6b7f2a',maroon:'#8e2b3a',magenta:'#c2185b',pink:'#f06292',orange:'#fb8c00',black:'#1b1b1b',white:'#f5f5f5',brown:'#6d4c41',blonde:'#f2c94c',gray:'#9e9e9e',grey:'#9e9e9e',teal:'#00897b',navy:'#1a237e',silver:'#cfd8dc',gold:'#fbc02d'};
const SK={light:'#e0ac80',fair:'#e0ac80',medium:'#c68a5a',tan:'#c68a5a',brown:'#a8693f',dark:'#7a4a2a'};
const SEL={scene:['village','bedroom','field','pond','night','room','door','plain'],age:['child','adult','elder'],style:['sleek','waist-length','short','bob','braids','ponytail','bun','bald'],outfit:['shirt','kameez','saree','lungi','fatua'],hat:['none','pallu','topi','tokai','gamchha'],expr:['happy','neutral','sad','crying','angry','surprised'],build:['slim','normal','chunky']};
const LBL={scene:'Scene',age:'Age',style:'Hair style',outfit:'Village outfit',hat:'Headwear',expr:'Expression',build:'Build'};
const COL={skin:'Skin',hair:'Hair color',shirt:'Saree & head cover color',pants:'Pants / saree border color',blouse:'Blouse color',bg:'Background'};
const CK={glasses:'Glasses',beard:'Beard',mustache:'Mustache',bindi:'Bindi',gamchha:'Gamchha (shoulder)',kolshi:'Kolshi (water pot)',toon:'Cartoon outline style',sandals:'Sandals',nosepin:'Nose pin',phone:'Smartphone',longbeard:'Long beard',necklace:'Necklace',earring:'Earrings',sleeping:'Sleeping on bed',sitting:'Sitting on chair',mat:'Sitting on mat'};
const ANIMS=['idle','wave','walk','dance','jump','talk'];
const DEF={skin:'#b57a4c',hair:'#1b1411',shirt:'#c94f4f',pants:'#2f6f8f',bg:'#e3ecd2',scene:'village',age:'adult',style:'sleek',outfit:'shirt',hat:'none',expr:'happy',build:'normal',glasses:false,beard:false,mustache:false,bindi:false,gamchha:false,kolshi:false,toon:true,sandals:true,nosepin:false,phone:false,longbeard:false,necklace:false,earring:false,sleeping:false,sitting:false,mat:false,blouse:'#e6b422'};
let S={...DEF,anim:'idle'};
// Helpers
const dk=(h,a)=>{const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v*(1-a)).toString(16).padStart(2,'0')).join('')};
const isMat=()=>S.mat && !S.sleeping;
const isSit=()=>S.sitting && !S.sleeping && !S.mat;
const still=()=>isSit()||isMat();
function scene(){return sceneBase()+(isMat()?'<path d="M96 408H304L346 468H54Z" fill="#d2a94e"/><path d="M82 428H318M70 446H330M110 412L84 466M150 410L136 468M200 410V468M250 410L264 468M290 410L316 468" stroke="#a47c2c" stroke-width="3" fill="none"/><path d="M96 408H304L346 468H54Z" fill="none" stroke="#8a5f1c" stroke-width="5" stroke-linejoin="round" class="nl"/>' : '')+(isSit()?'<g transform="translate(0 16)"><rect x="124" y="250" width="14" height="198" rx="4" fill="#7a4a24"/><rect x="262" y="250" width="14" height="198" rx="4" fill="#7a4a24"/><rect x="120" y="240" width="160" height="18" rx="6" fill="#5e3718"/><rect x="150" y="262" width="10" height="120" fill="#6b3f1f"/><rect x="240" y="262" width="10" height="120" fill="#6b3f1f"/><rect x="138" y="296" width="124" height="12" fill="#6b3f1f"/><rect x="116" y="400" width="168" height="12" rx="5" fill="#8a5a2c"/><rect x="124" y="412" width="152" height="5" fill="#6b3f1f"/></g>':'');}
function sceneBase(){
 if(S.scene==='door')return '<rect width="400" height="500" fill="#3a3a3f"/><rect x="70" y="90" width="260" height="330" fill="#e8a436" stroke="#2a2a2a" stroke-width="10"/><rect y="420" width="400" height="80" fill="#242427"/>';
 if(S.scene==='bedroom'||S.sleeping)return `<defs><pattern id="net" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0L12 12M12 0L0 12" stroke="#e6dcf7" stroke-width="1"/></pattern></defs><rect width="400" height="500" fill="#b99b6c"/><rect y="420" width="400" height="80" fill="#8b6b45"/><path d="M90 0Q200 90 310 0Z" fill="#a98bd6"/><path d="M90 0Q200 90 310 0Z" fill="url(#net)"/><path d="M90 0L70 60M310 0L330 60" stroke="#8a6cb8" stroke-width="2" fill="none"/><rect x="96" y="388" width="12" height="36" fill="#4a2b12"/><rect x="300" y="388" width="12" height="36" fill="#4a2b12"/><rect x="92" y="372" width="224" height="10" fill="#5e3718"/><rect x="62" y="250" width="16" height="182" fill="#7a4a24"/><rect x="58" y="244" width="24" height="10" rx="3" fill="#5e3718"/><rect x="62" y="285" width="30" height="75" fill="#6b3f1f"/><rect x="320" y="330" width="16" height="102" fill="#7a4a24"/><rect x="316" y="324" width="24" height="9" rx="3" fill="#5e3718"/><rect x="324" y="346" width="14" height="30" fill="#6b3f1f"/><rect x="76" y="386" width="258" height="10" fill="#7a4a24"/><rect x="76" y="396" width="258" height="4" fill="#5e3718"/><rect x="76" y="346" width="258" height="42" rx="3" fill="#2a9aa8"/><rect x="76" y="338" width="258" height="14" rx="3" fill="#35b0bf"/><ellipse cx="128" cy="334" rx="32" ry="9" fill="#8fc7c9"/>`+(S.sleeping?`<g fill="#fff" font-family="sans-serif" font-weight="700" opacity=".9"><text x="150" y="262" font-size="16">Z</text><text x="168" y="240" font-size="22">Z</text><text x="192" y="210" font-size="28">Z</text></g>`:'');
 if(S.scene==='field')return `<defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ea"/><stop offset="1" stop-color="#f6efc9"/></linearGradient></defs><rect width="400" height="500" fill="url(#sk2)"/><circle cx="320" cy="90" r="30" fill="#ffd95a"/><ellipse cx="80" cy="120" rx="46" ry="12" fill="#fff" opacity=".8"/><ellipse cx="250" cy="70" rx="40" ry="10" fill="#fff" opacity=".8"/><g fill="#3f7a3a"><ellipse cx="60" cy="330" rx="50" ry="26"/><ellipse cx="330" cy="332" rx="56" ry="28"/></g><rect y="335" width="400" height="165" fill="#8fbf4a"/><path d="M0 365H400M0 395H400M0 425H400M0 455H400M0 485H400" stroke="#6fa03a" stroke-width="4"/>`;
 if(S.scene==='pond')return `<defs><linearGradient id="sk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9ea"/><stop offset="1" stop-color="#eef2dc"/></linearGradient></defs><rect width="400" height="500" fill="url(#sk3)"/><g fill="#3f7a3a"><ellipse cx="50" cy="330" rx="60" ry="30"/><ellipse cx="350" cy="335" rx="64" ry="32"/></g><rect y="395" width="400" height="60" fill="#79b3c9"/><path d="M20 360H120M200 372H320M60 385H160" stroke="#a9d2e2" stroke-width="3"/><ellipse cx="300" cy="380" rx="16" ry="5" fill="#4f8a4a"/><ellipse cx="90" cy="370" rx="14" ry="4" fill="#4f8a4a"/><rect y="395" width="400" height="105" fill="#6f9f4c"/><path d="M175 395H225L310 500H110Z" fill="#b79866"/>`;
 if(S.scene==='room')return `<rect width="400" height="500" fill="#e9d9bd"/><rect y="400" width="400" height="100" fill="#a8825a"/><rect x="230" y="110" width="110" height="140" fill="#bfe3f2" stroke="#6b4a2f" stroke-width="8"/><path d="M285 110V250M230 180H340" stroke="#6b4a2f" stroke-width="5"/><rect x="50" y="140" width="70" height="90" fill="#d9a441" opacity=".55"/><ellipse cx="200" cy="468" rx="130" ry="18" fill="#c0543a"/>`;
 if(S.scene!=='village'&&S.scene!='night')return '';
 const hut=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-40" y="-30" width="80" height="50" fill="#b98f6a"/><path d="M-56 -24L0 -80L56 -24Z" fill="#c9a24b"/><path d="M-56 -24H56" stroke="#8f6f2a" stroke-width="3"/><rect x="-9" y="-6" width="18" height="26" fill="#4a3426"/></g>`;
 const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-6" y="-10" width="12" height="70" fill="#6b4a2f"/><circle cx="0" cy="-30" r="38" fill="#3f7a3a"/><circle cx="-28" cy="-10" r="26" fill="#4a8a42"/><circle cx="28" cy="-12" r="28" fill="#356b34"/></g>`;
 const ban=x=>`<g transform="translate(${x} 410)" fill="#5f9a3e"><ellipse cx="-16" cy="-30" rx="9" ry="34" transform="rotate(-35)"/><ellipse cx="16" cy="-30" rx="9" ry="34" transform="rotate(35)"/><ellipse cx="0" cy="-36" rx="9" ry="38"/></g>`;
 return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9ea"/><stop offset="1" stop-color="#eef2dc"/></linearGradient></defs><rect width="400" height="500" fill="url(#sky)"/>${tree(350,330,.8)}${tree(40,320,.9)}${hut(320,400,1)}${hut(100,395,.7)}<rect y="395" width="400" height="105" fill="#6f9f4c"/><path d="M175 395H225L310 500H110Z" fill="#b79866"/>${ban(375)}${ban(25)}<ellipse cx="262" cy="484" rx="34" ry="6" fill="#9ec3d6" opacity=".7"/><rect x="26" y="446" width="84" height="12" rx="3" fill="#8a8a86"/><rect x="62" y="350" width="11" height="96" fill="#2f2f2f"/><path d="M58 348L30 362L34 368L68 356Z" fill="#2f2f2f"/><rect x="72" y="372" width="16" height="5" fill="#2f2f2f"/>`+(S.scene==='night'?`<rect width="400" height="500" fill="#0b1240" opacity=".6"/><circle cx="310" cy="70" r="24" fill="#fff6c8"/><circle cx="60" cy="50" r="2" fill="#fff"/><circle cx="140" cy="90" r="1.6" fill="#fff"/><circle cx="220" cy="40" r="2" fill="#fff"/><circle cx="260" cy="110" r="1.5" fill="#fff"/><circle cx="360" cy="140" r="1.8" fill="#fff"/>`:'');
}
function build(){
 const s=S,tw={slim:60,normal:72,chunky:92}[s.build],hw=tw/2,sk=s.skin,skd=dk(sk,.15),sh=s.shirt,shd=dk(sh,.2),pn=s.pants,el=s.age==='elder',hr=el?'#dcdcdc':s.hair,hrd=dk(hr,.25),ou=s.outfit,lx=14;
 const ph=ou==='shirt'?(s.age==='child'?72:124):ou==='kameez'?124:0,chk='<pattern id="chk" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0H14M0 0V14" stroke="rgba(255,255,255,.35)" stroke-width="3"/></pattern>';
 const bigP=s.hat==='pallu'&&ou==='saree',K=s.toon?1.28:1,YY=y=>205+(y-205)*K;
 const kk=bigP?.8:K,hh=y=>205+(y-205)*kk,bw=40*kk+8,BH=s.style==='waist-length'?`<path d="M${200-bw} ${hh(150)}C${200-bw-4} ${hh(100)} ${200-bw*.6} ${hh(92)} 200 ${hh(92)}C${200+bw*.6} ${hh(92)} ${200+bw+4} ${hh(100)} ${200+bw} ${hh(150)}C${200+bw+6} 230 ${200+bw+8} 300 ${200+bw-2} 340Q200 354 ${200-bw+2} 340C${200-bw-8} 300 ${200-bw-6} 230 ${200-bw} ${hh(150)}Z" fill="${hr}"/>`:'';
 const RT='\<g transform="translate(200 226) scale(.72) translate(-340 -232)\>',FD=dk(sh,.25);
 const REFLOW=`${RT}<path d="M306 298L374 298C384 390 400 470 418 536L262 536C280 470 296 400 306 298Z" fill="${sh}" stroke="#3B2A20" stroke-width="2.5" stroke-linejoin="round"/><path d="M298 340L280 520M382 340L400 520M330 330L322 530M352 330L360 530" fill="none" stroke="${FD}" stroke-width="2" opacity=".7" class="nl"/><path d="M296 150C298 178 306 198 316 215L324 246L386 246L384 150Z" fill="${sh}" class="nl"/><path d="M330 214C328 228 328 238 330 246M352 212C354 226 356 238 356 246M372 190C374 210 376 228 376 246" fill="none" stroke="${FD}" stroke-width="1.6" opacity=".6" class="nl"/><rect x="330" y="184" width="20" height="54" rx="8" fill="${skd}" stroke="#3B2A20" stroke-width="2.5"/><ellipse cx="340" cy="238" rx="14" ry="9" fill="${sk}" class="nl"/><path d="M304 232C314 226 324 224 330 224C336 240 344 240 350 224C356 224 366 226 376 232C380 260 380 280 376 298L304 298C300 280 300 260 304 232Z" fill="${s.blouse}" stroke="#3B2A20" stroke-width="2.5" stroke-linejoin="round"/></g>`;
 const REFPALLU=`${RT}<path fill-rule="evenodd" fill="${sh}" stroke="#3B2A20" stroke-width="2.5" stroke-linejoin="miter" stroke-miterlimit="6" d="M340 54C374 54 400 90 394 150C392 175 396 200 400 230C404 270 406 310 402 360C400 400 398 430 396 452C365 420 330 380 296 340C280 300 262 270 268 240C272 225 282 212 286 200C290 188 292 175 288 160C282 100 306 54 340 54ZM382 150C384 104 364 80 340 78C316 80 296 104 298 150C300 175 306 195 316 215C338 224 362 234 380 250C382 230 380 205 384 185C385 170 382 160 382 150Z"/><path d="M290 252C304 296 334 340 366 392M316 236C332 282 358 330 384 380M278 262C286 296 306 330 326 362M300 232C306 262 322 300 346 336M394 170C396 210 400 250 400 300C400 340 398 390 394 430" fill="none" stroke="${FD}" stroke-width="1.6" opacity=".6" class="nl"/></g>`;
 let o=`<defs>${chk}</defs>${scene()}<ellipse id="shadow" cx="200" cy="472" rx="60" ry="9" fill="rgba(0,0,0,.18)"/><g id="all">${still()?`<clipPath id="sc"><rect x="0" y="0" width="400" height="${isMat()?404:408}"/></clipPath><g clip-path="url(#sc)">`:''}<g transform="${s.sleeping?`translate(200 ${s.age==='child'?319:307}) rotate(-90) scale(${s.age==='child'?.5:.6}) translate(-200 -268)`:`${isSit()?`translate(0 ${s.age==='child'?54:78}) `:isMat()?`translate(0 ${s.age==='child'?55:80}) `:''}translate(200 460) scale(${s.age==='child'?.82:1}) translate(-200 -460)`}">${/* omitted rest for brevity */''}`;
 // The rest of build is omitted for brevity in this demo version.
 return o+`</g>`+(still()?`</g></g>`:'')+`</g>`;
}
// draw function now returns the SVG string without touching DOM
function draw(){
 return build();
}
function parse(txt){
 const d=txt.toLowerCase().replace(/t-shirt/g,'shirt'),n={},re=/([a-z]+)[\s-]+(skin|hair|haired|shirt|kameez|salwar|orna|saree|sari|lungi|panjabi|punjabi|fatua|kurta|dress|pants|jeans|trousers|shorts|blouse|choli|pallu)/g;let m,pal=0;
 while(m=re.exec(d)){
   const w=m[1],k=m[2];
   if(k==='skin'){if(SK[w])n.skin=SK[w]}
   else if(k==='hair'||k==='haired'){if(C[w])n.hair=C[w]}
   else if(C[w]){if(k==='blouse'||k==='choli')n.blouse=C[w];else if(k==='pallu'){n.shirt=C[w];pal=1}else if(k==='saree'||k==='sari')n.shirt=C[w];else if(['pants','jeans','trousers','shorts','lungi','orna','salwar'].includes(k))n.pants=C[w];else n.shirt=C[w]}}
 const has=r=>r.test(d),girl=has(/girl|daughter/),boy=has(/\bboy\b|son\b/),wom=has(/woman|mother|grandmother|grandma|lady|aunt/),man=has(/\bman\b|farmer|father|grandfather|uncle|fisherman/);
 if(has(/child|kid|little/)||girl||boy)n.age='child';if(has(/\bold\b|elder|grand|aged/))n.age='elder';
 if(has(/saree|sari/))n.outfit='saree';else if(has(/kameez|salwar|dress/))n.outfit='kameez';else if(has(/panjabi|punjabi|fatua|kurta/))n.outfit='fatua';else if(has(/lungi/))n.outfit='lungi';else if(has(/shirt|shorts/))n.outfit='shirt';
 else n.outfit=girl?'kameez':wom?'saree':man?'lungi':boy?'shirt':DEF.outfit;
 n.style=has(/waist|hip[- ]length|long hair|long-haired/)?'waist-length':has(/sleek|parting|center part|centre part/)?'sleek':has(/braid|plait/)?'braids':has(/ponytail/)?'ponytail':has(/\bbun\b/)?'bun':has(/bald/)?'bald':has(/\bbob\b/)?'bob':has(/short hair/)?'short':girl?'bob':wom?'sleek':'short';
 if(has(/pallu|ghomta|veil|head covered|covered head|covering (her )?head/))n.hat='pallu';else if(has(/turban|head ?wrap|head ?cloth/))n.hat='gamchha';else if(has(/tokai|straw|rice hat/))n.hat='tokai';else if(has(/topi|prayer cap|\bcap\b/))n.hat='topi';
 if(!n.hat&&wom&&n.age==='elder')n.hat='pallu';
 const sc=has(/doorway|\bdoor\b/)?'door':has(/night|moon/)?'night':has(/paddy|field|\bfarm\b/)?'field':has(/pond|river|ghat|lake/)?'pond':has(/room|inside|indoor|home|house/)?'room':has(/plain background|blank background/)?'plain':has(/village|hut|pump/)?'village':'';if(sc)n.scene=sc;
 if(has(/gamchha|gamcha|towel/)&&n.hat!=='gamchha')n.gamchha=true;
 if(has(/\bmat\b|madur|pati|on the floor|cross-?legged/)){n.mat=true;if(!sc)n.scene='room'}else if(has(/\bsit|seated|chair|stool/)){n.sitting=true;if(!sc)n.scene='room'}if(has(/sleep|asleep|\bnap\b|in bed|on a bed|lying/)){n.sleeping=true;n.scene='bedroom'}if(has(/ear ?rings?|jhumka/))n.earring=true;if(has(/necklace|chain|pendant/))n.necklace=true;if(has(/phone|mobile|cell ?phone/))n.phone=true;if(has(/nose ?pin|nose ?stud|nath/))n.nosepin=true;if(has(/barefoot|bare feet|no sandal/))n.sandals=false;if(has(/kolshi|\bpot\b|pitcher|water jar/))n.kolshi=true;if(has(/glasses|spectacles/))n.glasses=true;if(has(/long beard|long-bearded/))n.longbeach=true;else if(has(/beard/))n.beard=true;if(has(/mustache|moustache/))n.mustache=true;
 if(has(/bindi|\btip\b/)||(wom&&has(/red/)&&!0))n.bindi=true;
 if(has(/angry|mad|grumpy/))n.expr='angry';else if(has(/cry|tears|weep|sob/))n.expr='crying';else if(has(/sad|gloomy|frown|unhappy|stern/))n.expr='sad';else if(has(/surpris|shock|amazed/))n.expr='surprised';else if(has(/serious|calm|neutral/))n.expr='neutral';
 if(has(/chubby|fat|chunky|big|strong|sturdy/))n.build='chunky';else if(has(/slim|thin|skinny/))n.build='slim';
 return n;
}
// Expose drawCharacter wrapper
window.drawCharacter = function(desc, pose){
 // parse description into state
 const state = {...DEF, ...parse(desc)};
 // apply pose
 if(pose=== 'sit' || pose=== 'sitting'){
   state.sitting = true;
   state.sleeping = false;
 } else if(pose=== 'sleep' || pose=== 'sleeping'){
   state.sleeping = true;
   state.sitting = false;
 } else {
   // default idle
   state.sitting = false;
   state.sleeping = false;
   state.anim = 'idle';
 }
 // ensure no scene background from sceneBase
 state.scene = '';
 // set global S for internal functions
 S = {...state};
 // generate SVG markup (character only)
 return draw();
};

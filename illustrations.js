/* Original editorial drawings. Every scene shares a palette, not a stock composition. */
(() => {
  const ink = '#172b3c', blue = '#256786', pale = '#dceeff';
  const rect = (x,y,w,h,fill,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const line = (x1,y1,x2,y2,stroke=ink,width=2,extra='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const path = (d,fill,extra='') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const circle = (x,y,r,fill,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const windowGrid = (x,y,cols,rows,dx,dy,fill) => Array.from({length:cols*rows},(_,n)=>rect(x+n%cols*dx,y+Math.floor(n/cols)*dy,dx*.58,dy*.55,fill)).join('');
  const tree = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${path('M0 0L-24 45H-13L-30 71H-7V92H6V71H29L12 45H23Z','#39685d')}${path('M0 0V71H29L12 45H23Z','#235449')}</g>`;
  const person = (x,y,s=1,coat='#bc432e',pose='walk') => `<g transform="translate(${x} ${y}) scale(${s})">${circle(0,-34,7,'#bd8762')}${path('M-7-27Q0-31 8-25L11-1H-11Z',coat)}${path(pose==='reach'?'M-7-24L-27-40L-30-35L-11-12ZM7-23L25-38L29-34L10-8Z':'M-7-24L-18-4L-13-1L-4-14ZM6-24L20-8L16-4L3-15Z',coat)}${path('M-10-1L-16 24H-10L0 4L7 24H14L9-1Z',ink)}</g>`;
  const hills = (ground='#7b9d9b') => path('M0 114L59 78L93 92L167 48L215 83L276 55L331 96L440 60V240H0Z',ground);
  const sky = (color=pale) => rect(0,0,440,240,color);
  const frame = (name,body) => `<svg viewBox="0 0 440 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${name}"><title>${name}</title>${body}</svg>`;

  const mall = () => {
    const distant = [rect(0,98,55,90,'#a0bbc8'),rect(62,66,48,113,'#b4ccd5'),rect(113,88,40,92,'#a0bbc8'),rect(347,79,41,105,'#b0c7ce'),rect(394,110,46,71,'#9ab3bc')].join('');
    const building = path('M42 100L138 65L376 95L365 187L42 194Z','#e5eced')+path('M138 65L376 95L339 113L42 100Z','#96adb4')+path('M42 100L339 113V194H42Z','#f3f6f3')+path('M339 113L376 95V183L339 194Z','#768f9d');
    const damage = path('M176 102L203 81L230 92L242 69L265 93L292 89L280 112L296 129L273 152L208 146Z','#3c4b53')+path('M183 113L201 103L213 122L227 95L240 129L255 106L273 141L248 159L204 151Z','#df5d2a')+path('M207 144L224 118L238 146L247 130L256 153L225 163Z','#ffc554');
    const smoke = path('M226 109Q193 84 214 67Q203 48 230 41Q234 14 270 24Q300 11 328 25Q358 18 381 43Q395 71 440 58V101Q408 94 383 76Q341 84 319 66Q282 75 263 64Q241 81 247 106Z','#667c86', 'opacity=".78"');
    const rescue = rect(16,185,92,27,'#bb3426')+rect(72,169,27,22,'#ce4b32')+rect(78,173,15,11,'#c4e6ee')+rect(25,187,29,10,'#f5e5bf')+circle(34,212,10,ink)+circle(88,212,10,ink)+circle(34,212,4,'#d6d7cd')+circle(88,212,4,'#d6d7cd')+rect(75,164,12,5,'#245b91');
    return sky()+distant+rect(0,180,440,60,'#c4c6b8')+building+smoke+damage+path('M170 196L192 183L205 190L212 177L239 195L252 184L279 202Z','#8e9b94')+rescue+person(148,202,.64,'#d0aa43')+person(171,194,.57,'#d0aa43','reach')+path('M142 197Q154 171 196 148', 'none','stroke="#e2f3fa" stroke-width="4"')+line(146,198,141,218,'#4a5860',3);
  };

  const parliament = () => {
    const columns = Array.from({length:12},(_,i)=>rect(68+i*24,129,10,53,'#b68c59')).join('');
    const seats = Array.from({length:5},(_,r)=>Array.from({length:9+r*2},(_,i)=>{
      const a=Math.PI+(i+.45)/(9+r*2)*Math.PI, radius=37+r*17;
      return `<g transform="translate(${343+Math.cos(a)*radius} ${207+Math.sin(a)*radius}) rotate(${a*180/Math.PI+90})">${rect(-4,-5,8,11,r%2?'#387d94':blue)}</g>`;
    }).join('')).join('');
    return sky('#fff0c5')+circle(361,49,30,'#ffd36b')+rect(0,180,440,60,'#ccb794')+path('M46 127Q201 32 359 127Z','#c8a474')+path('M66 125Q201 54 339 125Z','#e6cda0')+rect(45,126,315,62,'#f5e7c5')+columns+rect(35,185,338,9,'#a67f55')+rect(28,196,352,6,'#ede0bf')+line(202,71,202,18,ink,3)+rect(204,20,49,9,'#db7a31')+rect(204,29,49,9,'#fffbef')+rect(204,38,49,9,'#38845e')+circle(226,33,3,blue)+`<g transform="translate(59 -4)">${seats}</g>`+person(44,216,.53,ink)+person(69,216,.5,'#79644e');
  };

  const elnino = () => {
    const globe = circle(245,120,104,'#f5f1db')+circle(245,120,93,'#4199b3')+path('M217 29L238 41L223 57L212 76L187 72L175 95L193 115L214 121L222 146L211 165L219 193L247 207L254 187L272 170L282 141L270 115L243 105L249 86L234 67L253 54L247 29Z','#b2c4a0')+path('M307 57L320 82L329 101L318 112L325 126L312 136L291 119L280 91Z','#c4cfaa');
    const warm = path('M150 112Q204 88 261 110Q303 130 335 115L335 140Q294 160 247 139Q192 119 151 137Z','#f5b044')+path('M152 123Q205 105 259 125Q300 142 335 128','none','stroke="#d95e34" stroke-width="14"')+path('M166 147Q207 134 237 145','none','stroke="#2f6d8d" stroke-width="2"');
    const waves = [182,198,214,230].map((y,i)=>path(`M0 ${y}Q44 ${y-12} 88 ${y}T176 ${y}T264 ${y}T352 ${y}T440 ${y}V240H0Z`,['#3a8198','#2a6c86','#1e5977','#174561'][i])).join('');
    return sky('#dff2f0')+circle(75,49,29,'#ffc65f')+globe+warm+path('M73 136C43 114 49 93 66 91C75 78 98 93 87 108L73 136Z','#e87747')+path('M354 32Q372 8 393 32Q422 32 418 55H350Q335 40 354 32Z','#f5faf6')+waves+path('M22 88L35 63M31 95L45 70M381 85L390 69M401 85L410 69','none','stroke="#397f99" stroke-width="3"');
  };

  const train = () => sky('#f4dfbf')+path('M0 134L440 101V240H0Z','#8c9690')+path('M0 180L440 154V240H0Z','#6b7777')+path('M26 83Q27 67 50 66H352Q386 69 406 98L422 147L25 170Z','#2c655d')+path('M28 91L391 91L400 110L28 131Z','#e2cb8d')+path('M25 142L413 118L417 133L25 157Z','#a84834')+windowGrid(45,96,11,1,29,23,'#274a4c')+path('M354 79L385 86L399 106L365 106Z','#bbd4d6')+line(29,199,433,167,'#273b42',6)+line(0,225,440,188,'#273b42',6)+Array.from({length:14},(_,i)=>line(i*34,197-i*2.1,i*34+12,219-i*2.4,'#9a9c8e',5)).join('')+person(43,190,.75,'#263a3f')+rect(53,173,13,20,'#a65937');

  const tower = () => sky('#e5eff1')+rect(0,192,440,48,'#d4b58c')+path('M39 199L58 81L113 67L114 198Z','#bdc9c6')+path('M275 197L282 46L359 23L361 202Z','#4e8799')+path('M282 46L302 58L300 199L275 197Z','#3e697b')+windowGrid(309,66,3,7,14,17,'#b1d7dc')+path('M303 68L323 55L339 69L332 87L344 98L320 110L309 93Z','#354b52')+path('M318 71Q283 44 305 32Q295 12 326 14Q340 0 364 13Q393 8 401 36L440 44V68Q401 52 385 57Q360 48 348 67Z','#789198', 'opacity=".7"')+path('M157 182L162 72L177 50L191 71L197 182Z','#96a5a1')+rect(137,179,73,31,'#d1b990')+person(244,208,.73,'#d5a649')+person(267,207,.67,'#df6c42')+rect(370,202,56,19,'#b84231')+circle(381,222,6,ink)+circle(417,222,6,ink);

  const court = () => sky('#dce9e5')+rect(0,187,440,53,'#b6bba5')+path('M29 105L173 51L315 105Z','#55717a')+path('M55 110H291V188H55Z','#f1e6c7')+[77,120,163,206,249].map(x=>rect(x,113,17,74,'#bca584')).join('')+rect(36,190,275,10,'#d4c4a2')+rect(26,204,296,8,'#8c9690')+`<g transform="translate(339 80) rotate(30)">${rect(-13,-12,76,29,'#9d654b','rx="5"')}${rect(12,13,15,100,'#754b3d')}${line(-3,-12,-3,16,'#ebc68d',4)}${line(51,-12,51,16,'#ebc68d',4)}</g>`+rect(303,201,111,17,'#5b4740','rx="3"')+person(51,214,.51,ink);

  const charter = () => sky('#e6f1d9')+hills('#9ab4a0')+rect(0,199,440,41,'#b4b99a')+path('M44 83L211 73L235 196L55 212Z','#fff8e2')+path('M211 73L223 80L245 197L235 196Z','#cbbd9e')+path('M67 108L184 99M71 129L194 119M75 150L196 140M78 171L155 164','none','stroke="#73948a" stroke-width="5"')+path('M302 74L340 160L367 154L327 64Z','#a96639')+path('M302 74L327 64L317 46Z',ink)+path('M340 160L367 154L356 177Z','#e7c29b')+circle(308,174,39,'#bd5c35')+path('M286 174L301 188L332 156','none','stroke="#fff2c8" stroke-width="8"')+line(373,48,373,157,ink,3)+rect(374,53,55,13,'#387858')+rect(374,66,55,13,'#e6c94e')+rect(374,79,55,13,'#bd4837');

  const haiti = () => sky('#e5eef1')+rect(0,194,440,46,'#b7b4a0')+path('M25 97L128 60L227 97Z','#8c8b78')+rect(38,102,177,85,'#e2d1a6')+[56,89,122,155,188].map(x=>rect(x,108,11,72,'#a49c80')).join('')+rect(25,187,204,9,'#6a7e80')+`<g transform="translate(248 49) rotate(8)">${rect(0,0,139,162,'#fff7df')}${path('M96 0V40H139Z','#e2cba1')}${line(22,66,117,66,'#758c90',4)}${line(22,85,117,85,'#758c90',4)}${line(22,104,101,104,'#758c90',4)}${rect(20,120,94,17,'#316b81')}</g>`+line(275,49,275,14,ink,2)+rect(277,15,19,28,'#315b98')+rect(296,15,19,28,'#fff9e9')+rect(315,15,19,28,'#ba4a3c')+person(236,211,.58,'#343c53');

  const heat = () => sky('#ffe4a6')+circle(348,54,38,'#f5a72f')+path('M0 188Q70 162 126 186T252 184T378 181T504 182V240H0Z','#c78b58')+path('M67 174L87 132L111 171Z','#f7f0d7')+path('M82 171L105 101L125 169Z','#f3f2dc')+path('M103 169L127 121L144 168Z','#e7e8d1')+path('M129 167L161 115L172 167Z','#fffae6')+rect(56,174,137,12,'#526e78')+path('M221 79Q228 68 235 79V155Q252 175 240 190Q220 203 207 187Q196 171 214 157V79Z','#f8f4dc', 'stroke="#a36441" stroke-width="3"')+path('M224 100V172','none','stroke="#c8432c" stroke-width="8"')+circle(224,175,13,'#c8432c')+tree(23,118,.65)+path('M277 129Q263 145 277 158M303 118Q288 136 303 150M327 125Q313 143 327 159','none','stroke="#cb7140" stroke-width="3"')+person(382,204,.7,'#74644c');

  const hearing = () => sky('#dcebdc')+rect(0,151,440,89,'#956c4c')+rect(0,145,440,13,'#be9870')+Array.from({length:6},(_,i)=>rect(11+i*71,166,56,55,'#a8815c')).join('')+`<g transform="translate(90 103)">${circle(0,-36,19,'#c39373')}${path('M-19-38Q-20-66 4-60Q26-60 20-31L13-48L-9-50Z','#4d5552')}${path('M-26-12Q0-27 27-12L36 50H-38Z','#283b3e')}${path('M-11-19L0 1L13-18L14 50H-15Z','#1b292e')}${line(23,20,45,9,'#1f343d',4)}${circle(47,7,5,ink)}</g>`+`<g transform="translate(271 56)">${rect(0,0,112,105,'#2b715d','rx="3"')}${rect(22,19,69,64,'#c6bd81')}${rect(30,27,53,49,'#2f645b')}${Array.from({length:6},(_,i)=>line(-8,11+i*17,0,11+i*17,'#c6bd81',4)+line(112,11+i*17,121,11+i*17,'#c6bd81',4)).join('')}</g>`+line(187,53,187,155,ink,3)+rect(190,57,53,32,'#b84939')+line(190,66,243,66,'#f4ead5',4)+line(190,75,243,75,'#f4ead5',4)+rect(190,57,20,17,'#2d567f');

  const monitors = () => sky('#eee5cf')+hills('#97ac9b')+rect(0,183,440,57,'#cab58c')+path('M179 158L243 97L307 159Z','#e7e7d1')+rect(192,157,103,36,'#c5cdbb')+path('M233 149L252 149L258 194H228Z','#566f6a')+rect(24,155,117,42,'#f5f4dd','rx="4"')+rect(93,127,48,37,'#f6f5df')+rect(101,133,33,22,'#548390')+circle(49,198,13,ink)+circle(120,198,13,ink)+rect(28,161,27,12,'#6e93a1')+tree(337,115,.86)+person(162,191,.8,'#647e89')+line(156,180,143,212,ink,3)+path('M154 143Q163 130 172 145Z','#a7cbd8')+path('M385 156V84L418 93V160','none','stroke="#a18058" stroke-width="4"');

  const deterrent = () => sky('#dce8f0')+path('M0 193L440 173V240H0Z','#9cafad')+path('M120 187L150 62L180 187M136 137H165M130 159H171','none','stroke="#64838c" stroke-width="7"')+path('M134 187H165L157 167H143Z','#dce8f0')+`<g transform="translate(260 44)">${path('M0 4L66-10L130 4V77Q120 133 66 162Q10 132 0 77Z','#315f7a')}${path('M17 19L66 8L112 19V74Q105 113 66 140Q26 112 17 74Z','#eff1dc')}${rect(29,46,78,49,'#b34432')}${rect(50,46,9,49,'#fff2dc')}${rect(29,67,78,8,'#fff2dc')}</g>`+person(205,205,.68,ink)+person(231,205,.67,'#446171')+line(207,182,226,182,'#b5896d',4);

  const clipper = () => {
    const stars=[[18,27],[80,47],[146,18],[304,31],[404,24],[370,81],[210,58],[58,115],[429,148]];
    return sky('#153b55')+stars.map(([x,y])=>circle(x,y,1.5,'#e4eadc')).join('')+circle(73,236,119,'#74c3d1')+circle(73,236,107,'#2e86ad')+path('M0 152L45 146L83 160L91 184L116 201L102 229L78 230L61 205L24 196L13 179L0 181Z','#a2c694')+path('M99 148Q186 191 284 139T440 100','none','stroke="#d2e9e4" stroke-width="2" stroke-dasharray="7 6"')+`<g transform="translate(273 117) rotate(-14)">${rect(-127,-20,101,39,'#426e98','stroke="#a7d4df" stroke-width="2"')}${rect(28,-20,101,39,'#426e98','stroke="#a7d4df" stroke-width="2"')}${[-104,-78,-52,51,77,103].map(x=>line(x,-19,x,18,'#a8d5dc',1)).join('')}${line(-127,0,-27,0,'#a8d5dc',1)}${line(29,0,129,0,'#a8d5dc',1)}${rect(-24,-25,49,49,'#e4b858')}${path('M-17-25Q0-60 17-25Z','#eff2db')}${line(0,-47,0,-66,'#f1d98a',2)}${line(-22,25,-39,52,'#e7bd6a',2)}</g>`+circle(404,187,25,'#d7b78d')+path('M383 174L428 181M380 188L429 196','none','stroke="#a88067" stroke-width="4"');
  };

  const scenes = {
    mall:['Fire crews at a Kyiv shopping centre damaged in a Russian attack',mall],
    parliament:['Indian parliament and an illustrative semicircle of seats',parliament],
    elnino:['Warm equatorial Pacific waters, shifting rain and waves',elnino],
    train:['An armoured passenger train leaving China',train],
    tower:['Emergency responders below a damaged Riyadh office tower',tower],
    court:['South Korean court building and wooden gavel',court],
    charter:['A revised constitutional document and Ethiopian flag',charter],
    haiti:['French assembly beside a document reviewing Haiti indemnity',haiti],
    heat:['Sydney Opera House beneath a hot sun and thermometer',heat],
    hearing:['A witness microphone and computer chip at a Senate hearing',hearing],
    monitors:['A ceasefire monitoring vehicle beside a camp',monitors],
    deterrent:['Paris landmark and shield bearing Danish flag',deterrent],
    clipper:['Europa Clipper with solar arrays on a planned Earth gravity assist',clipper]
  };
  window.drawNewsScene = key => {
    if(!scenes[key]) throw new Error(`Unknown scene: ${key}`);
    return frame(scenes[key][0],scenes[key][1]());
  };
})();

/* Authored editorial illustrations: perspective, natural materials and daylight.
 * These are interpretive drawings, never documentary reconstructions. */
(() => {
  const ink='#102e40';
  const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
  const line=(x1,y1,x2,y2,stroke=ink,width=2,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const circle=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const ellipse=(x,y,rx,ry,fill,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const gradient=(id,stops,extra='')=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1" ${extra}>${stops.map(([offset,color])=>`<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>`;
  function materials(id){
    return `<defs>${gradient(id+'-sky',[[0,'#aedcfa'],[1,'#f4f9ef']])}${gradient(id+'-stone',[[0,'#ffe3a8'],[.45,'#dca34e'],[1,'#a96f32']])}${gradient(id+'-glass',[[0,'#75c8eb'],[.5,'#287da9'],[1,'#12456e']])}${gradient(id+'-white',[[0,'#fffef5'],[1,'#becdce']])}${gradient(id+'-road',[[0,'#9eafb1'],[1,'#3d596a']])}${gradient(id+'-metal',[[0,'#f7f9f3'],[.4,'#b4cad5'],[1,'#5f7e95']])}${gradient(id+'-gold',[[0,'#ffe68a'],[.5,'#e9a92c'],[1,'#aa6118']])}${gradient(id+'-sea',[[0,'#40b8e5'],[1,'#124976']])}${gradient(id+'-smoke',[[0,'#314c63'],[1,'#8ca5b4']])}</defs>`;
  }
  const sky=(m,color=null)=>rect(0,0,600,260,color||m('sky'));
  const glassWindows=(x,y,cols,rows,dx,dy,m)=>Array.from({length:cols*rows},(_,i)=>{
    const px=x+i%cols*dx,py=y+Math.floor(i/cols)*dy;
    return rect(px,py,dx*.69,dy*.65,m('glass'))+line(px+2,py+1,px+dx*.58,py+1,'#c5dfe6',1);
  }).join('');
  const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M-3 5L-5-37L-15-57L-11-61L-2-46L3-77L7-76L6-47L18-62L21-59L6-36L6 5Z','#6b6952')}${path('M-3-95C-28-101-47-82-38-65C-60-53-48-24-27-29C-15-8 4-21 13-27C42-17 57-42 38-58C43-79 20-99-3-95Z','#5b8a6b')}${path('M-38-65C-58-53-45-29-28-31C-17-14 1-24 12-30C34-20 48-35 39-48C20-38 11-54 1-46C-10-54-24-47-38-65Z','#326d59')}</g>`;
  const person=(x,y,s=1,coat='#d5a239',pose='stand')=>{
    const arms=pose==='reach'?'M-8-46Q-19-52-28-66L-34-62Q-24-41-11-31ZM9-45Q18-48 27-59L32-54L13-29Z':'M-8-46L-19-26L-14-15L-9-19L-12-28L-2-38ZM8-44L18-31L19-17L13-16L11-29L3-37Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">${ellipse(1,8,19,4,'#253f47','opacity=".19"')}${path('M-9-22L-10-6L-17 4L-9 7L-1-5L3-17L8-4L9 7H17L14-8L10-25Z','#253e49')}${path('M-9-49Q1-55 11-47L14-23Q0-17-13-23Z',coat)}${path(arms,coat)}${path('M-11-32L12-31L13-27L-12-28Z','#f2eed0')}${circle(0,-62,8,'#c28e69')}${path('M-9-64Q-9-75 0-75Q11-75 11-63L14-61H-12Z',coat)}${path('M2-61L8-60L6-55L0-54Z','#9e6d54')}${line(-9,6,-16,6,'#172e3b',4)}${line(9,8,18,8,'#172e3b',4)}</g>`;
  };
  const road=(m,y=210)=>rect(0,y,600,260-y,m('road'))+path(`M0 ${y+23}Q189 ${y+15} 600 ${y+27}`,'none','stroke="#d9e1d8" stroke-width="2" opacity=".6"');

  function mall(m){
    const skyline=[[-10,135,69,175],[53,106,52,199],[111,142,47,161],[633,116,65,188],[705,146,81,160]].map(([x,y,w,h])=>rect(x,y,w,h,'#abc6d0')+rect(x+6,y+10,w-12,3,'#d8e7e6')).join('');
    const building=path('M77 207L245 150L700 193L652 327L75 346Z','#aababc')
      +path('M77 207L245 150L700 193L650 224Z','#9cb3bc')
      +path('M78 217L650 234V331L78 347Z',m('white'))
      +path('M650 224L700 193V310L650 331Z','#6b8c9d')
      +path('M86 242L642 252V290L85 294Z','#c7d2cf')
      +path('M90 251L641 261V287L90 291Z',m('glass'))
      +path('M110 251L144 252L119 291L90 291ZM232 254L263 255L238 290L207 290ZM546 259L577 260L554 287L523 288Z','#dcebed','opacity=".45"')
      +Array.from({length:17},(_,i)=>path(`M${100+i*31} ${251+i*.55}V${291-i*.26}H${105+i*31}V${251+i*.55}Z`,'#d8e3dd')).join('')
      +path('M85 303L643 302V330L85 344Z','#dbe3dd')
      +path('M271 246L338 247V337L270 339Z','#e9eee7')
      +path('M279 263L330 264V336L279 337Z','#3a6578')
      +line(303,267,303,335,'#b4d3d8',3)
      +path('M465 224L487 199L511 218L535 202L560 227L590 216L599 246L568 273L500 267Z','#273b46');
    const smoke=path('M516 244C480 216 452 204 462 180C420 157 441 124 474 121C444 93 466 63 506 65C517 34 555 30 582 46C607 19 650 32 665 56C698 40 727 57 733 83C752 77 780 89 800 105V193C767 181 744 172 725 164C703 175 676 164 657 145C630 155 600 142 586 129C558 136 541 148 546 167C563 186 553 207 535 229Z',m('smoke'))
      +path('M502 215C493 184 521 176 506 153C482 133 506 108 533 120C548 95 579 105 586 121C614 113 640 126 656 145C614 160 586 160 566 186C549 205 553 229 535 247Z','#49606b','opacity=".7"')
      +path('M581 52C615 45 635 70 654 80C681 74 700 97 717 108C752 109 771 128 800 140V163C764 156 742 140 716 140C685 147 666 127 644 113C618 117 590 103 571 90Z','#b8c8cb','opacity=".55"');
    const fire=path('M478 249C466 231 474 223 487 204C485 224 500 220 507 238C509 215 528 203 530 179C552 202 544 219 559 236C562 217 575 211 583 211C575 232 594 247 572 267L504 273Z','#ef541d')
      +path('M495 258C493 243 511 239 513 225C523 239 526 246 526 250C539 235 539 229 541 215C559 229 549 245 560 250C568 241 572 237 576 235C577 251 569 264 555 270L515 274Z','#ffc64e')
      +path('M521 263Q530 250 536 243Q538 256 548 259L553 270H521Z','#fff1a0');
    const truck=ellipse(603,393,123,15,'#355663','opacity=".27"')
      +path('M503 327H637L668 351V389H501Z','#bf2228')
      +path('M503 327H637L648 337H505Z','#ef7250')
      +path('M638 338L663 353V370H638Z','#d4e7e9')
      +rect(514,346,101,29,'#dce3db')+line(516,353,614,353,'#879fa4',2)+line(516,362,614,362,'#879fa4',2)
      +rect(502,376,165,7,'#f1df9f')+rect(629,342,5,31,'#f4dcb1')
      +rect(628,321,15,7,'#2076a0')+rect(646,325,12,6,'#e9ca8b')
      +[527,641].map(x=>circle(x,389,15,'#193846')+circle(x,389,8,'#bacbc9')+circle(x,389,4,'#4e6974')).join('')
      +line(520,319,625,319,'#e1e8dd',4)+line(527,313,617,313,'#9eafb1',4);
    return rect(0,0,800,460,m('sky'))+skyline+rect(0,304,800,156,m('road'))
      +path('M0 333L800 316','none','stroke="#dde6df" stroke-width="8"')
      +building+smoke+fire
      +path('M377 344L399 331L417 341L438 325L461 344L480 334L508 350Z','#6d827f')
      +path('M408 351L453 341L468 351L488 345L515 359L450 365Z','#b2c2bb')
      +truck+person(377,377,1.02,'#c6a349','reach')+person(425,371,.89,'#d3ad42')
      +person(705,374,.84,'#cfab4a')
      +path('M354 374C402 405 425 416 501 407C583 396 640 412 709 423','none','stroke="#283f49" stroke-width="5"')
      +path('M351 314Q391 257 490 251','none','stroke="#e2f3ef" stroke-width="3" opacity=".9"')
      +path('M354 316Q399 268 491 252','none','stroke="#f7fff3" stroke-width="1"')
      +path('M308 409L444 393L481 398L338 424Z','#c6dbd7','opacity=".48"')
      +path('M560 424L646 414L695 422L603 434Z','#d8e4d8','opacity=".34"');
  }

  function mallPortrait(m,id){
    const paint=(name,stops)=>gradient(id+'-'+name,stops);
    const buildings=[
      [0,250,92,290,'#617981'],[76,200,82,340,'#829292'],
      [580,226,105,305,'#647d84'],[655,270,85,255,'#83918d']
    ].map(([x,y,w,h,fill])=>rect(x,y,w,h,fill)+rect(x+9,y+17,w-18,5,'#c1bda7')+rect(x+11,y+39,w-22,4,'#526c73')).join('');
    const panes=Array.from({length:8},(_,i)=>
      rect(58+i*79,434,67,94,m('glass'))+
      rect(64+i*79,442,7,77,'#82aab1')+
      line(62+i*79,448,116+i*79,448,'#cad4c7',2)+
      line(62+i*79,482,116+i*79,482,'#355565',2)
    ).join('');
    const smoke=path('M373 401C326 387 316 343 350 316C302 278 324 220 379 211C348 162 386 116 436 128C438 65 505 38 552 75C590 18 667 49 663 111C726 115 746 181 705 219C734 269 697 319 647 322C631 378 565 397 516 369C473 406 412 420 373 401Z',m('smoke'))+
      path('M400 366C366 339 379 302 420 284C386 253 404 223 450 220C425 180 456 151 495 168C515 124 561 133 575 169C615 135 661 163 650 202C690 214 685 258 652 276C664 311 627 337 592 326C559 364 516 356 492 337C462 367 427 382 400 366Z','#526572','opacity=".88"')+
      path('M480 195C510 153 553 161 574 193C604 171 642 184 649 214C677 221 681 249 657 266C617 264 598 278 575 301C549 279 529 280 512 299C480 278 463 249 480 195Z','#263947','opacity=".76"');
    const facade=path('M20 347L190 309L713 340L713 541L20 541Z','#697b7a')+
      path('M20 347L190 309L713 340L695 368L20 376Z','#ac8857')+
      path('M32 379L700 370L700 418L32 423Z','#364b53')+
      path('M32 424L700 419L700 535L32 541Z',m('wall'))+
      panes+
      path('M324 424L409 423L409 539L324 540Z','#c2ad82')+
      path('M337 439L396 438L396 539L337 539Z','#193e51')+
      line(365,442,365,535,'#91aeb0',3)+
      path('M465 364L501 338L531 360L558 342L594 375L582 423L517 427L479 405Z','#293640')+
      path('M489 379L520 355L535 378L556 359L575 383L554 405L513 406Z','#47555b')+
      rect(32,526,668,13,'#485753');
    const fire=path('M406 426C380 397 407 375 423 340C437 365 438 375 450 390C454 355 479 333 480 287C519 329 503 361 527 387C546 369 554 356 568 351C558 386 585 402 559 430L487 452Z','#c93c22')+
      path('M430 427C419 402 446 385 450 362C467 381 468 393 479 402C484 379 500 370 504 344C525 373 516 398 537 411C546 399 551 390 559 385C554 405 559 418 544 433L477 445Z','#f29b27')+
      path('M466 435C461 419 482 411 486 392C498 408 501 416 513 423L518 438Z','#ffd36d')+
      [396,425,547,582,462,570].map((x,i)=>circle(x,306+(i%3)*30,4+(i%2)*2,i%2?'#f2a532':'#b83924','opacity=".85"')).join('');
    const street=rect(0,541,740,259,m('road'))+
      path('M0 580Q210 562 389 576T740 568','none','stroke="#c3b592" stroke-width="7"')+
      path('M0 740L220 692L740 734','none','stroke="#253845" stroke-width="4" opacity=".5"')+
      path('M35 760L186 748M104 788L244 766M514 766L668 747','none','stroke="#e4d2a8" stroke-width="5" opacity=".7"');
    const engine=ellipse(531,742,170,18,'#172d39','opacity=".36"')+
      path('M352 640L568 640L604 661L621 704L621 735L350 735Z','#a92126')+
      path('M356 646L560 646L580 654L358 654Z','#d94a36')+
      rect(362,663,205,52,'#e8dfc8')+
      rect(362,663,205,8,'#a61d25')+
      rect(362,710,205,7,'#d39a3e')+
      [673,686,699,712,725,738,751,764,777].map(x=>line(x,671,x,707,'#809299',2)).join('')+
      path('M570 660L606 667L620 691L620 712L570 712Z','#b02a2b')+
      path('M578 668L602 672L613 690L578 690Z','#aec6c6')+
      rect(599,687,15,5,'#f0d28c')+
      rect(570,718,50,10,'#efbd48')+
      [402,574].map(x=>circle(x,737,25,'#132c3a')+circle(x,737,13,'#bac3b9')+circle(x,737,6,'#53666b')).join('')+
      line(390,635,555,635,'#d0dad1',5)+line(400,627,548,627,'#485b60',4);
    return `<defs>${paint('sky',[[0,'#597583'],[.48,'#93a9aa'],[1,'#c7b88f']])}${paint('wall',[[0,'#d0bd94'],[1,'#8e927e']])}${paint('glass',[[0,'#527b89'],[.52,'#254c61'],[1,'#142e43']])}${paint('road',[[0,'#657376'],[1,'#35454c']])}${paint('smoke',[[0,'#192a37'],[.56,'#354957'],[1,'#65737a']])}</defs>`+
      rect(0,0,740,800,m('sky'))+
      circle(625,122,63,'#e0ad54','opacity=".34"')+
      buildings+smoke+facade+
      path('M426 422L451 405L474 420L493 407L515 426L500 451L449 451Z','#566059')+
      fire+street+
      person(224,646,1.02,'#a86824','reach')+
      person(294,641,.92,'#bb891e','stand')+
      path('M192 653L216 649M307 650L336 641','none','stroke="#263c46" stroke-width="5"');
  }

  function parliament(m){
    const colonnade=Array.from({length:25},(_,i)=>{
      const x=95+i*16.5,edge=Math.abs(i-12)/12,y=127+edge*13;
      return rect(x,y,7,62-edge*3,'#ac7c4c')+rect(x-1,y,10,5,'#f9e7ba')+rect(x-1,188,10,5,'#cba873');
    }).join('');
    return sky(m)+circle(491,63,28,'#ffe3a1')
      +path('M38 204Q302 190 571 204V260H38Z','#abbb9d')
      +path('M69 139Q298 41 527 139V194Q298 170 69 194Z',m('stone'))
      +path('M58 139Q298 39 540 139L524 147Q298 64 75 147Z','#e4c48a')
      +path('M81 146Q299 76 517 146V194H81Z','#f1dbab')
      +path('M93 146Q297 94 505 146V184H93Z','#6b695b')+colonnade
      +path('M62 195Q302 179 535 195V204H62Z','#987047')
      +path('M47 208Q302 190 550 208V216H47Z','#d6c29e')
      +path('M34 222Q302 203 565 222V228H34Z','#f0e1bd')
      +line(298,79,298,20,'#435a5e',3)+rect(301,23,60,11,'#dc8335')+rect(301,34,60,11,'#fdf9e7')+rect(301,45,60,11,'#33875b')+circle(329,39,4,'#285a86')
      +tree(37,214,.65)+tree(563,211,.59)+person(233,228,.51,'#305f77')+person(365,230,.48,'#9b583b')
      +path('M270 224L322 224L350 260H246Z','#b1bcb1');
  }

  function elnino(m,id){
    return sky(m,'#e6f1ee')+`<defs><radialGradient id="${id}-ocean" cx="32%" cy="25%" r="80%"><stop offset="0" stop-color="#a8deeb"/><stop offset=".57" stop-color="#378eb0"/><stop offset="1" stop-color="#194a76"/></radialGradient><clipPath id="${id}-orb"><circle cx="313" cy="130" r="119"/></clipPath></defs>`
      +circle(313,130,124,'#d5e3d9')+circle(313,130,119,m('ocean'))
      +`<g clip-path="${m('orb')}">`
      +path('M242 17L270 33L259 49L243 67L224 76L218 100L236 119L256 126L263 148L255 167L272 186L283 208L312 233L325 209L330 184L347 158L340 137L310 117L295 99L301 80L284 60L301 40L288 13Z','#a6bf9a')
      +path('M386 46L399 69L416 82L405 105L411 123L395 143L377 128L365 103L351 91L364 67Z','#c4d0a7')
      +path('M198 126Q257 102 312 122Q362 141 429 128L434 155Q365 171 309 148Q252 129 195 151Z','#eaa846')
      +path('M199 136Q258 114 312 136Q370 155 433 139','none','stroke="#d95a34" stroke-width="13"')
      +path('M228 46Q281 72 416 67M200 93Q299 118 431 95M206 181Q298 192 416 177','none','stroke="#d9f0eb" stroke-width="1.1" opacity=".38"')
      +path('M312 11Q245 118 313 249M335 13Q398 126 334 244','none','stroke="#d9f0eb" stroke-width="1.1" opacity=".32"')+'</g>'
      +circle(88,59,27,'#f3c06b')
      +path('M32 175Q62 150 92 174T152 175L171 260H0Z','#8fc6d1')
      +path('M0 210Q49 190 99 209T201 210T303 210T405 210T507 210T609 210V260H0Z','#418ca7')
      +path('M0 233Q52 212 107 232T217 232T327 232T437 232T547 232T657 232V260H0Z','#245b7b')
      +path('M456 67C452 48 479 38 488 52C507 40 526 56 522 70C542 69 551 91 537 99H447C431 91 440 72 456 67Z','#fffdf1')
      +path('M474 117L465 138M496 119L487 142M518 118L509 139','none','stroke="#4c9bb5" stroke-width="3"');
  }

  function train(m){
    return sky(m,'#e9e8d6')+path('M0 172L600 124V260H0Z','#9cafab')
      +path('M0 222L600 171V260H0Z','#667b7e')
      +Array.from({length:17},(_,i)=>line(i*39,222-i*2.5,i*39+19,255-i*3.1,'#9caca5',7)).join('')
      +line(0,231,600,179,'#263f4b',5)+line(0,256,600,201,'#263f4b',5)
      +path('M31 88Q39 64 67 66L475 85Q513 87 547 119L565 170L34 208Z','#204f4c')
      +path('M40 88Q74 61 114 70L479 86Q506 91 523 105L40 109Z','#47766b')
      +path('M36 112L525 112L540 139L36 158Z','#e8d6a0')
      +path('M36 161L549 142L556 156L35 181Z','#a94b35')
      +path('M35 184L558 160L561 173L35 207Z','#143b3d')
      +Array.from({length:15},(_,i)=>rect(58+i*29,116,18,24,m('glass'))+line(59+i*29,119,74+i*29,119,'#b9d4d1',1)).join('')
      +path('M490 99L516 106L535 130L498 130Z','#aacbd3')
      +path('M541 135L551 147L545 151L535 144Z','#f2cf87')
      +[84,175,266,357,475,520].map(x=>ellipse(x,199-x*.04,12,9,'#233d43')).join('')
      +path('M0 208L172 191L178 213L0 235Z','#b8c6bc')
      +line(0,205,173,188,'#e1e3cd',4)+person(58,214,.63,'#283f4b')+person(108,207,.55,'#7c6750');
  }

  function tower(m){
    return sky(m)+path('M0 219L600 200V260H0Z','#d5b88b')
      +path('M16 216L33 112L99 99L104 215Z','#c7cfc5')
      +path('M140 203L149 81L167 58L186 81L195 201Z','#a7b7b6')
      +path('M338 205L345 32L443 10L446 208Z',m('glass'))
      +path('M317 207L328 50L345 32L338 205Z','#54798d')
      +Array.from({length:7},(_,i)=>line(344,54+i*21,443,39+i*24,'#bad6db',1.5)).join('')
      +[362,385,409,433].map(x=>line(x,29-(x-345)*.18,x,206,'#c1d8d7',1.4)).join('')
      +path('M349 50L364 42L376 55L396 46L408 69L391 85L361 83L350 68Z','#263e4e')
      +path('M373 59C350 41 362 26 378 31C363 7 390-3 406 11C424-4 448 8 449 25C480 15 497 35 492 53C527 46 545 70 572 74V102C537 96 514 82 491 84C465 90 451 70 431 65C406 77 390 67 373 59Z',m('smoke'),'opacity=".9"')
      +path('M479 207L485 107L557 87L565 209Z','#9bb6bb')+glassWindows(494,119,3,4,20,19,m)
      +path('M0 229L600 218V260H0Z',m('road'))
      +path('M0 230L599 218','none','stroke="#f0dfbf" stroke-width="3"')
      +person(272,224,.63,'#d6a03b')+person(300,222,.57,'#c48d35')
      +rect(379,222,103,23,'#b43f33','rx="3"')+path('M445 210H470L482 224H445Z','#c6593f')
      +rect(450,214,18,10,'#c3dce1')+circle(398,246,7,ink)+circle(467,246,7,ink);
  }

  function court(m){
    return sky(m)+path('M0 210L600 197V260H0Z','#a4bda9')
      +rect(50,92,351,105,m('white'))+rect(104,57,241,139,'#dce2d8')
      +rect(124,68,199,23,'#b6c5c0')+line(133,74,314,74,'#f3f6e9',3)
      +rect(68,111,315,64,'#688b94')
      +Array.from({length:13},(_,i)=>rect(72+i*24,107,10,82,'#e9e6d4')).join('')
      +rect(156,102,138,93,'#f3edda')+rect(177,116,96,80,'#426b7b')
      +rect(204,119,7,75,'#e6e9d8')+rect(236,119,7,75,'#e6e9d8')
      +path('M40 198H411L424 205H26Z','#819a99')+rect(25,209,403,7,'#cbd4c8')
      +line(364,82,364,20,'#556d77',2)+rect(368,23,57,36,'#fdfbef')
      +path('M389 34A8 8 0 0 1 405 42A8 8 0 0 1 389 34Z','#ba4839')
      +path('M389 34A8 8 0 0 0 405 42A8 8 0 0 0 389 34Z','#2d618d')
      +line(373,28,381,31,'#263e4a',2)+line(410,50,419,53,'#263e4a',2)
      +`<g transform="translate(475 103) rotate(25)">${rect(-45,-26,119,40,'#9c6741','rx="7"')}${rect(-38,-24,12,37,'#dcac6b')}${rect(53,-24,12,37,'#dcac6b')}${rect(-8,15,18,108,'#71442f','rx="5"')}${rect(-6,16,4,96,'#b6824f')}</g>`
      +ellipse(479,223,75,12,'#8e704f')+rect(403,217,150,17,'#5d4433','rx="5"')
      +tree(17,218,.52)+person(306,218,.46,'#33556d');
  }

  function charter(m){
    return sky(m,'#e5eee4')+path('M0 158L67 119L130 141L213 83L286 131L372 99L458 145L600 114V260H0Z','#9ab5a1')
      +path('M0 211L120 188L286 216L457 184L600 213V260H0Z','#688e79')
      +ellipse(262,238,187,12,'#365c52','opacity=".26"')
      +path('M117 58L335 50L374 223L127 238Z','#b0b7a4')
      +path('M108 50L323 43L362 213L120 230Z',m('white'))
      +path('M123 61L313 54L344 202L132 216Z','#fff8df')
      +path('M144 91L290 87M149 110L302 105M154 129L305 124M159 148L299 143M164 167L268 163','none','stroke="#82978b" stroke-width="4"')
      +path('M147 74L241 71','none','stroke="#365e62" stroke-width="7"')
      +path('M266 190Q275 174 281 190Q290 170 298 187L318 181','none','stroke="#315e77" stroke-width="2.3"')
      +`<g transform="translate(400 55) rotate(24)">${rect(-10,0,20,151,'#ad7d3b','rx="4"')}${rect(-10,0,5,145,'#e1bc71')}${path('M-10 151H10L0 177Z','#e8c898')}${path('M-3 171H3L0 180Z','#294b54')}${rect(-10,-8,20,19,'#344f5d','rx="3"')}</g>`
      +circle(372,203,23,'#b45438')+circle(372,203,17,'#cd7850')
      +path('M360 202L370 211L386 192','none','stroke="#fff1bf" stroke-width="4"')
      +line(489,57,489,210,'#4a6c68',3)+path('M492 61Q535 53 571 66V82Q529 70 492 78Z','#347a51')
      +path('M492 78Q535 70 571 82V98Q529 86 492 94Z','#e8c757')
      +path('M492 94Q535 86 571 98V114Q529 102 492 110Z','#b34634');
  }

  function haiti(m){
    return sky(m)+path('M27 119L165 64L304 119Z',m('stone'))
      +path('M47 116L167 78L283 116Z','#efe0bb')+rect(43,124,248,79,'#bca77d')
      +rect(58,128,219,68,'#747e72')
      +[70,105,140,175,210,245].map(x=>rect(x,128,13,73,'#eee0ba')+rect(x-3,124,19,6,'#fbebc5')).join('')
      +rect(29,204,277,9,'#9b977d')+rect(19,218,299,7,'#e3d7b8')
      +line(165,64,165,21,'#4d656e',2)+rect(168,24,15,31,'#2b5c8a')+rect(183,24,15,31,'#fffdf0')+rect(198,24,15,31,'#b74d40')
      +`<g transform="translate(368 40) rotate(8)">${path('M9 9L177 1L184 190L0 201Z','#9aafa9','opacity=".45"')}${path('M0 0H172V188H0Z',m('white'))}${path('M129 0V42H172Z','#cbbd99')}${path('M129 0L172 42L140 33Z','#f7edd1')}${line(25,59,141,59,'#607d83',4)}${line(25,78,144,78,'#8b9c95',4)}${line(25,98,144,98,'#8b9c95',4)}${line(25,118,117,118,'#8b9c95',4)}${rect(23,137,105,25,'#285c7b')}${line(31,148,119,148,'#e5ddbb',2)}${circle(137,160,17,'#b24b3b')}${circle(137,160,11,'#d17c57')}</g>`
      +person(319,224,.57,'#33586a')+tree(22,222,.47);
  }

  function heat(m){
    return sky(m,'#f9e3ae')+circle(473,54,35,'#f1b453')
      +path('M0 144Q175 134 355 146T600 151V224H0Z','#8db8c3')
      +path('M0 170Q101 161 206 172T418 172T630 176V240H0Z','#43869d')
      +path('M69 197L301 185L331 202L82 220Z','#9d8b6c')
      +path('M79 185L111 129Q135 144 144 185Z',m('white'))
      +path('M112 183L154 79Q181 107 187 182Z','#fff9df')
      +path('M154 185L183 113Q204 132 212 182Z',m('white'))
      +path('M193 182L234 94Q261 126 268 181Z','#fffbed')
      +path('M239 181L270 129Q292 147 301 181Z',m('white'))
      +path('M111 183L154 79L151 183Z','#d6d8c6')
      +path('M193 182L234 94L229 182Z','#d4d6c4')
      +path('M79 187L301 182V198L80 210Z','#577987')
      +path('M0 225L600 210V260H0Z','#c5a66b')
      +path('M365 61C365 43 394 43 394 61V161C422 189 402 224 379 224C352 224 335 190 365 162Z','#fdf7df','stroke="#b78046" stroke-width="2"')
      +path('M379 86V184','none','stroke="#bd4933" stroke-width="9" stroke-linecap="round"')
      +circle(379,190,17,'#c75235')+circle(373,184,5,'#e58a53')
      +[83,104,125,146].map(y=>line(387,y,394,y,'#96734d',2)).join('')
      +path('M443 123Q431 139 444 155M471 117Q458 133 471 150M500 125Q489 141 501 155','none','stroke="#c88b4b" stroke-width="2.5"')
      +tree(37,228,.69)+person(543,226,.59,'#416a77');
  }

  function hearing(m){
    const wall=rect(0,0,600,260,'#c5d3ca')+rect(0,44,600,8,'#e3e8d8')+rect(0,56,600,5,'#91aca5')
      +[33,82,131,180,229,278,327,376,425,474,523,572].map(x=>rect(x,66,23,103,'#b4c5bc')).join('');
    const witness=ellipse(232,222,81,13,'#624b39','opacity=".3"')
      +path('M170 179Q179 132 212 128H245Q281 138 291 185L279 236H169Z','#273e46')
      +path('M210 137L227 157L245 134L257 222H199Z','#20343c')
      +path('M211 132L227 158L223 177L203 146Z','#55717a')
      +ellipse(227,98,28,34,'#c79976')
      +path('M198 100Q192 66 220 59Q255 55 259 84L249 98L245 76Q224 86 207 74L207 103Z','#6b7979')
      +path('M203 83Q212 62 237 67L254 79L250 69Q213 45 200 74Z','#a8b4ad')
      +path('M227 97L231 108L225 110','none','stroke="#996b53" stroke-width="1.8"')
      +path('M214 119Q225 124 237 118','none','stroke="#805c4a" stroke-width="1.5"')
      +line(209,94,221,94,'#4b5b59',2)+line(235,94,246,94,'#4b5b59',2)
      +path('M274 184Q296 163 312 177L326 194L313 203L290 194Z','#c38e69');
    return sky(m)+wall+rect(0,177,600,83,'#856044')
      +rect(0,171,600,12,'#c4a06c')
      +[20,115,210,305,400,495].map(x=>rect(x,192,79,53,'#9f7851')+rect(x+4,196,71,2,'#c4a478')).join('')
      +line(85,41,85,180,'#65777a',3)+rect(89,45,58,43,'#eee8d0')
      +[48,58,68,78].map(y=>rect(89,y,58,4,'#ad493c')).join('')+rect(89,45,25,22,'#345c80')
      +witness+line(287,195,318,130,'#234451',4)+line(317,129,334,121,'#234451',4)+ellipse(338,120,10,5,'#172f40','transform="rotate(-20 338 120)"')
      +`<g transform="translate(428 86) rotate(-6)">${rect(-18,-18,124,110,'#376956','rx="4"')}${rect(5,4,78,65,'#b99d58')}${rect(13,12,62,49,'#1f4d48')}${Array.from({length:7},(_,i)=>line(-25,-9+i*16,-18,-9+i*16,'#e0c77e',3)+line(107,-9+i*16,117,-9+i*16,'#e0c77e',3)).join('')}${line(16,18,70,18,'#6e9a80',1)}</g>`;
  }

  function monitors(m){
    return sky(m,'#f2ead4')
      +path('M0 150L87 105L156 133L245 79L337 135L411 102L512 139L600 112V260H0Z','#9cb7a1')
      +path('M0 206L600 190V260H0Z','#c2ab77')
      +path('M315 180L390 96L465 181Z','#f6f0d8')+path('M390 96L401 181H465Z','#c5cdb4')
      +rect(326,179,128,36,'#d8dfc9')+path('M377 160H405L414 215H368Z','#526f65')
      +line(390,100,390,179,'#e2e3cb',2)+line(315,181,305,214,'#8a9277',1.5)+line(464,181,477,215,'#8a9277',1.5)
      +ellipse(151,225,113,12,'#8c895e','opacity=".45"')
      +path('M40 165H187L221 191V217H40Z',m('white'))
      +path('M151 142H194L221 173V191H151Z','#e7eddb')
      +rect(158,151,31,28,m('glass'))+path('M192 151L211 174H192Z','#6b9aab')
      +rect(52,174,87,26,'#d9e3db')+rect(57,181,75,5,'#7fabb9')
      +line(47,207,218,207,'#a3b4aa',3)+rect(43,213,180,6,'#3e5a5e')
      +[74,192].map(x=>circle(x,217,16,'#24434a')+circle(x,217,8,'#b0c1bb')).join('')
      +rect(153,134,34,6,'#779ea9')+line(193,143,198,109,'#536e72',2)
      +person(268,222,.87,'#668c99')+path('M259 161Q266 148 276 161Z','#a9d4df')
      +tree(540,219,.85)+path('M486 213V143L512 147V216','none','stroke="#a59161" stroke-width="3"');
  }

  function deterrent(m){
    return sky(m)+path('M0 215L600 200V260H0Z','#b9c7b7')
      +path('M100 215L136 55L172 215M115 148H159M109 176H165M126 100H146','none','stroke="#52778a" stroke-width="5"')
      +path('M109 215Q136 169 163 215Z','#d1dcca')
      +line(136,55,136,31,'#52778a',2)+rect(92,214,88,5,'#5b7f8a')
      +path('M205 204L299 177L347 202L251 232Z','#8eaaa8')
      +path('M210 204L295 184L337 202L253 224Z','#c6d2bf')
      +`<g transform="translate(368 35)">${path('M0 16Q74-7 148 16V96Q137 156 74 190Q13 156 0 96Z','#1e506c')}${path('M10 23Q75 3 137 23V95Q128 146 74 176Q23 148 10 95Z','#a8c0c5')}${path('M20 31Q75 15 127 31V94Q119 137 74 163Q31 136 20 94Z','#f6f0d8')}${path('M33 63H115V121Q98 143 74 151Q47 139 33 121Z','#b6473b')}${rect(56,63,11,82,'#fff4dc')}${rect(33,91,82,11,'#fff4dc')}${path('M20 31Q75 15 127 31','none','stroke="#eaf1e4" stroke-width="2"')}</g>`
      +person(254,229,.64,'#2e4d60')+person(290,227,.63,'#527782')
      +path('M263 196L274 194L279 198','none','stroke="#c39370" stroke-width="4"')
      +tree(566,223,.59);
  }

  function clipper(m,id){
    const stars=[[20,35],[71,78],[123,22],[163,108],[241,31],[288,58],[369,21],[424,49],[555,31],[571,146],[474,184],[525,231]];
    return sky(m,'#163d59')+stars.map(([x,y],i)=>circle(x,y,i%3===0?1.5:.9,'#e8ecde')).join('')
      +`<defs><radialGradient id="${id}-earth" cx="65%" cy="12%" r="90%"><stop offset="0" stop-color="#90d6e4"/><stop offset=".6" stop-color="#267ea5"/><stop offset="1" stop-color="#154264"/></radialGradient><clipPath id="${id}-planet"><circle cx="76" cy="324" r="177"/></clipPath></defs>`
      +circle(76,324,185,'#8fcad6')+circle(76,324,177,m('earth'))
      +`<g clip-path="${m('planet')}">${path('M-14 175L38 159L78 175L99 202L130 215L142 242L120 265L95 277L73 254L53 225L17 218L-14 194Z','#b1c79a')}${path('M4 191Q61 183 87 199M105 217Q156 223 175 248M-30 237Q6 219 47 236','none','stroke="#e0f1df" stroke-width="9" opacity=".8"')}</g>`
      +path('M105 122Q225 234 382 134T614 93','none','stroke="#b3d7db" stroke-width="1.5" stroke-dasharray="6 6"')
      +`<g transform="translate(350 126) rotate(-16)">${rect(-153,-29,114,59,'#234d79','stroke="#b1cbd4" stroke-width="2"')}${rect(41,-29,114,59,'#234d79','stroke="#b1cbd4" stroke-width="2"')}${Array.from({length:6},(_,i)=>line(-147+i*20,-27,-147+i*20,28,'#82b0c8',1)+line(48+i*20,-27,48+i*20,28,'#82b0c8',1)).join('')}${[-10,10].map(y=>line(-152,y,-39,y,'#7ba7bd',1)+line(41,y,154,y,'#7ba7bd',1)).join('')}${line(-39,0,41,0,'#d3c8a3',6)}${path('M-29-29H24L35-16V25L18 37H-29Z',m('gold'))}${path('M24-29L35-16V25L24 16Z','#9c783d')}${rect(-24,-22,42,44,'#e8c46d')}${line(-21,-14,14,-14,'#fff1b4',2)}${path('M-15-34Q-2-67 18-34Q1-27-15-34Z',m('metal'))}${line(1,-51,1,-72,'#d7dfd5',2)}${line(-22,35,-42,58,'#d7b463',2)}${line(17,36,31,57,'#d7b463',2)}${rect(-46,56,11,5,'#cfd8cd')}</g>`
      +circle(555,206,26,'#d6b88c')+path('M532 196L578 202M529 206L581 213M537 220L574 225','none','stroke="#a88266" stroke-width="4"')
      +path('M534 191Q551 176 566 183','none','stroke="#f3dfb0" stroke-width="3"');
  }

  const scenes={
    mall:['Fire crews outside a Kyiv shopping centre damaged in a Russian attack',mall,800,460],
    parliament:['Indian Parliament colonnade in daylight with the national flag',parliament],
    elnino:['Pacific warming illustrated on a shaded globe above ocean waves',elnino],
    train:['An armoured passenger train at a platform after a China visit',train],
    tower:['A damaged glass office tower in Riyadh with emergency responders',tower],
    court:['A Korean civic court building, national flag and wooden judicial gavel',court],
    charter:['A signed constitutional document, pencil and Ethiopian flag',charter],
    haiti:['French Assembly architecture beside a document reviewing Haiti indemnity',haiti],
    heat:['Sydney Opera House by the harbour under a hot sun and thermometer',heat],
    hearing:['An illustrated Senate witness at a microphone beside a semiconductor',hearing],
    monitors:['A white ceasefire monitoring vehicle and personnel at a field camp',monitors],
    deterrent:['Paris landmark and Danish shield representing deterrence cooperation',deterrent],
    clipper:['Europa Clipper with detailed solar arrays on a planned Earth flyby',clipper]
  };
  window.drawNewsScene=key=>{
    if(!scenes[key])throw new Error(`Unknown scene: ${key}`);
    const [name,draw,width=600,height=260]=scenes[key],id=`news-${key}`,m=name=>`url(#${id}-${name})`;
    return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${name}"><title>${name}</title>${materials(id)}${draw(m,id)}</svg>`;
  };
  window.drawNewsPortraitScene=()=>`<svg data-artwork="kyiv-portrait" viewBox="22 0 716 800" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vertical illustration of a burning Kyiv shopping mall, emergency responders and a fire engine"><title>Kyiv mall fire and emergency response</title>${mallPortrait(name=>`url(#news-kyiv-portrait-${name})`,'news-kyiv-portrait')}</svg>`;
})();

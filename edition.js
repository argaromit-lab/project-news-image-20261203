/* Single authored record for every visible story; source evidence lives in sources.json. */
(() => {
  const sourceNames = {
    s01:'Ukrinform / KI',s02:'Outlook',s03:'WMO',s04:'AnewZ',s05:'AFP',s06:'Xinhua',
    s07:'Reuters',s08:'Haitian Times',s09:'AAP',s10:'France 24',s11:'France 24',
    s12:'NASA',s13:'GNA',s14:'Daily Star',s15:'Reuters',s16:'Reuters',s17:'CME',
    s18:'CMJ',s19:'ABC',s20:'UN',s21:'Politico',s22:'EFE',
    ...Object.fromEntries(window.ADDITIONAL_EDITION.sources.map(s=>[s.id,s.name]))
  };
  const stories = [
    {id:1,place:'UKRAINE',category:'War',headline:'Russian strike hits Kyiv mall',caption:'Citywide morning toll, as of 09:15 UTC.',leadContext:'The strike closed Heroiv Dnipra metro beneath the mall. Morning figures are subject to revision.',detail:'Reported by Kyiv authorities; morning toll, subject to revision. Kyiv Independent reports closure of Heroiv Dnipra station beneath the mall.',sourceId:'s01',status:'reported',scene:'mall',metric:'4 killed · 26 hurt',metricFact:'kyiv-dead',date:'3 Dec',location:{name:'Kyiv',lon:30.52,lat:50.45},eventUtc:null,publishedUtc:'2026-12-03T09:55:00Z'},
    {id:2,place:'INDIA',category:'Representation',headline:'India backs 850-seat house',caption:'177–65 vote. States must ratify; electoral map would change.',detail:'Upper house passes the constitutional bill; proposed expansion and new constituency boundaries are not yet in force.',sourceId:'s02',status:'confirmed',scene:'parliament',metric:'850 seats',metricFact:'india-seats',date:'3 Dec',location:{name:'Delhi',lon:77.21,lat:28.61},eventUtc:null,publishedUtc:'2026-12-03T10:16:26.074Z'},
    {id:3,place:'GLOBAL',category:'Climate',headline:'El Niño risks spill into 2027',caption:'WMO: strongest since 1950. Heat and rainfall shifts expected.',detail:'Thursday update projects heat and rainfall impacts after a December or January peak.',sourceId:'s03',status:'official',scene:'elnino',metric:'Into 2027',metricFact:'elnino-year',date:'3 Dec',location:null,mapExclusionReason:'Global Pacific climate phenomenon, not one city.',eventUtc:null,publishedUtc:'2026-12-03T09:24:03Z'},
    {id:4,place:'CHINA',category:'Diplomacy',headline:"N. Korea's Kim heads home",caption:'China visit ends',detail:'North Korean leader: Thursday departure coverage follows earlier talks with Xi. AFP reports return train boarded in Tianjin.',sourceId:'s04',status:'reported',scene:'train',date:'3 Dec',location:{name:'Tianjin',lon:117.20,lat:39.13},eventUtc:null,publishedUtc:'2026-12-03T03:53:00Z'},
    {id:5,place:'SAUDI ARABIA',category:'Security',headline:'Riyadh tower hit',caption:'Debris hurts 4',detail:'Saudi authorities say debris followed interception of a Houthi missile.',sourceId:'s05',status:'reported',scene:'tower',date:'3 Dec',location:{name:'Riyadh',lon:46.68,lat:24.71},eventUtc:'2026-12-02T22:59:00Z',eventLocal:{date:'2026-12-03',time:'01:59',timezone:'Asia/Riyadh'},publishedUtc:null},
    {id:6,place:'SOUTH KOREA',category:'Justice',headline:'Kim Keon Hee term upheld',caption:'5 years',detail:'Supreme Court finalizes five-year sentence for taking gifts for favors.',sourceId:'s06',status:'reported',scene:'court',date:'3 Dec',location:{name:'Seoul',lon:126.98,lat:37.57},eventUtc:null,publishedUtc:'2026-12-03T15:21:45Z'},
    {id:7,place:'ETHIOPIA',category:'Governance',headline:'Abiy set for presidency',caption:'Ethiopia reform',detail:'Constitutional changes pave the way for Abiy to become president next April.',sourceId:'s07',status:'confirmed',scene:'charter',date:'3 Dec',location:{name:'Addis',lon:38.76,lat:9.03},eventUtc:null,publishedUtc:'2026-12-03T16:45:33Z'},
    {id:8,place:'FRANCE / HAITI',category:'Restitution',headline:'Haiti debt review advances',caption:'Senate next',detail:'French Assembly first-reading vote advances a review committee; no immediate payment.',sourceId:'s08',status:'reported',scene:'haiti',date:'3 Dec',location:{name:'Paris',lon:2.35,lat:48.86},eventUtc:null,publishedUtc:'2026-12-03T20:28:05Z'},
    {id:9,place:'AUSTRALIA',category:'Weather',headline:'Sydney heatwave warning',caption:'40°C forecast',detail:'Western Sydney forecast; heat and fire danger warnings remain active.',sourceId:'s09',status:'reported',scene:'heat',date:'3 Dec',location:{name:'Sydney',lon:151.21,lat:-33.87},eventUtc:null,publishedUtc:'2026-12-03T04:18:45Z'},
    {id:10,place:'U.S.',category:'Technology',headline:"Nvidia's Huang admits smuggling",caption:'Senate hearing',detail:'Huang says computers with Nvidia chips are smuggled; denies intentional diversion.',sourceId:'s10',status:'reported',scene:'hearing',date:'3 Dec',location:{name:'D.C.',lon:-77.04,lat:38.91},eventUtc:null,publishedUtc:null},
    {id:11,place:'SOUTH SUDAN',category:'Peacekeeping',headline:'S. Sudan monitors to halt',caption:'End-December',detail:'Thursday announcement: monitoring stops by the end of December because funding dried up, not immediately.',sourceId:'s06',status:'reported',scene:'monitors',date:'3 Dec',location:{name:'Juba',lon:31.58,lat:4.85},eventUtc:null,publishedUtc:'2026-12-03T15:21:45Z'},
    {id:12,place:'DENMARK',category:'Defence',headline:'Denmark joins French deterrent',caption:'Paris pact',detail:'Declaration of intent signed in Paris; no assertion that nuclear weapons will be based in Denmark.',sourceId:'s11',status:'reported',scene:'deterrent',date:'3 Dec',location:{name:'Paris',lon:2.35,lat:48.86},mapExclusionReason:'Shares Paris with anchor 08; printed map note links 12 to 08.',eventUtc:null,publishedUtc:null},
    {id:13,place:'SPACE',category:'Exploration',headline:'Clipper Earth flyby due',caption:'20:14 UTC plan',detail:'NASA advance schedule for Thursday; completion has not been independently verified.',sourceId:'s12',status:'official',scene:'clipper',date:'Scheduled',location:null,mapExclusionReason:'Spacecraft trajectory: illustration shows Earth; no terrestrial pin.',eventUtc:null,scheduledUtc:'2026-12-03T20:14:00Z',publishedUtc:null},
    {id:14,place:'Ghana',category:'Development',headline:'Mahama urges African unity',caption:'',detail:'Leaders dialogue opens in Accra; coordinated economic bargaining urged.',sourceId:'s13',status:'reported',date:'3 Dec',location:{name:'Accra',lon:-0.19,lat:5.56},eventUtc:null,publishedUtc:'2026-12-03T17:26:32Z'},
    {id:15,place:'Bangladesh',category:'Disaster',headline:'Sylhet mall fire kills a student',caption:'',detail:'Death at 23:15 Bangladesh time on Thursday, despite Friday publication date.',sourceId:'s14',status:'reported',date:'3 Dec event',location:{name:'Sylhet',lon:91.87,lat:24.89},eventUtc:'2026-12-03T17:15:00Z',publishedUtc:null},
    {id:16,place:'Mexico',category:'Crime',headline:'4 mayors held; extortion probe',caption:'',detail:'Arrests announced Thursday. Allegations remain under investigation.',sourceId:'s15',status:'reported',date:'3 Dec',location:{name:'Toluca',lon:-99.66,lat:19.28},eventUtc:null,publishedUtc:null},
    {id:17,place:'Venezuela',category:'Opposition',headline:'González leaves exile in Spain',caption:'',detail:'Return journey reported from Madrid, not a claim of arrival in Caracas.',sourceId:'s16',status:'reported',date:'3 Dec',location:{name:'Madrid',lon:-3.70,lat:40.42},eventUtc:null,publishedUtc:'2026-12-03T16:00:08Z'},
    {id:18,place:'U.S.',category:'Economy',headline:'New jobless claims fall to 181k',caption:'',detail:'Thursday release, week ended November 28; Thanksgiving volatility cautions interpretation.',sourceId:'s17',status:'reported',date:'3 Dec',location:{name:'Washington',lon:-77.04,lat:38.91},eventUtc:'2026-12-03T13:30:00Z',publishedUtc:'2026-12-03T13:30:00Z'},
    {id:19,place:'Argentina',category:'Mining',headline:'$8.7bn copper project approved',caption:'',detail:'BHP and Lundin first-stage Vicuña decision; mine not yet producing.',sourceId:'s18',status:'reported',date:'3 Dec',location:{name:'Vicuña',lon:-69.70,lat:-28.48},eventUtc:null,publishedUtc:'2026-12-03T13:33:00Z'},
    {id:20,place:'Queensland',category:'Earthquake',headline:'M5.3 offshore; no tsunami threat',caption:'',detail:'Mackay-area earthquake; exact minute differs between reports and is omitted.',sourceId:'s19',status:'reported',date:'3 Dec',location:{name:'Mackay',lon:149.36,lat:-20.50},eventUtc:null,publishedUtc:'2026-12-03T02:57:36Z'},
    {id:21,place:'UN',category:'Disability rights',headline:'Disability inclusion day observed',caption:'',detail:'Annual International Day of Persons with Disabilities on 3 December.',sourceId:'s20',status:'official',date:'3 Dec',location:null,eventUtc:null},
    {id:22,place:'EU',category:'Migration',headline:'Ministers back Russian visa curbs',caption:'',detail:'Non-binding commitments, not an immediate blanket visa ban.',sourceId:'s21',status:'reported',date:'3 Dec',location:{name:'Brussels',lon:4.35,lat:50.85},eventUtc:null,publishedUtc:'2026-12-03T11:54:00Z'},
    {id:23,place:'Brazil',category:'Public security',headline:'Congress enacts security reform',caption:'',detail:'Constitutional reform expands federal public-security coordination.',sourceId:'s22',status:'confirmed',date:'3 Dec',location:{name:'Brasília',lon:-47.88,lat:-15.79},eventUtc:null,publishedUtc:'2026-12-03T16:32:52Z'}
  ];
  stories.push(...window.ADDITIONAL_EDITION.stories.map(s=>({...s,caption:'',date:'3 Dec',eventUtc:null,publishedUtc:window.ADDITIONAL_EDITION.sources.find(a=>a.id===s.sourceId)?.publishedUtc||null})));
  const briefTitles = {
    14:'Mahama urges African bargaining unity',15:'Sylhet mall fire kills a student',16:'Four mayors held in extortion probe',17:'González begins journey home',18:'Jobless claims drop to 181,000',19:'$8.7bn copper investment approved',20:'M5.3 offshore; no tsunami threat',21:'Disability inclusion day observed',22:'Ministers back Russian visa curbs',23:'Congress enacts security reform'
  };
  const compactCaptions = {
    2:'177–65; ratification next.',3:'WMO: record since 1950.',4:'After talks with Xi.',5:'Saudi officials: 4 hurt.',6:'Five-year term finalized.',7:'Charter changes approved.',8:'French vote; Senate next.',9:'40°C forecast in the west.',10:'Nvidia CEO in the Senate.',11:'Ends December: no funds.',12:'Paris intent declaration.',13:'NASA plan: 20:14 UTC.'
  };
  const briefDisplayTitles = {
    6:'Kim Keon Hee term upheld',7:'Abiy set for presidency',
    8:'Haiti debt review advances',9:'Sydney heat warning near 40°C',
    10:'Huang: Nvidia chips smuggled',11:'S. Sudan monitors to halt',
    12:'Denmark–France pact',13:'Clipper flyby due 20:14 UTC',
    14:'Mahama urges African unity',15:'Sylhet fire kills student',
    16:'4 mayors held; extortion probe',17:'González heads home',
    18:'Jobless claims at 181,000',19:'Vicuña copper plan: $8.7bn',
    20:'M5.3 off Mackay; no tsunami',21:'EU backs Russian visa curbs',
    22:'Brazil enacts security reform',23:'Coetzé 22.13s meet record',
    24:'EU probes Meta over scam ads',25:'Serbia unveils crypto arrests',
    26:'Syria reports deaths at drill',27:'Hong Kong December heat record',
    28:'Ressa ends ICC testimony',29:'Glasgow NHS restores mask rule',
    30:'Muhyiddin acquitted',31:'India–US trade talks positive',
    32:'Sharif plans Friday Iran visit',33:'Gaza storm: 4,902 families hit',
    34:'UK plans ransomware ban',35:'EU weather losses: €112bn'
  };
  const briefPlaces={6:'S. Korea',7:'Ethiopia',8:'Haiti',9:'Australia',10:'US',11:'S. Sudan',12:'Denmark',13:'Space',14:'Ghana',15:'B’desh',16:'Mexico',17:'Venezuela',18:'US',19:'Argentina',20:'Australia',21:'EU',22:'Brazil',23:'S. Africa',24:'EU',25:'Serbia',26:'Syria',27:'HK',28:'ICC',29:'Scotland',30:'Malaysia',31:'Trade',32:'Pakistan',33:'Gaza',34:'UK',35:'EU'};
  const briefSources={s31:'Reuters/CNA',s37:'Cabinet Office',s38:'AFP/F24'};
  const cardIntros = {
    2:'New seats and boundaries await state ratification.',
    3:'Heat and rainfall effects may persist into 2027.',
    4:'Return train reported in Tianjin.',
    5:'Officials link the debris to a Houthi interception.',
    6:'The case concerns gifts exchanged for favours.',
    7:'Abiy is expected to take office in April 2027.',
    8:'A review committee is proposed; no immediate payout.',
    9:'Western Sydney faces forecast heat alongside fire warnings.',
    10:'He cited supply leaks and denied deliberate diversion.',
    11:'Monitoring ends before planned February 2027 polls.'
  };
  const supportSummaries = {
    2:'177–65 vote; states must ratify.',
    3:'WMO: strongest since 1950; peak expected Dec–Jan.',
    4:'Kim heads home after Beijing talks.',
    5:'Debris hurt four, Saudi officials say.',
    6:'South Korea’s Supreme Court upheld five years.',
    7:'Charter reform opens path to a presidency.',
    8:'First-reading review; Senate approval remains.',
    9:'West Sydney nears 40°C; heat and fire warning.',
    10:'Huang cites smuggling, denies deliberate diversion.',
    11:'Funding ends monitoring in December.'
  };
  stories.forEach(s => {
    if(briefTitles[s.id])s.headline=briefTitles[s.id];
    if(compactCaptions[s.id])s.caption=compactCaptions[s.id];
    if(cardIntros[s.id])s.cardIntro=cardIntros[s.id];
    if(supportSummaries[s.id])s.supportSummary=supportSummaries[s.id];
    if(s.id===10)s.headline='Huang: chips were smuggled';
    s.source = sourceNames[s.sourceId];
    if(s.id>=8){s.briefTitle=briefDisplayTitles[s.id]||s.headline;s.briefPlace=briefPlaces[s.id]||s.place;s.briefSource=briefSources[s.sourceId]||s.source;s.statusCode=s.status[0].toUpperCase();}
    if(s.id>13) s.mapExclusionReason='Compact brief; numbered map locates the illustrated deck.';
  });
  const cutBriefIds=new Set([21,29,38,40,42]);
  const idMap=new Map(stories.filter(story=>!cutBriefIds.has(story.id)).map((story,index)=>[story.id,index+1]));
  for(let i=stories.length-1;i>=0;i--)if(cutBriefIds.has(stories[i].id))stories.splice(i,1);
  stories.forEach((story,index)=>{
    story.id=index+1;
    if(story.id>=6){
      story.briefTitle=briefDisplayTitles[story.id]||story.headline;
      story.briefPlace=briefPlaces[story.id]||story.place;
      story.briefSource=briefSources[story.sourceId]||story.source;
      story.statusCode=story.status[0].toUpperCase();
    }
  });
  if(stories.length!==35)throw new Error(`Expected 35 selected stories; found ${stories.length}`);
  stories[0].caption='Citywide toll, as of 09:15 UTC.';
  stories[0].leadParagraphs = [
    'Casualty count covers morning attacks across Kyiv.',
    'Kyiv Independent reports Heroiv Dnipra station closed.',
    'Authorities gave the tally at 11:15 local.',
    'Early figures remain subject to revision.'
  ];
  window.EDITION = {
    date:'2026-12-03', timezone:'UTC', title:'The world on Thursday, 3 December 2026',
    expectedStoryCount:35, stories, additionalSources:window.ADDITIONAL_EDITION.sources,
    facts: (()=>{
      const facts=[
      {id:'kyiv-dead',value:4,unit:'people',display:'4',storyId:1,asOfUtc:'2026-12-03T09:15:00Z'},
      {id:'kyiv-injured',value:26,unit:'people',display:'26',storyId:1,asOfUtc:'2026-12-03T09:15:00Z'},
      {id:'india-seats',value:850,unit:'seats',display:'850',storyId:2},
      {id:'india-yes',value:177,unit:'votes',display:'177',storyId:2},
      {id:'india-no',value:65,unit:'votes',display:'65',storyId:2},
      {id:'elnino-year',value:2027,unit:'year',display:'2027',storyId:3},
      {id:'elnino-record',value:1950,unit:'year',display:'1950',storyId:3},
      {id:'riyadh-injured',value:4,unit:'people',display:'4',storyId:5},
      {id:'korea-term',value:5,unit:'years',display:'5',storyId:6},
      {id:'sydney-forecast',value:40,unit:'celsius forecast',display:'40',storyId:9},
      {id:'mexico-mayors',value:4,unit:'people detained',display:'4',storyId:16},
      {id:'claims',value:181000,unit:'weekly initial claims',display:'181,000',storyId:18},
      {id:'copper',value:8.7,unit:'USD billion estimated investment',display:'8.7',storyId:19},
      {id:'quake',value:5.3,unit:'magnitude',display:'5.3',storyId:20}
      ];
      facts.forEach(fact=>fact.storyId=idMap.get(fact.storyId));
      return facts.filter(fact=>fact.storyId!==undefined);
    })(),
    map:{projection:'equirectangular',bounds:{west:-180,east:180,north:85,south:-60},viewport:{x:8,y:8,width:432,height:174},source:'Natural Earth 1:110m land; public domain'},
    timeline:[{time:'02:57',text:'Mackay quake report',storyId:20},{time:'09:24',text:'WMO El Niño report',storyId:3},{time:'13:30',text:'U.S. claims release',storyId:18},{time:'20:14',text:'Clipper scheduled',storyId:13}]
  };
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const text = (s,field,tag='span',extra='') => `<${tag} data-copy-key="story:${s.id}:${field}" ${extra}>${escape(s[field])}</${tag}>`;
  const badge = s => text(s,'status','span',`class="status ${s.status}"`);
  const credit = s => `<div class="credit"><span data-source-id="${s.sourceId}" data-story-id="${s.id}">${escape(s.source)}</span><span class="credit-date">${escape(s.date)}</span></div>`;
  const card = (s,lead) => `<article class="story ${lead?'lead':'medium'}" ${lead?'data-lead-card="true"':'data-card="medium"'} data-story-id="${s.id}">
    ${lead?`<div class="story-top"><span class="place"><span class="number" data-story-number="${s.id}">${String(s.id).padStart(2,'0')}</span> ${escape(s.place)}</span>${badge(s)}</div>`:`<div class="story-top"><span class="place">${escape(String(s.place).toUpperCase())}</span></div>`}
    <div class="scene">${window.drawNewsScene(s.scene)}${lead?`<div class="metric" data-essential data-fact-label="${s.metricFact}">${escape(s.metric)}</div>`:`<span class="scene-number" data-story-number="${s.id}">${String(s.id).padStart(2,'0')}</span>`}</div>
    ${text(s,'headline','h2',lead?'data-essential':'')}
    ${text(s,lead?'caption':'supportSummary','p',`class="caption" ${lead?'data-essential':'data-card-context'}`)}
    ${!lead&&s.cardIntro?text(s,'cardIntro','p','class="card-intro" data-card-context'):''}
    ${lead?credit(s):`<div class="credit"><span data-source-id="${s.sourceId}" data-story-id="${s.id}">${escape(s.source)}</span>${badge(s)}</div>`}
  </article>`;
  const mainLead=stories[0];
  const leadIllustration=window.drawNewsPortraitScene();
  document.getElementById('lead-stories').innerHTML=`<article class="story lead" data-lead-card="true" data-story-id="1"><div class="lead-heading"><div class="story-top"><span class="place"><span class="number" data-story-number="1">01</span> UKRAINE · WAR</span>${badge(mainLead)}</div>${text(mainLead,'headline','h2','data-essential')}</div><div class="scene lead-scene">${leadIllustration}<div class="metric" data-essential>${escape(mainLead.metric)}</div></div><div class="lead-copy">${text(mainLead,'caption','p','class="caption" data-essential')}${mainLead.leadParagraphs.map((paragraph,index)=>`<p class="lead-context" data-lead-context data-lead-paragraph="${index}" data-copy-key="story:1:leadParagraphs:${index}">${escape(paragraph)}</p>`).join('')}${credit(mainLead)}</div></article>`;
    document.getElementById('secondary-stories').innerHTML=stories.slice(1,5).map(s=>card(s,false)).join('');
    document.getElementById('briefs').innerHTML=stories.slice(5).map(s=>`<article class="brief" data-lead-card="brief" data-story-id="${s.id}" title="${escape(`${s.headline}. ${s.detail}`)}"><span class="brief-number" data-story-number="${s.id}">${String(s.id).padStart(2,'0')}</span><div class="brief-copy">${text(s,'briefTitle','span',`class="brief-headline" aria-label="${escape(s.headline)}" title="${escape(s.headline)}"`)}<div class="brief-meta">${text(s,'briefPlace','span',`class="brief-place" title="${escape(s.place)}"`)}<span class="brief-source" data-source-id="${s.sourceId}" data-story-id="${s.id}" data-copy-key="story:${s.id}:briefSource" title="${escape(s.source)}">${escape(s.briefSource)}</span>${text(s,'statusCode','span',`class="status ${s.status}" aria-label="${escape(s.status)}" title="${escape(s.status)}"`)}</div></div></article>`).join('');
  document.getElementById('timeline-items').innerHTML=window.EDITION.timeline.map(t=>`<span><b>${t.time}</b> ${escape(t.text)}</span>`).join('');
  document.querySelectorAll('[data-story-count]').forEach(el=>{el.textContent=stories.length;el.dataset.storyCount=stories.length;});
  window.renderEditionMap = data => {
    const m=window.EDITION.map, {bounds:b,viewport:v}=m;
    const project=(lon,lat)=>({x:v.x+(lon-b.west)/(b.east-b.west)*v.width,y:v.y+(b.north-lat)/(b.north-b.south)*v.height});
    const shapes=data.features.flatMap(f=>f.geometry.type==='MultiPolygon'?f.geometry.coordinates:[f.geometry.coordinates]);
    const land=shapes.map(poly=>poly.map(ring=>ring.map(([lon,lat],i)=>{const p=project(lon,lat);return `${i?'L':'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`;}).join('')+'Z').join('')).map(d=>`<path d="${d}"/>`).join('');
    const pinStories=stories.slice(0,13).filter(s=>s.location&&!s.mapExclusionReason);
    const offsets={1:[22,-16],2:[15,24],4:[-30,-25],5:[-9,20],6:[28,2],7:[35,30],8:[-32,0],9:[8,16],10:[-1,20],11:[-23,35],12:[-3,-7]};
    m.pins=pinStories.map(s=>({...project(s.location.lon,s.location.lat),lon:s.location.lon,lat:s.location.lat,storyId:s.id}));
    const pins=m.pins.map(p=>{const [dx,dy]=offsets[p.storyId],x=p.x+dx,y=p.y+dy;return `<g class="pin"><path d="M${p.x} ${p.y}L${x} ${y}"/><circle data-pin-story-id="${p.storyId}" cx="${p.x}" cy="${p.y}" r="2.8"/><circle cx="${x}" cy="${y}" r="18" class="pin-label-disc"/><text x="${x}" y="${y+10}" text-anchor="middle" data-pin-label="${p.storyId}">${p.storyId}</text></g>`;}).join('');
    const dots=stories.filter(s=>s.id>13&&s.location).map(s=>{const p=project(s.location.lon,s.location.lat);return `<circle class="brief-dot" data-brief-location="${s.id}" cx="${p.x}" cy="${p.y}" r="2"/>`;}).join('');
    document.getElementById('world-map').innerHTML=`<svg viewBox="0 0 448 196" xmlns="http://www.w3.org/2000/svg" aria-label="Natural Earth map: numbered stories and small dots for additional located briefs"><defs><clipPath id="land-clip"><rect x="0" y="0" width="448" height="196"/></clipPath></defs><g class="land" clip-path="url(#land-clip)">${land}</g>${dots}${pins}</svg>`;
    const mapLabels={1:'Kyiv / mall',2:'Delhi / bill',4:'Tianjin / train',5:'Riyadh / tower',6:'Seoul / court',7:'Addis / reform',8:'Paris / Haiti',9:'Sydney / heat',10:'D.C. / chips',11:'Juba / monitors'};
    document.getElementById('map-legend').innerHTML=pinStories.map(s=>`<span data-legend-story-id="${s.id}"><b>${String(s.id).padStart(2,'0')}</b> ${escape(mapLabels[s.id]||s.location.name)}</span>`).join('');
    window.EDITION_READY=true;
  };
})();

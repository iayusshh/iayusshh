import fonts from '../data/glyphs.json' with { type: 'json' }

// Portfolio sprite coordinates from Traveller.tsx and City.tsx.
const ink = '#192e48', navy = '#112333', paper = '#fffdf7', orange = '#ff663a'
const lots = [
  ['FlowGamma', 34, '#5a9daa', '#255572'],
  ['Anchor', 68, '#ffe1b1', '#cc875b'],
  ['RemotePlay', 61, '#9688c4', '#645785'],
  ['Sellar', 82, '#ff9870', '#b25447'],
  ['Internship Hunter', 44, '#85c6aa', '#477f76'],
  ['RemindifyCircle', 72, '#ee96a6', '#965471'],
  ['Price Predictor', 60, '#86c0da', '#446e9a'],
  ['Tradeboook', 48, '#ffc263', '#c88344'],
]
const poses = [
  // Heel strike, weight transfer, passing, push-off, then the return swing.
  {
    leg: 'M7 13h3v1h2v2h2v2h-4v-2H8v-1H7Z',
    sleeve: 'M7 10H5v1H3v2h3v-1h1Z',
    hand: [2, 12],
  },
  { leg: 'M7 14h4v2h1v2H8v-2H7Z', sleeve: 'M8 10H5v2H4v2h3v-2h1Z', hand: [3, 13] },
  { leg: 'M6 13h3v3h1v2H6Z', sleeve: 'M6 10h3v4H6Z', hand: [6, 13] },
  { leg: 'M5 13h4v2H7v1h1v2H4v-3h1Z', sleeve: 'M6 10h3v1h2v2H8v-1H6Z', hand: [10, 12] },
  {
    leg: 'M5 13h3v2H6v1H4v2H2v-3h2v-1h1Z',
    sleeve: 'M6 10h3v1h4v2H8v-1H6Z',
    hand: [12, 10],
  },
  { leg: 'M6 14h3v2H5v1H3v-3h2v1h1Z', sleeve: 'M6 10h3v1h3v2H8v-1H6Z', hand: [11, 11] },
  { leg: 'M7 13h4v2H9v1H6v-2h1Z', sleeve: 'M7 10h3v4H7Z', hand: [8, 13] },
  { leg: 'M7 13h4v2h2v2H9v-2H7Z', sleeve: 'M8 10H5v2H4v2h3v-2h1Z', hand: [4, 13] },
]

const body = `<path fill="#15263a" d="M4 2h7v2h2v5h-2v5H1V8h3V6H3V3h1Z" /><path fill="#ffb873" d="M7 5h5v2h2v1h-2v1H7V8H6V6h1Z" /><path fill="#212336" d="M10 5h1v2h-1Z" /><path fill="#ff663a" d="M5 0h6v1h1v2h3v1H3V2h2zM5 10h6v3H5Z" /><path fill="#ffad60" d="M6 1h3v1H6Z" /><path fill="#5c92b1" d="M2 9h3v4H2Z" /><path fill="#a6d8e5" d="M2 9h2v1H2Z" />`
const parka = `<path fill="#12374d" d="M4 8h3v1h5v2h1v4H4Z" /><path fill="#26acb9" d="M5 10h6v1h1v3H5Z" /><path fill="#fff3ce" d="M3 7h3v1h2v1h4v2H6v-1H4V9H3zM10 11h1v3h-1z" /><path fill="#ffbe4a" d="M4 9h3v2H4v1H1v-2h3z" />`
const umbrella = `<path fill="#142739" d="M6-10h2v5H6v4H5v13h1v-2h2v3H7v1H4v-1H3V-2h1v-4h2Z" /><path fill="#e0eae6" d="M5-5h1v4H5v10H4V-1h1Z" /><path fill="#142739" d="M4-9h6v1h4v1h3v2h2v2h2v3h-3v-1h-4v1h-2v-1H7v1H5v-1H0v1h-2v-1h-3v1h-2v-3h1v-2h2v-2h3v-1h5z" /><path fill="#ec8329" d="M4-8h6v1h4v1h3v2h2v2H-5v-2h2v-2h3v-1h4Z" /><path fill="#ffce43" d="M4-8h5v1h2v2h2v3H0v-3h2v-2h2zM-4-5h2v2h-2zM15-5h2v2h-2z" /><path fill="#fff4aa" d="M4-7h3v1H4zM2-6h2v2H2z" /><path fill="#b53726" d="M7 10h2v3H5v-2h2Z" /><path fill="#ffbf7b" d="M3 10h3v2H3z" />`
const roof0 = `<path d="M12 0v-11h10v-5h25v5h10V0Z" fill="#255572" /><path fill="#5a9daa" d="M19 0v-8h29V0z" /><path d="M28-8v-4h12v4z" fill="#192e48" /><path stroke="#192e48" d="M35-14v-11m-4 5h8" /><path class="city-beacon" fill="#ff6449" d="M33-26h4v3h-4z" />`
const roof1 = `<path fill="#cc875b" d="M0 0v-5h8v-4h7v-4h7v-4h8v-4h9v4h8v4h7v4h7v4h8v5Z" /><path fill="#ffe1b1" d="M8-2v-3h8v-4h8v-4h8v-4h5v4h8v4h8v4h8v3z" /><path fill="#192e48" d="M33-14h3v8h3v-2h2v4H28v-4h2v2h3v-4h-2v-2h2z" /><path fill="#ff7040" d="M34-20v-16h15v3h8v7h-9v-2H36v8Z" /><path stroke="#192e48" d="M34-20v-18" />`
const roof5 = `<path fill="#965471" d="M16 0v-29h4v-5h6v-5h6v-5h6v5h6v5h6v5h4V0Z" /><path fill="#ee96a6" d="M20 0v-28h29V0Z" /><path fill="#192e48" d="M24-22h3v-3h15v3h3v14h-3v3H27v-3h-3Z" /><path fill="#fff1c7" d="M26-20h3v-3h11v3h3v11h-3v2H29v-2h-3Z" /><path stroke="#192e48" stroke-width="2" d="M34-21v7h6" /><path stroke="#192e48" d="M35-44v-8" />`
const roof7 = `<path fill="#c88344" d="M9 0v-7h9v-7h9v-7h16v7h9v7h9v7Z" /><path fill="#ffc263" d="M17 0v-5h9v-6h7v-7h4v7h7v6h9V0Z" /><path stroke="#192e48" d="M35-21v-9" />`

const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('')
const path = (fill,d) => `<path fill="${fill}" d="${d}"/>`
const box = (x,y,w,h,c) => path(c,`M${x} ${y}h${w}v${h}h-${w}Z`)
const at = (x,y,content,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${content}</g>`
const group = (name,content) => `<g class="${name}">${content}</g>`
const use = (id,x=0,y=0) => `<use href="#${id}" x="${x}" y="${y}"/>`
const def = (id,content) => `<g id="${id}">${content}</g>`
const pixel = content => `<g shape-rendering="crispEdges">${content}</g>`
const nightOf = theme => {
  if (!['day','night'].includes(theme)) throw Error('Unknown theme')
  return theme === 'night'
}
const skies = {
  clear:['#c2e4fa','#c2e4fa','#152348','#243b62'],
  rain:['#90aeca','#bfd9eb','#11233b','#254666'],
  storm:['#979cbc','#b3c6d9','#18192e','#473c68'],
  snow:['#adcbdf','#e8f8fc','#172e52','#41698b']
}

// Each image has its own glyph subset. Place glyphs in font units.
// `below` adds clear space under the picture, for headings that follow it on a phone.
function canvas(w,h,title,desc,below=0) {
  const glyphs = new Map()
  function label(str,x,y,size,color,font='ui',center=false) {
    const {glyphs:table,upem} = fonts[font]
    let cursor=0
    const content = [...str].map(ch=>{
      const [advance,d] = table[ch]
      const id = font[0]+ch.charCodeAt(0)
      if (d) glyphs.set(id,`<path id="${id}" d="${d}"/>`)
      const out = d ? use(id,cursor) : ''
      cursor += advance - (font==='display'?55:0)
      return out
    }).join('')
    return at(center?x-cursor*size/upem/2:x,y,`<g fill="${color}">${content}</g>`,size/upem)
  }
  function finish(content,defs='',css='') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h+below}" viewBox="0 0 ${w} ${h+below}" role="img"><title>${title}</title><desc>${desc}</desc>
<defs><clipPath id="frame"><rect width="${w}" height="${h}" rx="16"/></clipPath>${defs}${[...glyphs.values()].join('')}</defs>
<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<g clip-path="url(#frame)">${content}</g></svg>\n`
  }
  return {label,finish}
}

const cloud = path('currentColor','M0 14h8v-4h6V6h9V2h14v4h6v4h9v3h8v3h10v3H0Z') +
  '<path fill="url(#sky)" opacity=".48" d="M0 16h15v-3h8v2h15v-3h5v2h7v3h20v2H0Z"/>'
const sun = path('#ffd369','M8 2h8v2h4v4h2v8h-2v4h-4v2H8v-2H4v-4H2V8h2V4h4Z') +
  path('#ffaf4d','M4 16h2v2h10v-2h3v-4h3v4h-2v4h-4v2H8v-2H4Z')
const moon = path('#fff0c3','M8 2h5v2h-2v3H9v6h3v3h3v2h5v-2h2v2h-2v2h-4v2H8v-2H4v-4H2V8h2V4h4Z')
const lamp = path(ink,'M0 10h2v31h-2zM-3 8h8v2h-8zM-1 4h4v4h-4z')+box(-1,10,4,6,'#ffe496')
const tree = box(0,23,3,17,'#553840')+path('#387957','M-6 31v-4h-4v-9h4v-5h4V9h7v6h4v4h3v9H7v3z')+
  path('#70b578','M-8 23v-5h2v-5h4V9h5v7H0v5h-4v2Z')
const tram = path(ink,'M0 33h35v3h4v13H0zM5 49h6v3H5zm22 0h6v3h-6z')+
  path('#ff6d3d','M0 32h34v3H0zm0 10h39v5H0z')+path('#fff7d6','M0 42h39v2H0zm36-6h2v4h-2z')+
  repeat(5,i=>box(1+7*i,36,5,5,'#9cc7ce'))

// 2x sprites move 4 units per pose. 328 poses span 41 complete strides.
const motion = `
@keyframes drift{to{transform:translate(54px,0)}}
.drift{animation:drift 22s ease-in-out infinite alternate}
@keyframes dim{50%{opacity:.45}}
.star,.city-beacon{animation:dim 3s ease-in-out infinite}
.spark{animation:dim 5s -2s infinite}
@keyframes flash{0%,88%,100%{opacity:0}93%{opacity:.6}}
.bolt{opacity:0;animation:flash 19s infinite}
@keyframes fall{to{transform:translate(-24px,120px)}}
.rain,.snow{animation:fall .9s linear infinite}
.snow{animation-duration:6s}
@keyframes pass{0%,60%{transform:translateX(-110px)}100%{transform:translateX(1210px)}}
.tram{transform:translateX(-110px);animation:pass 21s linear infinite}
@keyframes walk{from{transform:translateX(-64px)}to{transform:translateX(1248px)}}
.walk{transform:translateX(352px);animation:walk 26.24s steps(328,end) -8.32s infinite}
.pose{opacity:0;animation:pose .64s steps(1,end) infinite}
.p0{opacity:1}
@keyframes pose{0%{opacity:1}12.5%,100%{opacity:0}}
`+repeat(8,i=>`.p${i}{animation-delay:${i*.08-.64}s}`)

function traveller(weather) {
  const snow = weather==='snow', wet = weather==='rain'||weather==='storm'
  const arm = (p,near) => path(near?(snow?'#26acb9':'#cd3e26'):'#96322c',p.sleeve)+
    box(...p.hand,2,2,near?'#ffbc77':'#ee915a')
  return group('walk',at(0,414,box(0,17,17,2,'#926e60')+repeat(8,i=>{
    const front=poses[i],back=poses[(i+4)%8]
    return group('pose p'+i,path('#385474',back.leg)+path('#15263a',front.leg)+
      at(0,i%4===1?1:0,arm(back,false)+use('coat')+(wet?use('canopy'):arm(front,true))))
  }),2))
}

function skyDefs(night,weather) {
  if (!Object.hasOwn(skies,weather)) throw Error('Unknown weather')
  const [a,b]=skies[weather].slice(night?2:0)
  return `<linearGradient id="sky" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`+def('cloud',cloud)
}
function sky(night,weather) {
  const clear=weather==='clear'
  const birds=[[0,6],[26,15],[49,0]].map(([x,y])=>at(x,y,path('#375870','M0 0h5v2h2v2h3V2h2V0h5v2h-4v2h-2v2H6V4H4V2H0Z'))).join('')
  return box(0,0,1200,560,'url(#sky)')+
    (night?repeat(52,i=>{
      const y=12+i*i*37%285,x=y<190?797+i*89%390:i*83%1200
      return group(i%2?'star':'spark',at(x,y,path(paper,i%7?'M0 0h2v2H0Z':'M3 0h3v3h3v3H6v3H3V6H0V3h3Z')))
    }):group('drift',at(815,87,birds,1.45)))+
    `<g opacity="${clear?1:.4}">${at(1010,39,night?moon:sun,4)}</g>`+
    `<g color="${night?'#8aa1c5':paper}" opacity="${night?.27:.85}">${group('drift',at(919,23,use('cloud'),1.4)+at(1050,91,use('cloud'),2.6)+at(-72,221,use('cloud'),2.8)+at(452,208,use('cloud'),1.6))}</g>`+
    (weather==='storm'?group('bolt',path('#fff0c3','M959 72h24l-25 37h15l-43 54 15-42h-13Z')):'')
}
function distance(night) {
  return repeat(2,j=>`<g opacity="${j?.32:.19}">`+repeat(41,i=>{
    const h=56+(i*73+i*i*11)%111+Math.floor(i*1.5)-j*48
    return at(i*31-j*14,435-h,path(night?'#819cc4':'#477596',`M0 0h34v${h}H0ZM3 0v-6h15v6zM9-6v-8h1v8z`)+
      path(night?'#152348':'#c2e4fa','M4 6h3v4H4zm8 0h3v4h-3zm8 0h3v4h-3zM4 14h3v4H4zm8 0h3v4h-3zm8 0h3v4h-3z'))
  })+'</g>')
}

function windows(night) {
  return ['off','on'].map((id,i)=>def(id,box(0,0,6,9,ink)+
    box(1,1,4,7,i?'#ffe496':night?'#344964':'#64859d'))).join('')
}
function street({weeks,total},night,snow) {
  if(!Array.isArray(weeks)||weeks.length<52||weeks.length>54||!Number.isSafeInteger(total)||total<0)
    throw Error('Expected an annual contribution total and 52–54 weeks')
  const sums=Array.from(weeks,(week,i)=>{
    const days=week?.days
    if(!Array.isArray(days)||!days.length||days.length>7||(i>0&&i<weeks.length-1&&days.length!==7)||
      [...days].some(n=>!Number.isSafeInteger(n)||n<0)) throw Error('Invalid days in week '+i)
    return days.reduce((a,b)=>a+b,0)
  })
  const peak=sums.indexOf(Math.max(...sums))
  return at((1200-weeks.length*22)/2,435,repeat(weeks.length,i=>{
    const last=i===weeks.length-1, high=i===peak, n=sums[i]
    // Four floors of windows need 70 units. The rest is the week's share of the busiest week,
    // softened a little so ordinary weeks still differ from one another.
    const h=n?70+Math.round(132*(n/sums[peak])**.75):0
    const scaffold=last?path('#d48630','M1 0v-29h3v29zm15 0v-29h3v29zM0-26h21v3H0zm0 13h21v3H0Z')+
      '<path stroke="#9a532b" fill="none" d="M3 0l14-12L3-24M17 0 3-12l14-12"/>':''
    if(!n) return at(i*22+10,-40,i%3===1?lamp:tree)+at(i*22,0,scaffold)
    const k=high?5:(i*5+Math.floor(i/3)*2+Math.floor(i/7))%8
    const [,,paint,side]=lots[k]
    const roof=high?at(-12,0,roof5,.65):[
      at(0,0,roof0,.31),at(0,0,roof1,.3),box(3,-6,13,6,side),
      path(side,'M3 0v-9h5v9zm10 0v-14h5V0Z'),path(ink,'M4 0v-15h1v15zM1-12h8v1H1Z')+box(2,-5,16,5,side),
      at(0,0,roof7,.3),box(13,-8,5,8,side),at(0,0,roof7,.31)
    ][k]
    return at(i*22,-h,box(1,0,21,h,side)+box(1,0,17,h,paint)+
      (night? `<g opacity=".38">${box(1,0,21,h,'#10192b')}</g>`:'')+
      (last?scaffold:roof)+box(0,0,22,4,ink)+box(1,0,17,snow?4:1,snow?paper:'#fff1cb')+
      `<path stroke="${side}" stroke-width="16" stroke-dasharray="2 10" opacity="${night?.7:.55}" d="M9 17V${h-16}"/>`+
      weeks[i].days.map((v,j)=>{
        const row=j+(i===0?7-weeks[i].days.length:0)
        const x=3+row%2*7,y=7+12*Math.floor((row>>1)*(h-34)/36)
        const blinks=v&&j===3&&i%7===0
        return blinks?use('off',x,y)+group(i%2?'spark':'star',use('on',x,y)):use(v?'on':'off',x,y)
      }).join('')+at(0,h-16,box(2,0,15,16,ink)+box(7,4,5,12,'#739aa7')+
        box(0,0,19,4,side)+(k%2?path('#fff4cd','M1 0h3v4H1zm6 0h3v4H7zm6 0h3v4h-3Z'):''))
    )
  }))
}

export function skyline({contributions,theme,weather}) {
  const night=nightOf(theme),snow=weather==='snow',color=night?paper:navy
  const defs='<clipPath id="weather"><path d="M0 194H793V0H1200V456H0Z"/></clipPath>'+skyDefs(night,weather)+windows(night)+def('coat',body+(snow?parka:''))+def('canopy',umbrella)
  const city=street(contributions,night,snow)
  const caption=`${contributions.total.toLocaleString('en-US')} contributions in a year. One building per week, one lit window per active day.`
  const {label,finish}=canvas(1200,500,'Ayush Anand — '+weather+' by '+theme,caption+' Oldest week on the left. Taller buildings represent more contributions.')
  const particles=weather==='clear'?'':`<g clip-path="url(#weather)" opacity=".56">${group(snow?'snow':'rain',path(paper,repeat(6,j=>repeat(55,i=>{
    const x=(i*173+i*i*13)%1250-24*j+56,y=(i*47)%120+120*j-120
    return `M${x} ${y}`+(snow?'h3v3h-3Z':'h1l-2 9h-1Z')
  }))))}</g>`
  const road=box(0,435,1200,24,snow?'#e8f8fc':night?'#9a7e80':'#e7b994')+
    box(0,456,1200,104,night?'#1b293f':'#39465a')+
    '<path stroke="#acac9d" stroke-width="2" stroke-dasharray="25 19" d="M0 480H1200"/>'+
    repeat(5,i=>at((1200-contributions.weeks.length*22)/2+22*(9+i*10)-1,408,lamp,.9))+traveller(weather)+group('tram',at(0,368,tram,2.4))
  return finish(pixel(sky(night,weather)+distance(night)+city+road+particles)+
    label('Ayush Anand',46,121,117,color,'display')+
    label('.',46+advance('Ayush Anand',117),121,117,orange,'display')+
    label('Trading tools, web apps and automation',50,181,38,color),defs,motion)
}
function advance(str,size) {
  return [...str].reduce((x,ch)=>x+fonts.display.glyphs[ch][0]-55,0)*size/fonts.display.upem
}

function dossier(x,y,c) {
  return at(x,y,box(0,0,85,63,ink)+box(4,4,77,55,paper)+box(11,12,38,6,c)+
    path('#97a9b2','M11 25h61v4H11zm0 10h49v4H11zm0 10h57v4H11Z'))
}
export function project({id,theme}) {
  const night=nightOf(theme),flow=id==='flowgamma'
  if(!flow&&id!=='openinvestor') throw Error('Unknown project')
  const name=flow?'FlowGamma':'OpenInvestor'
  const subtitle=flow?'Options flow and dealer gamma':'Research for Indian investors'
  const detail=flow?'NSE / BSE / MCX':'IPOs · Mutual funds · Charts'
  const {label,finish}=canvas(600,340,name,subtitle+'. '+detail,24)
  const [,,paint,side]=lots[flow?0:1]
  const surround=box(0,0,600,340,'url(#sky)')+at(488,19,night?moon:sun,2.4)+
    `<g color="${paper}" opacity="${night?.2:.85}">${at(-11,44,use('cloud'),2)}${at(470,70,use('cloud'),2)}</g>`+
    at(0,-108,distance(night))+box(0,266,600,8,'#e7b994')+
    at(32,182,tree,2.6)+at(566,182,tree,2.6)+at(76,191,lamp,2.2)+at(520,191,lamp,2.2)
  const building=at(92,96,flow?roof0:roof1,'6 2.45')+
    box(96,96,416,217,side)+box(96,96,399,217,paint)+
    box(87,94,429,9,ink)+box(95,94,400,4,'#fff1cb')+box(94,265,420,9,side)+box(96,265,399,3,paint)+
    box(102,108,393,55,ink)+box(102,108,393,3,flow?'#94eab0':'#ffc263')
  const line='<path fill="none" stroke="#94eab0" stroke-width="2" d="M3 18h7v-6h7v3h5V9h7v3h8V7h6v4h6V4h9"/>'
  const chart=box(116,174,360,83,ink)+
    '<svg x="122" y="178" width="348" height="75" overflow="hidden">'+
    group('quote',repeat(3,i=>at(i*348-19,0,line+'<path fill="none" stroke="#94eab0" stroke-width="2" d="M57 4h2v14h3"/>','6 3.4')))+'</svg>'
  const desk=repeat(2,i=>at(104+i*325,170,repeat(2,j=>at(j*33,0,box(0,0,31,92,side)+path('#fff1cb','M0 0h29v10h-6v72h6v10H0V82h6V10H0Z')))))+
    box(174,170,249,92,ink)+dossier(184,181,'#cc875b')+dossier(201,190,'#477f76')+
    repeat(5,i=>box(301+i*22,248-[17,35,27,49,61][i],15,[17,35,27,49,61][i],i%2?'#ffe1b1':'#85c6aa'))
  return finish(pixel(surround+building+(flow?chart:desk)+box(0,274,600,66,navy))+
    label(name,299,151,47,paper,'display',true)+label(subtitle,300,301,24,paper,'ui',true)+
    label(detail,300,328,20,flow?'#94eab0':'#ffe1b1','ui',true),skyDefs(night,'clear'),
    motion+'@keyframes scroll{to{transform:translateX(-348px)}}.quote{animation:scroll 14s linear infinite}')
}

function button(theme,w,title,icon) {
  const night=nightOf(theme),fg=night?paper:navy,bg=night?'#10192b':paper
  const {label,finish}=canvas(w,72,title,title+' button')
  return finish(`<rect x="7" y="7" width="${w-8}" height="64" rx="14" fill="${fg}"/><rect x="2" y="2" width="${w-9}" height="63" rx="13" fill="${bg}" stroke="${fg}" stroke-width="2"/>`+
    pixel(at(w===220?30:20,14,icon,1.6))+label(title,w/2+22,42,25,fg,'ui',true))
}
export function weatherButton({weather,theme}) {
  if(!Object.hasOwn(skies,weather)) throw Error('Unknown weather')
  const fg=nightOf(theme)?paper:navy
  const drops={rain:'M5 18h2v4H5zm6 1h2v4h-2zm6-1h2v4h-2z',snow:'M4 19h3v3H4zm7-1h3v3h-3zm7 2h3v3h-3z',storm:'M11 12h6l-4 6h3l-8 6 2-6H7z'}
  const color={rain:'#619eda',snow:'#e9fbff',storm:'#ad94df',clear:'#ffd369'}[weather]
  const icon=`<path fill="${color}" stroke="${fg}" stroke-width="1.3" d="${weather==='clear'?'M8 4h8v2h3v3h2v7h-3v3h-3v2H9v-2H6v-3H3V9h2V6h3Z':'M10 4h8v2h2v3h3v2h1v5H1V9h3V7h6Z'}"/>`+
    (drops[weather]?path(weather==='storm'?'#ffbb35':fg,drops[weather]):'')
  return button(theme,220,weather[0].toUpperCase()+weather.slice(1),icon)
}
export function guestbookButton({theme}) {
  const night=nightOf(theme)
  return button(theme,340,'Sign the guestbook',path(night?paper:navy,'M2 2h20v2h2v14h-2v2H10l-5 3v-3H2v-2H0V4h2Z')+
    path(night?navy:paper,'M7 7h2v4H7zm8 0h2v4h-2zM5 12h2v2H5zm2 2h10v2H7zm10-2h2v2h-2z'))
}

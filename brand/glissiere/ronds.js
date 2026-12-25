// Le logo (C en ruban plié) dans le rond de la glissière : les trois essais montrés au fondateur le 25 déc. 2026.
// C = n° 1, médaillon nuit et flèche menthe (choisi, posé dans prototype/src/js/40-marque.js) ; A = n° 2, gravé dans le métal (sur disque.py) ; D = n° 3, logo exact.
const H='M23.11 60.86 A29 29 0 0 1 71.55 30.60 L60.77 38.85 A15.5 15.5 0 0 0 34.84 46.78 Z', B='M70.15 70.86 A29 29 0 0 1 23.11 60.86 L34.84 46.78 A15.5 15.5 0 0 0 61.52 60.37 Z';
const lg=(id,x1,y1,x2,y2,...s)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${s.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const defs=lg('xa',.1,0,.7,.9,[0,'#9B7DFF'],[.5,'#7347FA'],[1,'#5527E8'])+lg('xb',0,.3,1,.9,[0,'#1A0870'],[.42,'#3A14C0'],[1,'#6B47F5'])+lg('ya',.1,0,.7,.9,[0,'#fff'],[.6,'#F1ECFF'],[1,'#C7B6FF'])+lg('yb',0,.3,1,.9,[0,'#3A12C9'],[.5,'#7A52FF'],[1,'#B9A3FF'])
 +`<radialGradient id="fd" cx="32%" cy="8%" r="100%"><stop offset="0" stop-color="#4F38CC"/><stop offset=".5" stop-color="#1D1160"/><stop offset="1" stop-color="#080523"/></radialGradient><radialGradient id="fm" cx="88%" cy="86%" r="56%"><stop offset="0" stop-color="#2BE3A6" stop-opacity=".5"/><stop offset="1" stop-color="#2BE3A6" stop-opacity="0"/></radialGradient>`+lg('gl',0,0,0,1,[0,'#fff',.42],[1,'#fff',0])
 // gravé : ombre du bord haut à l'intérieur de la forme, filet clair sous le bord bas
 +`<filter id="gv" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer><feGaussianBlur in="inv" stdDeviation="1.1"/><feOffset dy="1.9" result="o"/><feFlood flood-color="#0B0236" flood-opacity=".62"/><feComposite in2="o" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="om"/><feOffset in="SourceAlpha" dy="1.5" result="b"/><feFlood flood-color="#fff" flood-opacity=".95"/><feComposite in2="b" operator="in" result="cl"/><feMerge><feMergeNode in="cl"/><feMergeNode in="SourceGraphic"/><feMergeNode in="om"/></feMerge></filter>
 <filter id="om" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2.4" stdDeviation="2.2" flood-color="#03010F" flood-opacity=".65"/></filter>`;
const svg=(vb,px,x)=>`<svg viewBox="${vb}" width="${px}" height="${px}" aria-hidden="true"><defs>${defs}</defs>${x}</svg>`;
const fl=(c,w,x0,x1,a)=>`<path d="M${x0} 50H${x1}M${x1-a} ${50-a}L${x1} 50L${x1-a} ${50+a}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const Cm=(h,b,t,w)=>`<path d="${B}" fill="url(#${b})"/><path d="${H}" fill="url(#${h})"/><path d="M24 59.8L34.3 47.4" stroke="${t}" stroke-width="${w}" stroke-linecap="round"/>`;
const LK='<rect x="29" y="47" width="42" height="28" rx="6.5"/><path d="M38.5 47V36a11.5 11.5 0 0 1 22.6-3"/>';
const gr=(s,cx,x)=>`<g transform="translate(50 50) scale(${s}) translate(${-cx} -50)" filter="url(#om)">${x}</g>`;
const cssM='.gl-k .gl-0 svg,.gl-k .gl-1 svg{filter:none}';
const cssE=cssM+`.gl-k::before{content:'';position:absolute;inset:3.75px;z-index:1;border-radius:50%;background:radial-gradient(85% 52% at 50% 0%,rgba(255,255,255,.24),transparent),radial-gradient(56% 56% at 88% 86%,rgba(43,227,166,.5),transparent),radial-gradient(100% 100% at 32% 8%,#4F38CC,#1D1160 50%,#080523);box-shadow:0 0 0 1px rgba(12,4,50,.75),0 1px 0 1px rgba(255,255,255,.95),inset 0 1.5px 2.5px rgba(4,0,30,.6)}`;
const M=(x)=>svg('18.4 16 68 68',37.5,`<g filter="url(#gv)">${x}</g>`), lk=(c,w,f)=>`<svg viewBox="20 12 60 74" width="22" height="27" aria-hidden="true"><defs>${defs}</defs><g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${f})">${LK}</g></svg>`;
module.exports={
 A:[M(Cm('xa','xb','#E9E1FF',1.2)+fl('#1B1040',6,47.5,82,8.6)),cssM,'',lk('#4A1FE0',6.6,'gv')],
 C:[svg('0 0 100 100',40.5,gr(1.17,53.2,Cm('ya','yb','#fff',1.3)+fl('#3EF0B0',6.2,48,82,8.6))),cssE,'',lk('#3EF0B0',6.4,'om')],
 D:[svg('0 0 100 100',40.5,gr(1.2,52.3,Cm('ya','yb','#fff',1.3)+'<circle cx="77.5" cy="74" r="4.9" fill="#3EF0B0"/><circle cx="76.2" cy="72.6" r="1.6" fill="#fff" opacity=".75"/>')),cssE,'',lk('#3EF0B0',6.4,'om')],
};

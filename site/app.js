{
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ICONS}</svg>`);
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const KI={surf:'waves',hostel:'bed-double',ski:'mountain-snow',farm:'sprout',yoga:'flower-2',cafe:'coffee',media:'camera',guide:'footprints'};
const TI={kosher:'utensils',shabbat:'moon-star',veg:'leaf',couple:'users',wifi:'wifi',room:'key-round'};
const STOCK={surf:'byron-3',hostel:'queenstown-2',ski:'tyrol-3',farm:'tuscany-2',yoga:'nosara-2',cafe:'berlin-3',media:'remote-1',guide:'alps-3'};

/* ---------- מצב ---------- */
const F0=()=>({q:'',c:'',k:'',m:'',d:'',mine:[],f:[],min:'',v:false,sort:'new',view:'list'});
let S={saved:['crete','kyoto'],th:[],own:[],me:{},f:F0(),dr:{},seen:[]};
const KEY='tarmil1',keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast('אין מקום לשמור בדפדפן הזה')}};
let step=0,cur=-1,sel='',mapUi=null,lastList='';
const all=()=>[...S.own,...H],get=id=>all().find(h=>h.id==id);
const who=()=>S.me.who||[];
const fits=h=>h.who.some(w=>who().includes(w));
const ph=h=>h.ph||[h.img||`img/${STOCK[h.k]}.jpg`];
const avg=h=>(h.rev.reduce((a,x)=>a+x[1],0)/h.rev.length).toFixed(1);
const wk=n=>n==1?'שבוע':n==2?'שבועיים':n+' שבועות';
const deal=h=>h.pay?`${D[h.d]}: ${esc(h.pay)}`:D[h.d];
const rng=m=>m.length==12?'כל השנה':MF[m[0]-1]+' עד '+MF[m[m.length-1]-1];
const star=h=>h.rev.length?`<span class="star" aria-label="דירוג ${avg(h)} מתוך 5">${ic('star')}${avg(h)}</span>`:'<span class="sm" style="flex:none">חדש</span>';
const av=(n,c='')=>`<span class="av ${c}" aria-hidden="true">${esc(String(n||'?').trim()[0]||'?')}</span>`;
/* ---------- חשיפה מדורגת ----------
   אורח: מדינה בלבד. חשבון מאומת: גם אזור ושם פרטי. אחרי אישור המארח: כתובת.
   כאן זו הדגמה בלבד. באתר אמיתי השרת חייב לא לשלוח את השדות האלה למי שלא מורשה. */
const ver=h=>!!S.me.ver||S.own.includes(h);
const place=h=>ver(h)&&h.id!='remote'?`${esc(h.c)}, ${esc(h.r)}`:esc(h.c);
const nm=h=>ver(h)?h.by:'מארח/ת';
const CO={'פורטוגל':[39.7,-8],'אוסטרליה':[-25,134],'בולגריה':[42.7,25.2],'אוסטריה':[47.6,14.1],'גרמניה':[51.1,10.4],'יוון':[39.3,22],'איטליה':[42.8,12.6],'קוסטה ריקה':[9.9,-84.1],'ניו זילנד':[-42,172.5],'ספרד':[40.2,-3.7],'יפן':[36.3,138.3],'צרפת':[46.6,2.5],'קפריסין':[35,33.2],'תאילנד':[15.5,101],'הודו':[22,79],'ארצות הברית':[39,-98],'קנדה':[56,-106],'מקסיקו':[23.6,-102],'ברזיל':[-10,-52],'ארגנטינה':[-35,-65],'הולנד':[52.2,5.6],'בריטניה':[53,-1.5],'גאורגיה':[42.2,43.5],'הונגריה':[47.2,19.4]};
const plu=n=>n==1?'מארח אחד':n+' מארחים';

/* ---------- רכיבים ---------- */
const heart=h=>`<button class="sv" data-save="${esc(h.id)}" aria-pressed="${S.saved.includes(h.id)}" aria-label="שמירת ${esc(h.t)}">${ic('heart')}</button>`;
const card=h=>`<article class="card" data-card="${esc(h.id)}"><a href="#h-${esc(h.id)}"><div class="pic"><img src="${esc(ph(h)[0])}" alt="" loading="lazy">${h.fd?`<span class="tag">${ic('star')}מארח מייסד</span>`:h.v?`<span class="tag">${ic('shield-check')}מאומת</span>`:''}</div><div class="tx"><div class="bt"><span class="mut">${place(h)}</span>${star(h)}</div><h3>${esc(h.t)}</h3><p class="mut sm">${h.hrs} שעות בשבוע, לפחות ${wk(h.min)}</p><p class="d">${deal(h)}</p>${fits(h)?`<p class="fit">${ic('check')}מתאים לאישור שלך</p>`:''}</div></a>${heart(h)}</article>`;
const chip=(name,v,l,on,i='',type='checkbox')=>`<label class="c"><input type="${type}" name="${name}" value="${esc(v)}"${on?' checked':''}>${i?ic(i):''}${l}</label>`;
const opt=(o,v,a)=>(a?`<option value="">${a}</option>`:'')+o.map(([k,l])=>`<option value="${esc(k)}"${k==v?' selected':''}>${esc(l)}</option>`).join('');
const CS=()=>[...new Set(all().map(h=>h.c))].filter(c=>c!='מרחוק').sort((a,b)=>a.localeCompare(b,'he')).map(c=>[c,c]).concat([['מרחוק','עבודה מרחוק']]);
const MO=MF.map((m,i)=>[String(i+1),m]);
const empty=(i,t,p,b)=>`<div class="emp">${ic(i)}<h2>${t}</h2><p>${p}</p>${b}</div>`;
const railOf=(t,l,f)=>l.length?`<section class="w sec"><div class="bt"><h2>${t}</h2><a class="row" style="min-height:44px;font-weight:600" href="#search" data-go='${esc(JSON.stringify(f))}'>הכול ${ic('chevron-left')}</a></div><div class="hs">${l.slice(0,8).map(card).join('')}</div></section>`:'';
let tt;const toast=(s,undo)=>{const e=$('#toast');e.textContent=s;if(undo){const b=document.createElement('button');b.textContent='ביטול';b.onclick=()=>{undo();e.textContent=''};e.append(b)}clearTimeout(tt);tt=setTimeout(()=>e.textContent='',4500)};
const dlg=$('#dlg');
const sheet=(title,body,foot='',cls='')=>{dlg.className=cls;dlg.innerHTML=`<div class="dh"><h2 id="dt">${title}</h2><button class="ib" data-x aria-label="סגירה">${ic('x')}</button></div>${foot?`<form id="sf" novalidate><div class="db">${body}</div><div class="df">${foot}</div></form>`:`<div class="db">${body}</div>`}`;if(!dlg.open)dlg.showModal()};

/* ---------- מפה: זום, גרירה וקיבוץ נקודות ---------- */
const clampV=(v,a)=>{v.w=Math.min(300,Math.max(9,v.w));v.x=Math.min(360-v.w*.4,Math.max(-v.w*.6,v.x));const hh=v.w*a/2;v.y=Math.min(135,Math.max(18,v.y+hh))-hh};
const geo=(v,W,Hh)=>`<svg class="ge" viewBox="${v.x} ${v.y} ${v.w} ${v.w*Hh/W}" aria-hidden="true"><path class="la" d="${LAND}"/><path class="bo" d="${BORDERS}"/></svg>`;
const fitTo=(l,W,Hh)=>{const X=l.map(h=>CO[h.c][1]+180),Y=l.map(h=>90-CO[h.c][0]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);const w=Math.max(16,(b-a)*1.75,(d-c)*1.5*W/Hh);const v={w:Math.min(300,w)};v.x=(a+b)/2-v.w/2;v.y=(c+d)/2-v.w*Hh/W/2;return v};
const makeMap=el=>{let v,list=[],drag=null,moved=0;
 el.innerHTML='<div class="map"><div class="g"></div><div class="ps"></div><div class="zm"><button class="ib" data-z=".6" aria-label="התקרבות">'+ic('plus')+'</button><button class="ib" data-z="1.7" aria-label="התרחקות">'+ic('minus')+'</button><button class="ib" data-z="0" aria-label="הצגת כל המארחים">'+ic('globe')+'</button></div><div class="pp"></div></div>';
 const m=el.firstChild,g=$('.g',m),ps=$('.ps',m);
 const pop=()=>{const l=list.filter(x=>x.c==sel);$('.pp',m).innerHTML=l.length?`<div class="pop">${l.map(h=>`<a href="#h-${esc(h.id)}"><img src="${esc(ph(h)[0])}" alt=""><span class="tx"><span class="sm">${place(h)}</span><b style="line-height:1.3">${esc(h.t)}</b><span class="sm">${deal(h)}</span></span></a>`).join('')}<button class="ib" data-unpin aria-label="סגירה">${ic('x')}</button></div>`:''};
 const draw=()=>{const W=m.clientWidth,Hh=m.clientHeight;if(!W||!Hh)return;if(!v)v=list.length?fitTo(list,W,Hh):{x:0,y:5,w:300};clampV(v,Hh/W);
  const sv=$('svg',g);if(sv)sv.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.w*Hh/W}`);else g.innerHTML=geo(v,W,Hh);
  const k=W/v.w,cl=[];for(const h of list){const x=(CO[h.c][1]+180-v.x)*k,y=(90-CO[h.c][0]-v.y)*k,c=cl.find(c=>Math.abs(c.x-x)<92&&Math.abs(c.y-y)<44);c?c.l.push(h):cl.push({x,y,l:[h]})}
  const f=document.activeElement?.dataset?.pin;
  ps.innerHTML=cl.map(c=>{const cs=[...new Set(c.l.map(h=>h.c))],one=cs.length==1;return`<button class="pin${one?cs[0]==sel?' on':'':' cl'}" data-pin="${esc(cs.join())}" style="left:${c.x}px;top:${c.y}px" aria-label="${one?esc(cs[0])+', ':''}${plu(c.l.length)}">${one?esc(cs[0])+(c.l.length>1?' '+c.l.length:''):c.l.length}</button>`}).join('');
  if(f)$$('.pin',ps).find(p=>p.dataset.pin==f)?.focus();pop()};
 const zoom=f=>{if(!f){v=null;return draw()}const a=m.clientHeight/m.clientWidth,w=Math.min(300,Math.max(9,v.w*f));v.x+=(v.w-w)/2;v.y+=(v.w-w)*a/2;v.w=w;draw()};
 m.addEventListener('click',e=>{if(moved>6)return;const z=e.target.closest('[data-z]'),p=e.target.closest('[data-pin]');if(z)zoom(+z.dataset.z);else if(p){const ids=p.dataset.pin.split(',');if(ids.length>1){sel='';const l=ids.map(c=>({c})),n=fitTo(l,m.clientWidth,m.clientHeight);v=n.w<v.w*.95?n:{...n,w:v.w*.5,x:n.x+n.w/2-v.w/4,y:n.y+(n.w-v.w*.5)*m.clientHeight/m.clientWidth/2}}else sel=ids[0];draw()}else if(e.target.closest('[data-unpin]')){sel='';draw()}});
 m.addEventListener('pointerdown',e=>{moved=0;if(!e.target.closest('.zm,.pop'))drag={x:e.clientX,y:e.clientY,id:e.pointerId}});
 m.addEventListener('pointermove',e=>{if(!drag||e.pointerId!=drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);if(moved>6&&!m.hasPointerCapture(e.pointerId))m.setPointerCapture(e.pointerId);const k=v.w/m.clientWidth;v.x-=dx*k;v.y-=dy*k;drag.x=e.clientX;drag.y=e.clientY;draw()});
 for(const t of['pointerup','pointercancel'])m.addEventListener(t,()=>drag=null);
 const ro=new ResizeObserver(draw);ro.observe(m);
 return{set(l){list=l.filter(h=>CO[h.c]);v=null;if(!list.some(h=>h.c==sel))sel='';draw()},hi(id){const c=get(id)?.c;$$('.pin',ps).forEach(p=>p.classList.toggle('on',p.dataset.pin.split(',').includes(c)||p.dataset.pin==sel))},off(){ro.disconnect()}}};

/* ---------- סינון ---------- */
const match=f=>{let l=all().filter(h=>(!f.q.trim()||[h.t,h.txt,h.c,...(ver(h)?[h.r,h.by]:[]),K[h.k],...h.do,...h.get].join(' ').toLowerCase().includes(f.q.trim().toLowerCase()))&&(!f.c||h.c==f.c)&&(!f.k||h.k==f.k)&&(!f.m||h.m.includes(+f.m))&&(!f.d||h.d==f.d)&&(!f.min||h.min<=+f.min)&&(!f.v||h.v)&&(!f.mine.length||h.who.some(w=>f.mine.includes(w)))&&f.f.every(x=>h.f.includes(x)));
 if(f.sort=='hrs')l.sort((a,b)=>a.hrs-b.hrs);if(f.sort=='min')l.sort((a,b)=>a.min-b.min);if(f.sort=='rate')l.sort((a,b)=>(b.rev.length&&avg(b))-(a.rev.length&&avg(a)));if(f.sort=='new'&&who().length)l.sort((a,b)=>fits(b)-fits(a));return l};
const MINS=[['2','עד שבועיים'],['4','עד חודש'],['8','עד חודשיים'],['12','עד שלושה חודשים']];
const active=()=>{const f=S.f,a=[];if(f.c)a.push(['c','',f.c]);if(f.k)a.push(['k','',K[f.k]]);if(f.m)a.push(['m','',MF[f.m-1]]);if(f.d)a.push(['d','',D[f.d]]);if(f.min)a.push(['min','',MINS.find(x=>x[0]==f.min)[1]]);f.mine.forEach(w=>a.push(['mine',w,W[w]]));f.f.forEach(w=>a.push(['f',w,T[w]]));if(f.v)a.push(['v','','מאומתים']);return a};
const fForm=f=>`<div class="form"><label class="fd">מדינה<select name="c">${opt(CS(),f.c,'כל העולם')}</select></label><label class="fd">חודש<select name="m">${opt(MO,f.m,'גמיש')}</select></label></div>
<fieldset><legend>איזה אישור עבודה יש לך או אפשר להשיג?</legend><div class="chips">${Object.entries(W).map(([k,l])=>chip('mine',k,l,f.mine.includes(k))).join('')}</div></fieldset>
<fieldset><legend>תחום</legend><div class="chips">${chip('k','','הכול',!f.k,'','radio')}${Object.entries(K).map(([k,l])=>chip('k',k,l,f.k==k,KI[k],'radio')).join('')}</div></fieldset>
<fieldset><legend>מה מקבלים</legend><div class="chips">${chip('d','','הכול',!f.d,'','radio')}${Object.entries(D).map(([k,l])=>chip('d',k,l,f.d==k,'','radio')).join('')}</div></fieldset>
<fieldset><legend>כמה זמן יש לך?</legend><div class="chips">${chip('min','','לא משנה',!f.min,'','radio')}${MINS.map(([k,l])=>chip('min',k,l,f.min==k,'','radio')).join('')}</div></fieldset>
<fieldset><legend>חשוב לי</legend><div class="chips">${chip('v','1','מארחים מאומתים בלבד',f.v,'shield-check')}${Object.entries(T).map(([k,l])=>chip('f',k,l,f.f.includes(k),TI[k])).join('')}</div></fieldset>`;
const readF=fm=>{const d=new FormData(fm);return{...S.f,c:d.get('c'),m:d.get('m'),k:d.get('k')||'',d:d.get('d')||'',min:d.get('min')||'',v:!!d.get('v'),mine:d.getAll('mine'),f:d.getAll('f')}};
const res=()=>{const e=$('#res');if(!e)return;const l=match(S.f),a=active();
 $('#fc').innerHTML=a.length?`<span class="n">${a.length}</span>`:'';$$('[data-q]').forEach(b=>{const[k,v]=b.dataset.q.split(':');b.setAttribute('aria-pressed',k=='v'?S.f.v:k=='f'?S.f.f.includes(v):k=='fit'?S.f.mine.length>0:S.f[k]==v)});
 e.innerHTML=`<div class="bt"><h1 style="font-size:20px" role="status">${plu(l.length)}</h1><select class="sort" id="sort" aria-label="מיון">${opt([['new','מומלצים'],['rate','דירוג גבוה'],['hrs','פחות שעות'],['min','שהות קצרה']],S.f.sort)}</select></div>${a.length?`<div class="act">${a.map(([k,v,t])=>`<button class="c" data-rm="${k}:${v}" aria-label="הסרת ${esc(t)}">${esc(t)}${ic('x')}</button>`).join('')}<button class="b g s" data-clr>ניקוי הכול</button></div>`:''}${l.length?`<div class="grid">${l.map(card).join('')}</div>`:empty('compass','אין מארחים שמתאימים לכל הסינונים','אפשר להסיר אחת מהדרישות או לבחור חודש גמיש.','<button class="b" data-clr>ניקוי הסינון</button>')}`;
 const key=l.map(h=>h.id).join();if(key!=lastList){lastList=key;mapUi?.set(l)}};

/* ---------- עמודים ---------- */
const NAV=[['home','גלה','compass'],['search','חיפוש','search'],['saved','שמורים','heart'],['messages','הודעות','message-circle'],['me','פרופיל','user']];
const R={
home:()=>{const mth=new Date().getMonth()+1,op=all().filter(h=>h.m.includes(mth)),w=who(),mine=all().filter(fits),seen=S.seen.map(get).filter(Boolean),cnt=c=>plu(all().filter(h=>h.c==c).length);
return`<div class="w"><section class="hero"><img src="img/palm-1.jpg" alt=""><div class="in"><h1>לחיות בחו״ל, אצל ישראלים</h1><p>עבודה או עזרה של כמה שעות ביום, תמורת שכר, מיטה או שניהם. ויודעים מראש מי יכול לעבוד שם כחוק.</p><form class="sb" id="hs"><label>לאן<select id="hc">${opt(CS(),'','כל העולם')}</select></label><label>מה לעשות<select id="hk">${opt(Object.entries(K),'','הכול')}</select></label><label>מתי<select id="hm">${opt(MO,'','גמיש')}</select></label><button class="b">${ic('search')}חיפוש</button></form></div></section>
<nav class="cats rail" aria-label="תחומים">${Object.entries(K).map(([k,l])=>`<a href="#search" data-go='{"k":"${k}"}'>${ic(KI[k])}${l}</a>`).join('')}</nav></div>
${w.length?railOf('מתאימים לאישור שלך',mine,{mine:w}):`<section class="w sec"><div class="match"><div><h2>איזה דרכון או ויזה יש לך?</h2><p class="mut" style="margin-top:6px">נסמן בכל האתר את המקומות שבהם אפשר לעבוד כחוק.</p><form id="mw"><div class="chips">${Object.entries(W).map(([k,l])=>chip('who',k,l,false)).join('')}</div></form></div><button class="b" form="mw">להראות מה מתאים לי</button></div></section>`}
${railOf('פתוחים ב'+MF[mth-1],op,{m:String(mth)})}
<section class="w sec"><h2>לאן בא לך?</h2><div class="dest">${[['פורטוגל','azores-1'],['יוון','crete-2'],['יפן','kyoto-3'],['ניו זילנד','queenstown-1'],['איטליה','tuscany-1']].map(([c,p])=>`<a href="#search" data-go='{"c":"${c}"}'><img src="img/${p}.jpg" alt="" loading="lazy"><span>${c}<small>${cnt(c)}</small></span></a>`).join('')}</div></section>
${railOf('תמורת לינה ואוכל, או שכר ולינה',all().filter(h=>h.d!='pay'),{})}
<section class="w sec"><h2>שלושה צעדים עד הטיסה</h2><div class="steps"><div>${ic('file-check')}<h3>בודקים התאמה</h3><p class="mut">מסמנים איזה אישור עבודה יש לך ורואים איפה הוא תקף.</p></div><div>${ic('message-circle')}<h3>שולחים בקשה</h3><p class="mut">תאריכים, משך שהות וכמה מילים. ואז שיחת וידאו וסיכום בכתב.</p></div><div>${ic('star')}<h3>יוצאים ומדרגים</h3><p class="mut">בסוף השהות שני הצדדים כותבים ביקורת.</p></div></div></section>
${seen.length>1?`<section class="w sec"><h2>צפית לאחרונה</h2><div class="hs">${seen.map(card).join('')}</div></section>`:''}
<section class="w sec"><div class="own"><div><h2>יש לך מקום או עסק בחו״ל?</h2><p>מודעה בעברית, בארבעה שלבים קצרים. הפניות מגיעות ממי שכבר יודע אם הוא יכול לעבוד אצלך.</p><p style="margin-top:-10px;font-weight:600">חינם בתקופת ההשקה. 30 המארחים הראשונים מקבלים שנה.</p><div class="row" style="flex-wrap:wrap"><a class="b" href="#host">פרסום מודעה</a><a class="row" style="min-height:44px;padding-inline:12px" href="#launch">הטבת המייסדים</a></div></div><img src="img/tuscany-3.jpg" alt="" loading="lazy"></div></section>`},
search:()=>`<div class="sbar"><div class="w in" style="max-width:none"><div class="find">${ic('search')}<input id="q" type="search" value="${esc(S.f.q)}" placeholder="יעד, תפקיד או מילה" aria-label="חיפוש חופשי"></div><button class="c" data-filt>${ic('sliders-horizontal')}<span>סינון</span><span id="fc"></span></button><div class="chips rail">${[['fit:','מתאים לאישור שלי','file-check'],['d:stay','לינה ואוכל','bed-double'],['d:pay','שכר','wallet'],['v:1','מאומתים','shield-check'],['f:shabbat','שבת חופשית','moon-star'],['f:kosher','מטבח כשר','utensils'],['f:couple','זוג או חברים','users']].map(([q,l,i])=>`<button class="c" data-q="${q}" aria-pressed="false">${ic(i)}${l}</button>`).join('')}</div></div></div><div class="split"><div class="lst" id="res"></div><div class="mp" id="mp"></div></div><button class="b fab" data-vm></button>`,
saved:()=>{const l=S.saved.map(get).filter(Boolean);return`<div class="w pg"><h1>שמורים</h1>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:empty('heart','עוד אין כאן מארחים','לחיצה על הלב בכל מודעה תשמור אותה כאן, כדי להשוות בנחת.','<a class="b" href="#search">לחיפוש מארחים</a>')}</div>`},
messages:()=>{if(!S.th.length)return`<div class="w pg"><h1>הודעות</h1>${empty('message-circle','עוד לא שלחת בקשות','כשתשלחי או תשלח בקשה למארח, השיחה תופיע כאן.','<a class="b" href="#search">לחיפוש מארחים</a>')}</div>`;
 const t=S.th[Math.max(cur,0)]||S.th[0],h=get(t.h)||{t:'המודעה הוסרה',by:'מארח',c:''};
 return`<div class="w pg"><h1>הודעות</h1><div class="th${cur>=0?' open':''}"><div class="l">${S.th.map((x,i)=>{const g=get(x.h)||{by:'מארח',t:''};return`<button data-th="${i}" aria-pressed="${x==t}">${av(g.by,'k')}<span><b>${esc(g.by)}</b><span class="sm">${esc(x.m[x.m.length-1]||g.t)}</span></span></button>`}).join('')}</div><div class="cv"><div class="hd"><button class="ib bk" data-th="-1" aria-label="חזרה לשיחות">${ic('chevron-right')}</button>${av(h.by,'k')}<div style="flex:1"><b>${esc(h.by)}</b><p class="sm">${h.id?`<a href="#h-${esc(h.id)}">${esc(h.t)}</a>`:esc(h.t)}</p></div></div><div class="bd">${t.req?`<div class="req"><span class="tag">${ic('clock')}ממתינה לתשובה</span><span>${ic2('calendar')}החל מ${esc(MF[t.req.m-1])}</span><span>${wk(t.req.w)}</span><span>${esc(t.req.who.map(w=>W[w]).join(', '))}</span></div>`:''}${t.m.map(m=>`<div class="msg">${esc(m)}</div>`).join('')}<p class="sm" style="align-self:flex-end">הדגמה: ההודעות נשמרות רק בדפדפן שלך.</p></div><form id="rf"><textarea id="rt" rows="1" required maxlength="1500" placeholder="כתיבת הודעה" aria-label="הודעה">${esc(S.dr.rt)}</textarea><button class="b" aria-label="שליחה">${ic('send')}</button></form></div></div></div>`},
me:()=>{const m=S.me,v=k=>S.dr['p-'+k]??m[k],i=(k,l,x='',s='')=>`<label class="fd">${l}<input id="p-${k}" name="${k}" value="${esc(v(k))}" ${x}>${s}</label>`,pc=doneP();
 return`<div class="w pg"><div class="row" style="gap:16px">${av(m.name||'א')}<div><h1>${m.name?esc(m.name):'הפרופיל שלי'}</h1><p class="mut">${m.ver?`<span class="fit">${ic('shield-check')}חשבון מאומת (הדגמה)</span>`:'מארחים קוראים את זה לפני שהם עונים.'}</p></div>${m.ver?'<button class="b o s" style="margin-inline-start:auto" data-unver>תצוגת אורח</button>':`<button class="b o s" style="margin-inline-start:auto" data-ver>${ic('shield-check')}אימות</button>`}</div><div class="two"><form class="form" id="pf"><fieldset class="f"><legend>אישורי עבודה שיש לי או שאפשר להוציא</legend><div class="chips">${Object.entries(W).map(([k,l])=>chip('who',k,l,who().includes(k))).join('')}</div></fieldset>${i('name','שם פרטי','required autocomplete="given-name"')}${i('age','גיל','type="number" min="18" max="99" inputmode="numeric"')}${i('langs','שפות','placeholder="עברית, אנגלית"')}${i('from','מתי אפשר להתחיל?','type="date"')}<label class="fd f">כמה מילים עליי<textarea id="p-bio" name="bio" rows="4">${esc(v('bio'))}</textarea></label><label class="fd f">כישורים וניסיון<textarea id="p-skills" name="skills" rows="3" placeholder="קפה, הדרכה, צילום, יוגה">${esc(v('skills'))}</textarea></label><div class="f"><button class="b">שמירת הפרופיל</button></div></form><aside><div class="match" style="grid-template-columns:1fr;padding:24px"><div><b>הפרופיל מלא ב-${pc}%</b><div class="pr" style="margin:12px 0;background:var(--line)"><i style="width:${pc}%"></i></div><p class="sm">${pc<100?'פרופיל מלא עוזר למארח להחליט בלי הודעות נוספות.':'הכול מוכן לשליחת בקשות.'}</p></div></div>${S.own.length?`<h2 style="margin:28px 0 12px">המודעות שלי</h2>${S.own.map(h=>`<div class="bt" style="padding:8px 0;flex-wrap:nowrap"><a href="#h-${esc(h.id)}">${esc(h.t)}</a><button class="b o s" data-del="${esc(h.id)}">מחיקה</button></div>`).join('')}`:''}<p style="margin-top:20px"><a class="row" style="min-height:44px" href="#how">${ic('info')}איך זה עובד</a><a class="row" style="min-height:44px" href="#launch">${ic('star')}חינם בתקופת ההשקה</a><a class="row" style="min-height:44px" href="#host">${ic('house')}פרסום מודעה כמארח</a></p></aside></div></div>`},
how:()=>`<div class="w pg" style="max-width:820px"><h1>איך זה עובד</h1><p class="mut" style="margin:8px 0 20px;font-size:18px">תרמיל הוא לוח מודעות. מוצאים מארח, מסכמים בכתב, ויוצאים.</p>${[['אפשר לעבוד תמורת לינה עם ויזת תייר?','בהרבה מדינות לא. לינה ואוכל יכולים להיחשב תמורה, ואז נדרש אישור עבודה. בכל מודעה מופיע מי יכול לעבוד שם, וצריך לוודא מול הרשויות לפני שטסים.'],['מה זה מארח מאומת?','ההצעה לאב הטיפוס: שיחת וידאו, בדיקת קיום העסק ובדיקת זהות. אימות אינו ערובה, ולכן כדאי גם לדבר עם מי שהיה שם.'],['איך מגינים על המארחים?','מי שגולש בלי חשבון רואה רק מדינה. אזור ושם פרטי נפתחים לחשבון מאומת, והכתובת נמסרת רק אחרי שהמארח אישר את הבקשה.'],['מה כדאי לסכם בכתב?','שעות וימי חופש, תמורה ומועד תשלום, תנאי הלינה, ומה קורה אם אחד הצדדים רוצה לסיים מוקדם.'],['צריך להיות ישראלי?','האתר בעברית ופונה לקהילה הישראלית. דרישת עברית במודעה צריכה להיות קשורה לתפקיד עצמו.'],['מה לא מפרסמים כאן?','עגלות, מכירות מדלת לדלת, עבודה בלי אישור ומודעות שמבקשות מהמטייל תשלום.']].map((x,i)=>`<details${i?'':' open'}><summary>${x[0]}${ic('chevron-left')}</summary><p>${x[1]}</p></details>`).join('')}</div>`,
launch:()=>{const li=a=>`<ul class="ls" style="grid-template-columns:1fr">${a.map(x=>`<li>${ic('check')}<span>${x}</span></li>`).join('')}</ul>`;
return`<div class="w pg"><section class="fnd"><div><h1>חינם בתקופת ההשקה</h1><p>מטיילים ומארחים משתמשים בתרמיל בלי תשלום ובלי כרטיס אשראי. 30 המארחים הראשונים מקבלים שנה שלמה של פרסום חינם.</p><div class="row" style="flex-wrap:wrap;gap:12px"><a class="b" href="#host">להצטרף כמארח מייסד</a><a class="b o" href="#search">לחפש מארח</a></div></div><div class="stamp"><b>30</b><span>מארחים מייסדים</span><strong>שנה חינם</strong></div></section>
<section class="sec"><h2>מה מקבל מארח מייסד</h2><div class="steps"><div>${ic('calendar')}<h3>שנה של פרסום חינם</h3><p class="mut">כל המודעות, בלי הגבלה, במשך 12 חודשים מיום הפרסום הראשון. גם אם נתחיל לגבות לפני כן.</p></div><div>${ic('shield-check')}<h3>תג מארח מייסד</h3><p class="mut">מופיע על המודעה ונשאר גם אחרי ההשקה.</p></div><div>${ic('message-circle')}<h3>השפעה על מה שנבנה</h3><p class="mut">שיחה אישית איתנו, ועדיפות לבקשות שלך בפיתוח.</p></div></div></section>
<section class="sec plans"><div><h2>למטיילים</h2><p class="mut">חינם בתקופת ההשקה</p>${li(['חיפוש, מפה ושמירת מארחים','פרופיל אישי','שליחת בקשות והודעות'])}<a class="b o" href="#me">בניית פרופיל</a></div><div><h2>למארחים</h2><p class="mut">חינם בתקופת ההשקה, ולמייסדים שנה</p>${li(['פרסום מודעות','קבלת בקשות ממטיילים','פרטים שנחשפים רק למי שאושר'])}<a class="b" href="#host">פרסום מודעה</a></div></section>
<section class="sec" style="max-width:820px"><h2>מה קורה אחר כך</h2>${[['מתי תקופת ההשקה מסתיימת?','עוד לא נקבע תאריך. נודיע לפחות 30 יום מראש, ולא נחייב אף אחד בלי הסכמה מפורשת.'],['על מה יגבו בהמשך?','הכוונה היא לגבות ממארחים על פרסום משרות בשכר. המחיר ייקבע יחד עם המארחים הראשונים.'],['מה מבקשים ממארח מייסד?','מודעה אחת אמיתית עם תנאים מלאים, מענה לבקשות תוך כמה ימים, ועדכון אם מישהו הגיע. זה כל מה שצריך כדי ללמוד מה עובד.'],['אפשר לעזוב?','כן, בכל רגע. מוחקים את המודעה והיא יורדת מהאתר.']].map((x,i)=>`<details${i?'':' open'}><summary>${x[0]}${ic('chevron-left')}</summary><p>${x[1]}</p></details>`).join('')}</section></div>`},
credits:()=>`<div class="w pg" style="max-width:820px"><h1>קרדיטים לתמונות</h1><p class="mut" style="margin:8px 0 20px">הצילומים מתוך מאגר Open Images, ברישיון <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. הם הוקטנו, חלקם מוצגים חתוכים, ואינם צילומים של המקומות שבמודעות.</p>${CREDITS.map(c=>`<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line);gap:16px"><img src="img/${c.f}" alt="" loading="lazy" style="width:72px;height:54px;object-fit:cover;border-radius:8px"><span dir="auto"><a href="${esc(c.u)}">${esc(c.t||'ללא שם')}</a><br><span class="sm">${esc(c.a)}</span></span></div>`).join('')}</div>`,
host:()=>{const o=S.dr,v=k=>esc(o['o-'+k]),ck=k=>(o['o-'+k]||[]),T4=['המקום','העבודה','התמורה','אישורים ופרסום'];
 const st=[`<label class="fd f">כותרת<input id="o-t" required maxlength="80" value="${v('t')}" placeholder="עזרה בקבלה בהוסטל ליד הים"></label><label class="fd">מדינה<input id="o-c" required maxlength="40" value="${v('c')}"></label><label class="fd">אזור כללי<input id="o-r" required maxlength="60" value="${v('r')}"><small>גלוי רק לחשבונות מאומתים</small></label><fieldset class="f"><legend>תחום</legend><div class="chips">${Object.entries(K).map(([k,l])=>chip('o-k',k,l,(o['o-k']||'hostel')==k,KI[k],'radio')).join('')}</div></fieldset><label class="up f"><input type="file" id="o-img" accept="image/*">${o['o-img']?`<img src="${esc(o['o-img'])}" alt="">החלפת התמונה`:ic('image-plus')+'הוספת תמונה של המקום'}</label>`,
 `<label class="fd f">על המקום ועל העבודה<textarea id="o-txt" rows="5" required maxlength="1200">${v('txt')}</textarea></label><label class="fd f">מה עושים<textarea id="o-do" rows="4" required placeholder="קבלת אורחים">${v('do')}</textarea><small>שורה לכל משימה</small></label><label class="fd">שעות בשבוע<input id="o-hrs" type="number" min="1" max="48" required inputmode="numeric" value="${v('hrs')}"></label><label class="fd">מינימום שבועות<input id="o-min" type="number" min="1" max="52" required inputmode="numeric" value="${v('min')}"></label>`,
 `<fieldset class="f"><legend>סוג התמורה</legend><div class="chips">${Object.entries(D).map(([k,l])=>chip('o-d',k,l,(o['o-d']||'stay')==k,'','radio')).join('')}</div></fieldset><label class="fd f">פירוט השכר, אם יש<input id="o-pay" maxlength="60" value="${v('pay')}"></label><label class="fd f">מה מקבלים<textarea id="o-get" rows="4" required placeholder="חדר פרטי">${v('get')}</textarea><small>שורה לכל דבר</small></label><fieldset class="f"><legend>עוד פרטים</legend><div class="chips">${Object.entries(T).map(([k,l])=>chip('o-f',k,l,ck('f').includes(k),TI[k])).join('')}</div></fieldset>`,
 `<fieldset class="f"><legend>מי יכול לעבוד אצלך כחוק?</legend><div class="chips">${Object.entries(W).map(([k,l])=>chip('o-who',k,l,ck('who').includes(k))).join('')}</div></fieldset><fieldset class="f"><legend>באילו חודשים?</legend><div class="chips">${M.map((l,i)=>chip('o-m',String(i+1),l,ck('m').includes(String(i+1)))).join('')}</div></fieldset><label class="fd f">השם שלך<input id="o-by" required maxlength="40" value="${v('by')}"></label>`][step];
 return`<div class="w pg"><h1>פרסום מודעה</h1><p class="mut" style="margin-top:8px">הפרסום חינם בתקופת ההשקה. <a href="#launch">הטבת מארחים מייסדים</a></p><div class="two"><form id="of" novalidate><p class="sm" style="margin-bottom:8px">שלב ${step+1} מתוך 4</p><div class="pr"><i style="width:${(step+1)*25}%"></i></div><h2 style="margin:24px 0 20px">${T4[step]}</h2>${step?'':`<div class="law y" style="margin-bottom:24px"><p class="row" style="font-size:16px">${ic('shield-check')}<span>מי שגולש בלי חשבון יראה רק את המדינה</span></p><p>אל תכתבו את שם העסק, כתובת או קישור לרשתות. כדאי גם לבחור תמונה בלי שלט או חזית מזוהה.</p></div>`}<div class="form">${st}</div><p class="err" id="we" role="alert" style="margin-top:16px"></p><div class="bt" style="margin-top:28px">${step?'<button class="b o" type="button" data-back>חזרה</button>':'<span></span>'}<button class="b">${step<3?'המשך':'פרסום המודעה'}</button></div></form><aside class="pv"><p class="sm" style="margin-bottom:12px">ככה זה ייראה</p><div id="pv"></div></aside></div></div>`}};
const ic2=n=>ic(n).replace('class="i"','class="i" style="vertical-align:-4px;margin-inline-end:6px"');
const doneP=()=>Math.round(['name','age','langs','from','bio','skills'].filter(k=>S.me[k]).length/7*100+(who().length?100/7:0));
const draftH=()=>{const o=S.dr,g=k=>o['o-'+k],ln=s=>(s||'').split('\n').map(x=>x.trim()).filter(Boolean);return{id:'',t:g('t')||'כותרת המודעה',c:g('c')||'מדינה',r:g('r')||'אזור',k:g('k')||'hostel',d:g('d')||'stay',pay:g('pay')||'',hrs:+g('hrs')||0,min:+g('min')||1,who:g('who')||[],f:g('f')||[],m:(g('m')||[]).map(Number).sort((a,b)=>a-b),txt:g('txt')||'',do:ln(g('do')),get:ln(g('get')),by:g('by')||'',v:0,rev:[],lat:null,img:g('img')||''}};
const pv=()=>{const e=$('#pv');if(e)e.innerHTML=card(draftH()).replace(/<button class="sv"[\s\S]*?<\/button>/,'').replace('<a href="#h-">','<div>').replace('</a>','</div>')};
const profile=h=>{const vz=V[h.c],my=who().length,ok=fits(h),sim=all().filter(x=>x!=h&&(x.k==h.k||x.c==h.c)).slice(0,4),p=ph(h);
return`<div class="w"><div class="gal${p.length<3?' one':''}">${p.map((s,i)=>`<button data-ph="${i}" aria-label="הגדלת תמונה ${i+1}"><img src="${esc(s)}" alt=""></button>`).join('')}</div>
<div class="pf"><div><section><div class="bt" style="align-items:flex-start;flex-wrap:nowrap"><h1>${esc(h.t)}</h1><div class="row" style="gap:0"><button class="ib" data-share aria-label="העתקת קישור">${ic('link')}</button></div></div><p class="mut" style="margin-top:8px">${place(h)}${h.rev.length?` · <span class="star" style="color:var(--ink)">${ic('star')}${avg(h)}</span> · ${h.rev.length>1?h.rev.length+' ביקורות':'ביקורת אחת'}`:' · עוד אין ביקורות'}</p>
<div class="row" style="margin-top:20px;gap:14px">${av(nm(h))}<div><b>${esc(nm(h))}</b><p class="sm">${h.v?'<span class="fit" style="font-weight:600">'+ic('shield-check')+'מארח מאומת</span>':'עדיין לא אומת'}</p></div></div></section>
<section><div class="fx">${[['wallet',D[h.d],h.pay||'ללא תשלום'],['clock',h.hrs+' שעות','בשבוע'],['calendar',wk(h.min),'מינימום'],[KI[h.k],K[h.k],'תחום']].map(([i,a,b])=>`<div>${ic(i)}<b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></section>
<section><h2>מי יכול לעבוד כאן</h2><div class="law${ok?' y':''}"><p class="row">${ic(ok?'check':'file-check')}<span>${h.who.map(w=>W[w]).join(' או ')}</span></p>${ok?'<p>סימנת שיש לך אישור מתאים.</p>':my?'<p>האישורים שסימנת בפרופיל לא מתאימים למקום הזה.</p>':'<p><a href="#me">סימון האישורים שלי</a> יראה מיד איפה אפשר לעבוד.</p>'}${vz&&h.who.includes('whv')?`<p>${vz[0]}. <a href="${vz[1]}">למקור הרשמי</a></p>`:''}${h.d!='pay'?`<p>לינה ואוכל יכולים להיחשב שכר לפי החוק המקומי${h.who.includes('eu')?', גם למי שיש דרכון אירופי':''}. כדאי לסכם את התנאים בכתב.</p>`:''}<p class="sm">מידע כללי. חובה לוודא מול הקונסוליה לפני שטסים.</p></div></section>
<section><h2>על המקום</h2><p style="white-space:pre-wrap;max-width:65ch">${esc(h.txt)}</p></section>
<section><h2>מה עושים</h2><ul class="ls">${h.do.map(x=>`<li>${ic('check')}${esc(x)}</li>`).join('')}</ul></section><section><h2>מה מקבלים</h2><ul class="ls">${h.get.map(x=>`<li>${ic('plus')}${esc(x)}</li>`).join('')}${h.f.map(x=>`<li>${ic(TI[x])}${T[x]}</li>`).join('')}</ul></section>
<section><h2>מתי מארחים</h2><div class="mo">${M.map((m,i)=>`<span class="${h.m.includes(i+1)?'on':''}">${m}</span>`).join('')}</div></section>
<section><h2>ביקורות</h2>${h.rev.length?`<div class="rvs">${h.rev.map(x=>`<div class="rv"><div class="row" style="gap:12px">${av(x[0],'k')}<div><b>${esc(x[0])}</b><br><span class="star" aria-label="${x[1]} מתוך 5">${ic('star').repeat(x[1])}</span></div></div><p>${esc(x[2])}</p></div>`).join('')}</div><p class="sm" style="margin-top:16px">ביקורות לדוגמה.</p>`:'<p class="mut">כדאי לבקש לדבר עם מישהו שכבר היה שם.</p>'}</section>
${h.id!='remote'?`<section><h2>איפה זה</h2>${CO[h.c]?'<div class="mini" id="mini"></div>':''}<p style="margin-top:14px">${ver(h)?`<b>${place(h)}</b>. את הכתובת המארח שולח רק אחרי שאישר את הבקשה.`:'כדי להגן על המארחים מוצגת רק המדינה. האזור ושם המארח נפתחים לחשבון מאומת, והכתובת רק אחרי שהמארח אישר.'}</p>${ver(h)?'':`<button class="b o" style="margin-top:14px" data-ver>${ic('shield-check')}אימות החשבון</button>`}</section>`:''}</div>
<aside class="side"><div><p style="font-size:21px;font-weight:700;line-height:1.3">${deal(h)}</p>${ok?`<p class="fit" style="margin-top:6px">${ic('check')}מתאים לאישור שלך</p>`:''}</div><dl><dt>שעות</dt><dd>${h.hrs} בשבוע</dd><dt>מינימום</dt><dd>${wk(h.min)}</dd><dt>עונה</dt><dd>${rng(h.m)}</dd></dl><button class="b" data-req="${esc(h.id)}">שליחת בקשה</button><button class="b o" data-save="${esc(h.id)}" aria-pressed="${S.saved.includes(h.id)}">${ic('heart')}${S.saved.includes(h.id)?'שמור אצלך':'שמירה'}</button><p class="sm" style="text-align:center">הבקשה לא מחייבת.</p></aside></div></div>
${sim.length?`<section class="w sec"><h2>עוד מקומות בסגנון</h2><div class="hs">${sim.map(card).join('')}</div></section>`:''}
<div class="cta"><div><b>${D[h.d]}</b><p class="sm">${h.hrs} שעות בשבוע</p></div><div class="row"><button class="ib" data-save="${esc(h.id)}" aria-pressed="${S.saved.includes(h.id)}" aria-label="שמירה"><svg class="i" style="width:25px;height:25px${S.saved.includes(h.id)?';fill:var(--hot);stroke:var(--hot)':''}"><use href="#i-heart"/></svg></button><button class="b" data-req="${esc(h.id)}">שליחת בקשה</button></div></div>`};

/* ---------- ניתוב ---------- */
const page=()=>location.hash.slice(1)||'home';
const isP=()=>page().startsWith('h-')&&get(page().slice(2));
const nav=n=>{const f=a=>`<a href="#${a[0]}"${a[0]==n?' aria-current="page"':''}>${ic(a[2])}<span>${a[1]}</span>${a[0]=='saved'&&S.saved.length?`<span class="n" aria-label="${S.saved.length} שמורים">${S.saved.length}</span>`:''}</a>`;$('#nav').innerHTML=NAV.map(f).join('');$('#tabs').innerHTML=NAV.map(f).join('')};
const vmBtn=()=>{const b=$('[data-vm]');if(b)b.innerHTML=S.f.view=='map'?ic('list')+'רשימה':ic('map')+'מפה'};
const show=top=>{const p=page(),h=isP();if(p=='app')return;const n=h?'search':R[p]?p:'home';mapUi?.off();mapUi=null;lastList='';
 if(h&&top){S.seen=[h.id,...S.seen.filter(x=>x!=h.id)].slice(0,8);keep()}
 document.body.className=(h?'has-cta ':'')+(n=='search'&&!h?'app '+(S.f.view=='map'?'vm':''):'');
 $('#app').innerHTML=h?profile(h):R[n]();nav(n);
 if(n=='search'&&!h){mapUi=makeMap($('#mp'));res();vmBtn()}if(n=='host')pv();
 const mi=$('#mini');if(mi){const W=mi.clientWidth;mi.innerHTML=`<div class="map">${geo({w:44,x:CO[h.c][1]+180-22,y:90-CO[h.c][0]-22*300/W},W,300)}<span class="pin on" style="left:50%;top:50%">${esc(h.c)}</span></div>`}
 if(top)scrollTo(0,0)};
const go=p=>{if(page()==p)show(1);else location.hash=p};
const setF=o=>{const v=S.f.view;S.f={...F0(),view:v,...o};keep()};
const save=id=>{const i=S.saved.indexOf(id);i<0?S.saved.unshift(id):S.saved.splice(i,1);keep();const y=scrollY;if(page()=='saved'||isP())show();else{$$(`[data-save="${CSS.escape(id)}"]`).forEach(b=>b.setAttribute('aria-pressed',i<0));nav(page()=='search'?'search':page())}scrollTo(0,y);i<0?toast('נשמר'):toast('הוסר מהשמורים',()=>save(id))};

/* ---------- בקשת אירוח ---------- */
let rq=null,after='';
const verSheet=()=>sheet('אימות חשבון',`<p>המארחים כאן הם אנשים פרטיים ועסקים קטנים. לפני שרואים אזור ושם או שולחים בקשה, מוודאים שיש אדם אמיתי מאחורי החשבון.</p><ul class="ls" style="grid-template-columns:1fr">${[['message-circle','אימות טלפון','קוד חד־פעמי למספר שלך'],['user','זיהוי','בדיקה מול תעודה אצל ספק חיצוני. אנחנו שומרים רק אם עבר או לא'],['users','היכרות','המלצה מחבר קהילה או שיחת וידאו קצרה']].map(([i,a,b])=>`<li>${ic(i)}<span><b>${a}</b><br><span class="mut">${b}</span></span></li>`).join('')}</ul><p class="sm">אב טיפוס: לא נאספים כאן פרטים ולא מתבצע אימות. הכפתור רק מדגים איך האתר נראה לחשבון מאומת.</p>`,'<button class="b o" type="button" data-x>לא עכשיו</button><button class="b">הדגמת חשבון מאומת</button>','vr');
const reqSheet=id=>{const h=get(id),dm=new Date().getMonth()+1;rq=rq?.id==id?rq:{id,w:h.min,m:h.m.find(x=>x>=dm)||h.m[0]};
 sheet('בקשה אל '+esc(nm(h)),`<div class="row" style="gap:14px"><img src="${esc(ph(h)[0])}" alt="" style="width:76px;height:60px;object-fit:cover;border-radius:12px"><div><b>${esc(h.t)}</b><p class="sm">${esc(h.c)}. ${deal(h)}</p></div></div>
<fieldset><legend>מתי להגיע?</legend><div class="chips">${h.m.map(x=>chip('m',x,MF[x-1],x==rq.m,'','radio')).join('')}</div></fieldset>
<fieldset><legend>לכמה זמן?</legend><div class="cnt"><button class="ib" type="button" data-w="-1" aria-label="פחות">${ic('minus')}</button><b id="rw" role="status">${wk(rq.w)}</b><button class="ib" type="button" data-w="1" aria-label="יותר">${ic('plus')}</button></div><p class="sm" style="margin-top:8px">המינימום כאן הוא ${wk(h.min)}.</p></fieldset>
<fieldset><legend>איזה אישור עבודה יש לך?</legend><div class="chips">${h.who.map(k=>chip('who',k,W[k],who().includes(k))).join('')}${chip('who','none','עדיין אין לי',false)}</div></fieldset>
<label class="fd">הודעה למארח<textarea id="mt" name="msg" rows="5" required maxlength="1500" placeholder="מי אני, מה הניסיון שלי ולמה דווקא אצלך">${esc(S.dr['m-'+id])}</textarea></label><p class="err" id="we" role="alert"></p>`,'<button class="b o" type="button" data-x>ביטול</button><button class="b">שליחת הבקשה</button>','rq')};
const filt=()=>{sheet('סינון',fForm(S.f),'<button class="b g" type="button" data-clrs>ניקוי</button><button class="b" id="fn"></button>','ft');fnum()};
const fnum=()=>{const n=match(readF($('#sf'))).length;$('#fn').textContent=n?'הצגת '+plu(n):'אין תוצאות'};

/* ---------- אירועים ---------- */
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
if(q('#skip')){e.preventDefault();$('#app').focus()}
else if(q('[data-x]'))dlg.close();
else if(b=q('[data-save]'))save(b.dataset.save);
else if(b=q('[data-go]')){setF(JSON.parse(b.dataset.go))}
else if(q('[data-filt]'))filt();
else if(q('[data-clrs]')){S.f={...F0(),view:S.f.view,q:S.f.q};keep();filt();res()}
else if(q('[data-clr]')){setF({});$('#q').value='';res()}
else if(b=q('[data-rm]')){const[k,v]=b.dataset.rm.split(':');S.f[k]=v?S.f[k].filter(x=>x!=v):k=='v'?false:'';keep();res()}
else if(b=q('[data-q]')){const[k,v]=b.dataset.q.split(':');if(k=='fit'){if(S.f.mine.length)S.f.mine=[];else if(who().length)S.f.mine=[...who()];else return filt()}else if(k=='v')S.f.v=!S.f.v;else if(k=='f')S.f.f=S.f.f.includes(v)?S.f.f.filter(x=>x!=v):[...S.f.f,v];else S.f[k]=S.f[k]==v?'':v;keep();res()}
else if(q('[data-vm]')){S.f.view=S.f.view=='map'?'list':'map';keep();document.body.classList.toggle('vm',S.f.view=='map');vmBtn();scrollTo(0,0)}
else if(b=q('[data-th]')){cur=+b.dataset.th;show()}
else if(b=q('[data-req]')){after=b.dataset.req;S.me.ver?reqSheet(after):verSheet()}
else if(q('[data-ver]')){after='';verSheet()}
else if(q('[data-unver]')){S.me.ver=false;keep();show();toast('חזרת לתצוגת אורח')}
else if(b=q('[data-w]')){rq.w=Math.min(52,Math.max(get(rq.id).min,rq.w+ +b.dataset.w));$('#rw').textContent=wk(rq.w)}
else if(b=q('[data-ph]')){const h=isP();sheet('תמונות להמחשה',ph(h).map(s=>`<img src="${esc(s)}" alt="">`).join(''),'','ph');$$('img',dlg)[+b.dataset.ph].scrollIntoView({inline:'center',block:'nearest'})}
else if(q('[data-share]'))navigator.clipboard?.writeText(location.href).then(()=>toast('הקישור הועתק'),()=>toast('לא הצלחנו להעתיק. אפשר להעתיק משורת הכתובת'));
else if(q('[data-back]')){step--;show(1)}
else if(b=q('[data-del]')){const i=S.own.findIndex(h=>h.id==b.dataset.del),[h]=S.own.splice(i,1);keep();show();toast('המודעה נמחקה',()=>{S.own.splice(i,0,h);keep();show()})}
else if(e.target==dlg)dlg.close()});
document.addEventListener('keydown',e=>{if(dlg.open&&dlg.className=='ph'&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();const d=$('.db',dlg);d.scrollBy({left:(e.key=='ArrowLeft'?-1:1)*d.clientWidth,behavior:'smooth'})}});
for(const t of['mouseover','focusin'])document.addEventListener(t,e=>{const c=e.target.closest?.('[data-card]');if(c&&mapUi)mapUi.hi(c.dataset.card)});
document.addEventListener('input',e=>{const t=e.target;
if(t.id=='q'){S.f.q=t.value;res()}else if(t.id=='sort'){S.f.sort=t.value;res();$('#sort').focus()}
else if(t.id=='mt')S.dr['m-'+rq.id]=t.value;else if(t.id=='rt')S.dr.rt=t.value;
else if(dlg.className=='ft'&&t.form?.id=='sf')return fnum();
else if(t.name=='m'&&t.form?.id=='sf')rq.m=+t.value;
else if(t.form?.id=='of'&&t.type!='file'){if(t.type=='checkbox')S.dr[t.name]=$$(`[name=${t.name}]:checked`).map(x=>x.value);else S.dr[t.name||t.id]=t.value;pv()}
else if(/^p-/.test(t.id))S.dr[t.id]=t.value;else return;keep()});
document.addEventListener('change',async e=>{const t=e.target;if(t.id!='o-img'||!t.files[0])return;try{const b=await createImageBitmap(t.files[0]),k=Math.min(1,1000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);S.dr['o-img']=c.toDataURL('image/jpeg',.78);keep();show()}catch{toast('לא הצלחנו לפתוח את התמונה. אפשר לנסות JPG או PNG')}});
const clean=p=>{for(const k in S.dr)if(k.startsWith(p))delete S.dr[k]};
const bad=(f,m)=>{$('#we').textContent=m;f?.focus()};
document.addEventListener('submit',e=>{e.preventDefault();const id=e.target.id,d=new FormData(e.target);
if(id=='hs'){setF({c:$('#hc').value,k:$('#hk').value,m:$('#hm').value});go('search')}
if(id=='mw'){const w=d.getAll('who');if(!w.length)return toast('צריך לסמן לפחות אפשרות אחת');S.me.who=w;setF({mine:w});go('search')}
if(id=='sf'&&dlg.className=='ft'){S.f=readF(e.target);keep();dlg.close();res()}
if(id=='sf'&&dlg.className=='vr'){S.me.ver=true;keep();dlg.close();show();toast('תצוגת חשבון מאומת (הדגמה)');if(after)reqSheet(after);after=''}
else if(id=='sf'&&dlg.className=='rq'){const w=d.getAll('who').filter(x=>x!='none'),x=(d.get('msg')||'').trim();if(!d.getAll('who').length)return bad($('[name=who]',dlg),'צריך לסמן אישור עבודה, או "עדיין אין לי".');if(!x)return bad($('#mt'),'צריך לכתוב כמה מילים למארח.');
 let t=S.th.find(t=>t.h==rq.id);if(!t)t={h:rq.id,m:[]};else S.th.splice(S.th.indexOf(t),1);S.th.unshift(t);t.req={m:rq.m,w:rq.w,who:w};t.m.push(x);cur=0;delete S.dr['m-'+rq.id];rq=null;keep();dlg.close();go('messages');toast('הבקשה נשמרה (הדגמה)')}
if(id=='rf'){const x=$('#rt').value.trim();if(!x)return;S.th[Math.max(cur,0)].m.push(x);delete S.dr.rt;keep();show()}
if(id=='pf'){const w=d.getAll('who');S.me={ver:S.me.ver,...Object.fromEntries([...d].filter(x=>x[0]!='who')),who:w};clean('p-');keep();show(1);toast('הפרופיל נשמר')}
if(id=='of'){const x=$$('input,textarea',e.target).find(i=>!i.checkValidity());if(x)return bad(x,(x.closest('label')?.firstChild.textContent||'שדה').trim()+': '+(x.value?`צריך מספר בין ${x.min} ל-${x.max}.`:'חסר מידע.'));
 if(step<3){step++;show(1);return}
 if(!(S.dr['o-who']||[]).length)return bad($('[name=o-who]'),'צריך לסמן מי יכול לעבוד אצלך כחוק.');if(!(S.dr['o-m']||[]).length)return bad($('[name=o-m]'),'צריך לבחור לפחות חודש אחד.');
 const h={...draftH(),id:'my'+Date.now(),fd:S.own.length<30};S.own.unshift(h);clean('o-');step=0;keep();go('h-'+h.id);toast('המודעה נוספה (הדגמה, רק בדפדפן שלך)')}});
addEventListener('hashchange',()=>{if(dlg.open)dlg.close();if(page()!='messages')cur=-1;show(1)});
const start=d=>{let s=d&&d.f?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(s&&s.f){S={...S,...s,f:{...F0(),...s.f}};if(!S.me.who&&S.f.mine.length)S.me={...S.me,who:[...S.f.mine]};for(const k of['o-who','o-f','o-m'])if(S.dr[k]&&!Array.isArray(S.dr[k]))delete S.dr[k]}
 step=s?.step||0;show()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({...S,step}));hot?.ready?hot.ready(start):start(hot?.data);
}

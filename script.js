/* ==========================================================
   สื่อการสอนคณิตศาสตร์ ป.5 — เรื่องเศษส่วน
   script.js  |  all interactive logic
   ========================================================== */

'use strict';

// Smooth scroll polyfill for older Safari
function smoothScrollTo(top) {
  try { window.scrollTo({top: top, behavior: 'smooth'}); }
  catch(e) { window.scrollTo(0, top); }
}

// ──────────── NAV ────────────────────
function go(id, btn) {
  document.querySelectorAll('.sec').forEach(s=>s.classList.remove('on'));
  document.querySelectorAll('.tb').forEach(b=>b.classList.remove('on'));
  document.getElementById('sec-'+id).classList.add('on');
  if(btn) btn.classList.add('on');
  smoothScrollTo(48);
}
function goById(id){
  const btn=[...document.querySelectorAll('.tb')].find(b=>(b.getAttribute('onclick')||'').includes("'"+id+"'"));
  go(id,btn);
}
window.addEventListener('scroll',()=>{
  const tot=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('prog').style.width=(window.scrollY/tot*100)+'%';
});

// ──────────── BUILDER ─────────────────
const TN=['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า','สิบ','สิบเอ็ด','สิบสอง'];
const TD=['','ส่วนหนึ่ง','ส่วนสอง','ส่วนสาม','ส่วนสี่','ส่วนห้า','ส่วนหก','ส่วนเจ็ด','ส่วนแปด','ส่วนเก้า','ส่วนสิบ','ส่วนสิบเอ็ด','ส่วนสิบสอง'];
function gcd(a,b){return b===0?a:gcd(b,a%b);}

// ─── GAME SWITCHER ───
function switchGame(idx){
  [0,1,2].forEach(i=>{
    document.getElementById('game'+i).style.display=i===idx?'block':'none';
    const btn=document.getElementById('gtab'+i);
    if(i===idx){btn.style.background='#F97316';btn.style.color='#fff';btn.style.borderColor='#F97316';}
    else{btn.style.background='#fff';btn.style.color='#6B7280';btn.style.borderColor='#E5E7EB';}
  });
}

// ─── GAME 0: FRACTION BUILDER ───
function upd(){
  const n=+document.getElementById('bNs').value;
  const d=+document.getElementById('bDs').value;
  document.getElementById('bN').textContent=n;
  document.getElementById('bD').textContent=d;
  document.getElementById('bLN').textContent=n;
  document.getElementById('bLD').textContent=d;
  document.getElementById('bRead').textContent=TN[n]+(TN[n]?TD[d]:'');
  let t,cs;
  if(n<d){t='เศษส่วนแท้ (เศษ < ส่วน)';cs='background:#EFF6FF;color:#2563EB';}
  else if(n===d){t='เท่ากับ 1 พอดี (เศษ = ส่วน)';cs='background:#F0FDF4;color:#16A34A';}
  else{t='เศษเกิน (เศษ > ส่วน)';cs='background:#FFEDD5;color:#C2410C';}
  document.getElementById('bChip').textContent=t;
  document.getElementById('bChip').style.cssText='padding:5px 16px;border-radius:50px;display:inline-block;font-family:Mitr,sans-serif;font-size:13px;font-weight:600;margin-top:6px;'+cs;
  const g=gcd(n,d);
  const dec=(n/d).toFixed(3);
  let info=`<span style="color:#374151;"><b>ทศนิยม:</b> ${dec}`;
  if(g>1) info+=` &nbsp;|&nbsp; <b style="color:#0D9488;">อย่างต่ำ:</b> <span style="font-size:17px;">${n/g}⁄${d/g}</span>`;
  else info+=` &nbsp;|&nbsp; <span style="color:#6B7280;">อย่างต่ำแล้ว</span>`;
  if(n>d){const w=Math.floor(n/d),r=n%d;info+=`<br><b style="color:#7C3AED;">จำนวนคละ:</b> <span style="font-size:17px;color:#F97316;">${w}${r>0?' และ '+r+'/'+d:''}</span>`;}
  info+=`</span>`;
  document.getElementById('bInfo').innerHTML=info;
  // bars
  const wrap=document.getElementById('bBarWrap');wrap.innerHTML='';
  const whole=Math.floor(n/d),rem=n%d;
  const totalBars=n>d?whole+(rem>0?1:0):1;
  for(let b=0;b<totalBars;b++){
    const lbl=document.createElement('div');
    lbl.style.cssText='font-size:12px;color:#6B7280;margin-bottom:3px;font-family:Mitr,sans-serif;';
    if(n<=d) lbl.textContent=`${n}/${d}`;
    else if(b<whole) lbl.textContent=`เต็มรอบที่ ${b+1} (${d}/${d})`;
    else lbl.textContent=`เศษที่เหลือ (${rem}/${d})`;
    wrap.appendChild(lbl);
    const track=document.createElement('div');
    track.className='bar-track';track.style.height='44px';track.style.marginBottom='6px';
    const fillCount=b<whole?d:(b===whole&&rem>0?rem:0);
    for(let i=1;i<=d;i++){
      const s=document.createElement('div');s.className='seg';
      s.style.background=i<=fillCount?'#F97316':'#F3F4F6';
      s.style.color=i<=fillCount?'rgba(255,255,255,.9)':'#9CA3AF';
      s.style.fontSize='13px';s.textContent=i;track.appendChild(s);
    }
    wrap.appendChild(track);
  }
  const extra=document.getElementById('bExtra');
  extra.textContent=n>d?`⁷ เศษเกิน = ต้องใช้ ${whole} แถบเต็ม${rem>0?` + อีก ${rem} ส่วนจาก ${d}`:''}`:
    n===d?'เศษ = ส่วน = 1 เต็มพอดี':'เศษส่วนแท้ — แถบไม่เต็ม';
}
upd();

// ─── GAME 1: IMPROPER → MIXED CONVERTER ───
const thaiWhole=['ศูนย์','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า','สิบ'];
function updConv(){
  let n=+document.getElementById('cNs').value;
  const d=+document.getElementById('cDs').value;
  // ensure numerator >= denominator
  if(n<=d){n=d+1;document.getElementById('cNs').value=n;}
  document.getElementById('cN').textContent=n;
  document.getElementById('cD').textContent=d;
  document.getElementById('cLN').textContent=n;
  document.getElementById('cLD').textContent=d;
  const whole=Math.floor(n/d), rem=n%d;
  // Mixed display
  const mixEl=document.getElementById('cMixed');
  if(rem===0) mixEl.textContent=whole;
  else mixEl.innerHTML=`${whole}<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:42px;vertical-align:middle;margin-left:6px;"><span style="border-bottom:4px solid #F97316;padding:0 6px 4px;">${rem}</span><span style="padding:4px 6px 0;">${d}</span></span>`;
  // Steps
  const stepsEl=document.getElementById('cSteps');
  stepsEl.innerHTML='';
  const steps=[
    {h:`หารเศษ (${n}) ด้วยส่วน (${d})`,p:`${n} ÷ ${d} = <b>${whole}</b> เหลือเศษ <b>${n-(whole*d)}</b>`},
    {h:`ผลหาร = จำนวนเต็ม`,p:`จำนวนเต็มของจำนวนคละ = <b>${whole}</b>`},
    {h:rem>0?`เศษที่เหลือ (${rem}) คือเศษของจำนวนคละ`:`เศษที่เหลือ = 0 → เป็นจำนวนเต็มพอดี`,
     p:rem>0?`ส่วนยังคงเดิม = ${d} ดังนั้นเศษส่วนที่เหลือ = <b>${rem}⁄${d}</b>`:`${n} ÷ ${d} = ${whole} พอดี ไม่มีเศษ`},
    {h:`เขียนจำนวนคละ`,p:rem>0?`<b style="color:#F97316;font-size:17px;">${whole} และ ${rem}⁄${d}</b>`:`<b style="color:#F97316;font-size:17px;">${whole}</b> (จำนวนเต็ม)`}
  ];
  steps.forEach((s,i)=>{
    const div=document.createElement('div');div.className='conv-step';div.style.animationDelay=i*0.08+'s';
    div.innerHTML=`<div class="sn">${i+1}</div><div class="sc"><h5>${s.h}</h5><p>${s.p}</p></div>`;
    stepsEl.appendChild(div);
  });
  // Pizza visual
  const pEl=document.getElementById('cPizzas');pEl.innerHTML='';
  const totalPizzas=whole+(rem>0?1:0);
  for(let p=0;p<Math.min(totalPizzas,6);p++){
    const slices=d, filled=p<whole?d:rem;
    const pWrap=document.createElement('div');pWrap.style.cssText='text-align:center;';
    const svgNS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('width','90');svg.setAttribute('height','90');svg.setAttribute('viewBox','0 0 90 90');
    // bg
    const bg=document.createElementNS(svgNS,'circle');bg.setAttribute('cx','45');bg.setAttribute('cy','45');bg.setAttribute('r','40');bg.setAttribute('fill','#FEF3C7');bg.setAttribute('stroke','#D97706');bg.setAttribute('stroke-width','2');svg.appendChild(bg);
    // slices
    for(let s2=0;s2<slices;s2++){
      const a1=(s2/slices)*2*Math.PI-Math.PI/2;
      const a2=((s2+1)/slices)*2*Math.PI-Math.PI/2;
      const x1=45+40*Math.cos(a1),y1=45+40*Math.sin(a1);
      const x2=45+40*Math.cos(a2),y2=45+40*Math.sin(a2);
      if(s2<filled){
        const path=document.createElementNS(svgNS,'path');
        const large=((a2-a1)>Math.PI?1:0);
        path.setAttribute('d',`M45,45 L${x1.toFixed(1)},${y1.toFixed(1)} A40,40,0,${large},1,${x2.toFixed(1)},${y2.toFixed(1)} Z`);
        path.setAttribute('fill',p<whole?'#F97316':'#FB923C');
        path.setAttribute('opacity','.88');svg.appendChild(path);
      }
      const line=document.createElementNS(svgNS,'line');
      line.setAttribute('x1','45');line.setAttribute('y1','45');
      line.setAttribute('x2',x1.toFixed(1));line.setAttribute('y2',y1.toFixed(1));
      line.setAttribute('stroke','#D97706');line.setAttribute('stroke-width','1.2');svg.appendChild(line);
    }
    const center=document.createElementNS(svgNS,'circle');center.setAttribute('cx','45');center.setAttribute('cy','45');center.setAttribute('r','6');center.setAttribute('fill','#D97706');svg.appendChild(center);
    pWrap.appendChild(svg);
    const lbl=document.createElement('p');
    lbl.style.cssText='font-family:Mitr,sans-serif;font-size:12px;font-weight:600;margin-top:4px;';
    lbl.textContent=p<whole?`เต็ม (${d}/${d})`:`เศษ (${rem}/${d})`;
    pWrap.appendChild(lbl);
    pEl.appendChild(pWrap);
  }
  if(totalPizzas>6){const m=document.createElement('div');m.style.cssText='font-size:12px;color:#6B7280;align-self:center;';m.textContent=`+${totalPizzas-6} ถาด`;pEl.appendChild(m);}
  document.getElementById('cPizzaNote').textContent=`${n}⁄${d} = พิซซ่า ${whole} ถาดเต็ม${rem>0?` + เศษอีก ${rem} ชิ้นจาก ${d} ชิ้น`:''}`;
  // Bars
  const bEl=document.getElementById('cBars');bEl.innerHTML='';
  for(let b=0;b<Math.min(totalPizzas,5);b++){
    const fl=b<whole?d:rem;
    const rowWrap=document.createElement('div');rowWrap.style.cssText='display:flex;align-items:center;gap:8px;';
    const rowLbl=document.createElement('div');rowLbl.style.cssText='font-size:12px;color:#2563EB;font-family:Mitr,sans-serif;font-weight:600;min-width:90px;';
    rowLbl.textContent=b<whole?`รอบ ${b+1} (เต็ม)`:`เศษ (${rem}/${d})`;
    const track=document.createElement('div');track.className='bar-track';track.style.cssText='flex:1;height:34px;';
    for(let i=1;i<=d;i++){
      const s=document.createElement('div');s.className='seg';s.style.fontSize='11px';
      s.style.background=i<=fl?(b<whole?'#2563EB':'#F97316'):'#F3F4F6';
      s.style.color=i<=fl?'rgba(255,255,255,.9)':'#9CA3AF';s.textContent=i;track.appendChild(s);
    }
    rowWrap.appendChild(rowLbl);rowWrap.appendChild(track);bEl.appendChild(rowWrap);
  }
  // quiz
  const qF=`${n}⁄${d}`;
  document.getElementById('qFrac').textContent=qF;
  document.getElementById('cFeedback').style.display='none';
  document.getElementById('cAns').value='';
  document.getElementById('cAns').style.borderColor='#E5E7EB';
  document.getElementById('cAns').disabled=false;
}
function checkConv(){
  const n=+document.getElementById('cNs').value;
  const d=+document.getElementById('cDs').value;
  const whole=Math.floor(n/d),rem=n%d;
  const inp=document.getElementById('cAns');
  const fb=document.getElementById('cFeedback');
  const val=inp.value.trim().replace(/\s+/g,' ');
  // accept: "2 1/3", "2 and 1/3", "2 1⁄3" etc
  let ok=false;
  if(rem===0){ok=(val===String(whole)||val===whole+' 0/'+d);}
  else{
    const patterns=[`${whole} ${rem}/${d}`,`${whole}${rem}/${d}`,`${whole} and ${rem}/${d}`];
    ok=patterns.some(p=>val===p)||val===`${whole} ${rem}⁄${d}`;
  }
  fb.style.display='block';
  if(ok){
    inp.style.borderColor='#16A34A';
    fb.style.cssText='display:block;background:#F0FDF4;color:#15803D;border:1px solid #86EFAC;border-radius:9px;padding:10px 14px;font-size:14px;';
    fb.textContent=`✅ ถูกต้อง! ${n}⁄${d} = ${whole}${rem>0?' และ '+rem+'/'+d:''}`;
  } else {
    inp.style.borderColor='#DC2626';
    fb.style.cssText='display:block;background:#FEF2F2;color:#DC2626;border:1px solid #FECACA;border-radius:9px;padding:10px 14px;font-size:14px;';
    fb.textContent=`❌ ลองใหม่ หรือกด "ดูเฉลย" เพื่อดูคำตอบ — เฉลย: ${whole}${rem>0?' และ '+rem+'/'+d:''}`;
  }
}
updConv();

// ─── GAME 2: REAL LIFE SCENES ───
const scenes=[
  {
    icon:'🍕',title:'แบ่งพิซซ่า',color:'#F97316',bg:'#FFF7ED',border:'#FED7AA',
    story:'ครอบครัวสั่งพิซซ่ามา 3 ถาด ถาดละ 8 ชิ้น กินไปทั้งหมด 19 ชิ้น คิดเป็นกี่ถาด?',
    frac:'19/8',whole:2,rem:1,den:8,unit:'ถาด',
    visual:'pizza',totalSlices:8,filledSlices:19,
    calc:[
      {label:'จำนวนชิ้นทั้งหมด',val:'19 ชิ้น'},
      {label:'ชิ้นต่อถาด',val:'8 ชิ้น'},
      {label:'เศษส่วน',val:'¹⁹⁄₈'},
      {label:'คิดเป็น',val:'2 ถาดเต็ม + อีก 1 ชิ้น = 2⅛ ถาด'},
    ],
    question:'ถ้ากินอีก 5 ชิ้น จะครบกี่ถาดพอดี?',
    answer:'อีก 5 ชิ้น → รวม 24 ชิ้น = 3 ถาดพอดี (3/8 × 8 = 3)'
  },
  {
    icon:'💧',title:'ถังน้ำ',color:'#2563EB',bg:'#EFF6FF',border:'#BFDBFE',
    story:'ถังน้ำจุ 12 ลิตร มีน้ำอยู่ ⅔ ถัง แล้วเติมน้ำเพิ่มอีก ¼ ถัง ตอนนี้มีน้ำกี่ลิตร?',
    frac:'11/12',whole:0,rem:11,den:12,unit:'ถัง',
    visual:'tank',totalPct:92,
    calc:[
      {label:'น้ำเริ่มต้น',val:'⅔ = ⅔×12 = 8 ลิตร'},
      {label:'เติมเพิ่ม',val:'¼ = ¼×12 = 3 ลิตร'},
      {label:'รวม',val:'⅔ + ¼ = ⁸⁄₁₂ + ³⁄₁₂ = ¹¹⁄₁₂'},
      {label:'เป็นลิตร',val:'¹¹⁄₁₂ × 12 = 11 ลิตร'},
    ],
    question:'ถังใกล้เต็มแล้ว ต้องเติมอีกกี่ลิตรจึงจะเต็ม?',
    answer:'ถังจุ 12 ลิตร มีแล้ว 11 ลิตร → เติมอีก 1 ลิตร = ¹⁄₁₂ ถัง'
  },
  {
    icon:'🏃',title:'วิ่งมาราธอน',color:'#16A34A',bg:'#F0FDF4',border:'#BBF7D0',
    story:'มาราธอนระยะทาง 42 กิโลเมตร วิ่งไปแล้ว ¾ ของระยะทาง เหลืออีกกี่กิโลเมตร?',
    frac:'3/4',whole:0,rem:3,den:4,unit:'กม.',
    visual:'track',pct:75,
    calc:[
      {label:'ระยะทางทั้งหมด',val:'42 กม.'},
      {label:'วิ่งไปแล้ว',val:'¾ × 42 = 31.5 กม.'},
      {label:'เหลืออีก',val:'42 − 31.5 = 10.5 กม.'},
      {label:'= เศษส่วน',val:'¼ × 42 = 10.5 กม.'},
    ],
    question:'ถ้าวิ่งด้วยความเร็ว 6 กม./ชม. ต้องใช้เวลาอีกนานเท่าไร?',
    answer:'เหลือ 10.5 กม. ÷ 6 กม./ชม. = 1.75 ชม. = 1 ชม. 45 นาที'
  },
  {
    icon:'🎂',title:'ตัดเค้กวันเกิด',color:'#DB2777',bg:'#FDF2F8',border:'#FBCFE8',
    story:'เค้ก 2 ก้อน แบ่งให้เพื่อน 6 คน แต่ละคนได้เท่ากัน แต่ละคนได้กี่ก้อน?',
    frac:'2/6',whole:0,rem:1,den:3,unit:'ก้อน/คน',
    visual:'cake',slices:6,
    calc:[
      {label:'เค้ก',val:'2 ก้อน'},
      {label:'แบ่งให้',val:'6 คน'},
      {label:'เศษส่วน',val:'²⁄₆ = ⅓ ก้อน/คน'},
      {label:'คิดเป็นชิ้น',val:'ถ้าตัด 6 ชิ้น/ก้อน → ได้ 2 ชิ้น/คน'},
    ],
    question:'ถ้ามีเพื่อนมาเพิ่ม 3 คน ต้องเตรียมเค้กเพิ่มกี่ก้อน?',
    answer:'รวม 9 คน → ต้องการ 9 × ⅓ = 3 ก้อน → เพิ่มอีก 1 ก้อน'
  },
  {
    icon:'⏰',title:'การใช้เวลา',color:'#7C3AED',bg:'#F5F3FF',border:'#DDD6FE',
    story:'วันหยุดเสาร์มี 24 ชั่วโมง นอนหลับ ⅓ วัน เรียนหนังสือ ¼ วัน ที่เหลือเล่น',
    frac:'5/12',whole:0,rem:5,den:12,unit:'วัน',
    visual:'clock',
    calc:[
      {label:'นอน',val:'⅓ × 24 = 8 ชม.'},
      {label:'เรียน',val:'¼ × 24 = 6 ชม.'},
      {label:'รวม',val:'⅓ + ¼ = ⁴⁄₁₂ + ³⁄₁₂ = ⁷⁄₁₂'},
      {label:'เหลือเล่น',val:'1 − ⁷⁄₁₂ = ⁵⁄₁₂ = 10 ชม.'},
    ],
    question:'ถ้าใช้เวลาช่วยงานบ้าน ⅙ วัน เหลือเวลาเล่นเท่าไร?',
    answer:'ตอนแรกเล่น ⁵⁄₁₂ → ⁵⁄₁₂ − ⅙ = ⁵⁄₁₂ − ²⁄₁₂ = ³⁄₁₂ = ¼ วัน = 6 ชม.'
  },
  {
    icon:'💰',title:'ซื้อของ',color:'#CA8A04',bg:'#FEFCE8',border:'#FEF08A',
    story:'มีเงิน 120 บาท ซื้อขนม ⅓ ใช้ค่ารถ ¼ แบ่งให้น้อง ⅛ เหลือเท่าไร?',
    frac:'7/24',whole:0,rem:7,den:24,unit:'ของทั้งหมด',
    visual:'money',total:120,
    calc:[
      {label:'ซื้อขนม',val:'⅓ × 120 = 40 บาท'},
      {label:'ค่ารถ',val:'¼ × 120 = 30 บาท'},
      {label:'ให้น้อง',val:'⅛ × 120 = 15 บาท'},
      {label:'ใช้ไป',val:'⅓+¼+⅛ = ⁸⁄₂₄+⁶⁄₂₄+³⁄₂₄ = ¹⁷⁄₂₄'},
      {label:'เหลือ',val:'⁷⁄₂₄ × 120 = 35 บาท'},
    ],
    question:'ถ้าอยากซื้อของชิ้นหนึ่งราคา 50 บาท เงินพอไหม?',
    answer:'เหลือเงิน 35 บาท < 50 บาท → ไม่พอ ต้องการอีก 15 บาท'
  }
];
let activeScene=-1;
function showScene(idx){
  activeScene=idx;
  document.querySelectorAll('.sc-btn').forEach((b,i)=>{
    if(i===idx)b.classList.add('active');else b.classList.remove('active');
  });
  const sc=scenes[idx];
  const el=document.getElementById('sceneDisplay');
  el.style.display='block';
  // Build visual SVG based on type
  let visualHTML='';
  if(sc.visual==='pizza'){
    const pizzasNeeded=Math.ceil(sc.totalSlices/sc.den);
    let svgs='';
    for(let p=0;p<Math.min(pizzasNeeded,4);p++){
      const filled=Math.min(sc.totalSlices-p*sc.den,sc.den);
      if(filled<=0)break;
      svgs+=buildPizzaSVG(sc.den,filled,sc.color,p<Math.floor(sc.totalSlices/sc.den));
    }
    visualHTML=`<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px;">${svgs}</div><p style="font-size:13px;color:#6B7280;">สีเข้ม = กินไปแล้ว</p>`;
  } else if(sc.visual==='tank'){
    const pct=sc.totalPct;
    visualHTML=`
    <div style="display:flex;gap:24px;align-items:flex-end;flex-wrap:wrap;">
      <div style="text-align:center;">
        <div style="width:80px;height:160px;border:3px solid ${sc.color};border-radius:6px 6px 4px 4px;position:relative;overflow:hidden;background:#F0F9FF;">
          <div style="position:absolute;bottom:0;left:0;right:0;height:${pct}%;background:${sc.color};opacity:.7;transition:height .6s;"></div>
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Mitr',sans-serif;font-weight:700;font-size:18px;color:${sc.color};">${pct}%</div>
        </div>
        <p style="font-family:'Mitr',sans-serif;font-size:12px;margin-top:6px;font-weight:600;color:${sc.color};">¹¹⁄₁₂ เต็ม</p>
      </div>
      <div style="flex:1;min-width:160px;">
        <div style="margin-bottom:8px;"><div style="font-size:13px;color:#6B7280;margin-bottom:4px;">น้ำเริ่มต้น (⅔)</div><div class="bar-track" style="height:32px;"><div class="seg" style="background:${sc.color};flex:8;opacity:.9;font-size:12px;">8 ลิตร</div><div class="seg e" style="flex:4;font-size:12px;"></div></div></div>
        <div style="margin-bottom:8px;"><div style="font-size:13px;color:#6B7280;margin-bottom:4px;">+ เติมเพิ่ม (¼)</div><div class="bar-track" style="height:32px;"><div class="seg" style="background:#93C5FD;flex:3;font-size:12px;">3 ลิตร</div><div class="seg e" style="flex:9;font-size:12px;"></div></div></div>
        <div><div style="font-size:13px;color:#6B7280;margin-bottom:4px;">รวม (¹¹⁄₁₂)</div><div class="bar-track" style="height:32px;"><div class="seg" style="background:${sc.color};flex:11;font-size:12px;">11 ลิตร</div><div class="seg e" style="flex:1;font-size:12px;"></div></div></div>
      </div>
    </div>`;
  } else if(sc.visual==='track'){
    visualHTML=`
    <div style="position:relative;margin:10px 0 20px;">
      <div style="height:28px;background:#E5E7EB;border-radius:14px;overflow:hidden;position:relative;">
        <div style="width:${sc.pct}%;height:100%;background:linear-gradient(90deg,${sc.color},#4ADE80);border-radius:14px;display:flex;align-items:center;padding-left:12px;font-family:'Mitr',sans-serif;font-size:13px;font-weight:700;color:#fff;transition:width .8s;">วิ่งแล้ว ${sc.pct}% (31.5 กม.)</div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:#6B7280;margin-top:6px;"><span>🚦 เริ่ม</span><span style="color:${sc.color};font-weight:700;">¾ ทาง</span><span>🏁 เส้นชัย 42 กม.</span></div>
      <div style="position:absolute;top:-8px;left:${sc.pct}%;transform:translateX(-50%);">
        <div style="font-size:24px;">🏃</div>
      </div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <div style="flex:1;min-width:100px;background:${sc.bg};border:1.5px solid ${sc.border};border-radius:10px;padding:10px;text-align:center;"><div style="font-size:12px;color:#6B7280;">วิ่งแล้ว</div><div style="font-family:'Mitr',sans-serif;font-size:20px;font-weight:700;color:${sc.color};">31.5 กม.</div></div>
      <div style="flex:1;min-width:100px;background:#FEF2F2;border:1.5px solid #FECACA;border-radius:10px;padding:10px;text-align:center;"><div style="font-size:12px;color:#6B7280;">เหลืออีก</div><div style="font-family:'Mitr',sans-serif;font-size:20px;font-weight:700;color:#DC2626;">10.5 กม.</div></div>
    </div>`;
  } else if(sc.visual==='clock'){
    visualHTML=`
    <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="64" fill="#F5F3FF" stroke="${sc.color}" stroke-width="3"/>
        <!-- sleep 8h = 120deg -->
        <path d="M70,70 L70,6 A64,64,0,0,1,125.4,102 Z" fill="#A78BFA" opacity=".8"/>
        <!-- study 6h = 90deg -->
        <path d="M70,70 L125.4,102 A64,64,0,0,1,70,134 Z" fill="#818CF8" opacity=".8"/>
        <!-- play 10h = 150deg -->
        <path d="M70,70 L70,134 A64,64,0,0,1,14.6,102 Z" fill="#34D399" opacity=".8"/>
        <!-- remaining -->
        <path d="M70,70 L14.6,102 A64,64,0,0,1,70,6 Z" fill="#E5E7EB" opacity=".8"/>
        <circle cx="70" cy="70" r="20" fill="#fff"/>
        <text x="70" y="74" text-anchor="middle" font-family="Mitr" font-size="12" font-weight="700" fill="${sc.color}">24 ชม.</text>
      </svg>
      <div style="flex:1;display:grid;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#A78BFA;flex-shrink:0;"></div><span style="font-size:14px;"><b>นอนหลับ</b> ⅓ = 8 ชม.</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#818CF8;flex-shrink:0;"></div><span style="font-size:14px;"><b>เรียนหนังสือ</b> ¼ = 6 ชม.</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#34D399;flex-shrink:0;"></div><span style="font-size:14px;"><b>เล่น</b> ⁵⁄₁₂ = 10 ชม.</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#E5E7EB;flex-shrink:0;"></div><span style="font-size:14px;color:#6B7280;">อื่น ๆ</span></div>
      </div>
    </div>`;
  } else if(sc.visual==='money'){
    const parts=[{l:'ขนม ⅓',v:40,c:'#F97316'},{l:'ค่ารถ ¼',v:30,c:'#2563EB'},{l:'ให้น้อง ⅛',v:15,c:'#DB2777'},{l:'เหลือ ⁷⁄₂₄',v:35,c:'#16A34A'}];
    let bars='';
    parts.forEach(p=>{
      bars+=`<div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:4px;"><span style="color:${p.c};">${p.l}</span><span>${p.v} บาท</span></div>
        <div style="height:26px;border-radius:8px;overflow:hidden;background:#F3F4F6;">
          <div style="width:${Math.round(p.v/120*100)}%;height:100%;background:${p.c};opacity:.85;display:flex;align-items:center;padding-left:8px;font-family:'Mitr',sans-serif;font-size:11px;font-weight:700;color:#fff;">${p.v}฿</div>
        </div>
      </div>`;
    });
    visualHTML=`<div style="background:#fff;border-radius:12px;padding:16px;">${bars}<div style="border-top:2px solid #E5E7EB;padding-top:10px;margin-top:6px;font-family:'Mitr',sans-serif;font-size:15px;font-weight:700;">💵 รวม: 120 บาท</div></div>`;
  } else if(sc.visual==='cake'){
    let svgParts='';
    for(let i=0;i<6;i++){
      const a1=(i/6)*2*Math.PI-Math.PI/2;
      const a2=((i+1)/6)*2*Math.PI-Math.PI/2;
      const x1=70+60*Math.cos(a1),y1=70+60*Math.sin(a1);
      const x2=70+60*Math.cos(a2),y2=70+60*Math.sin(a2);
      const colors=['#F97316','#FB923C','#FDBA74','#FED7AA','#FFEDD5','#FFF7ED'];
      svgParts+=`<path d="M70,70 L${x1.toFixed(1)},${y1.toFixed(1)} A60,60,0,0,1,${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${colors[i]}" stroke="#fff" stroke-width="2"/>
      <line x1="70" y1="70" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#D97706" stroke-width="1.5"/>`;
    }
    visualHTML=`<div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;"><svg width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r="65" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>${svgParts}<circle cx="70" cy="70" r="8" fill="#D97706"/></svg><div><p style="font-size:14px;color:#374151;line-height:1.8;">เค้ก 2 ก้อน ÷ 6 คน<br>= ²⁄₆ = <b style="color:${sc.color};">⅓ ก้อน</b>/คน<br>ถ้าตัดก้อนละ 6 ชิ้น<br>แต่ละคนได้ <b style="color:${sc.color};">2 ชิ้น</b></p></div></div>`;
  }
  el.innerHTML=`
  <div class="scene-card">
    <div class="scene-header" style="background:${sc.bg};border-bottom:2px solid ${sc.border};">
      <div class="scene-icon">${sc.icon}</div>
      <div>
        <div class="scene-title" style="color:${sc.color};">${sc.title}</div>
        <div class="scene-story">${sc.story}</div>
      </div>
    </div>
    <div class="scene-visual">
      <h4>📊 ภาพประกอบ</h4>
      ${visualHTML}
    </div>
    <div class="scene-calc">
      <h4>🧮 การคำนวณ</h4>
      ${sc.calc.map(c=>`<div class="scene-calc-row"><div class="label">${c.label}</div><div class="val">${c.val}</div></div>`).join('')}
    </div>
    <div class="scene-q">
      <h4>💭 โจทย์คิดต่อ</h4>
      <p style="font-weight:600;margin-bottom:8px;">${sc.question}</p>
      <details style="cursor:pointer;"><summary style="color:#16A34A;font-weight:600;font-size:14px;">ดูเฉลย</summary><p style="margin-top:8px;padding:10px;background:#fff;border-radius:8px;border:1px solid #BBF7D0;">${sc.answer}</p></details>
    </div>
  </div>`;
}

function buildPizzaSVG(slices,filled,color,isFull){
  let paths='';
  for(let i=0;i<slices;i++){
    const a1=(i/slices)*2*Math.PI-Math.PI/2;
    const a2=((i+1)/slices)*2*Math.PI-Math.PI/2;
    const cx=45,cy=45,r=40;
    const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
    const x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
    const large=(a2-a1)>Math.PI?1:0;
    if(i<filled) paths+=`<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r},0,${large},1,${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${isFull?color:'#FB923C'}" opacity=".88"/>`;
    paths+=`<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#D97706" stroke-width="1.2"/>`;
  }
  return `<div style="text-align:center;"><svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="40" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>${paths}<circle cx="45" cy="45" r="7" fill="#D97706"/></svg><p style="font-family:'Mitr',sans-serif;font-size:11px;font-weight:600;margin-top:4px;color:${color};">${filled}/${slices}</p></div>`;
}

// ──────────── REAL LIFE: ADD/SUB ─────────────
var addScenes = [
  {
    id: 'as0', icon: '🍕', color: '#F97316', bg: '#FFF7ED', border: '#FED7AA',
    title: 'แบ่งพิซซ่าร่วมกัน',
    story: 'น้องกิน ¼ ถาด พี่กิน ⅓ ถาด รวมกินทั้งหมดกี่ถาด?',
    op: '+', a: '1/4', b: '1/3',
    lcm: 12, an: 3, ad: 12, bn: 4, bd: 12,
    resN: 7, resD: 12,
    resText: '⁷⁄₁₂ ถาด',
    visual: 'pizza',
    steps: [
      'หา ค.ร.น. ของ 4 และ 3 = <b>12</b>',
      '¼ = ³⁄₁₂ &nbsp;|&nbsp; ⅓ = ⁴⁄₁₂',
      '³⁄₁₂ + ⁴⁄₁₂ = <b style="color:#F97316">⁷⁄₁₂</b>'
    ],
    question: 'รวมกินทั้งหมด = ?',
    choices: ['⁵⁄₁₂', '⁷⁄₁₂', '⁷⁄₇', '2/7'],
    correct: 1,
    explain: '¼ + ⅓ = ³⁄₁₂ + ⁴⁄₁₂ = ⁷⁄₁₂ ถาด'
  },
  {
    id: 'as1', icon: '💧', color: '#0D9488', bg: '#F0FDFA', border: '#99F6E4',
    title: 'เติมน้ำในถัง',
    story: 'ถังมีน้ำ ¾ เต็ม ใช้ไป ⅛ เหลือน้ำกี่ส่วน?',
    op: '-', a: '3/4', b: '1/8',
    lcm: 8, an: 6, ad: 8, bn: 1, bd: 8,
    resN: 5, resD: 8,
    resText: '⅝ ของถัง',
    visual: 'tank',
    steps: [
      'หา ค.ร.น. ของ 4 และ 8 = <b>8</b>',
      '¾ = ⁶⁄₈ &nbsp;|&nbsp; ⅛ = ⅛',
      '⁶⁄₈ − ⅛ = <b style="color:#0D9488">⅝</b>'
    ],
    question: 'เหลือน้ำกี่ส่วน?',
    choices: ['½', '⅝', '⁶⁄₈', '¾'],
    correct: 1,
    explain: '¾ − ⅛ = ⁶⁄₈ − ⅛ = ⅝ ของถัง'
  },
  {
    id: 'as2', icon: '🎂', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE',
    title: 'แบ่งเค้กวันเกิด',
    story: 'แม่ทำเค้ก 2 ก้อน ผู้ใหญ่กิน ⅔ ก้อน เด็กกิน ½ ก้อน รวมกินกี่ก้อน?',
    op: '+', a: '2/3', b: '1/2',
    lcm: 6, an: 4, ad: 6, bn: 3, bd: 6,
    resN: 7, resD: 6,
    resText: '⁷⁄₆ = 1⅙ ก้อน',
    visual: 'bar',
    steps: [
      'หา ค.ร.น. ของ 3 และ 2 = <b>6</b>',
      '⅔ = ⁴⁄₆ &nbsp;|&nbsp; ½ = ³⁄₆',
      '⁴⁄₆ + ³⁄₆ = <b style="color:#7C3AED">⁷⁄₆ = 1⅙</b>'
    ],
    question: 'รวมกินทั้งหมด = ?',
    choices: ['⅚', '1⅙', '1½', '⁷⁄₅'],
    correct: 1,
    explain: '⅔ + ½ = ⁴⁄₆ + ³⁄₆ = ⁷⁄₆ = 1⅙ ก้อน (เกิน 1 ก้อน!)'
  },
  {
    id: 'as3', icon: '📏', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE',
    title: 'ตัดเชือก',
    story: 'เชือกยาว ⅚ เมตร ตัดออก ¼ เมตร เหลือกี่เมตร?',
    op: '-', a: '5/6', b: '1/4',
    lcm: 12, an: 10, ad: 12, bn: 3, bd: 12,
    resN: 7, resD: 12,
    resText: '⁷⁄₁₂ เมตร',
    visual: 'rope',
    steps: [
      'หา ค.ร.น. ของ 6 และ 4 = <b>12</b>',
      '⅚ = ¹⁰⁄₁₂ &nbsp;|&nbsp; ¼ = ³⁄₁₂',
      '¹⁰⁄₁₂ − ³⁄₁₂ = <b style="color:#2563EB">⁷⁄₁₂</b>'
    ],
    question: 'เหลือเชือกกี่เมตร?',
    choices: ['⁴⁄₂', '⁷⁄₁₂', '⁷⁄₁₀', '½'],
    correct: 1,
    explain: '⅚ − ¼ = ¹⁰⁄₁₂ − ³⁄₁₂ = ⁷⁄₁₂ เมตร'
  },
  {
    id: 'as4', icon: '⏰', color: '#CA8A04', bg: '#FEFCE8', border: '#FEF08A',
    title: 'เวลาออกกำลังกาย',
    story: 'วิ่ง ½ ชั่วโมง ยืดเหยียด ¼ ชั่วโมง รวมออกกำลังกายนานแค่ไหน?',
    op: '+', a: '1/2', b: '1/4',
    lcm: 4, an: 2, ad: 4, bn: 1, bd: 4,
    resN: 3, resD: 4,
    resText: '¾ ชั่วโมง = 45 นาที',
    visual: 'clock',
    steps: [
      'หา ค.ร.น. ของ 2 และ 4 = <b>4</b>',
      '½ = ²⁄₄ &nbsp;|&nbsp; ¼ = ¼',
      '²⁄₄ + ¼ = <b style="color:#CA8A04">¾</b>'
    ],
    question: 'รวมออกกำลังกายนานเท่าไร?',
    choices: ['¼ ชม.', '½ ชม.', '¾ ชม.', '1 ชม.'],
    correct: 2,
    explain: '½ + ¼ = ²⁄₄ + ¼ = ¾ ชั่วโมง = 45 นาที'
  }
];

var mulScenes = [
  {
    id: 'ms0', icon: '🍰', color: '#EC4899', bg: '#FDF2F8', border: '#FBCFE8',
    title: 'ส่วนลดของเค้ก',
    story: 'เค้กราคา 240 บาท ลดราคา ⅓ คิดเป็นส่วนลดกี่บาท?',
    op: '×', a: '1/3', b: '240',
    isWholeNum: true,
    resN: 80, resD: 1,
    resText: '80 บาท',
    visual: 'money',
    total: 240, filled: 80,
    steps: [
      '⅓ × 240 = <b>240 ÷ 3</b>',
      '= <b style="color:#EC4899">80 บาท</b>',
      'จ่ายจริง: 240 − 80 = <b>160 บาท</b>'
    ],
    question: 'ส่วนลดเท่ากับกี่บาท?',
    choices: ['60 บาท', '80 บาท', '90 บาท', '120 บาท'],
    correct: 1,
    explain: '⅓ × 240 = 80 บาท ราคาหลังลด = 160 บาท'
  },
  {
    id: 'ms1', icon: '🍫', color: '#92400E', bg: '#FFF7ED', border: '#FED7AA',
    title: 'แบ่งช็อคโกแลต',
    story: 'ช็อคโกแลต ½ แท่ง แบ่งให้เพื่อน 3 คน เท่า ๆ กัน แต่ละคนได้กี่ส่วน?',
    op: '÷', a: '1/2', b: '3',
    isWholeNum: true,
    isDivide: true,
    resN: 1, resD: 6,
    resText: '⅙ แท่ง/คน',
    visual: 'choco',
    steps: [
      '½ ÷ 3 = ½ × ⅓ (กลับตัวหาร)',
      '= (1×1) / (2×3)',
      '= <b style="color:#92400E">⅙</b> แท่ง/คน'
    ],
    question: 'แต่ละคนได้กี่ส่วนของแท่ง?',
    choices: ['⅓', '¼', '⅙', '⅛'],
    correct: 2,
    explain: '½ ÷ 3 = ½ × ⅓ = ⅙ แท่งต่อคน'
  },
  {
    id: 'ms2', icon: '🏃', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0',
    title: 'ความเร็ววิ่ง',
    story: 'วิ่งได้ ¾ ของระยะทาง 20 กม. ในเวลา ½ ชั่วโมง วิ่งไปได้กี่กม.?',
    op: '×', a: '3/4', b: '20',
    isWholeNum: true,
    resN: 15, resD: 1,
    resText: '15 กิโลเมตร',
    visual: 'track',
    total: 20, filled: 15,
    steps: [
      '¾ × 20 = <b>20 ÷ 4 × 3</b>',
      '= 5 × 3',
      '= <b style="color:#16A34A">15 กม.</b>'
    ],
    question: 'วิ่งได้กี่กิโลเมตร?',
    choices: ['10 กม.', '12 กม.', '15 กม.', '18 กม.'],
    correct: 2,
    explain: '¾ × 20 = 15 กิโลเมตร ยังเหลืออีก 5 กม.'
  },
  {
    id: 'ms3', icon: '🎁', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE',
    title: 'แบ่งริบบิ้น',
    story: 'ริบบิ้นยาว ⅔ เมตร ต้องการตัดแบ่งเป็นชิ้น ⅙ เมตร ได้กี่ชิ้น?',
    op: '÷', a: '2/3', b: '1/6',
    isDivide: true,
    resN: 4, resD: 1,
    resText: '4 ชิ้น',
    visual: 'ribbon',
    steps: [
      '⅔ ÷ ⅙ = ⅔ × ⁶⁄₁ (กลับตัวหาร)',
      '= (2×6) / (3×1) = ¹²⁄₃',
      '= <b style="color:#7C3AED">4 ชิ้น</b>'
    ],
    question: 'ได้กี่ชิ้น?',
    choices: ['3 ชิ้น', '4 ชิ้น', '6 ชิ้น', '8 ชิ้น'],
    correct: 1,
    explain: '⅔ ÷ ⅙ = ⅔ × 6 = 12/3 = 4 ชิ้น'
  },
  {
    id: 'ms4', icon: '🧁', color: '#F97316', bg: '#FFF7ED', border: '#FED7AA',
    title: 'ส่วนผสมขนม',
    story: 'สูตรใช้แป้ง ¾ ถ้วย ทำ ½ สูตร ต้องใช้แป้งเท่าไร?',
    op: '×', a: '3/4', b: '1/2',
    resN: 3, resD: 8,
    resText: '⅜ ถ้วย',
    visual: 'cup',
    steps: [
      '¾ × ½ = (3×1) / (4×2)',
      '= ³⁄₈',
      '= <b style="color:#F97316">⅜ ถ้วย</b>'
    ],
    question: 'ต้องใช้แป้งกี่ถ้วย?',
    choices: ['¼ ถ้วย', '⅜ ถ้วย', '½ ถ้วย', '⅝ ถ้วย'],
    correct: 1,
    explain: '¾ × ½ = 3/8 = ⅜ ถ้วย'
  }
];

// ── ACTIVE SCENE STATE ──
var addActiveScene = -1;
var mulActiveScene = -1;
var addAnswered = {};
var mulAnswered = {};

function buildLifeSection(scenes, wrapId, modeKey) {
  var wrap = document.getElementById(wrapId);
  if (!wrap) return;

  var html = '<div style="margin-top:24px;">';
  html += '<div style="background:linear-gradient(135deg,#1C1917,#292524);border-radius:18px;padding:22px 24px;margin-bottom:20px;">';
  html += '<h3 style="font-family:Mitr,sans-serif;font-size:20px;font-weight:700;color:#fff;margin-bottom:6px;">🌍 ตัวอย่างชีวิตจริง</h3>';
  html += '<p style="color:rgba(255,255,255,.65);font-size:14px;">คลิกเพื่อเรียนรู้จากสถานการณ์จริง — ดูภาพ วิธีคิด และทดสอบตัวเอง</p></div>';

  // Scene selector buttons
  html += '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;" id="' + modeKey + 'Btns">';
  scenes.forEach(function(sc, i) {
    html += '<button onclick="toggleLifeScene(\'' + modeKey + '\',' + i + ')" id="' + modeKey + 'btn' + i + '" style="';
    html += 'padding:11px 16px;border-radius:14px;border:2px solid #E5E7EB;background:#fff;';
    html += 'font-family:Mitr,sans-serif;font-size:14px;font-weight:600;cursor:pointer;';
    html += 'color:#374151;transition:all .2s;display:flex;align-items:center;gap:6px;">';
    html += '<span style="font-size:18px;">' + sc.icon + '</span>' + sc.title;
    html += '</button>';
  });
  html += '</div>';

  // Scene panels (all hidden initially)
  scenes.forEach(function(sc, i) {
    html += '<div id="' + modeKey + 'panel' + i + '" style="display:none;" class="life-panel">';
    html += buildLifePanel(sc, modeKey, i);
    html += '</div>';
  });

  html += '</div>';
  wrap.innerHTML = html;
}

function buildLifePanel(sc, modeKey, idx) {
  var answered = modeKey === 'add' ? addAnswered : mulAnswered;
  var html = '<div style="background:#fff;border-radius:20px;border:2px solid ' + sc.border + ';overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.08);">';

  // Header
  html += '<div style="background:' + sc.bg + ';padding:22px 24px;border-bottom:2px solid ' + sc.border + ';display:flex;align-items:flex-start;gap:16px;">';
  html += '<div style="font-size:52px;line-height:1;flex-shrink:0;">' + sc.icon + '</div>';
  html += '<div><div style="font-family:Mitr,sans-serif;font-size:20px;font-weight:700;color:' + sc.color + ';">' + sc.title + '</div>';
  html += '<div style="font-size:15px;color:#374151;line-height:1.8;margin-top:6px;">' + sc.story + '</div></div></div>';

  // Visual + Steps side by side
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0;">';

  // Visual panel
  html += '<div style="padding:22px 20px;border-right:1px solid #E5E7EB;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:13px;font-weight:700;color:#6B7280;margin-bottom:12px;text-transform:uppercase;letter-spacing:.5px;">ภาพประกอบ</div>';
  html += buildLifeVisual(sc);
  html += '</div>';

  // Steps panel
  html += '<div style="padding:22px 20px;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:13px;font-weight:700;color:#6B7280;margin-bottom:12px;text-transform:uppercase;letter-spacing:.5px;">ขั้นตอนคิด</div>';

  var opDisplay = sc.op === '+' ? '<span style="color:#16A34A;font-size:22px;">➕</span>' :
                  sc.op === '-' ? '<span style="color:#DC2626;font-size:22px;">➖</span>' :
                  sc.op === '×' ? '<span style="color:#F97316;font-size:22px;">✖️</span>' :
                                  '<span style="color:#7C3AED;font-size:22px;">➗</span>';
  var aFrac = sc.a.indexOf('/') >= 0 ? formatFrac(sc.a) : sc.a;
  var bVal = sc.b;
  if (typeof bVal === 'string' && bVal.indexOf('/') >= 0) bVal = formatFrac(bVal);

  html += '<div style="background:linear-gradient(135deg,' + sc.bg + ',#fff);border:1.5px solid ' + sc.border + ';border-radius:14px;padding:16px;margin-bottom:14px;text-align:center;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:28px;font-weight:700;color:' + sc.color + ';display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">';
  html += '<span>' + aFrac + '</span>' + opDisplay + '<span>' + bVal + '</span>';
  html += '<span style="color:#6B7280;font-size:20px;">=</span>';
  html += '<span>' + formatFrac(sc.resN + '/' + sc.resD) + '</span></div>';
  html += '</div>';

  sc.steps.forEach(function(s, si) {
    html += '<div style="display:flex;gap:10px;margin-bottom:10px;align-items:flex-start;">';
    html += '<div style="width:26px;height:26px;border-radius:50%;background:' + sc.color + ';color:#fff;display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-weight:700;font-size:13px;flex-shrink:0;">' + (si+1) + '</div>';
    html += '<div style="font-size:14px;color:#374151;padding-top:3px;line-height:1.7;">' + s + '</div></div>';
  });

  html += '<div style="background:' + sc.color + ';color:#fff;border-radius:12px;padding:12px 16px;text-align:center;font-family:Mitr,sans-serif;font-size:17px;font-weight:700;margin-top:8px;">';
  html += 'คำตอบ: ' + sc.resText + '</div>';
  html += '</div></div>'; // close grid

  // Quiz section
  html += '<div style="padding:22px 24px;background:#F9FAFB;border-top:1px solid #E5E7EB;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:15px;font-weight:700;color:#374151;margin-bottom:14px;">✏️ ทดสอบความเข้าใจ — ' + sc.question + '</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;" id="' + modeKey + sc.id + 'choices">';
  sc.choices.forEach(function(ch, ci) {
    var isAnswered = answered[sc.id] !== undefined;
    var isCorrect = ci === sc.correct;
    var wasChosen = answered[sc.id] === ci;
    var btnStyle = 'padding:12px 14px;border-radius:12px;border:2px solid #E5E7EB;background:#fff;';
    btnStyle += 'font-family:Mitr,sans-serif;font-size:16px;font-weight:600;cursor:pointer;text-align:left;';
    btnStyle += 'transition:all .18s;display:flex;align-items:center;gap:8px;';
    if (isAnswered) {
      btnStyle += 'cursor:default;';
      if (isCorrect) btnStyle += 'border-color:#22C55E;background:#F0FDF4;color:#15803D;';
      else if (wasChosen) btnStyle += 'border-color:#EF4444;background:#FEF2F2;color:#DC2626;';
      else btnStyle += 'color:#9CA3AF;';
    }
    var icon = isAnswered ? (isCorrect ? '✅' : (wasChosen ? '❌' : '')) : '';
    var disabled = isAnswered ? 'disabled' : '';
    html += '<button ' + disabled + ' style="' + btnStyle + '" onclick="answerLife(\'' + modeKey + '\',\'' + sc.id + '\',' + ci + ',' + sc.correct + ')">';
    html += '<span style="width:24px;height:24px;border-radius:50%;border:2px solid currentColor;display:inline-flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0;">' + 'ABCD'[ci] + '</span>';
    html += ch + (icon ? ' ' + icon : '');
    html += '</button>';
  });
  html += '</div>';

  if (answered[sc.id] !== undefined) {
    var correct = answered[sc.id] === sc.correct;
    html += '<div style="margin-top:12px;padding:12px 16px;border-radius:10px;font-size:14px;';
    if (correct) html += 'background:#F0FDF4;color:#15803D;border:1px solid #86EFAC;">';
    else html += 'background:#FEF2F2;color:#DC2626;border:1px solid #FECACA;">';
    html += (correct ? '✅ ถูกต้อง! ' : '❌ ไม่ถูก — เฉลย: ') + sc.explain + '</div>';
  }

  html += '</div></div>'; // close quiz and card
  return html;
}

function buildLifeVisual(sc) {
  var html = '';
  var color = sc.color;

  if (sc.visual === 'pizza') {
    // Pizza SVG - show fractions as pizza slices
    var an = sc.an || 3, ad = sc.ad || 12, bn = sc.bn || 4, bd = sc.bd || 12;
    html += '<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;">';
    html += '<div style="text-align:center;">' + buildPizzaSVGInline(ad, an, color, 80) + '<p style="font-family:Mitr,sans-serif;font-size:12px;margin-top:4px;color:' + color + ';">' + sc.a + '</p></div>';
    html += '<div style="font-family:Mitr,sans-serif;font-size:24px;font-weight:700;color:' + color + ';align-self:center;">' + (sc.op||'+') + '</div>';
    html += '<div style="text-align:center;">' + buildPizzaSVGInline(bd, bn, '#0D9488', 80) + '<p style="font-family:Mitr,sans-serif;font-size:12px;margin-top:4px;color:#0D9488;">' + sc.b + '</p></div>';
    html += '<div style="font-family:Mitr,sans-serif;font-size:24px;font-weight:700;color:#374151;align-self:center;">=</div>';
    html += '<div style="text-align:center;">' + buildPizzaSVGInline(sc.resD, Math.min(sc.resN,sc.resD), color, 80) + '<p style="font-family:Mitr,sans-serif;font-size:12px;margin-top:4px;color:' + color + ';">' + sc.resText + '</p></div>';
    html += '</div>';
  } else if (sc.visual === 'bar') {
    // Fraction bar visuals
    html += buildBarViz(sc.a, color, 'ก้อนที่ 1');
    html += buildBarViz(sc.b, '#0D9488', 'ก้อนที่ 2');
    html += '<div style="font-family:Mitr,sans-serif;font-size:13px;color:#6B7280;margin:6px 0;">รวม:</div>';
    html += buildBarViz(sc.resN+'/'+sc.resD, color, 'รวม');
    if (sc.resN > sc.resD) {
      html += '<p style="font-size:12px;color:' + color + ';font-weight:600;margin-top:6px;">⚠️ เกิน 1 ก้อน!</p>';
    }
  } else if (sc.visual === 'tank') {
    var pct = Math.round((sc.an/sc.ad)*100);
    var bPct = Math.round((sc.bn/sc.bd)*100);
    var resPct = Math.round((sc.resN/sc.resD)*100);
    html += '<div style="display:flex;gap:14px;justify-content:center;align-items:flex-end;">';
    html += buildTankViz(pct, color, sc.a);
    html += '<div style="font-family:Mitr,sans-serif;font-size:20px;color:' + color + ';align-self:center;">' + (sc.op||'-') + '</div>';
    html += buildTankViz(bPct, '#DC2626', sc.b);
    html += '<div style="font-family:Mitr,sans-serif;font-size:20px;color:#374151;align-self:center;">=</div>';
    html += buildTankViz(resPct, color, sc.resText);
    html += '</div>';
  } else if (sc.visual === 'track') {
    var tPct = Math.round((sc.resN/sc.resD/sc.b)*100);
    if(isNaN(tPct)) tPct = 75;
    html += '<div style="margin:8px 0;">';
    html += '<div style="height:30px;background:#E5E7EB;border-radius:15px;overflow:hidden;position:relative;">';
    html += '<div style="width:' + tPct + '%;height:100%;background:' + color + ';border-radius:15px;display:flex;align-items:center;padding-left:10px;">';
    html += '<span style="font-family:Mitr,sans-serif;font-size:12px;font-weight:700;color:#fff;">' + sc.resText + '</span></div></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:11px;color:#6B7280;margin-top:4px;"><span>🚦 เริ่ม</span><span>🏁 ' + sc.b + ' กม.</span></div>';
    html += '</div>';
    html += '<div style="margin-top:10px;background:' + sc.bg + ';border:1.5px solid ' + sc.border + ';border-radius:10px;padding:10px 14px;">';
    html += '<div style="font-size:13px;color:#374151;">' + sc.a + ' × ' + sc.b + ' กม. = <b style="color:' + color + ';font-size:16px;">' + sc.resText + '</b></div>';
    html += '</div>';
  } else if (sc.visual === 'money') {
    var total = sc.total || 240;
    var disc = sc.resN;
    var pay = total - disc;
    var discPct = Math.round(disc/total*100);
    html += '<div>';
    html += '<div style="margin-bottom:8px;"><div style="font-size:12px;color:#6B7280;margin-bottom:3px;">ราคาเต็ม: ' + total + ' บาท</div>';
    html += '<div style="height:28px;background:#E5E7EB;border-radius:8px;overflow:hidden;display:flex;">';
    html += '<div style="width:' + discPct + '%;background:#EF4444;display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">ลด ' + disc + '฿</div>';
    html += '<div style="flex:1;background:' + color + ';display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">จ่าย ' + pay + '฿</div>';
    html += '</div></div>';
    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">';
    html += '<div style="background:#FEF2F2;border-radius:8px;padding:8px;text-align:center;"><div style="font-size:11px;color:#6B7280;">ส่วนลด</div><div style="font-family:Mitr,sans-serif;font-size:18px;font-weight:700;color:#DC2626;">' + disc + ' บาท</div></div>';
    html += '<div style="background:' + sc.bg + ';border-radius:8px;padding:8px;text-align:center;"><div style="font-size:11px;color:#6B7280;">จ่ายจริง</div><div style="font-family:Mitr,sans-serif;font-size:18px;font-weight:700;color:' + color + ';">' + pay + ' บาท</div></div>';
    html += '</div></div>';
  } else if (sc.visual === 'choco') {
    html += '<div style="display:flex;gap:3px;flex-wrap:wrap;margin:8px 0;">';
    var total = 6;
    for (var c = 0; c < total; c++) {
      var shade = c === 0 ? color : (c < 3 ? '#D1D5DB' : '#E5E7EB');
      html += '<div style="width:28px;height:44px;background:' + shade + ';border-radius:4px;border:2px solid ' + (c===0?color:'#9CA3AF') + ';"></div>';
    }
    html += '</div>';
    html += '<p style="font-size:12px;color:#6B7280;margin-top:6px;">½ แท่ง ÷ 3 คน = ⅙ แท่ง/คน</p>';
    html += '<div style="background:' + sc.bg + ';border-radius:10px;padding:10px;margin-top:8px;">';
    html += '<div style="font-family:Mitr,sans-serif;font-size:14px;font-weight:600;color:' + color + ';">แต่ละคนได้ 1 จาก 6 ช่อง = ⅙</div>';
    html += '</div>';
  } else if (sc.visual === 'ribbon') {
    var pieces = 4;
    html += '<div style="margin:8px 0;">';
    html += '<div style="font-size:12px;color:#6B7280;margin-bottom:6px;">ริบบิ้น ⅔ เมตร → แบ่งชิ้นละ ⅙ เมตร</div>';
    html += '<div style="display:flex;height:28px;border-radius:14px;overflow:hidden;border:2px solid ' + color + ';">';
    for (var r = 0; r < pieces; r++) {
      var pieceColor = r % 2 === 0 ? color : sc.border;
      html += '<div style="flex:1;background:' + pieceColor + ';border-right:' + (r<pieces-1?'2px solid #fff':'none') + ';display:flex;align-items:center;justify-content:center;">';
      html += '<span style="font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">' + (r+1) + '</span></div>';
    }
    html += '</div>';
    html += '<div style="font-family:Mitr,sans-serif;font-size:14px;font-weight:700;color:' + color + ';margin-top:8px;">ได้ ' + pieces + ' ชิ้น</div></div>';
  } else if (sc.visual === 'cup') {
    var fullPct = 75;
    var halfPct = 37.5;
    html += '<div style="display:flex;gap:16px;justify-content:center;">';
    html += buildCupViz(fullPct, '#D1D5DB', '¾ ถ้วย (สูตรเต็ม)');
    html += '<div style="font-family:Mitr,sans-serif;font-size:18px;align-self:center;color:#374151;">→</div>';
    html += buildCupViz(halfPct, color, '⅜ ถ้วย (ครึ่งสูตร)');
    html += '</div>';
  } else if (sc.visual === 'clock') {
    // Simple clock-like pie
    html += '<div style="text-align:center;">';
    html += buildClockViz(sc.resN, sc.resD, color);
    html += '<p style="font-family:Mitr,sans-serif;font-size:13px;font-weight:600;color:' + color + ';margin-top:8px;">' + sc.resText + '</p>';
    html += '</div>';
  } else if (sc.visual === 'rope') {
    html += buildBarViz(sc.a, '#6B7280', 'เชือกทั้งหมด (' + sc.a + ' ม.)');
    html += buildBarViz(sc.b, '#DC2626', 'ตัดออก (' + sc.b + ' ม.)');
    html += '<div style="font-size:12px;color:#6B7280;margin:4px 0;">เหลือ:</div>';
    html += buildBarViz(sc.resN+'/'+sc.resD, color, sc.resText);
  }
  return html;
}

function buildBarViz(frac, color, label) {
  var parts = frac.toString().split('/');
  var n = parseInt(parts[0]), d = parseInt(parts[1])||1;
  var pct = Math.min(100, Math.round(n/d*100));
  return '<div style="margin-bottom:8px;">' +
    '<div style="font-size:11px;color:#6B7280;margin-bottom:3px;">' + label + '</div>' +
    '<div style="height:26px;background:#F3F4F6;border-radius:8px;overflow:hidden;">' +
    '<div style="width:' + pct + '%;height:100%;background:' + color + ';border-radius:8px;display:flex;align-items:center;padding-left:8px;">' +
    '<span style="font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">' + frac + '</span></div></div></div>';
}

function buildTankViz(pct, color, label) {
  return '<div style="text-align:center;">' +
    '<div style="width:50px;height:90px;border:2.5px solid ' + color + ';border-radius:6px;position:relative;overflow:hidden;background:#F9FAFB;">' +
    '<div style="position:absolute;bottom:0;left:0;right:0;height:' + pct + '%;background:' + color + ';opacity:.75;"></div>' +
    '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:' + color + ';">' + pct + '%</div></div>' +
    '<p style="font-family:Mitr,sans-serif;font-size:11px;margin-top:4px;color:' + color + ';">' + label + '</p></div>';
}

function buildCupViz(pct, color, label) {
  return '<div style="text-align:center;">' +
    '<div style="width:46px;height:70px;border:2.5px solid ' + color + ';border-radius:4px 4px 8px 8px;position:relative;overflow:hidden;background:#F9FAFB;">' +
    '<div style="position:absolute;bottom:0;left:0;right:0;height:' + pct + '%;background:' + color + ';opacity:.8;"></div></div>' +
    '<p style="font-size:10px;color:#6B7280;margin-top:4px;max-width:56px;">' + label + '</p></div>';
}

function buildPizzaSVGInline(slices, filled, color, size) {
  var cx = size/2, cy = size/2, r = size/2 - 4;
  var paths = '';
  for (var i = 0; i < slices; i++) {
    var a1 = (i/slices)*2*Math.PI - Math.PI/2;
    var a2 = ((i+1)/slices)*2*Math.PI - Math.PI/2;
    var x1 = cx+r*Math.cos(a1), y1 = cy+r*Math.sin(a1);
    var x2 = cx+r*Math.cos(a2), y2 = cy+r*Math.sin(a2);
    var large = (a2-a1) > Math.PI ? 1 : 0;
    if (i < filled) {
      paths += '<path d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ',0,' + large + ',1,' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + color + '" opacity=".85"/>';
    }
    paths += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x1.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#D97706" stroke-width="1"/>';
  }
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>' +
    paths +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r*0.12) + '" fill="#D97706"/>' +
    '</svg>';
}

function buildClockViz(n, d, color) {
  var angle = (n/d)*2*Math.PI - Math.PI/2;
  var cx = 50, cy = 50, r = 44;
  var ex = cx+r*Math.cos(angle), ey = cy+r*Math.sin(angle);
  var large = (n/d) > 0.5 ? 1 : 0;
  var path = 'M' + cx + ',' + cy + ' L' + cx + ',' + (cy-r) + ' A' + r + ',' + r + ',0,' + large + ',1,' + ex.toFixed(1) + ',' + ey.toFixed(1) + ' Z';
  return '<svg width="100" height="100" viewBox="0 0 100 100">' +
    '<circle cx="50" cy="50" r="44" fill="#F3F4F6" stroke="#E5E7EB" stroke-width="1.5"/>' +
    '<path d="' + path + '" fill="' + color + '" opacity=".85"/>' +
    '<circle cx="50" cy="50" r="6" fill="#fff" stroke="' + color + '" stroke-width="2"/>' +
    '</svg>';
}

function formatFrac(str) {
  var parts = str.toString().split('/');
  if (parts.length === 1) return str;
  var n = parts[0], d = parts[1];
  if (d === '1') return n;
  return '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;font-family:Mitr,sans-serif;font-weight:700;margin:0 2px;">' +
    '<span style="border-bottom:2.5px solid currentColor;padding:1px 4px;font-size:.9em;">' + n + '</span>' +
    '<span style="padding:1px 4px;font-size:.9em;">' + d + '</span></span>';
}

function toggleLifeScene(mode, idx) {
  var panels, btns, scenes, active;
  if (mode === 'add') {
    scenes = addScenes;
    if (addActiveScene === idx) { addActiveScene = -1; } else { addActiveScene = idx; }
    active = addActiveScene;
  } else {
    scenes = mulScenes;
    if (mulActiveScene === idx) { mulActiveScene = -1; } else { mulActiveScene = idx; }
    active = mulActiveScene;
  }
  for (var i = 0; i < scenes.length; i++) {
    var panel = document.getElementById(mode + 'panel' + i);
    var btn = document.getElementById(mode + 'btn' + i);
    if (panel) panel.style.display = (i === active) ? 'block' : 'none';
    if (btn) {
      if (i === active) {
        btn.style.background = scenes[i].color;
        btn.style.color = '#fff';
        btn.style.borderColor = scenes[i].color;
        btn.style.transform = 'translateY(-2px)';
        btn.style.boxShadow = '0 6px 20px rgba(0,0,0,.15)';
      } else {
        btn.style.background = '#fff';
        btn.style.color = '#374151';
        btn.style.borderColor = '#E5E7EB';
        btn.style.transform = '';
        btn.style.boxShadow = '';
      }
    }
  }
}

function answerLife(mode, scId, chosen, correct) {
  var answered, scenes;
  if (mode === 'add') { answered = addAnswered; scenes = addScenes; }
  else { answered = mulAnswered; scenes = mulScenes; }
  if (answered[scId] !== undefined) return;
  answered[scId] = chosen;

  var sc = null, idx = -1;
  for (var i = 0; i < scenes.length; i++) { if (scenes[i].id === scId) { sc = scenes[i]; idx = i; break; } }
  if (!sc) return;

  // Rebuild panel to show answer state
  var panel = document.getElementById(mode + 'panel' + idx);
  if (panel) {
    panel.innerHTML = buildLifePanel(sc, mode, idx);
  }
}

// ── INIT LIFE SECTIONS ──
buildLifeSection(addScenes, 'addLifeWrap', 'add');
buildLifeSection(mulScenes, 'mulLifeWrap', 'mul');

// ──────────── GCD / LCM ────────────────
function switchGL(idx) {
  [0,1,2].forEach(function(i) {
    var el = document.getElementById('gl'+i);
    var btn = document.getElementById('glt'+i);
    if (el) el.style.display = (i === idx) ? 'block' : 'none';
    if (!btn) return;
    if (i === idx) {
      btn.style.background = '#F97316';
      btn.style.color = '#fff';
      btn.style.borderColor = '#F97316';
    } else {
      btn.style.background = '#fff';
      btn.style.color = '#6B7280';
      btn.style.borderColor = '#E5E7EB';
    }
  });
  if (idx === 2) calcGL();
}

function gcdCalc(a, b) {
  while (b !== 0) { var t = b; b = a % b; a = t; }
  return a;
}
function lcmCalc(a, b) { return (a * b) / gcdCalc(a, b); }

function primeFactors(n) {
  var factors = [];
  var d = 2;
  while (n > 1) {
    while (n % d === 0) { factors.push(d); n = Math.floor(n / d); }
    d++;
    if (d * d > n && n > 1) { factors.push(n); break; }
  }
  return factors;
}

function factorMap(n) {
  var fs = primeFactors(n);
  var map = {};
  fs.forEach(function(f) { map[f] = (map[f] || 0) + 1; });
  return map;
}

function setGL(a, b) {
  document.getElementById('glA').value = a;
  document.getElementById('glB').value = b;
  calcGL();
}

function calcGL() {
  var a = parseInt(document.getElementById('glA').value) || 1;
  var b = parseInt(document.getElementById('glB').value) || 1;
  if (a < 1) a = 1; if (b < 1) b = 1;
  if (a > 200) a = 200; if (b > 200) b = 200;

  var g = gcdCalc(a, b);
  var l = lcmCalc(a, b);

  document.getElementById('glGCD').textContent = g;
  document.getElementById('glLCM').textContent = l;

  // Notes
  var gNote = g === 1 ? 'เฉพาะต่อกัน — เศษส่วนอย่างต่ำแล้ว' : 'ใช้ทำเศษส่วนอย่างต่ำ';
  document.getElementById('glGCDNote').textContent = gNote;
  document.getElementById('glLCMNote').textContent = 'ใช้ทำส่วนให้เท่ากันก่อนบวก/ลบ';

  // GCD steps (factor listing method for small numbers, prime factorization for larger)
  var gcdSteps = '';
  var mapA = factorMap(a);
  var mapB = factorMap(b);
  var allPrimes = [];
  Object.keys(mapA).forEach(function(k) { if (allPrimes.indexOf(+k) < 0) allPrimes.push(+k); });
  Object.keys(mapB).forEach(function(k) { if (allPrimes.indexOf(+k) < 0) allPrimes.push(+k); });
  allPrimes.sort(function(x,y){ return x-y; });

  // Build factor expressions
  function toFactorStr(map) {
    var parts = [];
    allPrimes.forEach(function(p) {
      if (map[p]) parts.push(map[p] > 1 ? p + '\u00B2' + (map[p] > 2 ? '\u2070\u2071\u2072\u2073\u2074'.charAt(map[p]-3) : '') : p);
    });
    return parts.join(' \u00D7 ') || '1';
  }

  var exprA = Object.keys(mapA).sort().map(function(p) { return mapA[p]>1 ? p+'^'+mapA[p] : p; }).join(' × ');
  var exprB = Object.keys(mapB).sort().map(function(p) { return mapB[p]>1 ? p+'^'+mapB[p] : p; }).join(' × ');

  gcdSteps += a + ' = ' + (exprA || '1') + '\n';
  gcdSteps += b + ' = ' + (exprB || '1') + '\n';

  var gcdParts = [];
  allPrimes.forEach(function(p) {
    if (mapA[p] && mapB[p]) {
      var minPow = Math.min(mapA[p], mapB[p]);
      gcdParts.push(minPow > 1 ? p + '^' + minPow : String(p));
    }
  });
  gcdSteps += 'ตัวประกอบร่วม (เลือกยกกำลังน้อย): ' + (gcdParts.join(' × ') || 'ไม่มี') + '\n';
  gcdSteps += 'ห.ร.ม.(' + a + ', ' + b + ') = ' + g;
  document.getElementById('glGCDSteps').innerHTML = gcdSteps.replace(/\n/g, '<br>');

  // LCM steps (using formula)
  var lcmSteps = '';
  lcmSteps += 'ห.ร.ม.(' + a + ', ' + b + ') = ' + g + '\n';
  lcmSteps += 'ค.ร.น. = (' + a + ' × ' + b + ') ÷ ' + g + '\n';
  lcmSteps += '= ' + (a * b) + ' ÷ ' + g + '\n';
  lcmSteps += 'ค.ร.น.(' + a + ', ' + b + ') = ' + l;
  document.getElementById('glLCMSteps').innerHTML = lcmSteps.replace(/\n/g, '<br>');

  // Factor visualization (Venn-like)
  var onlyA = [], common = [], onlyB = [];
  allPrimes.forEach(function(p) {
    var pa = mapA[p] || 0, pb = mapB[p] || 0;
    var shared = Math.min(pa, pb);
    for (var i = 0; i < shared; i++) common.push(p);
    for (var i = shared; i < pa; i++) onlyA.push(p);
    for (var i = shared; i < pb; i++) onlyB.push(p);
  });
  var vizHTML = '<div style="display:flex;gap:0;align-items:center;flex-wrap:wrap;min-width:240px;">';
  vizHTML += '<div style="flex:1;min-width:80px;background:#FEF9C3;border-radius:12px 0 0 12px;padding:12px;text-align:center;border:2px solid #FDE047;">';
  vizHTML += '<div style="font-size:11px;color:#854D0E;font-weight:700;margin-bottom:6px;font-family:Mitr,sans-serif;">' + a + ' เท่านั้น</div>';
  vizHTML += '<div style="font-size:16px;font-weight:700;color:#CA8A04;font-family:Mitr,sans-serif;">' + (onlyA.join(', ') || '—') + '</div></div>';
  vizHTML += '<div style="flex:1;min-width:90px;background:#FFF9C2;border:2px solid #F97316;border-left:none;border-right:none;padding:12px;text-align:center;z-index:1;">';
  vizHTML += '<div style="font-size:11px;color:#C2410C;font-weight:700;margin-bottom:6px;font-family:Mitr,sans-serif;">ร่วมกัน ← ห.ร.ม.</div>';
  vizHTML += '<div style="font-size:18px;font-weight:700;color:#F97316;font-family:Mitr,sans-serif;">' + (common.join(', ') || '—') + '</div>';
  vizHTML += '<div style="font-size:11px;color:#F97316;margin-top:4px;font-family:Mitr,sans-serif;">= ' + g + '</div></div>';
  vizHTML += '<div style="flex:1;min-width:80px;background:#DCFCE7;border-radius:0 12px 12px 0;padding:12px;text-align:center;border:2px solid #86EFAC;border-left:none;">';
  vizHTML += '<div style="font-size:11px;color:#14532D;font-weight:700;margin-bottom:6px;font-family:Mitr,sans-serif;">' + b + ' เท่านั้น</div>';
  vizHTML += '<div style="font-size:16px;font-weight:700;color:#16A34A;font-family:Mitr,sans-serif;">' + (onlyB.join(', ') || '—') + '</div></div>';
  vizHTML += '</div>';
  vizHTML += '<div style="margin-top:10px;font-size:13px;color:#6B7280;font-family:Mitr,sans-serif;">ค.ร.น. = ทั้งหมด = ' + ([].concat(onlyA,common,onlyB).join(' × ') || '1') + ' = ' + l + '</div>';
  document.getElementById('glFactorViz').innerHTML = vizHTML;

  // Usage
  var usageHTML = '';
  usageHTML += '<b>ทำเศษส่วนอย่างต่ำ:</b> ';
  if (g > 1) {
    usageHTML += '<span style="color:#1D4ED8;">ตัวอย่าง ' + a + '/' + b + ' ÷ ' + g + '/' + g + ' = ' + (a/g) + '/' + (b/g) + '</span><br>';
  } else {
    usageHTML += a + '/' + b + ' อยู่ในรูปอย่างต่ำแล้ว (ห.ร.ม.=1)<br>';
  }
  usageHTML += '<b>ทำส่วนให้เท่ากัน:</b> ';
  usageHTML += '<span style="color:#16A34A;">ใช้ ค.ร.น.=' + l + ' เป็นส่วนร่วม<br>';
  usageHTML += '1/' + a + ' → ' + (l/a) + '/' + l + ' &nbsp;|&nbsp; 1/' + b + ' → ' + (l/b) + '/' + l + '</span>';
  document.getElementById('glUsage').innerHTML = usageHTML;
}
calcGL();

// ──────────── TYPE-IN PRACTICE ────────
const typeIns=[
  {q:'²⁄₇ + ³⁄₇ = ?', hint:'บวกเฉพาะเศษ', ans:'5/7', alts:['⁵⁄₇']},
  {q:'⅚ − ⅙ = ?', hint:'ลบเฉพาะเศษ', ans:'4/6', alts:['2/3','⅔','4/6']},
  {q:'¼ + ½ = ?', hint:'ค.ร.น.=4', ans:'3/4', alts:['¾','3/4']},
  {q:'¾ ของ 24 = ?', hint:'24÷4×3', ans:'18', alts:['18']},
  {q:'⅔ × ¾ = ?', hint:'คูณเศษ×เศษ, ส่วน×ส่วน แล้วทำอย่างต่ำ', ans:'1/2', alts:['½','1/2','6/12']},
  {q:'1⅓ + 2⅙ = ?', hint:'แปลงเป็นเศษเกิน: ⁴⁄₃ + ¹³⁄₆', ans:'3 1/2', alts:['3½','7/2','3.5','3 1/2']},
];
function buildTypeIn(){
  const c=document.getElementById('typeInContainer');c.innerHTML='';
  typeIns.forEach((q,i)=>{
    c.innerHTML+=`
    <div class="input-q" id="iq${i}">
      <div class="qnum-tag">ข้อ ${i+1}</div>
      <h4>${q.q} <span style="font-size:13px;color:#6B7280;font-weight:400;">(คำใบ้: ${q.hint})</span></h4>
      <div class="ans-row">
        <input class="ans-input" id="ia${i}" placeholder="คำตอบ" onkeydown="if(event.key==='Enter')chkType(${i})">
        <button class="check-btn" id="ib${i}" onclick="chkType(${i})">ตรวจ</button>
        <span id="if${i}" style="font-size:13.5px;"></span>
      </div>
    </div>`;
  });
}
function normalize(s){return s.trim().replace(/\s+/g,' ').toLowerCase();}
function chkType(i){
  const inp=document.getElementById('ia'+i);
  const fb=document.getElementById('if'+i);
  const btn=document.getElementById('ib'+i);
  const val=normalize(inp.value);
  const q=typeIns[i];
  const correct=q.alts.some(a=>normalize(a)===val)||normalize(q.ans)===val;
  inp.classList.remove('ok','no');
  if(correct){inp.classList.add('ok');fb.style.color='#16A34A';fb.textContent='✅ ถูกต้อง!';}
  else{inp.classList.add('no');fb.style.color='#DC2626';fb.textContent=`❌ ผิด — เฉลย: ${q.ans}`;}
  btn.disabled=true;inp.disabled=true;
}
buildTypeIn();

// ──────────── DRAG & DROP ─────────────
const dragItems=[
  {label:'⅙',val:1/6},{label:'⅓',val:1/3},{label:'½',val:0.5},{label:'⅔',val:2/3},{label:'¾',val:0.75}
];
const shuffled=[...dragItems].sort(()=>Math.random()-.5);
const dzContent=[null,null,null,null,null];
let dragging=null;
function buildDrag(){
  const pool=document.getElementById('dragPool');pool.innerHTML='';
  shuffled.forEach((it,i)=>{
    const d=document.createElement('div');
    d.className='drag-item';d.textContent=it.label;d.dataset.idx=i;
    d.draggable=true;
    d.addEventListener('dragstart',e=>{dragging=i;d.classList.add('dragging');});
    d.addEventListener('dragend',()=>d.classList.remove('dragging'));
    pool.appendChild(d);
  });
}
function dzOver(e,zi){e.preventDefault();document.getElementById('dz'+zi).classList.add('over');}
function dzLeave(zi){document.getElementById('dz'+zi).classList.remove('over');}
function dzDrop(e,zi){
  e.preventDefault();dzLeave(zi);
  if(dragging===null)return;
  dzContent[zi]=dragging;
  const dz=document.getElementById('dz'+zi);dz.innerHTML='';
  const chip=document.createElement('div');chip.className='drag-item';chip.style.cursor='default';
  chip.textContent=shuffled[dragging].label;dz.appendChild(chip);
  dragging=null;
}
function checkDrag(){
  const sorted=[...dragItems].sort((a,b)=>a.val-b.val);
  let ok=true;
  for(let i=0;i<5;i++){
    if(dzContent[i]===null){document.getElementById('dragResult').innerHTML='<span style="color:#F97316;">⚠️ ยังไม่ครบ กรุณาลากให้ครบ 5 ช่อง</span>';return;}
    if(Math.abs(shuffled[dzContent[i]].val-sorted[i].val)>0.001)ok=false;
  }
  document.getElementById('dragResult').innerHTML=ok
    ?'<span style="color:#16A34A;font-weight:700;">✅ ถูกต้อง! เรียงจากน้อยไปมาก: ⅙ < ⅓ < ½ < ⅔ < ¾</span>'
    :'<span style="color:#DC2626;font-weight:700;">❌ ไม่ถูก เฉลย: ⅙, ⅓, ½, ⅔, ¾</span>';
}
function resetDrag(){
  dzContent.fill(null);
  for(let i=0;i<5;i++){const dz=document.getElementById('dz'+i);dz.innerHTML=`<span style="color:#6B7280;font-size:12px;">ที่ ${i+1}</span>`;}
  document.getElementById('dragResult').innerHTML='';
  buildDrag();
  setTimeout(initTouchDrag,50);
initTouchDrag();
}
buildDrag();
initTouchDrag();


// iOS Safari touch-based drag & drop fallback
function initTouchDrag() {
  var items = document.querySelectorAll('.drag-item');
  items.forEach(function(item) {
    var touchClone = null;
    item.addEventListener('touchstart', function(e) {
      var touch = e.touches[0];
      var rect = item.getBoundingClientRect();
      touchClone = item.cloneNode(true);
      touchClone.style.cssText = 'position:fixed;z-index:9999;opacity:0.85;pointer-events:none;border:2px solid #F97316;background:#FFF7ED;padding:10px 20px;border-radius:10px;font-family:Mitr,sans-serif;font-size:16px;font-weight:700;';
      touchClone.style.left = (touch.clientX - rect.width/2) + 'px';
      touchClone.style.top = (touch.clientY - rect.height/2) + 'px';
      document.body.appendChild(touchClone);
      item._dragIdx = parseInt(item.dataset.idx);
    }, {passive: true});
    item.addEventListener('touchmove', function(e) {
      e.preventDefault();
      if (!touchClone) return;
      var touch = e.touches[0];
      touchClone.style.left = (touch.clientX - 50) + 'px';
      touchClone.style.top = (touch.clientY - 25) + 'px';
    }, {passive: false});
    item.addEventListener('touchend', function(e) {
      if (touchClone) { document.body.removeChild(touchClone); touchClone = null; }
      var touch = e.changedTouches[0];
      for (var i = 0; i < 5; i++) {
        var dz = document.getElementById('dz' + i);
        if (!dz) continue;
        var rect = dz.getBoundingClientRect();
        if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
            touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
          dragging = item._dragIdx;
          dzDrop(e, i);
          break;
        }
      }
    }, {passive: true});
  });
}

// ──────────── WORD PROBLEMS ───────────
const wordProbs=[
  {q:'🍕 พิซซ่า 1 ถาด แบ่ง 8 ชิ้น ครอบครัวกิน 3 ชิ้น แล้วเพื่อนกิน 2 ชิ้น เหลือเศษส่วนเท่าใด?',ch:['³⁄₈','⅜','⅝','³⁄₁₆'],a:2,ex:'กิน 3+2=5 ชิ้น เหลือ 8−5=3 ชิ้น... เดี๋ยว! เหลือ 3 จาก 8 → ⅜ แต่ถามว่าเหลือ → 8−5=3 → ³⁄₈'},
  {q:'🏃 นักวิ่งวิ่งไป ¾ ของ 20 กม. แล้วหยุดพัก แล้ววิ่งต่ออีก ⅕ ของ 20 กม. รวมวิ่งกี่กม.?',ch:['15 กม.','16 กม.','17 กม.','19 กม.'],a:2,ex:'¾×20=15, ⅕×20=4 → 15+4=19... ขอแก้: 19 กม.'},
  {q:'💧 ถังน้ำจุ 60 ลิตร มีน้ำอยู่ ⅔ เติมเพิ่มอีก ¼ ของถัง ตอนนี้มีน้ำกี่ลิตร?',ch:['40 ลิตร','45 ลิตร','50 ลิตร','55 ลิตร'],a:2,ex:'⅔×60=40 ลิตร, ¼×60=15 ลิตร, 40+15=55... → 55 ลิตร'},
  {q:'📦 เชือก 2½ เมตร ตัดออก ¾ เมตร เหลือกี่เมตร?',ch:['1¾ เมตร','1½ เมตร','2¼ เมตร','1¼ เมตร'],a:0,ex:'2½−¾ = ⁵⁄₂−¾ = ¹⁰⁄₄−³⁄₄ = ⁷⁄₄ = 1¾ เมตร'},
  {q:'🎂 เค้กหนัก 1 กก. แบ่งให้เพื่อน ⅖ กก. ให้น้อง 3/10 กก. ที่เหลือแม่กิน แม่ได้เท่าใด?',ch:['⅒ กก.','3/10 กก.','⅕ กก.','¼ กก.'],a:1,ex:'⅖+3/10 = 4/10+3/10 = 7/10 เหลือ 10/10−7/10=3/10 กก.'},
];
function buildWordProbs(){
  const c=document.getElementById('wordProbContainer');c.innerHTML='';
  wordProbs.forEach((q,qi)=>{
    const div=document.createElement('div');div.className='qb';div.id='wp'+qi;
    div.innerHTML=`<span class="qnum-tag">โจทย์ที่ ${qi+1}</span><h4>${q.q}</h4>
    <div class="qch">${q.ch.map((c,ci)=>`<button class="qbtn" onclick="ansW(${qi},${ci})"><span class="qlbl">${'ABCD'[ci]}</span>${c}</button>`).join('')}</div>
    <div class="qfb" id="wpf${qi}"></div>`;
    c.appendChild(div);
  });
}
function ansW(qi,ci){
  const q=wordProbs[qi];
  const btns=document.querySelectorAll(`#wp${qi} .qbtn`);
  btns.forEach(b=>b.disabled=true);
  btns[q.a].classList.add('cor');
  if(ci!==q.a)btns[ci].classList.add('wrg');
  const fb=document.getElementById('wpf'+qi);
  fb.className='qfb show '+(ci===q.a?'ok':'no');
  fb.textContent=(ci===q.a?'✅ ถูกต้อง! ':'❌ ไม่ถูก — เฉลย: ')+q.ex;
}
buildWordProbs();

// ──────────── QUIZ 20Q ────────────────
const Qs=[
  {q:'เศษส่วน ⁵⁄₈ เป็นประเภทใด?',ch:['เศษส่วนแท้','เศษเกิน','จำนวนคละ','ไม่ใช่เศษส่วน'],a:0,ex:'5<8 เศษน้อยกว่าส่วน = เศษส่วนแท้'},
  {q:'⁷⁄₃ เป็นจำนวนคละเท่าใด?',ch:['2⅓','3¼','1⁴⁄₃','2⅔'],a:0,ex:'7÷3=2 เศษ1 → 2⅓'},
  {q:'จำนวนคละ 4³⁄₅ เป็นเศษเกินเท่าใด?',ch:['¹²⁄₅','¹⁷⁄₅','²³⁄₅','²⁰⁄₅'],a:2,ex:'4×5+3=23 → ²³⁄₅'},
  {q:'เศษส่วนใดเท่ากับ ²⁄₃?',ch:['⁴⁄₉','⁶⁄₉','⁶⁄₈','³⁄₅'],a:1,ex:'2×3=6, 3×3=9 → ⁶⁄₉'},
  {q:'ทำ ¹²⁄₁₆ ให้เป็นอย่างต่ำ',ch:['³⁄₄','⁶⁄₈','²⁄₃','⁴⁄₅'],a:0,ex:'ห.ร.ม.=4 → 12÷4=3, 16÷4=4 = ³⁄₄'},
  {q:'เปรียบเทียบ ²⁄₅ กับ ³⁄₇',ch:['²⁄₅ > ³⁄₇','²⁄₅ < ³⁄₇','²⁄₅ = ³⁄₇','ไม่สามารถเปรียบได้'],a:1,ex:'ค.ร.น=35: ¹⁴⁄₃₅ < ¹⁵⁄₃₅ → ²⁄₅ < ³⁄₇'},
  {q:'เรียงจากน้อยไปมาก: ½, ⅓, ¾',ch:['½, ⅓, ¾','⅓, ½, ¾','¾, ½, ⅓','½, ¾, ⅓'],a:1,ex:'ค.ร.น=12: ⁴⁄₁₂ < ⁶⁄₁₂ < ⁹⁄₁₂ → ⅓<½<¾'},
  {q:'³⁄₇ + ²⁄₇ = ?',ch:['⁵⁄₁₄','⁶⁄₇','⁵⁄₇','1'],a:2,ex:'3+2=5, ส่วนไม่เปลี่ยน → ⁵⁄₇'},
  {q:'½ + ⅓ = ?',ch:['²⁄₆','⁵⁄₆','²⁄₅','³⁄₅'],a:1,ex:'ค.ร.น=6: ³⁄₆+²⁄₆=⁵⁄₆'},
  {q:'¾ − ¼ = ?',ch:['½','⅔','³⁄₈','²⁄₄'],a:0,ex:'3−1=2, ²⁄₄=½'},
  {q:'⅔ × ¾ = ?',ch:['⁵⁄₁₂','⁶⁄₁₂','½','³⁄₈'],a:2,ex:'2×3=6, 3×4=12 → ⁶⁄₁₂=½'},
  {q:'½ ÷ ¼ = ?',ch:['⅛','2','¼','4'],a:1,ex:'½×4=4/2=2'},
  {q:'1½ + 2¼ = ?',ch:['3¾','3½','3¼','4'],a:0,ex:'³⁄₂+⁹⁄₄=⁶⁄₄+⁹⁄₄=¹⁵⁄₄=3¾'},
  {q:'¾ ของ 20 = ?',ch:['10','12','15','18'],a:2,ex:'20÷4=5, 5×3=15'},
  {q:'⅔ ของ 30 = ?',ch:['10','15','18','20'],a:3,ex:'30÷3=10, 10×2=20'},
  {q:'พิซซ่า 1 ถาด แบ่ง 6 ชิ้น กิน 4 ชิ้น เหลือ (อย่างต่ำ)?',ch:['⁴⁄₆','⅓','³⁄₆','²⁄₆'],a:1,ex:'เหลือ 2/6 = ⅓'},
  {q:'ผ้า 3 เมตร ตัดไป 1⅓ เมตร เหลือ?',ch:['1⅓','1⅔','2','2⅓'],a:1,ex:'3−⁴⁄₃=⁹⁄₃−⁴⁄₃=⁵⁄₃=1⅔'},
  {q:'เศษส่วนใดอยู่บนเส้นจำนวนระหว่าง ½ และ ¾?',ch:['¼','⅛','⅔','⅞'],a:2,ex:'½=0.5, ⅔≈0.667, ¾=0.75 → ⅔อยู่ระหว่าง½และ¾'},
  {q:'⁴⁄₉ × ³⁄₈ = ? (ตัดออกก่อน)',ch:['¹²⁄₇₂','⅙','⅓','⅛'],a:1,ex:'ตัด 4/8 เหลือ 1/2, ตัด 3/9 เหลือ 1/3 → 1/2×1/3=1/6'},
  {q:'ถ้า N × ¾ = 12 แล้ว N = ?',ch:['8','9','16','18'],a:2,ex:'N = 12 ÷ ¾ = 12 × ⁴⁄₃ = 48/3 = 16'},
];

let qans=[],qsc=0;
function buildQuiz(){
  qans=new Array(Qs.length).fill(false);qsc=0;
  document.getElementById('score').style.display='none';
  const w=document.getElementById('quizWrap');w.innerHTML='';
  Qs.forEach((q,qi)=>{
    const d=document.createElement('div');d.className='qb';d.id='qq'+qi;
    d.innerHTML=`<span class="qnum-tag">ข้อ ${qi+1}</span><h4>${q.q}</h4>
    <div class="qch">${q.ch.map((c,ci)=>`<button class="qbtn" onclick="ansQ(${qi},${ci})"><span class="qlbl">${'ABCD'[ci]}</span>${c}</button>`).join('')}</div>
    <div class="qfb" id="qf${qi}"></div>`;
    w.appendChild(d);
  });
}
function ansQ(qi,ci){
  if(qans[qi])return;qans[qi]=true;
  const q=Qs[qi];
  const bl=document.getElementById('qq'+qi);
  const btns=bl.querySelectorAll('.qbtn');btns.forEach(b=>b.disabled=true);
  btns[q.a].classList.add('cor');
  if(ci!==q.a)btns[ci].classList.add('wrg');
  if(ci===q.a){qsc++;bl.classList.add('ok');}else bl.classList.add('no');
  const fb=document.getElementById('qf'+qi);
  fb.className='qfb show '+(ci===q.a?'ok':'no');
  fb.textContent=(ci===q.a?'✅ ถูกต้อง! ':'❌ ไม่ถูก — เฉลย: ')+q.ex;
  if(qans.every(Boolean))setTimeout(showScore,600);
}
function showScore(){
  const s=document.getElementById('score');s.style.display='block';
  document.getElementById('sBig').textContent=qsc+'/20';
  const msgs=[[0,8,'💪 ลองทบทวนบทเรียนใหม่'],[8,12,'👍 ดีขึ้นมาก!'],[12,15,'🌟 เก่งมาก!'],[15,18,'🏅 ยอดเยี่ยม!'],[18,21,'🏆 สมบูรณ์แบบ!']];
  const m=msgs.find(([lo,hi])=>qsc>=lo&&qsc<hi)||msgs[4];
  document.getElementById('sTitle').textContent=m[2];
  document.getElementById('sMsg').textContent=qsc>=18?'ผ่านฉลุย! เข้าใจเรื่องเศษส่วนครบถ้วน':qsc>=12?'เกือบสมบูรณ์แล้ว ลองทบทวนหัวข้อที่ผิด':'ลองทบทวนบทเรียนอีกครั้งแล้วมาทำใหม่นะ';
  try{s.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){s.scrollIntoView();}
}
function resetQuiz(){buildQuiz();smoothScrollTo(document.getElementById('sec-quiz').offsetTop-60);}
buildQuiz();

// Smooth scroll polyfill for older Safari
function smoothScrollTo(top) {
  try { window.scrollTo({top: top, behavior: 'smooth'}); }
  catch(e) { window.scrollTo(0, top); }
}

// ──────────── NAV ────────────────────
function go(id, btn) {
  document.querySelectorAll('.sec').forEach(s=>s.classList.remove('on'));
  document.querySelectorAll('.tb').forEach(b=>b.classList.remove('on'));
  document.getElementById('sec-'+id).classList.add('on');
  if(btn) btn.classList.add('on');
  smoothScrollTo(48);
}
function goById(id){
  const btn=[...document.querySelectorAll('.tb')].find(b=>(b.getAttribute('onclick')||'').includes("'"+id+"'"));
  go(id,btn);
}
window.addEventListener('scroll',()=>{
  const tot=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('prog').style.width=(window.scrollY/tot*100)+'%';
});

// ──────────── BUILDER ─────────────────
const TN=['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า','สิบ','สิบเอ็ด','สิบสอง'];
const TD=['','ส่วนหนึ่ง','ส่วนสอง','ส่วนสาม','ส่วนสี่','ส่วนห้า','ส่วนหก','ส่วนเจ็ด','ส่วนแปด','ส่วนเก้า','ส่วนสิบ','ส่วนสิบเอ็ด','ส่วนสิบสอง'];
function gcd(a,b){return b===0?a:gcd(b,a%b);}

// ─── GAME SWITCHER ───
function switchGame(idx){
  [0,1,2].forEach(i=>{
    document.getElementById('game'+i).style.display=i===idx?'block':'none';
    const btn=document.getElementById('gtab'+i);
    if(i===idx){btn.style.background='#F97316';btn.style.color='#fff';btn.style.borderColor='#F97316';}
    else{btn.style.background='#fff';btn.style.color='#6B7280';btn.style.borderColor='#E5E7EB';}
  });
}

// ─── GAME 0: FRACTION BUILDER ───
function upd(){
  const n=+document.getElementById('bNs').value;
  const d=+document.getElementById('bDs').value;
  document.getElementById('bN').textContent=n;
  document.getElementById('bD').textContent=d;
  document.getElementById('bLN').textContent=n;
  document.getElementById('bLD').textContent=d;
  document.getElementById('bRead').textContent=TN[n]+(TN[n]?TD[d]:'');
  let t,cs;
  if(n<d){t='เศษส่วนแท้ (เศษ < ส่วน)';cs='background:#EFF6FF;color:#2563EB';}
  else if(n===d){t='เท่ากับ 1 พอดี (เศษ = ส่วน)';cs='background:#F0FDF4;color:#16A34A';}
  else{t='เศษเกิน (เศษ > ส่วน)';cs='background:#FFEDD5;color:#C2410C';}
  document.getElementById('bChip').textContent=t;
  document.getElementById('bChip').style.cssText='padding:5px 16px;border-radius:50px;display:inline-block;font-family:Mitr,sans-serif;font-size:13px;font-weight:600;margin-top:6px;'+cs;
  const g=gcd(n,d);
  const dec=(n/d).toFixed(3);
  let info=`<span style="color:#374151;"><b>ทศนิยม:</b> ${dec}`;
  if(g>1) info+=` &nbsp;|&nbsp; <b style="color:#0D9488;">อย่างต่ำ:</b> <span style="font-size:17px;">${n/g}⁄${d/g}</span>`;
  else info+=` &nbsp;|&nbsp; <span style="color:#6B7280;">อย่างต่ำแล้ว</span>`;
  if(n>d){const w=Math.floor(n/d),r=n%d;info+=`<br><b style="color:#7C3AED;">จำนวนคละ:</b> <span style="font-size:17px;color:#F97316;">${w}${r>0?' และ '+r+'/'+d:''}</span>`;}
  info+=`</span>`;
  document.getElementById('bInfo').innerHTML=info;
  // bars
  const wrap=document.getElementById('bBarWrap');wrap.innerHTML='';
  const whole=Math.floor(n/d),rem=n%d;
  const totalBars=n>d?whole+(rem>0?1:0):1;
  for(let b=0;b<totalBars;b++){
    const lbl=document.createElement('div');
    lbl.style.cssText='font-size:12px;color:#6B7280;margin-bottom:3px;font-family:Mitr,sans-serif;';
    if(n<=d) lbl.textContent=`${n}/${d}`;
    else if(b<whole) lbl.textContent=`เต็มรอบที่ ${b+1} (${d}/${d})`;
    else lbl.textContent=`เศษที่เหลือ (${rem}/${d})`;
    wrap.appendChild(lbl);
    const track=document.createElement('div');
    track.className='bar-track';track.style.height='44px';track.style.marginBottom='6px';
    const fillCount=b<whole?d:(b===whole&&rem>0?rem:0);
    for(let i=1;i<=d;i++){
      const s=document.createElement('div');s.className='seg';
      s.style.background=i<=fillCount?'#F97316':'#F3F4F6';
      s.style.color=i<=fillCount?'rgba(255,255,255,.9)':'#9CA3AF';
      s.style.fontSize='13px';s.textContent=i;track.appendChild(s);
    }
    wrap.appendChild(track);
  }
  const extra=document.getElementById('bExtra');
  extra.textContent=n>d?`⁷ เศษเกิน = ต้องใช้ ${whole} แถบเต็ม${rem>0?` + อีก ${rem} ส่วนจาก ${d}`:''}`:
    n===d?'เศษ = ส่วน = 1 เต็มพอดี':'เศษส่วนแท้ — แถบไม่เต็ม';
}
upd();

// ─── GAME 1: IMPROPER → MIXED CONVERTER ───
const thaiWhole=['ศูนย์','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า','สิบ'];
function updConv(){
  let n=+document.getElementById('cNs').value;
  const d=+document.getElementById('cDs').value;
  // ensure numerator >= denominator
  if(n<=d){n=d+1;document.getElementById('cNs').value=n;}
  document.getElementById('cN').textContent=n;
  document.getElementById('cD').textContent=d;
  document.getElementById('cLN').textContent=n;
  document.getElementById('cLD').textContent=d;
  const whole=Math.floor(n/d), rem=n%d;
  // Mixed display
  const mixEl=document.getElementById('cMixed');
  if(rem===0) mixEl.textContent=whole;
  else mixEl.innerHTML=`${whole}<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:42px;vertical-align:middle;margin-left:6px;"><span style="border-bottom:4px solid #F97316;padding:0 6px 4px;">${rem}</span><span style="padding:4px 6px 0;">${d}</span></span>`;
  // Steps
  const stepsEl=document.getElementById('cSteps');
  stepsEl.innerHTML='';
  const steps=[
    {h:`หารเศษ (${n}) ด้วยส่วน (${d})`,p:`${n} ÷ ${d} = <b>${whole}</b> เหลือเศษ <b>${n-(whole*d)}</b>`},
    {h:`ผลหาร = จำนวนเต็ม`,p:`จำนวนเต็มของจำนวนคละ = <b>${whole}</b>`},
    {h:rem>0?`เศษที่เหลือ (${rem}) คือเศษของจำนวนคละ`:`เศษที่เหลือ = 0 → เป็นจำนวนเต็มพอดี`,
     p:rem>0?`ส่วนยังคงเดิม = ${d} ดังนั้นเศษส่วนที่เหลือ = <b>${rem}⁄${d}</b>`:`${n} ÷ ${d} = ${whole} พอดี ไม่มีเศษ`},
    {h:`เขียนจำนวนคละ`,p:rem>0?`<b style="color:#F97316;font-size:17px;">${whole} และ ${rem}⁄${d}</b>`:`<b style="color:#F97316;font-size:17px;">${whole}</b> (จำนวนเต็ม)`}
  ];
  steps.forEach((s,i)=>{
    const div=document.createElement('div');div.className='conv-step';div.style.animationDelay=i*0.08+'s';
    div.innerHTML=`<div class="sn">${i+1}</div><div class="sc"><h5>${s.h}</h5><p>${s.p}</p></div>`;
    stepsEl.appendChild(div);
  });
  // Pizza visual
  const pEl=document.getElementById('cPizzas');pEl.innerHTML='';
  const totalPizzas=whole+(rem>0?1:0);
  for(let p=0;p<Math.min(totalPizzas,6);p++){
    const slices=d, filled=p<whole?d:rem;
    const pWrap=document.createElement('div');pWrap.style.cssText='text-align:center;';
    const svgNS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('width','90');svg.setAttribute('height','90');svg.setAttribute('viewBox','0 0 90 90');
    // bg
    const bg=document.createElementNS(svgNS,'circle');bg.setAttribute('cx','45');bg.setAttribute('cy','45');bg.setAttribute('r','40');bg.setAttribute('fill','#FEF3C7');bg.setAttribute('stroke','#D97706');bg.setAttribute('stroke-width','2');svg.appendChild(bg);
    // slices
    for(let s2=0;s2<slices;s2++){
      const a1=(s2/slices)*2*Math.PI-Math.PI/2;
      const a2=((s2+1)/slices)*2*Math.PI-Math.PI/2;
      const x1=45+40*Math.cos(a1),y1=45+40*Math.sin(a1);
      const x2=45+40*Math.cos(a2),y2=45+40*Math.sin(a2);
      if(s2<filled){
        const path=document.createElementNS(svgNS,'path');
        const large=((a2-a1)>Math.PI?1:0);
        path.setAttribute('d',`M45,45 L${x1.toFixed(1)},${y1.toFixed(1)} A40,40,0,${large},1,${x2.toFixed(1)},${y2.toFixed(1)} Z`);
        path.setAttribute('fill',p<whole?'#F97316':'#FB923C');
        path.setAttribute('opacity','.88');svg.appendChild(path);
      }
      const line=document.createElementNS(svgNS,'line');
      line.setAttribute('x1','45');line.setAttribute('y1','45');
      line.setAttribute('x2',x1.toFixed(1));line.setAttribute('y2',y1.toFixed(1));
      line.setAttribute('stroke','#D97706');line.setAttribute('stroke-width','1.2');svg.appendChild(line);
    }
    const center=document.createElementNS(svgNS,'circle');center.setAttribute('cx','45');center.setAttribute('cy','45');center.setAttribute('r','6');center.setAttribute('fill','#D97706');svg.appendChild(center);
    pWrap.appendChild(svg);
    const lbl=document.createElement('p');
    lbl.style.cssText='font-family:Mitr,sans-serif;font-size:12px;font-weight:600;margin-top:4px;';
    lbl.textContent=p<whole?`เต็ม (${d}/${d})`:`เศษ (${rem}/${d})`;
    pWrap.appendChild(lbl);
    pEl.appendChild(pWrap);
  }
  if(totalPizzas>6){const m=document.createElement('div');m.style.cssText='font-size:12px;color:#6B7280;align-self:center;';m.textContent=`+${totalPizzas-6} ถาด`;pEl.appendChild(m);}
  document.getElementById('cPizzaNote').textContent=`${n}⁄${d} = พิซซ่า ${whole} ถาดเต็ม${rem>0?` + เศษอีก ${rem} ชิ้นจาก ${d} ชิ้น`:''}`;
  // Bars
  const bEl=document.getElementById('cBars');bEl.innerHTML='';
  for(let b=0;b<Math.min(totalPizzas,5);b++){
    const fl=b<whole?d:rem;
    const rowWrap=document.createElement('div');rowWrap.style.cssText='display:flex;align-items:center;gap:8px;';
    const rowLbl=document.createElement('div');rowLbl.style.cssText='font-size:12px;color:#2563EB;font-family:Mitr,sans-serif;font-weight:600;min-width:90px;';
    rowLbl.textContent=b<whole?`รอบ ${b+1} (เต็ม)`:`เศษ (${rem}/${d})`;
    const track=document.createElement('div');track.className='bar-track';track.style.cssText='flex:1;height:34px;';
    for(let i=1;i<=d;i++){
      const s=document.createElement('div');s.className='seg';s.style.fontSize='11px';
      s.style.background=i<=fl?(b<whole?'#2563EB':'#F97316'):'#F3F4F6';
      s.style.color=i<=fl?'rgba(255,255,255,.9)':'#9CA3AF';s.textContent=i;track.appendChild(s);
    }
    rowWrap.appendChild(rowLbl);rowWrap.appendChild(track);bEl.appendChild(rowWrap);
  }
  // quiz
  const qF=`${n}⁄${d}`;
  document.getElementById('qFrac').textContent=qF;
  document.getElementById('cFeedback').style.display='none';
  document.getElementById('cAns').value='';
  document.getElementById('cAns').style.borderColor='#E5E7EB';
  document.getElementById('cAns').disabled=false;
}
function checkConv(){
  const n=+document.getElementById('cNs').value;
  const d=+document.getElementById('cDs').value;
  const whole=Math.floor(n/d),rem=n%d;
  const inp=document.getElementById('cAns');
  const fb=document.getElementById('cFeedback');
  const val=inp.value.trim().replace(/\s+/g,' ');
  // accept: "2 1/3", "2 and 1/3", "2 1⁄3" etc
  let ok=false;
  if(rem===0){ok=(val===String(whole)||val===whole+' 0/'+d);}
  else{
    const patterns=[`${whole} ${rem}/${d}`,`${whole}${rem}/${d}`,`${whole} and ${rem}/${d}`];
    ok=patterns.some(p=>val===p)||val===`${whole} ${rem}⁄${d}`;
  }
  fb.style.display='block';
  if(ok){
    inp.style.borderColor='#16A34A';
    fb.style.cssText='display:block;background:#F0FDF4;color:#15803D;border:1px solid #86EFAC;border-radius:9px;padding:10px 14px;font-size:14px;';
    fb.textContent=`✅ ถูกต้อง! ${n}⁄${d} = ${whole}${rem>0?' และ '+rem+'/'+d:''}`;
  } else {
    inp.style.borderColor='#DC2626';
    fb.style.cssText='display:block;background:#FEF2F2;color:#DC2626;border:1px solid #FECACA;border-radius:9px;padding:10px 14px;font-size:14px;';
    fb.textContent=`❌ ลองใหม่ หรือกด "ดูเฉลย" เพื่อดูคำตอบ — เฉลย: ${whole}${rem>0?' และ '+rem+'/'+d:''}`;
  }
}
updConv();

// ─── GAME 2: REAL LIFE SCENES ───
const scenes=[
  {
    icon:'🍕',title:'แบ่งพิซซ่า',color:'#F97316',bg:'#FFF7ED',border:'#FED7AA',
    story:'ครอบครัวสั่งพิซซ่ามา 3 ถาด ถาดละ 8 ชิ้น กินไปทั้งหมด 19 ชิ้น คิดเป็นกี่ถาด?',
    frac:'19/8',whole:2,rem:1,den:8,unit:'ถาด',
    visual:'pizza',totalSlices:8,filledSlices:19,
    calc:[
      {label:'จำนวนชิ้นทั้งหมด',val:'19 ชิ้น'},
      {label:'ชิ้นต่อถาด',val:'8 ชิ้น'},
      {label:'เศษส่วน',val:'¹⁹⁄₈'},
      {label:'คิดเป็น',val:'2 ถาดเต็ม + อีก 1 ชิ้น = 2⅛ ถาด'},
    ],
    question:'ถ้ากินอีก 5 ชิ้น จะครบกี่ถาดพอดี?',
    answer:'อีก 5 ชิ้น → รวม 24 ชิ้น = 3 ถาดพอดี (3/8 × 8 = 3)'
  },
  {
    icon:'💧',title:'ถังน้ำ',color:'#2563EB',bg:'#EFF6FF',border:'#BFDBFE',
    story:'ถังน้ำจุ 12 ลิตร มีน้ำอยู่ ⅔ ถัง แล้วเติมน้ำเพิ่มอีก ¼ ถัง ตอนนี้มีน้ำกี่ลิตร?',
    frac:'11/12',whole:0,rem:11,den:12,unit:'ถัง',
    visual:'tank',totalPct:92,
    calc:[
      {label:'น้ำเริ่มต้น',val:'⅔ = ⅔×12 = 8 ลิตร'},
      {label:'เติมเพิ่ม',val:'¼ = ¼×12 = 3 ลิตร'},
      {label:'รวม',val:'⅔ + ¼ = ⁸⁄₁₂ + ³⁄₁₂ = ¹¹⁄₁₂'},
      {label:'เป็นลิตร',val:'¹¹⁄₁₂ × 12 = 11 ลิตร'},
    ],
    question:'ถังใกล้เต็มแล้ว ต้องเติมอีกกี่ลิตรจึงจะเต็ม?',
    answer:'ถังจุ 12 ลิตร มีแล้ว 11 ลิตร → เติมอีก 1 ลิตร = ¹⁄₁₂ ถัง'
  },
  {
    icon:'🏃',title:'วิ่งมาราธอน',color:'#16A34A',bg:'#F0FDF4',border:'#BBF7D0',
    story:'มาราธอนระยะทาง 42 กิโลเมตร วิ่งไปแล้ว ¾ ของระยะทาง เหลืออีกกี่กิโลเมตร?',
    frac:'3/4',whole:0,rem:3,den:4,unit:'กม.',
    visual:'track',pct:75,
    calc:[
      {label:'ระยะทางทั้งหมด',val:'42 กม.'},
      {label:'วิ่งไปแล้ว',val:'¾ × 42 = 31.5 กม.'},
      {label:'เหลืออีก',val:'42 − 31.5 = 10.5 กม.'},
      {label:'= เศษส่วน',val:'¼ × 42 = 10.5 กม.'},
    ],
    question:'ถ้าวิ่งด้วยความเร็ว 6 กม./ชม. ต้องใช้เวลาอีกนานเท่าไร?',
    answer:'เหลือ 10.5 กม. ÷ 6 กม./ชม. = 1.75 ชม. = 1 ชม. 45 นาที'
  },
  {
    icon:'🎂',title:'ตัดเค้กวันเกิด',color:'#DB2777',bg:'#FDF2F8',border:'#FBCFE8',
    story:'เค้ก 2 ก้อน แบ่งให้เพื่อน 6 คน แต่ละคนได้เท่ากัน แต่ละคนได้กี่ก้อน?',
    frac:'2/6',whole:0,rem:1,den:3,unit:'ก้อน/คน',
    visual:'cake',slices:6,
    calc:[
      {label:'เค้ก',val:'2 ก้อน'},
      {label:'แบ่งให้',val:'6 คน'},
      {label:'เศษส่วน',val:'²⁄₆ = ⅓ ก้อน/คน'},
      {label:'คิดเป็นชิ้น',val:'ถ้าตัด 6 ชิ้น/ก้อน → ได้ 2 ชิ้น/คน'},
    ],
    question:'ถ้ามีเพื่อนมาเพิ่ม 3 คน ต้องเตรียมเค้กเพิ่มกี่ก้อน?',
    answer:'รวม 9 คน → ต้องการ 9 × ⅓ = 3 ก้อน → เพิ่มอีก 1 ก้อน'
  },
  {
    icon:'⏰',title:'การใช้เวลา',color:'#7C3AED',bg:'#F5F3FF',border:'#DDD6FE',
    story:'วันหยุดเสาร์มี 24 ชั่วโมง นอนหลับ ⅓ วัน เรียนหนังสือ ¼ วัน ที่เหลือเล่น',
    frac:'5/12',whole:0,rem:5,den:12,unit:'วัน',
    visual:'clock',
    calc:[
      {label:'นอน',val:'⅓ × 24 = 8 ชม.'},
      {label:'เรียน',val:'¼ × 24 = 6 ชม.'},
      {label:'รวม',val:'⅓ + ¼ = ⁴⁄₁₂ + ³⁄₁₂ = ⁷⁄₁₂'},
      {label:'เหลือเล่น',val:'1 − ⁷⁄₁₂ = ⁵⁄₁₂ = 10 ชม.'},
    ],
    question:'ถ้าใช้เวลาช่วยงานบ้าน ⅙ วัน เหลือเวลาเล่นเท่าไร?',
    answer:'ตอนแรกเล่น ⁵⁄₁₂ → ⁵⁄₁₂ − ⅙ = ⁵⁄₁₂ − ²⁄₁₂ = ³⁄₁₂ = ¼ วัน = 6 ชม.'
  },
  {
    icon:'💰',title:'ซื้อของ',color:'#CA8A04',bg:'#FEFCE8',border:'#FEF08A',
    story:'มีเงิน 120 บาท ซื้อขนม ⅓ ใช้ค่ารถ ¼ แบ่งให้น้อง ⅛ เหลือเท่าไร?',
    frac:'7/24',whole:0,rem:7,den:24,unit:'ของทั้งหมด',
    visual:'money',total:120,
    calc:[
      {label:'ซื้อขนม',val:'⅓ × 120 = 40 บาท'},
      {label:'ค่ารถ',val:'¼ × 120 = 30 บาท'},
      {label:'ให้น้อง',val:'⅛ × 120 = 15 บาท'},
      {label:'ใช้ไป',val:'⅓+¼+⅛ = ⁸⁄₂₄+⁶⁄₂₄+³⁄₂₄ = ¹⁷⁄₂₄'},
      {label:'เหลือ',val:'⁷⁄₂₄ × 120 = 35 บาท'},
    ],
    question:'ถ้าอยากซื้อของชิ้นหนึ่งราคา 50 บาท เงินพอไหม?',
    answer:'เหลือเงิน 35 บาท < 50 บาท → ไม่พอ ต้องการอีก 15 บาท'
  }
];
let activeScene=-1;
function showScene(idx){
  activeScene=idx;
  document.querySelectorAll('.sc-btn').forEach((b,i)=>{
    if(i===idx)b.classList.add('active');else b.classList.remove('active');
  });
  const sc=scenes[idx];
  const el=document.getElementById('sceneDisplay');
  el.style.display='block';
  // Build visual SVG based on type
  let visualHTML='';
  if(sc.visual==='pizza'){
    const pizzasNeeded=Math.ceil(sc.totalSlices/sc.den);
    let svgs='';
    for(let p=0;p<Math.min(pizzasNeeded,4);p++){
      const filled=Math.min(sc.totalSlices-p*sc.den,sc.den);
      if(filled<=0)break;
      svgs+=buildPizzaSVG(sc.den,filled,sc.color,p<Math.floor(sc.totalSlices/sc.den));
    }
    visualHTML=`<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px;">${svgs}</div><p style="font-size:13px;color:#6B7280;">สีเข้ม = กินไปแล้ว</p>`;
  } else if(sc.visual==='tank'){
    const pct=sc.totalPct;
    visualHTML=`
    <div style="display:flex;gap:24px;align-items:flex-end;flex-wrap:wrap;">
      <div style="text-align:center;">
        <div style="width:80px;height:160px;border:3px solid ${sc.color};border-radius:6px 6px 4px 4px;position:relative;overflow:hidden;background:#F0F9FF;">
          <div style="position:absolute;bottom:0;left:0;right:0;height:${pct}%;background:${sc.color};opacity:.7;transition:height .6s;"></div>
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Mitr',sans-serif;font-weight:700;font-size:18px;color:${sc.color};">${pct}%</div>
        </div>
        <p style="font-family:'Mitr',sans-serif;font-size:12px;margin-top:6px;font-weight:600;color:${sc.color};">¹¹⁄₁₂ เต็ม</p>
      </div>
      <div style="flex:1;min-width:160px;">
        <div style="margin-bottom:8px;"><div style="font-size:13px;color:#6B7280;margin-bottom:4px;">น้ำเริ่มต้น (⅔)</div><div class="bar-track" style="height:32px;"><div class="seg" style="background:${sc.color};flex:8;opacity:.9;font-size:12px;">8 ลิตร</div><div class="seg e" style="flex:4;font-size:12px;"></div></div></div>
        <div style="margin-bottom:8px;"><div style="font-size:13px;color:#6B7280;margin-bottom:4px;">+ เติมเพิ่ม (¼)</div><div class="bar-track" style="height:32px;"><div class="seg" style="background:#93C5FD;flex:3;font-size:12px;">3 ลิตร</div><div class="seg e" style="flex:9;font-size:12px;"></div></div></div>
        <div><div style="font-size:13px;color:#6B7280;margin-bottom:4px;">รวม (¹¹⁄₁₂)</div><div class="bar-track" style="height:32px;"><div class="seg" style="background:${sc.color};flex:11;font-size:12px;">11 ลิตร</div><div class="seg e" style="flex:1;font-size:12px;"></div></div></div>
      </div>
    </div>`;
  } else if(sc.visual==='track'){
    visualHTML=`
    <div style="position:relative;margin:10px 0 20px;">
      <div style="height:28px;background:#E5E7EB;border-radius:14px;overflow:hidden;position:relative;">
        <div style="width:${sc.pct}%;height:100%;background:linear-gradient(90deg,${sc.color},#4ADE80);border-radius:14px;display:flex;align-items:center;padding-left:12px;font-family:'Mitr',sans-serif;font-size:13px;font-weight:700;color:#fff;transition:width .8s;">วิ่งแล้ว ${sc.pct}% (31.5 กม.)</div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:#6B7280;margin-top:6px;"><span>🚦 เริ่ม</span><span style="color:${sc.color};font-weight:700;">¾ ทาง</span><span>🏁 เส้นชัย 42 กม.</span></div>
      <div style="position:absolute;top:-8px;left:${sc.pct}%;transform:translateX(-50%);">
        <div style="font-size:24px;">🏃</div>
      </div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <div style="flex:1;min-width:100px;background:${sc.bg};border:1.5px solid ${sc.border};border-radius:10px;padding:10px;text-align:center;"><div style="font-size:12px;color:#6B7280;">วิ่งแล้ว</div><div style="font-family:'Mitr',sans-serif;font-size:20px;font-weight:700;color:${sc.color};">31.5 กม.</div></div>
      <div style="flex:1;min-width:100px;background:#FEF2F2;border:1.5px solid #FECACA;border-radius:10px;padding:10px;text-align:center;"><div style="font-size:12px;color:#6B7280;">เหลืออีก</div><div style="font-family:'Mitr',sans-serif;font-size:20px;font-weight:700;color:#DC2626;">10.5 กม.</div></div>
    </div>`;
  } else if(sc.visual==='clock'){
    visualHTML=`
    <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="64" fill="#F5F3FF" stroke="${sc.color}" stroke-width="3"/>
        <!-- sleep 8h = 120deg -->
        <path d="M70,70 L70,6 A64,64,0,0,1,125.4,102 Z" fill="#A78BFA" opacity=".8"/>
        <!-- study 6h = 90deg -->
        <path d="M70,70 L125.4,102 A64,64,0,0,1,70,134 Z" fill="#818CF8" opacity=".8"/>
        <!-- play 10h = 150deg -->
        <path d="M70,70 L70,134 A64,64,0,0,1,14.6,102 Z" fill="#34D399" opacity=".8"/>
        <!-- remaining -->
        <path d="M70,70 L14.6,102 A64,64,0,0,1,70,6 Z" fill="#E5E7EB" opacity=".8"/>
        <circle cx="70" cy="70" r="20" fill="#fff"/>
        <text x="70" y="74" text-anchor="middle" font-family="Mitr" font-size="12" font-weight="700" fill="${sc.color}">24 ชม.</text>
      </svg>
      <div style="flex:1;display:grid;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#A78BFA;flex-shrink:0;"></div><span style="font-size:14px;"><b>นอนหลับ</b> ⅓ = 8 ชม.</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#818CF8;flex-shrink:0;"></div><span style="font-size:14px;"><b>เรียนหนังสือ</b> ¼ = 6 ชม.</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#34D399;flex-shrink:0;"></div><span style="font-size:14px;"><b>เล่น</b> ⁵⁄₁₂ = 10 ชม.</span></div>
        <div style="display:flex;align-items:center;gap:8px;"><div style="width:14px;height:14px;border-radius:3px;background:#E5E7EB;flex-shrink:0;"></div><span style="font-size:14px;color:#6B7280;">อื่น ๆ</span></div>
      </div>
    </div>`;
  } else if(sc.visual==='money'){
    const parts=[{l:'ขนม ⅓',v:40,c:'#F97316'},{l:'ค่ารถ ¼',v:30,c:'#2563EB'},{l:'ให้น้อง ⅛',v:15,c:'#DB2777'},{l:'เหลือ ⁷⁄₂₄',v:35,c:'#16A34A'}];
    let bars='';
    parts.forEach(p=>{
      bars+=`<div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:4px;"><span style="color:${p.c};">${p.l}</span><span>${p.v} บาท</span></div>
        <div style="height:26px;border-radius:8px;overflow:hidden;background:#F3F4F6;">
          <div style="width:${Math.round(p.v/120*100)}%;height:100%;background:${p.c};opacity:.85;display:flex;align-items:center;padding-left:8px;font-family:'Mitr',sans-serif;font-size:11px;font-weight:700;color:#fff;">${p.v}฿</div>
        </div>
      </div>`;
    });
    visualHTML=`<div style="background:#fff;border-radius:12px;padding:16px;">${bars}<div style="border-top:2px solid #E5E7EB;padding-top:10px;margin-top:6px;font-family:'Mitr',sans-serif;font-size:15px;font-weight:700;">💵 รวม: 120 บาท</div></div>`;
  } else if(sc.visual==='cake'){
    let svgParts='';
    for(let i=0;i<6;i++){
      const a1=(i/6)*2*Math.PI-Math.PI/2;
      const a2=((i+1)/6)*2*Math.PI-Math.PI/2;
      const x1=70+60*Math.cos(a1),y1=70+60*Math.sin(a1);
      const x2=70+60*Math.cos(a2),y2=70+60*Math.sin(a2);
      const colors=['#F97316','#FB923C','#FDBA74','#FED7AA','#FFEDD5','#FFF7ED'];
      svgParts+=`<path d="M70,70 L${x1.toFixed(1)},${y1.toFixed(1)} A60,60,0,0,1,${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${colors[i]}" stroke="#fff" stroke-width="2"/>
      <line x1="70" y1="70" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#D97706" stroke-width="1.5"/>`;
    }
    visualHTML=`<div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;"><svg width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r="65" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>${svgParts}<circle cx="70" cy="70" r="8" fill="#D97706"/></svg><div><p style="font-size:14px;color:#374151;line-height:1.8;">เค้ก 2 ก้อน ÷ 6 คน<br>= ²⁄₆ = <b style="color:${sc.color};">⅓ ก้อน</b>/คน<br>ถ้าตัดก้อนละ 6 ชิ้น<br>แต่ละคนได้ <b style="color:${sc.color};">2 ชิ้น</b></p></div></div>`;
  }
  el.innerHTML=`
  <div class="scene-card">
    <div class="scene-header" style="background:${sc.bg};border-bottom:2px solid ${sc.border};">
      <div class="scene-icon">${sc.icon}</div>
      <div>
        <div class="scene-title" style="color:${sc.color};">${sc.title}</div>
        <div class="scene-story">${sc.story}</div>
      </div>
    </div>
    <div class="scene-visual">
      <h4>📊 ภาพประกอบ</h4>
      ${visualHTML}
    </div>
    <div class="scene-calc">
      <h4>🧮 การคำนวณ</h4>
      ${sc.calc.map(c=>`<div class="scene-calc-row"><div class="label">${c.label}</div><div class="val">${c.val}</div></div>`).join('')}
    </div>
    <div class="scene-q">
      <h4>💭 โจทย์คิดต่อ</h4>
      <p style="font-weight:600;margin-bottom:8px;">${sc.question}</p>
      <details style="cursor:pointer;"><summary style="color:#16A34A;font-weight:600;font-size:14px;">ดูเฉลย</summary><p style="margin-top:8px;padding:10px;background:#fff;border-radius:8px;border:1px solid #BBF7D0;">${sc.answer}</p></details>
    </div>
  </div>`;
}

function buildPizzaSVG(slices,filled,color,isFull){
  let paths='';
  for(let i=0;i<slices;i++){
    const a1=(i/slices)*2*Math.PI-Math.PI/2;
    const a2=((i+1)/slices)*2*Math.PI-Math.PI/2;
    const cx=45,cy=45,r=40;
    const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
    const x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
    const large=(a2-a1)>Math.PI?1:0;
    if(i<filled) paths+=`<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r},0,${large},1,${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${isFull?color:'#FB923C'}" opacity=".88"/>`;
    paths+=`<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#D97706" stroke-width="1.2"/>`;
  }
  return `<div style="text-align:center;"><svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="40" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>${paths}<circle cx="45" cy="45" r="7" fill="#D97706"/></svg><p style="font-family:'Mitr',sans-serif;font-size:11px;font-weight:600;margin-top:4px;color:${color};">${filled}/${slices}</p></div>`;
}

// ──────────── REAL LIFE: ADD/SUB ─────────────
var addScenes = [
  {
    id: 'as0', icon: '🍕', color: '#F97316', bg: '#FFF7ED', border: '#FED7AA',
    title: 'แบ่งพิซซ่าร่วมกัน',
    story: 'น้องกิน ¼ ถาด พี่กิน ⅓ ถาด รวมกินทั้งหมดกี่ถาด?',
    op: '+', a: '1/4', b: '1/3',
    lcm: 12, an: 3, ad: 12, bn: 4, bd: 12,
    resN: 7, resD: 12,
    resText: '⁷⁄₁₂ ถาด',
    visual: 'pizza',
    steps: [
      'หา ค.ร.น. ของ 4 และ 3 = <b>12</b>',
      '¼ = ³⁄₁₂ &nbsp;|&nbsp; ⅓ = ⁴⁄₁₂',
      '³⁄₁₂ + ⁴⁄₁₂ = <b style="color:#F97316">⁷⁄₁₂</b>'
    ],
    question: 'รวมกินทั้งหมด = ?',
    choices: ['⁵⁄₁₂', '⁷⁄₁₂', '⁷⁄₇', '2/7'],
    correct: 1,
    explain: '¼ + ⅓ = ³⁄₁₂ + ⁴⁄₁₂ = ⁷⁄₁₂ ถาด'
  },
  {
    id: 'as1', icon: '💧', color: '#0D9488', bg: '#F0FDFA', border: '#99F6E4',
    title: 'เติมน้ำในถัง',
    story: 'ถังมีน้ำ ¾ เต็ม ใช้ไป ⅛ เหลือน้ำกี่ส่วน?',
    op: '-', a: '3/4', b: '1/8',
    lcm: 8, an: 6, ad: 8, bn: 1, bd: 8,
    resN: 5, resD: 8,
    resText: '⅝ ของถัง',
    visual: 'tank',
    steps: [
      'หา ค.ร.น. ของ 4 และ 8 = <b>8</b>',
      '¾ = ⁶⁄₈ &nbsp;|&nbsp; ⅛ = ⅛',
      '⁶⁄₈ − ⅛ = <b style="color:#0D9488">⅝</b>'
    ],
    question: 'เหลือน้ำกี่ส่วน?',
    choices: ['½', '⅝', '⁶⁄₈', '¾'],
    correct: 1,
    explain: '¾ − ⅛ = ⁶⁄₈ − ⅛ = ⅝ ของถัง'
  },
  {
    id: 'as2', icon: '🎂', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE',
    title: 'แบ่งเค้กวันเกิด',
    story: 'แม่ทำเค้ก 2 ก้อน ผู้ใหญ่กิน ⅔ ก้อน เด็กกิน ½ ก้อน รวมกินกี่ก้อน?',
    op: '+', a: '2/3', b: '1/2',
    lcm: 6, an: 4, ad: 6, bn: 3, bd: 6,
    resN: 7, resD: 6,
    resText: '⁷⁄₆ = 1⅙ ก้อน',
    visual: 'bar',
    steps: [
      'หา ค.ร.น. ของ 3 และ 2 = <b>6</b>',
      '⅔ = ⁴⁄₆ &nbsp;|&nbsp; ½ = ³⁄₆',
      '⁴⁄₆ + ³⁄₆ = <b style="color:#7C3AED">⁷⁄₆ = 1⅙</b>'
    ],
    question: 'รวมกินทั้งหมด = ?',
    choices: ['⅚', '1⅙', '1½', '⁷⁄₅'],
    correct: 1,
    explain: '⅔ + ½ = ⁴⁄₆ + ³⁄₆ = ⁷⁄₆ = 1⅙ ก้อน (เกิน 1 ก้อน!)'
  },
  {
    id: 'as3', icon: '📏', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE',
    title: 'ตัดเชือก',
    story: 'เชือกยาว ⅚ เมตร ตัดออก ¼ เมตร เหลือกี่เมตร?',
    op: '-', a: '5/6', b: '1/4',
    lcm: 12, an: 10, ad: 12, bn: 3, bd: 12,
    resN: 7, resD: 12,
    resText: '⁷⁄₁₂ เมตร',
    visual: 'rope',
    steps: [
      'หา ค.ร.น. ของ 6 และ 4 = <b>12</b>',
      '⅚ = ¹⁰⁄₁₂ &nbsp;|&nbsp; ¼ = ³⁄₁₂',
      '¹⁰⁄₁₂ − ³⁄₁₂ = <b style="color:#2563EB">⁷⁄₁₂</b>'
    ],
    question: 'เหลือเชือกกี่เมตร?',
    choices: ['⁴⁄₂', '⁷⁄₁₂', '⁷⁄₁₀', '½'],
    correct: 1,
    explain: '⅚ − ¼ = ¹⁰⁄₁₂ − ³⁄₁₂ = ⁷⁄₁₂ เมตร'
  },
  {
    id: 'as4', icon: '⏰', color: '#CA8A04', bg: '#FEFCE8', border: '#FEF08A',
    title: 'เวลาออกกำลังกาย',
    story: 'วิ่ง ½ ชั่วโมง ยืดเหยียด ¼ ชั่วโมง รวมออกกำลังกายนานแค่ไหน?',
    op: '+', a: '1/2', b: '1/4',
    lcm: 4, an: 2, ad: 4, bn: 1, bd: 4,
    resN: 3, resD: 4,
    resText: '¾ ชั่วโมง = 45 นาที',
    visual: 'clock',
    steps: [
      'หา ค.ร.น. ของ 2 และ 4 = <b>4</b>',
      '½ = ²⁄₄ &nbsp;|&nbsp; ¼ = ¼',
      '²⁄₄ + ¼ = <b style="color:#CA8A04">¾</b>'
    ],
    question: 'รวมออกกำลังกายนานเท่าไร?',
    choices: ['¼ ชม.', '½ ชม.', '¾ ชม.', '1 ชม.'],
    correct: 2,
    explain: '½ + ¼ = ²⁄₄ + ¼ = ¾ ชั่วโมง = 45 นาที'
  }
];

var mulScenes = [
  {
    id: 'ms0', icon: '🍰', color: '#EC4899', bg: '#FDF2F8', border: '#FBCFE8',
    title: 'ส่วนลดของเค้ก',
    story: 'เค้กราคา 240 บาท ลดราคา ⅓ คิดเป็นส่วนลดกี่บาท?',
    op: '×', a: '1/3', b: '240',
    isWholeNum: true,
    resN: 80, resD: 1,
    resText: '80 บาท',
    visual: 'money',
    total: 240, filled: 80,
    steps: [
      '⅓ × 240 = <b>240 ÷ 3</b>',
      '= <b style="color:#EC4899">80 บาท</b>',
      'จ่ายจริง: 240 − 80 = <b>160 บาท</b>'
    ],
    question: 'ส่วนลดเท่ากับกี่บาท?',
    choices: ['60 บาท', '80 บาท', '90 บาท', '120 บาท'],
    correct: 1,
    explain: '⅓ × 240 = 80 บาท ราคาหลังลด = 160 บาท'
  },
  {
    id: 'ms1', icon: '🍫', color: '#92400E', bg: '#FFF7ED', border: '#FED7AA',
    title: 'แบ่งช็อคโกแลต',
    story: 'ช็อคโกแลต ½ แท่ง แบ่งให้เพื่อน 3 คน เท่า ๆ กัน แต่ละคนได้กี่ส่วน?',
    op: '÷', a: '1/2', b: '3',
    isWholeNum: true,
    isDivide: true,
    resN: 1, resD: 6,
    resText: '⅙ แท่ง/คน',
    visual: 'choco',
    steps: [
      '½ ÷ 3 = ½ × ⅓ (กลับตัวหาร)',
      '= (1×1) / (2×3)',
      '= <b style="color:#92400E">⅙</b> แท่ง/คน'
    ],
    question: 'แต่ละคนได้กี่ส่วนของแท่ง?',
    choices: ['⅓', '¼', '⅙', '⅛'],
    correct: 2,
    explain: '½ ÷ 3 = ½ × ⅓ = ⅙ แท่งต่อคน'
  },
  {
    id: 'ms2', icon: '🏃', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0',
    title: 'ความเร็ววิ่ง',
    story: 'วิ่งได้ ¾ ของระยะทาง 20 กม. ในเวลา ½ ชั่วโมง วิ่งไปได้กี่กม.?',
    op: '×', a: '3/4', b: '20',
    isWholeNum: true,
    resN: 15, resD: 1,
    resText: '15 กิโลเมตร',
    visual: 'track',
    total: 20, filled: 15,
    steps: [
      '¾ × 20 = <b>20 ÷ 4 × 3</b>',
      '= 5 × 3',
      '= <b style="color:#16A34A">15 กม.</b>'
    ],
    question: 'วิ่งได้กี่กิโลเมตร?',
    choices: ['10 กม.', '12 กม.', '15 กม.', '18 กม.'],
    correct: 2,
    explain: '¾ × 20 = 15 กิโลเมตร ยังเหลืออีก 5 กม.'
  },
  {
    id: 'ms3', icon: '🎁', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE',
    title: 'แบ่งริบบิ้น',
    story: 'ริบบิ้นยาว ⅔ เมตร ต้องการตัดแบ่งเป็นชิ้น ⅙ เมตร ได้กี่ชิ้น?',
    op: '÷', a: '2/3', b: '1/6',
    isDivide: true,
    resN: 4, resD: 1,
    resText: '4 ชิ้น',
    visual: 'ribbon',
    steps: [
      '⅔ ÷ ⅙ = ⅔ × ⁶⁄₁ (กลับตัวหาร)',
      '= (2×6) / (3×1) = ¹²⁄₃',
      '= <b style="color:#7C3AED">4 ชิ้น</b>'
    ],
    question: 'ได้กี่ชิ้น?',
    choices: ['3 ชิ้น', '4 ชิ้น', '6 ชิ้น', '8 ชิ้น'],
    correct: 1,
    explain: '⅔ ÷ ⅙ = ⅔ × 6 = 12/3 = 4 ชิ้น'
  },
  {
    id: 'ms4', icon: '🧁', color: '#F97316', bg: '#FFF7ED', border: '#FED7AA',
    title: 'ส่วนผสมขนม',
    story: 'สูตรใช้แป้ง ¾ ถ้วย ทำ ½ สูตร ต้องใช้แป้งเท่าไร?',
    op: '×', a: '3/4', b: '1/2',
    resN: 3, resD: 8,
    resText: '⅜ ถ้วย',
    visual: 'cup',
    steps: [
      '¾ × ½ = (3×1) / (4×2)',
      '= ³⁄₈',
      '= <b style="color:#F97316">⅜ ถ้วย</b>'
    ],
    question: 'ต้องใช้แป้งกี่ถ้วย?',
    choices: ['¼ ถ้วย', '⅜ ถ้วย', '½ ถ้วย', '⅝ ถ้วย'],
    correct: 1,
    explain: '¾ × ½ = 3/8 = ⅜ ถ้วย'
  }
];

// ── ACTIVE SCENE STATE ──
var addActiveScene = -1;
var mulActiveScene = -1;
var addAnswered = {};
var mulAnswered = {};

function buildLifeSection(scenes, wrapId, modeKey) {
  var wrap = document.getElementById(wrapId);
  if (!wrap) return;

  var html = '<div style="margin-top:24px;">';
  html += '<div style="background:linear-gradient(135deg,#1C1917,#292524);border-radius:18px;padding:22px 24px;margin-bottom:20px;">';
  html += '<h3 style="font-family:Mitr,sans-serif;font-size:20px;font-weight:700;color:#fff;margin-bottom:6px;">🌍 ตัวอย่างชีวิตจริง</h3>';
  html += '<p style="color:rgba(255,255,255,.65);font-size:14px;">คลิกเพื่อเรียนรู้จากสถานการณ์จริง — ดูภาพ วิธีคิด และทดสอบตัวเอง</p></div>';

  // Scene selector buttons
  html += '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;" id="' + modeKey + 'Btns">';
  scenes.forEach(function(sc, i) {
    html += '<button onclick="toggleLifeScene(\'' + modeKey + '\',' + i + ')" id="' + modeKey + 'btn' + i + '" style="';
    html += 'padding:11px 16px;border-radius:14px;border:2px solid #E5E7EB;background:#fff;';
    html += 'font-family:Mitr,sans-serif;font-size:14px;font-weight:600;cursor:pointer;';
    html += 'color:#374151;transition:all .2s;display:flex;align-items:center;gap:6px;">';
    html += '<span style="font-size:18px;">' + sc.icon + '</span>' + sc.title;
    html += '</button>';
  });
  html += '</div>';

  // Scene panels (all hidden initially)
  scenes.forEach(function(sc, i) {
    html += '<div id="' + modeKey + 'panel' + i + '" style="display:none;" class="life-panel">';
    html += buildLifePanel(sc, modeKey, i);
    html += '</div>';
  });

  html += '</div>';
  wrap.innerHTML = html;
}

function buildLifePanel(sc, modeKey, idx) {
  var answered = modeKey === 'add' ? addAnswered : mulAnswered;
  var html = '<div style="background:#fff;border-radius:20px;border:2px solid ' + sc.border + ';overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.08);">';

  // Header
  html += '<div style="background:' + sc.bg + ';padding:22px 24px;border-bottom:2px solid ' + sc.border + ';display:flex;align-items:flex-start;gap:16px;">';
  html += '<div style="font-size:52px;line-height:1;flex-shrink:0;">' + sc.icon + '</div>';
  html += '<div><div style="font-family:Mitr,sans-serif;font-size:20px;font-weight:700;color:' + sc.color + ';">' + sc.title + '</div>';
  html += '<div style="font-size:15px;color:#374151;line-height:1.8;margin-top:6px;">' + sc.story + '</div></div></div>';

  // Visual + Steps side by side
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0;">';

  // Visual panel
  html += '<div style="padding:22px 20px;border-right:1px solid #E5E7EB;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:13px;font-weight:700;color:#6B7280;margin-bottom:12px;text-transform:uppercase;letter-spacing:.5px;">ภาพประกอบ</div>';
  html += buildLifeVisual(sc);
  html += '</div>';

  // Steps panel
  html += '<div style="padding:22px 20px;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:13px;font-weight:700;color:#6B7280;margin-bottom:12px;text-transform:uppercase;letter-spacing:.5px;">ขั้นตอนคิด</div>';

  var opDisplay = sc.op === '+' ? '<span style="color:#16A34A;font-size:22px;">➕</span>' :
                  sc.op === '-' ? '<span style="color:#DC2626;font-size:22px;">➖</span>' :
                  sc.op === '×' ? '<span style="color:#F97316;font-size:22px;">✖️</span>' :
                                  '<span style="color:#7C3AED;font-size:22px;">➗</span>';
  var aFrac = sc.a.indexOf('/') >= 0 ? formatFrac(sc.a) : sc.a;
  var bVal = sc.b;
  if (typeof bVal === 'string' && bVal.indexOf('/') >= 0) bVal = formatFrac(bVal);

  html += '<div style="background:linear-gradient(135deg,' + sc.bg + ',#fff);border:1.5px solid ' + sc.border + ';border-radius:14px;padding:16px;margin-bottom:14px;text-align:center;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:28px;font-weight:700;color:' + sc.color + ';display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">';
  html += '<span>' + aFrac + '</span>' + opDisplay + '<span>' + bVal + '</span>';
  html += '<span style="color:#6B7280;font-size:20px;">=</span>';
  html += '<span>' + formatFrac(sc.resN + '/' + sc.resD) + '</span></div>';
  html += '</div>';

  sc.steps.forEach(function(s, si) {
    html += '<div style="display:flex;gap:10px;margin-bottom:10px;align-items:flex-start;">';
    html += '<div style="width:26px;height:26px;border-radius:50%;background:' + sc.color + ';color:#fff;display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-weight:700;font-size:13px;flex-shrink:0;">' + (si+1) + '</div>';
    html += '<div style="font-size:14px;color:#374151;padding-top:3px;line-height:1.7;">' + s + '</div></div>';
  });

  html += '<div style="background:' + sc.color + ';color:#fff;border-radius:12px;padding:12px 16px;text-align:center;font-family:Mitr,sans-serif;font-size:17px;font-weight:700;margin-top:8px;">';
  html += 'คำตอบ: ' + sc.resText + '</div>';
  html += '</div></div>'; // close grid

  // Quiz section
  html += '<div style="padding:22px 24px;background:#F9FAFB;border-top:1px solid #E5E7EB;">';
  html += '<div style="font-family:Mitr,sans-serif;font-size:15px;font-weight:700;color:#374151;margin-bottom:14px;">✏️ ทดสอบความเข้าใจ — ' + sc.question + '</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;" id="' + modeKey + sc.id + 'choices">';
  sc.choices.forEach(function(ch, ci) {
    var isAnswered = answered[sc.id] !== undefined;
    var isCorrect = ci === sc.correct;
    var wasChosen = answered[sc.id] === ci;
    var btnStyle = 'padding:12px 14px;border-radius:12px;border:2px solid #E5E7EB;background:#fff;';
    btnStyle += 'font-family:Mitr,sans-serif;font-size:16px;font-weight:600;cursor:pointer;text-align:left;';
    btnStyle += 'transition:all .18s;display:flex;align-items:center;gap:8px;';
    if (isAnswered) {
      btnStyle += 'cursor:default;';
      if (isCorrect) btnStyle += 'border-color:#22C55E;background:#F0FDF4;color:#15803D;';
      else if (wasChosen) btnStyle += 'border-color:#EF4444;background:#FEF2F2;color:#DC2626;';
      else btnStyle += 'color:#9CA3AF;';
    }
    var icon = isAnswered ? (isCorrect ? '✅' : (wasChosen ? '❌' : '')) : '';
    var disabled = isAnswered ? 'disabled' : '';
    html += '<button ' + disabled + ' style="' + btnStyle + '" onclick="answerLife(\'' + modeKey + '\',\'' + sc.id + '\',' + ci + ',' + sc.correct + ')">';
    html += '<span style="width:24px;height:24px;border-radius:50%;border:2px solid currentColor;display:inline-flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0;">' + 'ABCD'[ci] + '</span>';
    html += ch + (icon ? ' ' + icon : '');
    html += '</button>';
  });
  html += '</div>';

  if (answered[sc.id] !== undefined) {
    var correct = answered[sc.id] === sc.correct;
    html += '<div style="margin-top:12px;padding:12px 16px;border-radius:10px;font-size:14px;';
    if (correct) html += 'background:#F0FDF4;color:#15803D;border:1px solid #86EFAC;">';
    else html += 'background:#FEF2F2;color:#DC2626;border:1px solid #FECACA;">';
    html += (correct ? '✅ ถูกต้อง! ' : '❌ ไม่ถูก — เฉลย: ') + sc.explain + '</div>';
  }

  html += '</div></div>'; // close quiz and card
  return html;
}

function buildLifeVisual(sc) {
  var html = '';
  var color = sc.color;

  if (sc.visual === 'pizza') {
    // Pizza SVG - show fractions as pizza slices
    var an = sc.an || 3, ad = sc.ad || 12, bn = sc.bn || 4, bd = sc.bd || 12;
    html += '<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;">';
    html += '<div style="text-align:center;">' + buildPizzaSVGInline(ad, an, color, 80) + '<p style="font-family:Mitr,sans-serif;font-size:12px;margin-top:4px;color:' + color + ';">' + sc.a + '</p></div>';
    html += '<div style="font-family:Mitr,sans-serif;font-size:24px;font-weight:700;color:' + color + ';align-self:center;">' + (sc.op||'+') + '</div>';
    html += '<div style="text-align:center;">' + buildPizzaSVGInline(bd, bn, '#0D9488', 80) + '<p style="font-family:Mitr,sans-serif;font-size:12px;margin-top:4px;color:#0D9488;">' + sc.b + '</p></div>';
    html += '<div style="font-family:Mitr,sans-serif;font-size:24px;font-weight:700;color:#374151;align-self:center;">=</div>';
    html += '<div style="text-align:center;">' + buildPizzaSVGInline(sc.resD, Math.min(sc.resN,sc.resD), color, 80) + '<p style="font-family:Mitr,sans-serif;font-size:12px;margin-top:4px;color:' + color + ';">' + sc.resText + '</p></div>';
    html += '</div>';
  } else if (sc.visual === 'bar') {
    // Fraction bar visuals
    html += buildBarViz(sc.a, color, 'ก้อนที่ 1');
    html += buildBarViz(sc.b, '#0D9488', 'ก้อนที่ 2');
    html += '<div style="font-family:Mitr,sans-serif;font-size:13px;color:#6B7280;margin:6px 0;">รวม:</div>';
    html += buildBarViz(sc.resN+'/'+sc.resD, color, 'รวม');
    if (sc.resN > sc.resD) {
      html += '<p style="font-size:12px;color:' + color + ';font-weight:600;margin-top:6px;">⚠️ เกิน 1 ก้อน!</p>';
    }
  } else if (sc.visual === 'tank') {
    var pct = Math.round((sc.an/sc.ad)*100);
    var bPct = Math.round((sc.bn/sc.bd)*100);
    var resPct = Math.round((sc.resN/sc.resD)*100);
    html += '<div style="display:flex;gap:14px;justify-content:center;align-items:flex-end;">';
    html += buildTankViz(pct, color, sc.a);
    html += '<div style="font-family:Mitr,sans-serif;font-size:20px;color:' + color + ';align-self:center;">' + (sc.op||'-') + '</div>';
    html += buildTankViz(bPct, '#DC2626', sc.b);
    html += '<div style="font-family:Mitr,sans-serif;font-size:20px;color:#374151;align-self:center;">=</div>';
    html += buildTankViz(resPct, color, sc.resText);
    html += '</div>';
  } else if (sc.visual === 'track') {
    var tPct = Math.round((sc.resN/sc.resD/sc.b)*100);
    if(isNaN(tPct)) tPct = 75;
    html += '<div style="margin:8px 0;">';
    html += '<div style="height:30px;background:#E5E7EB;border-radius:15px;overflow:hidden;position:relative;">';
    html += '<div style="width:' + tPct + '%;height:100%;background:' + color + ';border-radius:15px;display:flex;align-items:center;padding-left:10px;">';
    html += '<span style="font-family:Mitr,sans-serif;font-size:12px;font-weight:700;color:#fff;">' + sc.resText + '</span></div></div>';
    html += '<div style="display:flex;justify-content:space-between;font-size:11px;color:#6B7280;margin-top:4px;"><span>🚦 เริ่ม</span><span>🏁 ' + sc.b + ' กม.</span></div>';
    html += '</div>';
    html += '<div style="margin-top:10px;background:' + sc.bg + ';border:1.5px solid ' + sc.border + ';border-radius:10px;padding:10px 14px;">';
    html += '<div style="font-size:13px;color:#374151;">' + sc.a + ' × ' + sc.b + ' กม. = <b style="color:' + color + ';font-size:16px;">' + sc.resText + '</b></div>';
    html += '</div>';
  } else if (sc.visual === 'money') {
    var total = sc.total || 240;
    var disc = sc.resN;
    var pay = total - disc;
    var discPct = Math.round(disc/total*100);
    html += '<div>';
    html += '<div style="margin-bottom:8px;"><div style="font-size:12px;color:#6B7280;margin-bottom:3px;">ราคาเต็ม: ' + total + ' บาท</div>';
    html += '<div style="height:28px;background:#E5E7EB;border-radius:8px;overflow:hidden;display:flex;">';
    html += '<div style="width:' + discPct + '%;background:#EF4444;display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">ลด ' + disc + '฿</div>';
    html += '<div style="flex:1;background:' + color + ';display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">จ่าย ' + pay + '฿</div>';
    html += '</div></div>';
    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">';
    html += '<div style="background:#FEF2F2;border-radius:8px;padding:8px;text-align:center;"><div style="font-size:11px;color:#6B7280;">ส่วนลด</div><div style="font-family:Mitr,sans-serif;font-size:18px;font-weight:700;color:#DC2626;">' + disc + ' บาท</div></div>';
    html += '<div style="background:' + sc.bg + ';border-radius:8px;padding:8px;text-align:center;"><div style="font-size:11px;color:#6B7280;">จ่ายจริง</div><div style="font-family:Mitr,sans-serif;font-size:18px;font-weight:700;color:' + color + ';">' + pay + ' บาท</div></div>';
    html += '</div></div>';
  } else if (sc.visual === 'choco') {
    html += '<div style="display:flex;gap:3px;flex-wrap:wrap;margin:8px 0;">';
    var total = 6;
    for (var c = 0; c < total; c++) {
      var shade = c === 0 ? color : (c < 3 ? '#D1D5DB' : '#E5E7EB');
      html += '<div style="width:28px;height:44px;background:' + shade + ';border-radius:4px;border:2px solid ' + (c===0?color:'#9CA3AF') + ';"></div>';
    }
    html += '</div>';
    html += '<p style="font-size:12px;color:#6B7280;margin-top:6px;">½ แท่ง ÷ 3 คน = ⅙ แท่ง/คน</p>';
    html += '<div style="background:' + sc.bg + ';border-radius:10px;padding:10px;margin-top:8px;">';
    html += '<div style="font-family:Mitr,sans-serif;font-size:14px;font-weight:600;color:' + color + ';">แต่ละคนได้ 1 จาก 6 ช่อง = ⅙</div>';
    html += '</div>';
  } else if (sc.visual === 'ribbon') {
    var pieces = 4;
    html += '<div style="margin:8px 0;">';
    html += '<div style="font-size:12px;color:#6B7280;margin-bottom:6px;">ริบบิ้น ⅔ เมตร → แบ่งชิ้นละ ⅙ เมตร</div>';
    html += '<div style="display:flex;height:28px;border-radius:14px;overflow:hidden;border:2px solid ' + color + ';">';
    for (var r = 0; r < pieces; r++) {
      var pieceColor = r % 2 === 0 ? color : sc.border;
      html += '<div style="flex:1;background:' + pieceColor + ';border-right:' + (r<pieces-1?'2px solid #fff':'none') + ';display:flex;align-items:center;justify-content:center;">';
      html += '<span style="font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">' + (r+1) + '</span></div>';
    }
    html += '</div>';
    html += '<div style="font-family:Mitr,sans-serif;font-size:14px;font-weight:700;color:' + color + ';margin-top:8px;">ได้ ' + pieces + ' ชิ้น</div></div>';
  } else if (sc.visual === 'cup') {
    var fullPct = 75;
    var halfPct = 37.5;
    html += '<div style="display:flex;gap:16px;justify-content:center;">';
    html += buildCupViz(fullPct, '#D1D5DB', '¾ ถ้วย (สูตรเต็ม)');
    html += '<div style="font-family:Mitr,sans-serif;font-size:18px;align-self:center;color:#374151;">→</div>';
    html += buildCupViz(halfPct, color, '⅜ ถ้วย (ครึ่งสูตร)');
    html += '</div>';
  } else if (sc.visual === 'clock') {
    // Simple clock-like pie
    html += '<div style="text-align:center;">';
    html += buildClockViz(sc.resN, sc.resD, color);
    html += '<p style="font-family:Mitr,sans-serif;font-size:13px;font-weight:600;color:' + color + ';margin-top:8px;">' + sc.resText + '</p>';
    html += '</div>';
  } else if (sc.visual === 'rope') {
    html += buildBarViz(sc.a, '#6B7280', 'เชือกทั้งหมด (' + sc.a + ' ม.)');
    html += buildBarViz(sc.b, '#DC2626', 'ตัดออก (' + sc.b + ' ม.)');
    html += '<div style="font-size:12px;color:#6B7280;margin:4px 0;">เหลือ:</div>';
    html += buildBarViz(sc.resN+'/'+sc.resD, color, sc.resText);
  }
  return html;
}

function buildBarViz(frac, color, label) {
  var parts = frac.toString().split('/');
  var n = parseInt(parts[0]), d = parseInt(parts[1])||1;
  var pct = Math.min(100, Math.round(n/d*100));
  return '<div style="margin-bottom:8px;">' +
    '<div style="font-size:11px;color:#6B7280;margin-bottom:3px;">' + label + '</div>' +
    '<div style="height:26px;background:#F3F4F6;border-radius:8px;overflow:hidden;">' +
    '<div style="width:' + pct + '%;height:100%;background:' + color + ';border-radius:8px;display:flex;align-items:center;padding-left:8px;">' +
    '<span style="font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:#fff;">' + frac + '</span></div></div></div>';
}

function buildTankViz(pct, color, label) {
  return '<div style="text-align:center;">' +
    '<div style="width:50px;height:90px;border:2.5px solid ' + color + ';border-radius:6px;position:relative;overflow:hidden;background:#F9FAFB;">' +
    '<div style="position:absolute;bottom:0;left:0;right:0;height:' + pct + '%;background:' + color + ';opacity:.75;"></div>' +
    '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Mitr,sans-serif;font-size:11px;font-weight:700;color:' + color + ';">' + pct + '%</div></div>' +
    '<p style="font-family:Mitr,sans-serif;font-size:11px;margin-top:4px;color:' + color + ';">' + label + '</p></div>';
}

function buildCupViz(pct, color, label) {
  return '<div style="text-align:center;">' +
    '<div style="width:46px;height:70px;border:2.5px solid ' + color + ';border-radius:4px 4px 8px 8px;position:relative;overflow:hidden;background:#F9FAFB;">' +
    '<div style="position:absolute;bottom:0;left:0;right:0;height:' + pct + '%;background:' + color + ';opacity:.8;"></div></div>' +
    '<p style="font-size:10px;color:#6B7280;margin-top:4px;max-width:56px;">' + label + '</p></div>';
}

function buildPizzaSVGInline(slices, filled, color, size) {
  var cx = size/2, cy = size/2, r = size/2 - 4;
  var paths = '';
  for (var i = 0; i < slices; i++) {
    var a1 = (i/slices)*2*Math.PI - Math.PI/2;
    var a2 = ((i+1)/slices)*2*Math.PI - Math.PI/2;
    var x1 = cx+r*Math.cos(a1), y1 = cy+r*Math.sin(a1);
    var x2 = cx+r*Math.cos(a2), y2 = cy+r*Math.sin(a2);
    var large = (a2-a1) > Math.PI ? 1 : 0;
    if (i < filled) {
      paths += '<path d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ',0,' + large + ',1,' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + color + '" opacity=".85"/>';
    }
    paths += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x1.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#D97706" stroke-width="1"/>';
  }
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>' +
    paths +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r*0.12) + '" fill="#D97706"/>' +
    '</svg>';
}

function buildClockViz(n, d, color) {
  var angle = (n/d)*2*Math.PI - Math.PI/2;
  var cx = 50, cy = 50, r = 44;
  var ex = cx+r*Math.cos(angle), ey = cy+r*Math.sin(angle);
  var large = (n/d) > 0.5 ? 1 : 0;
  var path = 'M' + cx + ',' + cy + ' L' + cx + ',' + (cy-r) + ' A' + r + ',' + r + ',0,' + large + ',1,' + ex.toFixed(1) + ',' + ey.toFixed(1) + ' Z';
  return '<svg width="100" height="100" viewBox="0 0 100 100">' +
    '<circle cx="50" cy="50" r="44" fill="#F3F4F6" stroke="#E5E7EB" stroke-width="1.5"/>' +
    '<path d="' + path + '" fill="' + color + '" opacity=".85"/>' +
    '<circle cx="50" cy="50" r="6" fill="#fff" stroke="' + color + '" stroke-width="2"/>' +
    '</svg>';
}

function formatFrac(str) {
  var parts = str.toString().split('/');
  if (parts.length === 1) return str;
  var n = parts[0], d = parts[1];
  if (d === '1') return n;
  return '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;font-family:Mitr,sans-serif;font-weight:700;margin:0 2px;">' +
    '<span style="border-bottom:2.5px solid currentColor;padding:1px 4px;font-size:.9em;">' + n + '</span>' +
    '<span style="padding:1px 4px;font-size:.9em;">' + d + '</span></span>';
}

function toggleLifeScene(mode, idx) {
  var panels, btns, scenes, active;
  if (mode === 'add') {
    scenes = addScenes;
    if (addActiveScene === idx) { addActiveScene = -1; } else { addActiveScene = idx; }
    active = addActiveScene;
  } else {
    scenes = mulScenes;
    if (mulActiveScene === idx) { mulActiveScene = -1; } else { mulActiveScene = idx; }
    active = mulActiveScene;
  }
  for (var i = 0; i < scenes.length; i++) {
    var panel = document.getElementById(mode + 'panel' + i);
    var btn = document.getElementById(mode + 'btn' + i);
    if (panel) panel.style.display = (i === active) ? 'block' : 'none';
    if (btn) {
      if (i === active) {
        btn.style.background = scenes[i].color;
        btn.style.color = '#fff';
        btn.style.borderColor = scenes[i].color;
        btn.style.transform = 'translateY(-2px)';
        btn.style.boxShadow = '0 6px 20px rgba(0,0,0,.15)';
      } else {
        btn.style.background = '#fff';
        btn.style.color = '#374151';
        btn.style.borderColor = '#E5E7EB';
        btn.style.transform = '';
        btn.style.boxShadow = '';
      }
    }
  }
}

function answerLife(mode, scId, chosen, correct) {
  var answered, scenes;
  if (mode === 'add') { answered = addAnswered; scenes = addScenes; }
  else { answered = mulAnswered; scenes = mulScenes; }
  if (answered[scId] !== undefined) return;
  answered[scId] = chosen;

  var sc = null, idx = -1;
  for (var i = 0; i < scenes.length; i++) { if (scenes[i].id === scId) { sc = scenes[i]; idx = i; break; } }
  if (!sc) return;

  // Rebuild panel to show answer state
  var panel = document.getElementById(mode + 'panel' + idx);
  if (panel) {
    panel.innerHTML = buildLifePanel(sc, mode, idx);
  }
}

// ── INIT LIFE SECTIONS ──
buildLifeSection(addScenes, 'addLifeWrap', 'add');
buildLifeSection(mulScenes, 'mulLifeWrap', 'mul');

// ──────────── GCD / LCM ────────────────
function switchGL(idx) {
  [0,1,2].forEach(function(i) {
    var el = document.getElementById('gl'+i);
    var btn = document.getElementById('glt'+i);
    if (el) el.style.display = (i === idx) ? 'block' : 'none';
    if (!btn) return;
    if (i === idx) {
      btn.style.background = '#F97316';
      btn.style.color = '#fff';
      btn.style.borderColor = '#F97316';
    } else {
      btn.style.background = '#fff';
      btn.style.color = '#6B7280';
      btn.style.borderColor = '#E5E7EB';
    }
  });
  if (idx === 2) calcGL();
}

function gcdCalc(a, b) {
  while (b !== 0) { var t = b; b = a % b; a = t; }
  return a;
}
function lcmCalc(a, b) { return (a * b) / gcdCalc(a, b); }

function primeFactors(n) {
  var factors = [];
  var d = 2;
  while (n > 1) {
    while (n % d === 0) { factors.push(d); n = Math.floor(n / d); }
    d++;
    if (d * d > n && n > 1) { factors.push(n); break; }
  }
  return factors;
}

function factorMap(n) {
  var fs = primeFactors(n);
  var map = {};
  fs.forEach(function(f) { map[f] = (map[f] || 0) + 1; });
  return map;
}

function setGL(a, b) {
  document.getElementById('glA').value = a;
  document.getElementById('glB').value = b;
  calcGL();
}

function calcGL() {
  var a = parseInt(document.getElementById('glA').value) || 1;
  var b = parseInt(document.getElementById('glB').value) || 1;
  if (a < 1) a = 1; if (b < 1) b = 1;
  if (a > 200) a = 200; if (b > 200) b = 200;

  var g = gcdCalc(a, b);
  var l = lcmCalc(a, b);

  document.getElementById('glGCD').textContent = g;
  document.getElementById('glLCM').textContent = l;

  // Notes
  var gNote = g === 1 ? 'เฉพาะต่อกัน — เศษส่วนอย่างต่ำแล้ว' : 'ใช้ทำเศษส่วนอย่างต่ำ';
  document.getElementById('glGCDNote').textContent = gNote;
  document.getElementById('glLCMNote').textContent = 'ใช้ทำส่วนให้เท่ากันก่อนบวก/ลบ';

  // GCD steps (factor listing method for small numbers, prime factorization for larger)
  var gcdSteps = '';
  var mapA = factorMap(a);
  var mapB = factorMap(b);
  var allPrimes = [];
  Object.keys(mapA).forEach(function(k) { if (allPrimes.indexOf(+k) < 0) allPrimes.push(+k); });
  Object.keys(mapB).forEach(function(k) { if (allPrimes.indexOf(+k) < 0) allPrimes.push(+k); });
  allPrimes.sort(function(x,y){ return x-y; });

  // Build factor expressions
  function toFactorStr(map) {
    var parts = [];
    allPrimes.forEach(function(p) {
      if (map[p]) parts.push(map[p] > 1 ? p + '\u00B2' + (map[p] > 2 ? '\u2070\u2071\u2072\u2073\u2074'.charAt(map[p]-3) : '') : p);
    });
    return parts.join(' \u00D7 ') || '1';
  }

  var exprA = Object.keys(mapA).sort().map(function(p) { return mapA[p]>1 ? p+'^'+mapA[p] : p; }).join(' × ');
  var exprB = Object.keys(mapB).sort().map(function(p) { return mapB[p]>1 ? p+'^'+mapB[p] : p; }).join(' × ');

  gcdSteps += a + ' = ' + (exprA || '1') + '\n';
  gcdSteps += b + ' = ' + (exprB || '1') + '\n';

  var gcdParts = [];
  allPrimes.forEach(function(p) {
    if (mapA[p] && mapB[p]) {
      var minPow = Math.min(mapA[p], mapB[p]);
      gcdParts.push(minPow > 1 ? p + '^' + minPow : String(p));
    }
  });
  gcdSteps += 'ตัวประกอบร่วม (เลือกยกกำลังน้อย): ' + (gcdParts.join(' × ') || 'ไม่มี') + '\n';
  gcdSteps += 'ห.ร.ม.(' + a + ', ' + b + ') = ' + g;
  document.getElementById('glGCDSteps').innerHTML = gcdSteps.replace(/\n/g, '<br>');

  // LCM steps (using formula)
  var lcmSteps = '';
  lcmSteps += 'ห.ร.ม.(' + a + ', ' + b + ') = ' + g + '\n';
  lcmSteps += 'ค.ร.น. = (' + a + ' × ' + b + ') ÷ ' + g + '\n';
  lcmSteps += '= ' + (a * b) + ' ÷ ' + g + '\n';
  lcmSteps += 'ค.ร.น.(' + a + ', ' + b + ') = ' + l;
  document.getElementById('glLCMSteps').innerHTML = lcmSteps.replace(/\n/g, '<br>');

  // Factor visualization (Venn-like)
  var onlyA = [], common = [], onlyB = [];
  allPrimes.forEach(function(p) {
    var pa = mapA[p] || 0, pb = mapB[p] || 0;
    var shared = Math.min(pa, pb);
    for (var i = 0; i < shared; i++) common.push(p);
    for (var i = shared; i < pa; i++) onlyA.push(p);
    for (var i = shared; i < pb; i++) onlyB.push(p);
  });
  var vizHTML = '<div style="display:flex;gap:0;align-items:center;flex-wrap:wrap;min-width:240px;">';
  vizHTML += '<div style="flex:1;min-width:80px;background:#FEF9C3;border-radius:12px 0 0 12px;padding:12px;text-align:center;border:2px solid #FDE047;">';
  vizHTML += '<div style="font-size:11px;color:#854D0E;font-weight:700;margin-bottom:6px;font-family:Mitr,sans-serif;">' + a + ' เท่านั้น</div>';
  vizHTML += '<div style="font-size:16px;font-weight:700;color:#CA8A04;font-family:Mitr,sans-serif;">' + (onlyA.join(', ') || '—') + '</div></div>';
  vizHTML += '<div style="flex:1;min-width:90px;background:#FFF9C2;border:2px solid #F97316;border-left:none;border-right:none;padding:12px;text-align:center;z-index:1;">';
  vizHTML += '<div style="font-size:11px;color:#C2410C;font-weight:700;margin-bottom:6px;font-family:Mitr,sans-serif;">ร่วมกัน ← ห.ร.ม.</div>';
  vizHTML += '<div style="font-size:18px;font-weight:700;color:#F97316;font-family:Mitr,sans-serif;">' + (common.join(', ') || '—') + '</div>';
  vizHTML += '<div style="font-size:11px;color:#F97316;margin-top:4px;font-family:Mitr,sans-serif;">= ' + g + '</div></div>';
  vizHTML += '<div style="flex:1;min-width:80px;background:#DCFCE7;border-radius:0 12px 12px 0;padding:12px;text-align:center;border:2px solid #86EFAC;border-left:none;">';
  vizHTML += '<div style="font-size:11px;color:#14532D;font-weight:700;margin-bottom:6px;font-family:Mitr,sans-serif;">' + b + ' เท่านั้น</div>';
  vizHTML += '<div style="font-size:16px;font-weight:700;color:#16A34A;font-family:Mitr,sans-serif;">' + (onlyB.join(', ') || '—') + '</div></div>';
  vizHTML += '</div>';
  vizHTML += '<div style="margin-top:10px;font-size:13px;color:#6B7280;font-family:Mitr,sans-serif;">ค.ร.น. = ทั้งหมด = ' + ([].concat(onlyA,common,onlyB).join(' × ') || '1') + ' = ' + l + '</div>';
  document.getElementById('glFactorViz').innerHTML = vizHTML;

  // Usage
  var usageHTML = '';
  usageHTML += '<b>ทำเศษส่วนอย่างต่ำ:</b> ';
  if (g > 1) {
    usageHTML += '<span style="color:#1D4ED8;">ตัวอย่าง ' + a + '/' + b + ' ÷ ' + g + '/' + g + ' = ' + (a/g) + '/' + (b/g) + '</span><br>';
  } else {
    usageHTML += a + '/' + b + ' อยู่ในรูปอย่างต่ำแล้ว (ห.ร.ม.=1)<br>';
  }
  usageHTML += '<b>ทำส่วนให้เท่ากัน:</b> ';
  usageHTML += '<span style="color:#16A34A;">ใช้ ค.ร.น.=' + l + ' เป็นส่วนร่วม<br>';
  usageHTML += '1/' + a + ' → ' + (l/a) + '/' + l + ' &nbsp;|&nbsp; 1/' + b + ' → ' + (l/b) + '/' + l + '</span>';
  document.getElementById('glUsage').innerHTML = usageHTML;
}
calcGL();

// ──────────── TYPE-IN PRACTICE ────────
const typeIns=[
  {q:'²⁄₇ + ³⁄₇ = ?', hint:'บวกเฉพาะเศษ', ans:'5/7', alts:['⁵⁄₇']},
  {q:'⅚ − ⅙ = ?', hint:'ลบเฉพาะเศษ', ans:'4/6', alts:['2/3','⅔','4/6']},
  {q:'¼ + ½ = ?', hint:'ค.ร.น.=4', ans:'3/4', alts:['¾','3/4']},
  {q:'¾ ของ 24 = ?', hint:'24÷4×3', ans:'18', alts:['18']},
  {q:'⅔ × ¾ = ?', hint:'คูณเศษ×เศษ, ส่วน×ส่วน แล้วทำอย่างต่ำ', ans:'1/2', alts:['½','1/2','6/12']},
  {q:'1⅓ + 2⅙ = ?', hint:'แปลงเป็นเศษเกิน: ⁴⁄₃ + ¹³⁄₆', ans:'3 1/2', alts:['3½','7/2','3.5','3 1/2']},
];
function buildTypeIn(){
  const c=document.getElementById('typeInContainer');c.innerHTML='';
  typeIns.forEach((q,i)=>{
    c.innerHTML+=`
    <div class="input-q" id="iq${i}">
      <div class="qnum-tag">ข้อ ${i+1}</div>
      <h4>${q.q} <span style="font-size:13px;color:#6B7280;font-weight:400;">(คำใบ้: ${q.hint})</span></h4>
      <div class="ans-row">
        <input class="ans-input" id="ia${i}" placeholder="คำตอบ" onkeydown="if(event.key==='Enter')chkType(${i})">
        <button class="check-btn" id="ib${i}" onclick="chkType(${i})">ตรวจ</button>
        <span id="if${i}" style="font-size:13.5px;"></span>
      </div>
    </div>`;
  });
}
function normalize(s){return s.trim().replace(/\s+/g,' ').toLowerCase();}
function chkType(i){
  const inp=document.getElementById('ia'+i);
  const fb=document.getElementById('if'+i);
  const btn=document.getElementById('ib'+i);
  const val=normalize(inp.value);
  const q=typeIns[i];
  const correct=q.alts.some(a=>normalize(a)===val)||normalize(q.ans)===val;
  inp.classList.remove('ok','no');
  if(correct){inp.classList.add('ok');fb.style.color='#16A34A';fb.textContent='✅ ถูกต้อง!';}
  else{inp.classList.add('no');fb.style.color='#DC2626';fb.textContent=`❌ ผิด — เฉลย: ${q.ans}`;}
  btn.disabled=true;inp.disabled=true;
}
buildTypeIn();

// ──────────── DRAG & DROP ─────────────
const dragItems=[
  {label:'⅙',val:1/6},{label:'⅓',val:1/3},{label:'½',val:0.5},{label:'⅔',val:2/3},{label:'¾',val:0.75}
];
const shuffled=[...dragItems].sort(()=>Math.random()-.5);
const dzContent=[null,null,null,null,null];
let dragging=null;
function buildDrag(){
  const pool=document.getElementById('dragPool');pool.innerHTML='';
  shuffled.forEach((it,i)=>{
    const d=document.createElement('div');
    d.className='drag-item';d.textContent=it.label;d.dataset.idx=i;
    d.draggable=true;
    d.addEventListener('dragstart',e=>{dragging=i;d.classList.add('dragging');});
    d.addEventListener('dragend',()=>d.classList.remove('dragging'));
    pool.appendChild(d);
  });
}
function dzOver(e,zi){e.preventDefault();document.getElementById('dz'+zi).classList.add('over');}
function dzLeave(zi){document.getElementById('dz'+zi).classList.remove('over');}
function dzDrop(e,zi){
  e.preventDefault();dzLeave(zi);
  if(dragging===null)return;
  dzContent[zi]=dragging;
  const dz=document.getElementById('dz'+zi);dz.innerHTML='';
  const chip=document.createElement('div');chip.className='drag-item';chip.style.cursor='default';
  chip.textContent=shuffled[dragging].label;dz.appendChild(chip);
  dragging=null;
}
function checkDrag(){
  const sorted=[...dragItems].sort((a,b)=>a.val-b.val);
  let ok=true;
  for(let i=0;i<5;i++){
    if(dzContent[i]===null){document.getElementById('dragResult').innerHTML='<span style="color:#F97316;">⚠️ ยังไม่ครบ กรุณาลากให้ครบ 5 ช่อง</span>';return;}
    if(Math.abs(shuffled[dzContent[i]].val-sorted[i].val)>0.001)ok=false;
  }
  document.getElementById('dragResult').innerHTML=ok
    ?'<span style="color:#16A34A;font-weight:700;">✅ ถูกต้อง! เรียงจากน้อยไปมาก: ⅙ < ⅓ < ½ < ⅔ < ¾</span>'
    :'<span style="color:#DC2626;font-weight:700;">❌ ไม่ถูก เฉลย: ⅙, ⅓, ½, ⅔, ¾</span>';
}
function resetDrag(){
  dzContent.fill(null);
  for(let i=0;i<5;i++){const dz=document.getElementById('dz'+i);dz.innerHTML=`<span style="color:#6B7280;font-size:12px;">ที่ ${i+1}</span>`;}
  document.getElementById('dragResult').innerHTML='';
  buildDrag();
  setTimeout(initTouchDrag,50);
initTouchDrag();
}
buildDrag();
initTouchDrag();


// iOS Safari touch-based drag & drop fallback
function initTouchDrag() {
  var items = document.querySelectorAll('.drag-item');
  items.forEach(function(item) {
    var touchClone = null;
    item.addEventListener('touchstart', function(e) {
      var touch = e.touches[0];
      var rect = item.getBoundingClientRect();
      touchClone = item.cloneNode(true);
      touchClone.style.cssText = 'position:fixed;z-index:9999;opacity:0.85;pointer-events:none;border:2px solid #F97316;background:#FFF7ED;padding:10px 20px;border-radius:10px;font-family:Mitr,sans-serif;font-size:16px;font-weight:700;';
      touchClone.style.left = (touch.clientX - rect.width/2) + 'px';
      touchClone.style.top = (touch.clientY - rect.height/2) + 'px';
      document.body.appendChild(touchClone);
      item._dragIdx = parseInt(item.dataset.idx);
    }, {passive: true});
    item.addEventListener('touchmove', function(e) {
      e.preventDefault();
      if (!touchClone) return;
      var touch = e.touches[0];
      touchClone.style.left = (touch.clientX - 50) + 'px';
      touchClone.style.top = (touch.clientY - 25) + 'px';
    }, {passive: false});
    item.addEventListener('touchend', function(e) {
      if (touchClone) { document.body.removeChild(touchClone); touchClone = null; }
      var touch = e.changedTouches[0];
      for (var i = 0; i < 5; i++) {
        var dz = document.getElementById('dz' + i);
        if (!dz) continue;
        var rect = dz.getBoundingClientRect();
        if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
            touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
          dragging = item._dragIdx;
          dzDrop(e, i);
          break;
        }
      }
    }, {passive: true});
  });
}

// ──────────── WORD PROBLEMS ───────────
const wordProbs=[
  {q:'🍕 พิซซ่า 1 ถาด แบ่ง 8 ชิ้น ครอบครัวกิน 3 ชิ้น แล้วเพื่อนกิน 2 ชิ้น เหลือเศษส่วนเท่าใด?',ch:['³⁄₈','⅜','⅝','³⁄₁₆'],a:2,ex:'กิน 3+2=5 ชิ้น เหลือ 8−5=3 ชิ้น... เดี๋ยว! เหลือ 3 จาก 8 → ⅜ แต่ถามว่าเหลือ → 8−5=3 → ³⁄₈'},
  {q:'🏃 นักวิ่งวิ่งไป ¾ ของ 20 กม. แล้วหยุดพัก แล้ววิ่งต่ออีก ⅕ ของ 20 กม. รวมวิ่งกี่กม.?',ch:['15 กม.','16 กม.','17 กม.','19 กม.'],a:2,ex:'¾×20=15, ⅕×20=4 → 15+4=19... ขอแก้: 19 กม.'},
  {q:'💧 ถังน้ำจุ 60 ลิตร มีน้ำอยู่ ⅔ เติมเพิ่มอีก ¼ ของถัง ตอนนี้มีน้ำกี่ลิตร?',ch:['40 ลิตร','45 ลิตร','50 ลิตร','55 ลิตร'],a:2,ex:'⅔×60=40 ลิตร, ¼×60=15 ลิตร, 40+15=55... → 55 ลิตร'},
  {q:'📦 เชือก 2½ เมตร ตัดออก ¾ เมตร เหลือกี่เมตร?',ch:['1¾ เมตร','1½ เมตร','2¼ เมตร','1¼ เมตร'],a:0,ex:'2½−¾ = ⁵⁄₂−¾ = ¹⁰⁄₄−³⁄₄ = ⁷⁄₄ = 1¾ เมตร'},
  {q:'🎂 เค้กหนัก 1 กก. แบ่งให้เพื่อน ⅖ กก. ให้น้อง 3/10 กก. ที่เหลือแม่กิน แม่ได้เท่าใด?',ch:['⅒ กก.','3/10 กก.','⅕ กก.','¼ กก.'],a:1,ex:'⅖+3/10 = 4/10+3/10 = 7/10 เหลือ 10/10−7/10=3/10 กก.'},
];
function buildWordProbs(){
  const c=document.getElementById('wordProbContainer');c.innerHTML='';
  wordProbs.forEach((q,qi)=>{
    const div=document.createElement('div');div.className='qb';div.id='wp'+qi;
    div.innerHTML=`<span class="qnum-tag">โจทย์ที่ ${qi+1}</span><h4>${q.q}</h4>
    <div class="qch">${q.ch.map((c,ci)=>`<button class="qbtn" onclick="ansW(${qi},${ci})"><span class="qlbl">${'ABCD'[ci]}</span>${c}</button>`).join('')}</div>
    <div class="qfb" id="wpf${qi}"></div>`;
    c.appendChild(div);
  });
}
function ansW(qi,ci){
  const q=wordProbs[qi];
  const btns=document.querySelectorAll(`#wp${qi} .qbtn`);
  btns.forEach(b=>b.disabled=true);
  btns[q.a].classList.add('cor');
  if(ci!==q.a)btns[ci].classList.add('wrg');
  const fb=document.getElementById('wpf'+qi);
  fb.className='qfb show '+(ci===q.a?'ok':'no');
  fb.textContent=(ci===q.a?'✅ ถูกต้อง! ':'❌ ไม่ถูก — เฉลย: ')+q.ex;
}
buildWordProbs();

// ──────────── QUIZ 20Q ────────────────
const Qs=[
  {q:'เศษส่วน ⁵⁄₈ เป็นประเภทใด?',ch:['เศษส่วนแท้','เศษเกิน','จำนวนคละ','ไม่ใช่เศษส่วน'],a:0,ex:'5<8 เศษน้อยกว่าส่วน = เศษส่วนแท้'},
  {q:'⁷⁄₃ เป็นจำนวนคละเท่าใด?',ch:['2⅓','3¼','1⁴⁄₃','2⅔'],a:0,ex:'7÷3=2 เศษ1 → 2⅓'},
  {q:'จำนวนคละ 4³⁄₅ เป็นเศษเกินเท่าใด?',ch:['¹²⁄₅','¹⁷⁄₅','²³⁄₅','²⁰⁄₅'],a:2,ex:'4×5+3=23 → ²³⁄₅'},
  {q:'เศษส่วนใดเท่ากับ ²⁄₃?',ch:['⁴⁄₉','⁶⁄₉','⁶⁄₈','³⁄₅'],a:1,ex:'2×3=6, 3×3=9 → ⁶⁄₉'},
  {q:'ทำ ¹²⁄₁₆ ให้เป็นอย่างต่ำ',ch:['³⁄₄','⁶⁄₈','²⁄₃','⁴⁄₅'],a:0,ex:'ห.ร.ม.=4 → 12÷4=3, 16÷4=4 = ³⁄₄'},
  {q:'เปรียบเทียบ ²⁄₅ กับ ³⁄₇',ch:['²⁄₅ > ³⁄₇','²⁄₅ < ³⁄₇','²⁄₅ = ³⁄₇','ไม่สามารถเปรียบได้'],a:1,ex:'ค.ร.น=35: ¹⁴⁄₃₅ < ¹⁵⁄₃₅ → ²⁄₅ < ³⁄₇'},
  {q:'เรียงจากน้อยไปมาก: ½, ⅓, ¾',ch:['½, ⅓, ¾','⅓, ½, ¾','¾, ½, ⅓','½, ¾, ⅓'],a:1,ex:'ค.ร.น=12: ⁴⁄₁₂ < ⁶⁄₁₂ < ⁹⁄₁₂ → ⅓<½<¾'},
  {q:'³⁄₇ + ²⁄₇ = ?',ch:['⁵⁄₁₄','⁶⁄₇','⁵⁄₇','1'],a:2,ex:'3+2=5, ส่วนไม่เปลี่ยน → ⁵⁄₇'},
  {q:'½ + ⅓ = ?',ch:['²⁄₆','⁵⁄₆','²⁄₅','³⁄₅'],a:1,ex:'ค.ร.น=6: ³⁄₆+²⁄₆=⁵⁄₆'},
  {q:'¾ − ¼ = ?',ch:['½','⅔','³⁄₈','²⁄₄'],a:0,ex:'3−1=2, ²⁄₄=½'},
  {q:'⅔ × ¾ = ?',ch:['⁵⁄₁₂','⁶⁄₁₂','½','³⁄₈'],a:2,ex:'2×3=6, 3×4=12 → ⁶⁄₁₂=½'},
  {q:'½ ÷ ¼ = ?',ch:['⅛','2','¼','4'],a:1,ex:'½×4=4/2=2'},
  {q:'1½ + 2¼ = ?',ch:['3¾','3½','3¼','4'],a:0,ex:'³⁄₂+⁹⁄₄=⁶⁄₄+⁹⁄₄=¹⁵⁄₄=3¾'},
  {q:'¾ ของ 20 = ?',ch:['10','12','15','18'],a:2,ex:'20÷4=5, 5×3=15'},
  {q:'⅔ ของ 30 = ?',ch:['10','15','18','20'],a:3,ex:'30÷3=10, 10×2=20'},
  {q:'พิซซ่า 1 ถาด แบ่ง 6 ชิ้น กิน 4 ชิ้น เหลือ (อย่างต่ำ)?',ch:['⁴⁄₆','⅓','³⁄₆','²⁄₆'],a:1,ex:'เหลือ 2/6 = ⅓'},
  {q:'ผ้า 3 เมตร ตัดไป 1⅓ เมตร เหลือ?',ch:['1⅓','1⅔','2','2⅓'],a:1,ex:'3−⁴⁄₃=⁹⁄₃−⁴⁄₃=⁵⁄₃=1⅔'},
  {q:'เศษส่วนใดอยู่บนเส้นจำนวนระหว่าง ½ และ ¾?',ch:['¼','⅛','⅔','⅞'],a:2,ex:'½=0.5, ⅔≈0.667, ¾=0.75 → ⅔อยู่ระหว่าง½และ¾'},
  {q:'⁴⁄₉ × ³⁄₈ = ? (ตัดออกก่อน)',ch:['¹²⁄₇₂','⅙','⅓','⅛'],a:1,ex:'ตัด 4/8 เหลือ 1/2, ตัด 3/9 เหลือ 1/3 → 1/2×1/3=1/6'},
  {q:'ถ้า N × ¾ = 12 แล้ว N = ?',ch:['8','9','16','18'],a:2,ex:'N = 12 ÷ ¾ = 12 × ⁴⁄₃ = 48/3 = 16'},
];

let qans=[],qsc=0;
function buildQuiz(){
  qans=new Array(Qs.length).fill(false);qsc=0;
  document.getElementById('score').style.display='none';
  const w=document.getElementById('quizWrap');w.innerHTML='';
  Qs.forEach((q,qi)=>{
    const d=document.createElement('div');d.className='qb';d.id='qq'+qi;
    d.innerHTML=`<span class="qnum-tag">ข้อ ${qi+1}</span><h4>${q.q}</h4>
    <div class="qch">${q.ch.map((c,ci)=>`<button class="qbtn" onclick="ansQ(${qi},${ci})"><span class="qlbl">${'ABCD'[ci]}</span>${c}</button>`).join('')}</div>
    <div class="qfb" id="qf${qi}"></div>`;
    w.appendChild(d);
  });
}
function ansQ(qi,ci){
  if(qans[qi])return;qans[qi]=true;
  const q=Qs[qi];
  const bl=document.getElementById('qq'+qi);
  const btns=bl.querySelectorAll('.qbtn');btns.forEach(b=>b.disabled=true);
  btns[q.a].classList.add('cor');
  if(ci!==q.a)btns[ci].classList.add('wrg');
  if(ci===q.a){qsc++;bl.classList.add('ok');}else bl.classList.add('no');
  const fb=document.getElementById('qf'+qi);
  fb.className='qfb show '+(ci===q.a?'ok':'no');
  fb.textContent=(ci===q.a?'✅ ถูกต้อง! ':'❌ ไม่ถูก — เฉลย: ')+q.ex;
  if(qans.every(Boolean))setTimeout(showScore,600);
}
function showScore(){
  const s=document.getElementById('score');s.style.display='block';
  document.getElementById('sBig').textContent=qsc+'/20';
  const msgs=[[0,8,'💪 ลองทบทวนบทเรียนใหม่'],[8,12,'👍 ดีขึ้นมาก!'],[12,15,'🌟 เก่งมาก!'],[15,18,'🏅 ยอดเยี่ยม!'],[18,21,'🏆 สมบูรณ์แบบ!']];
  const m=msgs.find(([lo,hi])=>qsc>=lo&&qsc<hi)||msgs[4];
  document.getElementById('sTitle').textContent=m[2];
  document.getElementById('sMsg').textContent=qsc>=18?'ผ่านฉลุย! เข้าใจเรื่องเศษส่วนครบถ้วน':qsc>=12?'เกือบสมบูรณ์แล้ว ลองทบทวนหัวข้อที่ผิด':'ลองทบทวนบทเรียนอีกครั้งแล้วมาทำใหม่นะ';
  try{s.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){s.scrollIntoView();}
}
function resetQuiz(){buildQuiz();smoothScrollTo(document.getElementById('sec-quiz').offsetTop-60);}
buildQuiz();
/* ── SERVICE WORKER REGISTRATION ── */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/sw.js')
      .then(function(reg) { console.log('[SW] Registered:', reg.scope); })
      .catch(function(err) { console.warn('[SW] Registration failed:', err); });
  });
}

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cart={};try{cart=JSON.parse(localStorage.mh||'{}')}catch(e){}
const price=p=>p==null?'Price on request':'KSh '+p.toLocaleString();
const lines=()=>MENU.filter(m=>cart[m.n]>0&&m.a);
const total=()=>lines().reduce((s,m)=>s+(m.p||0)*cart[m.n],0);
const subtotal=()=>lines().some(m=>m.p==null)?(total()?price(total())+' plus unpriced items':'To be confirmed'):price(total());
const card=m=>`<article class="dish">${m.i?`<div class="pic"><img src="img/${m.i}.webp" alt="${m.n}" loading="lazy"></div>`:''}<h3>${m.n}</h3><p>${m.d}</p><div class="row"><b>${price(m.p)}</b><button class="btn" data-add="${m.n}" ${m.a?'':'disabled'}>${m.a?'Add to order':'Sold out'}</button></div></article>`;
function render(){
 try{localStorage.mh=JSON.stringify(cart)}catch(e){}
 const n=lines().reduce((s,m)=>s+cart[m.n],0),bar=$('#bar');bar.hidden=!n||!!$('#cart');bar.textContent=`View order (${n})`;
 if($('#cart'))$('#cart').innerHTML=lines().map(m=>`<div class="line-item"><div><h3>${m.n}</h3>${price(m.p)} each</div><div class="qty"><button data-q="${m.n}" data-v="-1" aria-label="One less">−</button> ${cart[m.n]} <button data-q="${m.n}" data-v="1" aria-label="One more">+</button><button data-del="${m.n}">Remove</button></div><b>${m.p==null?'TBC':price(m.p*cart[m.n])}</b></div>`).join('')+(n?`<h2>Subtotal: ${subtotal()}</h2>`:'<p>Your order is empty.</p><a class="btn" href="menu.html">Browse the menu</a>');
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.add){cart[d.add]=(cart[d.add]||0)+1;b.textContent='Added';setTimeout(()=>b.textContent='Add to order',900)}
 else if(d.q)cart[d.q]=Math.max(0,cart[d.q]+ +d.v);else if(d.del)delete cart[d.del];else return;render()});
$$('[data-menu]').forEach(g=>g.innerHTML=g.dataset.menu.split(',').map(i=>card(MENU.find(m=>m.i===i))).join(''));
if($('#list')){const cats=['All',...new Set(MENU.map(m=>m.c))];let c=cats.find(x=>x.replaceAll(' ','-')===location.hash.slice(1))||'All';
 const draw=()=>{const q=$('#q').value.toLowerCase();$('#list').innerHTML=MENU.filter(m=>(c==='All'||m.c===c)&&(m.n+m.d).toLowerCase().includes(q)).map(card).join('')||'<p>No dishes match. Try another word.</p>';$('#tabs').innerHTML=cats.map(x=>`<button class="${x===c?'on':''}" data-c="${x}">${x}</button>`).join('')};
 $('#tabs').onclick=e=>{if(e.target.dataset.c){c=e.target.dataset.c;draw()}};$('#q').oninput=draw;draw()}
if($('#form')){const f=$('#form');if(!CONFIG.delivery)f.type.remove(1);$('#preview').hidden=!!CONFIG.whatsapp;
 f.type.onchange=()=>{const d=f.type.value==='Delivery';$('#loc').hidden=!d;f.location.required=d};
 f.onsubmit=e=>{e.preventDefault();const o=$('#out');o.hidden=false;if(!lines().length){o.textContent='Add at least one dish before ordering.';return}
  const v=Object.fromEntries(new FormData(f));
  const msg=['*New order: Mama Hassan Foods*',...lines().map(m=>`${cart[m.n]} x ${m.n} @ ${price(m.p)}${m.p==null?'':' = '+price(m.p*cart[m.n])}`),`*Subtotal:* ${subtotal()}`,'',`Name: ${v.name}`,`Phone: ${v.phone}`,`Order type: ${v.type}`,v.type==='Delivery'?`Location: ${v.location}`:'',v.notes?`Instructions: ${v.notes}`:''].filter((x,i,a)=>x||a[i-1]).join('\n');
  if(CONFIG.whatsapp){o.hidden=true;location.href=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`}else o.textContent=msg}}
const sl=$$('.slide');let s=0;if(sl.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{sl[s].classList.remove('on');s=(s+1)%sl.length;sl[s].classList.add('on')},5000);
if($('#lb')){const z=$$('.zoom img'),lb=$('#lb');let k=0;const show=i=>{k=(i+z.length)%z.length;lb.querySelector('img').src=z[k].src;lb.querySelector('img').alt=z[k].alt};
 $$('.zoom').forEach((b,i)=>b.onclick=()=>{show(i);lb.showModal()});lb.onclick=e=>{const d=e.target.dataset.d;if(d==='0'||e.target===lb)lb.close();else if(d)show(k+ +d)};
 lb.onkeydown=e=>{if(e.key==='ArrowRight')show(k+1);if(e.key==='ArrowLeft')show(k-1)}}
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:0,rootMargin:'0px 0px -40px'});$$('.rv').forEach(x=>io.observe(x))}
render();

const products=window.PRODUCTS;
const categories=['Todos','iPhone Open Box','iPhone nuevos y sellados','MacBook','iPad','Accesorios'];
const tabNames={'iPhone nuevos y sellados':'iPhone sellados'};
const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString('es-PE',{maximumFractionDigits:0});
const money=v=>v.min===null?'Consultar disponibilidad':`S/ ${fmt(v.min)} – ${fmt(v.max)}`;
const minPrice=p=>Math.min(...p.variants.filter(v=>v.min!==null).map(v=>v.min),Infinity);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const wa=s=>'https://wa.me/51994045383?text='+encodeURIComponent(s);
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
let category='Todos';
$('#hero-phone').src=products.find(p=>p.name==='iPhone 18 Pro Max').image;
$('#hero-mac').src=products.find(p=>p.name==='MacBook Air 13” M5').image;
function tabs(){$('#tabs').innerHTML=categories.map(c=>`<button class="tab ${category===c?'active':''}" data-cat="${esc(c)}" aria-pressed="${category===c}">${tabNames[c]||c}</button>`).join('')}
function render(){
 tabs();
 let q=norm($('#search').value.trim()),budget=Number($('#budget').value), sort=$('#sort').value;
 let matches=products.filter(p=>(category==='Todos'||p.category===category)&&(!q||norm([p.name,p.condition,p.category,...p.variants.map(v=>v.label),...p.colors.map(c=>c.name)].join(' ')).includes(q))&&(!budget||minPrice(p)<=budget));
 if(sort!=='recommended')matches.sort((a,b)=>{const x=minPrice(a),y=minPrice(b);if(!Number.isFinite(x))return Number.isFinite(y)?1:0;if(!Number.isFinite(y))return -1;return sort==='asc'?x-y:y-x});
 $('#count').textContent=matches.length+' '+(matches.length===1?'referencia':'referencias');
 $('#grid').innerHTML=matches.length?matches.map((p,i)=>{
 const avail=p.variants.filter(v=>v.min!==null), cheapest=avail.sort((a,b)=>a.min-b.min)[0];
 const cap=[...new Set(p.variants.map(v=>v.label.match(/\d+\s*(?:GB|TB)/)?.[0]).filter(Boolean))].join(' · ');
 const price=cheapest?money(cheapest):'Consultar disponibilidad';
 const multiple=avail.length>1;
 return `<article class="product-card" style="animation-delay:${Math.min(i,8)*30}ms"><div class="visual"><span class="condition ${p.condition==='Open Box'?'open':''}">${esc(p.condition)}</span><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"></div><div class="card-body"><h3>${esc(p.name)}</h3><div class="card-meta">${esc(cap||'Consulta el modelo')}</div><div class="swatches" aria-label="Colores oficiales">${p.colors.map(c=>`<span class="swatch-dot" style="--swatch:${c.hex}" title="${esc(c.name)}"></span>`).join('')}</div><div class="card-price"><small>${multiple?'Desde · precio referencial':cheapest?'Precio referencial':'Sin precio publicado'}</small>${price}</div><p class="card-note">${p.condition==='Open Box'?'Según batería, condición y stock.':'Sujeto a disponibilidad.'}</p><button class="cta" data-id="${p.id}">Elegir y consultar</button></div></article>`;
 }).join(''):'<div class="empty"><h3>No encontramos equipos</h3><p>Prueba con otro modelo o cambia los filtros.</p><button class="text-btn" id="clear-empty">Limpiar filtros</button></div>';
}
$('#tabs').addEventListener('click',e=>{let b=e.target.closest('[data-cat]');if(b){category=b.dataset.cat;render()}});
['search','budget','sort'].forEach(id=>$('#'+id).addEventListener(id==='search'?'input':'change',render));
function reset(){category='Todos';$('#search').value='';$('#budget').value='';$('#sort').value='recommended';render()}
$('#reset').addEventListener('click',reset);
$('#grid').addEventListener('click',e=>{let b=e.target.closest('[data-id]');if(b)openProduct(+b.dataset.id);if(e.target.id==='clear-empty')reset()});
let active,variantIndex=0,colorIndex=-1;
const dialog=$('#detail');
function openProduct(id){
 active=products.find(p=>p.id===id);variantIndex=0;colorIndex=-1;
 const p=active;
 $('#detail-content').innerHTML=`<div class="dialog-top"><img src="assets/logo.png" alt="Mega Solution"><button class="close" aria-label="Cerrar ficha">×</button></div><div class="detail-layout"><div><div class="detail-visual"><img src="${p.image}" alt="${esc(p.name)}"><small>Imagen referencial del modelo. Colores sujetos a stock.</small></div></div><div class="detail-options"><h2 id="product-name">${esc(p.name)}</h2><span class="badge">${esc(p.condition)}</span><fieldset class="field"><legend>Elige capacidad y versión</legend><div class="option-list" id="variant-list">${p.variants.map((v,i)=>`<button type="button" class="variant" data-variant="${i}" aria-pressed="false"><span>${esc(v.label)}</span><b>${esc(money(v))}</b></button>`).join('')}</div></fieldset><div id="sim-choice" hidden><label class="label" for="sim-preference">Tipo de SIM preferido</label><select id="sim-preference"><option>Sin preferencia</option><option>eSIM</option><option>SIM física + eSIM</option></select></div><fieldset class="field"><legend>Color preferido <span id="color-label"></span></legend><div class="color-list"><button type="button" class="color-choice" data-color="-1">Sin preferencia</button>${p.colors.map((c,i)=>`<button type="button" class="color-choice" data-color="${i}"><span class="swatch-dot" style="--swatch:${c.hex}"></span>${esc(c.name)}</button>`).join('')}</div></fieldset><label class="label" for="delivery">Modalidad</label><select id="delivery"><option>Consultar / por definir</option><option>Retiro en tienda</option><option>Delivery (costo adicional)</option></select><label class="label" for="note" style="margin-top:13px">Comentario (opcional)</label><textarea id="note" maxlength="320" placeholder="Ej. batería de 90% o más"></textarea><div class="summary"><strong id="selected-price"></strong><small>Precio referencial al contado · sujeto a confirmación</small></div><a class="whatsapp-btn" id="send" target="_blank" rel="noopener"><span class="waicon">✆</span> Consultar por WhatsApp</a><p class="warning">Se abrirá WhatsApp con el mensaje preparado. No confirma stock ni reserva ningún equipo.</p></div></div>`;
 dialog.showModal();document.body.style.overflow='hidden';updateDetail();
}
function updateDetail(){
 const p=active,v=p.variants[variantIndex],color=colorIndex<0?'Sin preferencia':p.colors[colorIndex].name;
 document.querySelectorAll('[data-variant]').forEach(b=>{const sel=+b.dataset.variant===variantIndex;b.classList.toggle('selected',sel);b.setAttribute('aria-pressed',sel)});
 document.querySelectorAll('[data-color]').forEach(b=>{const sel=+b.dataset.color===colorIndex;b.classList.toggle('selected',sel);b.setAttribute('aria-pressed',sel)});
 $('#selected-price').textContent=money(v);const simCombined=v.label.includes('eSIM o SIM física');$('#sim-choice').hidden=!simCombined;
 const note=$('#note').value.trim();const info=[ '¡Hola, Mega Solution! Me interesa consultar este equipo:', '', 'Modelo: '+p.name,'Condición: '+p.condition,'Versión / capacidad: '+v.label,...(simCombined?['SIM preferida: '+$('#sim-preference').value]:[]),'Color preferido: '+color,'Precio referencial: '+money(v),'Modalidad: '+$('#delivery').value, ...(note?['Comentario: '+note]:[]),'','¿Podrían confirmar la disponibilidad, el precio final y la condición del equipo?'];
 $('#send').href=wa(info.join('\n'));
}
dialog.addEventListener('click',e=>{
 if(e.target===dialog||e.target.closest('.close'))dialog.close();
 let v=e.target.closest('[data-variant]'),c=e.target.closest('[data-color]');
 if(v){variantIndex=+v.dataset.variant;const l=active.variants[variantIndex].label;if(l.includes('Glaciar'))colorIndex=active.colors.findIndex(c=>c.name==='Glaciar');else if(l.includes('Otros colores')&&active.colors[colorIndex]?.name==='Glaciar')colorIndex=-1;updateDetail()}
 if(c){colorIndex=+c.dataset.color;const chosen=active.colors[colorIndex]?.name;const current=active.variants[variantIndex];if(current.label.includes('Glaciar')&&chosen&&chosen!=='Glaciar'){let n=active.variants.findIndex(v=>v.label.includes('Otros colores'));if(n>=0)variantIndex=n}else if(current.label.includes('Otros colores')&&chosen==='Glaciar'){let n=active.variants.findIndex(v=>v.label.includes('Glaciar'));if(n>=0)variantIndex=n}updateDetail()}
});
dialog.addEventListener('input',e=>{if(e.target.id==='note'||e.target.id==='delivery'||e.target.id==='sim-preference')updateDetail()});dialog.addEventListener('change',e=>{if(e.target.id==='delivery'||e.target.id==='sim-preference')updateDetail()});
dialog.addEventListener('close',()=>document.body.style.overflow='');
render();

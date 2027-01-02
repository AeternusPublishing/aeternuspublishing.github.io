import {checkoutNotice,useTaxNotice} from './checkout-notice.js';
const $=s=>document.querySelector(s);
const node=(tag,text,cls)=>{const n=document.createElement(tag); if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
let lang=new URL(location.href).searchParams.get('lang') || localStorage.getItem('aeternus-language') || 'en';
if(!['de','en'].includes(lang))lang='en';
let catalog, quote;
let limit=12;
const cart=JSON.parse(localStorage.getItem('aeternus-cart') || '{}');
const order=new URL(location.href).searchParams.get('order');
// The order link in our emails carries its key after the #, which browsers never send to a server.
const key=new URLSearchParams(location.hash.slice(1)).get('key');
if(order&&key){sessionStorage.setItem(`aeternus-order-${order}`,key);history.replaceState(null,'',location.pathname+location.search+'#status');}
let active=order || sessionStorage.getItem('aeternus-active-order');
const tr=(de,en)=>lang==='de'?de:en;
const money=(cents,currency)=>new Intl.NumberFormat(lang,{style:'currency',currency}).format(cents/100);
async function api(path,body) {
  const response=await fetch(path,{...(body!==undefined?{method:'POST',body:JSON.stringify(body)}:{}),headers:{'Content-Type':'application/json',...(active?{'X-Order-Token':sessionStorage.getItem(`aeternus-order-${active}`)||''}:{})}});
  const data=await response.json(); if(!response.ok)throw new Error(data.error);return data;
}
const message=error=>{$('#message').textContent=error.message || error;};
const market=code=>catalog.markets?.[code||$('#country').value];
const returnsUrl=()=>market()?.pages.withdrawal||catalog.legal.withdrawal;
// A link from a book page (?isbn=) opens the shop at that edition.
const wanted=(new URL(location.href).searchParams.get('isbn')||'').replace(/\D/g,'');
// Only countries the shop really delivers to, from the server; one country needs no choice.
function countries(){const select=$('#country'),codes=Object.keys(catalog.countries),before=select.value;
  select.replaceChildren(...codes.map(code=>{const o=node('option',`${market(code).name[lang]} · ${catalog.countries[code]}`);o.value=code;return o;}));
  if(codes.includes(before))select.value=before;select.disabled=codes.length<2;
  const old=$('[name=state_code]'),here=market(),regions=here?.regions,us=select.value==='US';
  old.parentElement.hidden=!!here&&!regions;
  if((regions?.allowed.join()||'')!==(old.dataset.regions||'')){const field=node(regions?'select':'input');field.name='state_code';field.dataset.regions=regions?.allowed.join()||'';
    if(regions){field.required=true;field.append(node('option',''),...regions.allowed.map(code=>node('option',code)));}else field.maxLength=3;old.replaceWith(field);}
  const label=(name,text)=>{$(`[name=${name}]`).parentElement.firstChild.nodeValue=text;};
  if(regions)label('state_code',regions.label[lang]);
  if(here?.postcode)label('postcode',here.postcode.label[lang]);
  // Labels as the country knows them; translate() has just set the general ones.
  if(us&&lang==='en'){for(const [name,text] of [['street1','Street address'],['street2','Apartment, suite (optional)']])label(name,text);}
  $('.brand span').hidden=lang==='en';
}
function prepare(){
  if(catalog.live)document.querySelectorAll('[data-test]').forEach(n=>n.remove());
  else document.querySelectorAll('[data-test-value]').forEach(n=>{n.value=n.dataset.testValue;});
  const single=new Set(catalog.items.map(i=>i.language)).size<2;
  $('#filters').hidden=single&&catalog.items.length<=limit&&!wanted;
  if(!Object.keys(catalog.countries).length){$('#address').hidden=true;message(tr('Der Direktverkauf ist noch nicht geöffnet.','Direct sales are not open yet.'));}
}
function legalLinks(){if(!catalog.live)return;$('#legal-links').replaceChildren(...[[catalog.legal.terms,tr('AGB','Terms of sale')],[returnsUrl(),tr('Storno und Rückgabe','Cancellations and returns')],[catalog.legal.shipping,tr('Versand und Zahlung','Shipping and payment')],[catalog.legal.privacy,tr('Datenschutz','Privacy')],[catalog.legal.imprint,tr('Impressum','Legal notice')]]
  .filter(([href])=>href).flatMap(([href,text])=>{const a=node('a',text);a.href=href;return [a,document.createTextNode(' ')];}));}
function translate(){document.documentElement.lang=lang;document.querySelectorAll('[data-de]').forEach(n=>{
  const text=n.dataset[lang]; if(n.firstChild?.nodeType===Node.TEXT_NODE)n.firstChild.nodeValue=text; else n.textContent=text;
});$('#language').textContent=tr('English','Deutsch');}
function render(){
  translate();countries();legalLinks(); const currency=catalog.countries[$('#country').value]; const list=$('#catalog');list.replaceChildren();
  const needle=$('#search').value.toLowerCase();const editionLanguage=$('#edition-language').value;
  const filtered=catalog.items.filter(b=>(editionLanguage==='all'||b.language===editionLanguage)&&`${b.title} ${b.author} ${b.isbn}`.toLowerCase().includes(needle));
  $('#catalog-count').textContent=`${filtered.length} ${catalog.live?tr('Ausgaben','editions'):tr('Ausgaben · Alle im Testbetrieb','editions · All in test mode')}`;
  $('#more').hidden=filtered.length<=limit;
  for(const b of filtered.slice(0,limit)){
    const card=node('article',undefined,'book'); let art=node('div',undefined,'book-art');
    art.append(node('span',b.author,'small'),node('strong',b.title),node('span','AETERNUS','small'));
    if(b.cover){art=node('img');art.src=b.cover;art.alt=b.title;art.className='book-image';art.loading='lazy';}
    const available=(catalog.simulation||b.approved)&&(!market()||market().formats.includes(b.format))&&!b.excluded_countries?.includes($('#country').value)&&Number.isSafeInteger(b.prices[currency])&&b.prices[currency]>0;
    const copy=node('div');copy.append(node('span',b.language==='en'?tr('ENGLISCHE AUSGABE','ENGLISH EDITION'):tr('DEUTSCHE AUSGABE','GERMAN EDITION'),'eyebrow'),node('h3',b.title),node('p',b.author),node('p',`${b.format} · ISBN ${b.isbn}`,'format'),...($('#country').value==='US'?[node('p',tr('Für Sie gedruckt. Keine Rückgabe, außer bei beschädigten, fehlerhaften oder falschen Büchern.','Printed to order. Nonreturnable unless damaged, defective or wrong.'),'format')]:[]),node('p',available?money(b.prices[currency],currency):tr('Noch nicht freigegeben','Not yet approved'),'price'));
    const add=node('button',available?tr('In den Warenkorb','Add to cart'):tr('Noch nicht bestellbar','Not available yet'),'primary'); add.disabled=!available;add.onclick=()=>{cart[b.sku]=Math.min(10,(cart[b.sku]||0)+1);changed();};copy.append(add);card.append(art,copy);list.append(card);
  }
  $('#cart-items').replaceChildren();let sum=0,count=0;
  for(const [sku,quantity] of Object.entries(cart)){const b=catalog.items.find(i=>i.sku===sku);if(!b||(!catalog.simulation&&!b.approved)||(market()&&!market().formats.includes(b.format))||b.excluded_countries?.includes($('#country').value)||!Number.isSafeInteger(b.prices[currency])||b.prices[currency]<=0){delete cart[sku];continue;}
    const row=node('div',undefined,'cart-row');row.append(node('strong',`${b.title} · ${b.format}`));
    const input=node('input');input.type='number';input.min='1';input.max='10';input.value=quantity;input.setAttribute('aria-label',tr('Anzahl','Quantity'));input.onchange=()=>{cart[sku]=Math.max(1,Math.min(10,Number(input.value)||1));changed();};
    const remove=node('button',tr('Entfernen','Remove'));remove.onclick=()=>{delete cart[sku];changed();};
    row.append(input,node('span',money(b.prices[currency]*quantity,currency)),remove);$('#cart-items').append(row);sum+=b.prices[currency]*quantity;count+=quantity;
  }
  if(!count)$('#cart-items').append(node('p',tr('Ihr Warenkorb ist noch leer.','Your cart is empty.')));
  // The shipping price is fixed per order, so it is shown before anyone types an address.
  const rates=market()?.shipping_cents,formats=Object.keys(cart).map(sku=>catalog.items.find(i=>i.sku===sku)?.format),freight=rates&&count&&!catalog.simulation?Math.max(...formats.map(f=>rates[f]??NaN)):NaN;
  $('#cart-total').textContent=tr('Bücher: ','Books: ')+money(sum,currency)+(Number.isFinite(freight)?tr(' · Versand: ',' · Shipping: ')+money(freight,currency)+tr(' · Gesamt: ',' · Total: ')+money(sum+freight,currency):tr(' · Versand wird berechnet.',' · Shipping calculated next.'));
  $('#cart-link').textContent=tr('Warenkorb','Cart')+` (${count})`;
}
function changed(){localStorage.setItem('aeternus-cart',JSON.stringify(cart));quote=null;$('#quote').replaceChildren();render();}
$('#country').onchange=changed;
$('#search').oninput=()=>{limit=12;render();};$('#edition-language').onchange=()=>{limit=12;render();};$('#more').onclick=()=>{limit+=12;render();};
$('#language').onclick=()=>{lang=lang==='de'?'en':'de';localStorage.setItem('aeternus-language',lang);render();if(active)refresh().catch(message);};
$('#address').onsubmit=async event=>{event.preventDefault();try{
  const form=Object.fromEntries(new FormData(event.target));const email=form.email;delete form.email;form.country_code=$('#country').value;
  quote=await api('/api/quote',{email,language:lang,address:form,items:Object.entries(cart).map(([sku,quantity])=>({sku,quantity}))});
  active=quote.id;sessionStorage.setItem('aeternus-active-order',active);sessionStorage.setItem(`aeternus-order-${active}`,quote.token);
  const area=$('#quote');area.replaceChildren();area.append(node('p',`${tr('Bücher','Books')}: ${money(quote.merchandise,quote.currency)} · ${tr('Versand','Shipping')}: ${money(quote.delivery,quote.currency)}`),node('p',tr('Gesamt: ','Total: ')+money(quote.total,quote.currency),'total'));
  const notice=checkoutNotice($('#country').value,lang);if(notice){const box=node('div',undefined,'checkout-notice');box.append(node('strong',notice.title),...notice.lines.map(line=>node('p',line)));const tax=useTaxNotice($('#country').value,lang);if(tax)box.append(node('p',tax));area.append(box);}
  // California BPC 17538(d): legal name and street address on the order screen, with the way to get them by email right next to them.
  const {seller}=catalog;if(seller){const box=node('div',undefined,'checkout-seller');const mailto=node('a',seller.email);mailto.href=`mailto:${seller.email}`;
    const ask=node('p',tr('Diese Angaben und unsere Rückgabebedingungen schicken wir Ihnen auch per E-Mail, spätestens fünf Tage nach Ihrer Anfrage an ','We will also email you this information and our return policy. Write to ')); ask.append(mailto,document.createTextNode(tr('.',' and you will have it within five days.')));
    box.append(node('strong',tr('Ihr Verkäufer','Your seller')),node('p',seller.name),node('p',seller.address+(seller.phone?` · ${seller.phone}`:'')),ask);area.append(box);}
  // Where the customer normally lives decides which consumer law applies. A plain fact, no waiver.
  const residence=market()?.residence;let home=null;
  if(residence){const set=node('fieldset');set.append(node('legend',tr('Wo leben Sie gewöhnlich?','Where do you normally live?')));
    const away=node('p',tr('Bitte schreiben Sie uns vor der Bestellung. Wir klären mit Ihnen, wie Sie das Buch bekommen und welche Rechte für Sie gelten. ','Please email us before you order. We will work out with you how to get the book to you and which rights apply. '));away.hidden=true;
    if(seller){const a=node('a',seller.email);a.href=`mailto:${seller.email}`;away.append(a);}
    for(const [value,text] of [['yes',residence[lang]],['no',tr('Ich lebe gewöhnlich in einem anderen Land.','I normally live in another country.')]]){const option=node('label'),input=node('input');input.type='radio';input.name='residence';input.value=value;
      input.onchange=()=>{home=value==='yes';away.hidden=home;ready();};option.append(input,document.createTextNode(' '+text));set.append(option);}
    set.append(away);area.append(set);}
  const label=node('label');const check=node('input');check.type='checkbox';label.append(check);
  if(catalog.live){const link=(href,text)=>{const a=node('a',text);a.href=href;a.target='_blank';a.rel='noopener';return a;};
    label.append(document.createTextNode(tr(' Ich habe die ',' I have read the ')),link(catalog.legal.terms,tr('AGB','terms of sale')),document.createTextNode(tr(' und die ',' and the ')),link(returnsUrl(),market()?.returns_policy==='CANCELLATION'?tr('Stornobedingungen','cancellation policy'):tr('Widerrufsbelehrung','cancellation policy')),document.createTextNode(tr(' gelesen und akzeptiere die AGB.',' and accept the terms of sale.')));}
  else label.append(document.createTextNode(tr(' Ich habe verstanden: ausschließlich Testbestellung, keine echte Zahlung.',' I understand: test order only, no real payment.')));
  const pay=node('button',catalog.live?tr('Zahlungspflichtig bestellen','Order and pay'):tr('Testbestellung fortsetzen','Continue test order'),'primary');pay.disabled=true;const ready=()=>{pay.disabled=!check.checked||(!!residence&&!home);};check.onchange=ready;
  pay.onclick=async()=>{pay.disabled=true;try{const result=await api(`/api/orders/${active}/checkout`,{...(catalog.live?{accepted_terms:true}:{accepted_test:true}),...(residence?{resident:home===true}:{})});location.assign(result.url);}catch(error){message(error);pay.disabled=false;}};
  area.append(label,pay);$('#message').textContent='';
}catch(error){message(error);}};
function stage(data){
  if(data.cancellation_requested&&data.status!=='REFUNDED')return tr('Stornierung eingegangen','Cancellation received');
  return {QUOTED:tr('Noch nicht bezahlt','Not paid yet'),PAYMENT_PENDING:tr('Zahlung wird bestätigt','Confirming payment'),PAID:tr('Bezahlt, noch nicht im Druck','Paid, not yet in print'),
    SHIPPED:tr('Unterwegs','Shipped'),DELIVERED:tr('Zugestellt','Delivered'),REFUND_PENDING:tr('Erstattung läuft','Refund in progress'),REFUNDED:tr('Erstattet','Refunded'),IN_PRODUCTION:tr('Wird gedruckt','Being printed')}[data.status]||tr('Bei der Druckerei','With the printer');
}
async function refresh(){if(!active)return;const data=await api(`/api/orders/${active}`);$('#status').hidden=false;
  const area=$('#order-status');area.replaceChildren();area.append(node('p',`${tr('Bestellung','Order')} ${data.id.slice(0,8)}`),node('p',stage(data),'badge'),node('p',tr('Gesamt: ','Total: ')+money(data.total,data.currency)));
  for(const i of data.items)area.append(node('p',`${i.quantity} × ${i.title} · ${i.format}`));
  if(data.status==='PAYMENT_PENDING')area.append(node('p',catalog.live?tr('Die Zahlung wird bestätigt. Bitte diese Seite gleich neu laden.','Your payment is being confirmed. Please refresh this page shortly.'):tr('Die Zahlung wartet. In der lokalen Verwaltung kann sie simuliert werden.','Payment is pending. It can be simulated in local administration.')));
  // Under the cancellation policy customers can cancel until the order goes to the printer; a statutory right of withdrawal stays open longer.
  const us=data.returns_policy?data.returns_policy==='CANCELLATION':data.country==='US',early=data.status==='PAID',late=data.late_cancel;
  $('#withdrawal').hidden=data.cancellation_requested||['QUOTED','PAYMENT_PENDING','REFUNDED'].includes(data.status)||(us&&!early&&!late);
  $('#withdrawal-title').textContent=us?tr('Bestellung stornieren','Cancel this order'):tr('Vertrag hier widerrufen','Withdraw from your contract');
  $('#withdrawal-text').textContent=us&&late?tr('Der Versand verzögert sich. Sie können kostenlos stornieren, und wir erstatten den vollen Betrag samt Versand binnen sieben Tagen.','Shipping is delayed. You can cancel free of charge, and we refund the full amount, including shipping, within seven days.'):us?tr('Ihre Bestellung ist noch nicht im Druck. Wenn Sie jetzt stornieren, wird sie nicht gedruckt, und wir erstatten den vollen Betrag samt Versand.','Your order has not gone to print yet. If you cancel now, it will not be printed and we refund the full amount, including shipping.')
    :tr('Der Widerruf wird dokumentiert; Sie erhalten eine Bestätigung per E-Mail.','Your withdrawal is recorded and confirmed by email.');
  $('#withdrawal-button').textContent=us?tr('Bestellung stornieren','Cancel order'):tr('Widerruf bestätigen','Confirm withdrawal');
  if(data.delay&&!data.cancellation_requested&&data.status!=='REFUNDED'&&!['SHIPPED','DELIVERED'].includes(data.status)){
    const date=value=>new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date(value));
    area.append(node('p',tr(`Der Versand verzögert sich. Neuer Termin: spätestens ${date(data.delay.until)}. Grund: ${data.delay.reason}`,`Shipping is delayed. New date: by ${date(data.delay.until)}. Reason: ${data.delay.reason}`)));
    if(data.delay.accepted)area.append(node('p',tr('Sie haben dem neuen Termin zugestimmt.','You have accepted the new date.')));
    else{if(data.delay.consent_required)area.append(node('p',tr(`Bitte antworten Sie bis zum ${date(data.delay.respond_by)}. Sonst stornieren wir und erstatten den vollen Betrag.`,`Please reply by ${date(data.delay.respond_by)}. Otherwise we will cancel your order and refund you in full.`)));
      const yes=node('button',tr('Neuen Termin annehmen','Accept the new date'),'primary');yes.onclick=async()=>{yes.disabled=true;try{await api(`/api/orders/${active}/delay`,{});await refresh();}catch(error){message(error);yes.disabled=false;}};area.append(yes);}
  }
  if(us&&!early&&!late&&['SUBMITTING','SUBMISSION_UNKNOWN','PRINT_SUBMITTED','IN_PRODUCTION'].includes(data.status)&&!data.cancellation_requested)area.append(node('p',tr('Das Buch wird bereits für Sie gedruckt. Eine Stornierung ist hier nicht mehr möglich.','Your book is already with the printer, so it can no longer be cancelled here.')));
}
$('#refresh').onclick=()=>refresh().catch(message);
$('#withdrawal').onsubmit=async event=>{event.preventDefault();try{const result=await api(`/api/orders/${active}/withdrawal`,{note:new FormData(event.target).get('note')});await refresh();
  $('#order-status').append(node('p',result.stopped||result.late?tr('Ihre Bestellung ist storniert. Wir erstatten den vollen Betrag samt Versand und schicken Ihnen eine Bestätigung.','Your order is cancelled. We will refund the full amount, including shipping, and email you a confirmation.')
    :tr('Ihre Nachricht ist eingegangen. Wir prüfen sie und schreiben Ihnen.','We have received your request and will email you.')));}catch(error){message(error);}};
try{catalog=await api('/api/catalog');if(catalog.live)$('#testbar').hidden=true;else if(!catalog.simulation)$('#testbar').textContent=tr('SANDBOX · Testzahlungen / Testdruckaufträge','SANDBOX · test payments and test print orders only');prepare();const linked=wanted&&catalog.items.find(b=>b.isbn===wanted);if(linked)$('#search').value=linked.title;render();if(linked&&!active)$('#books').scrollIntoView();await refresh();}catch(error){message(error);}

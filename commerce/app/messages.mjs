// Customer messages. Test wording only outside production; production messages carry the
// legal links (terms, withdrawal/cancellation) the order confirmation must point to.
export function renderMessage(order,kind,details,env={}) {
  const english=order.data.language==='en';
  const live=order.data.live===true;
  const reference=order.id.slice(0,8).toUpperCase();
  const amounts=new Intl.NumberFormat(english?'en':'de',{style:'currency',currency:order.data.currency});
  const titles=live?{
    ORDER_RECEIPT:english?'Your AETERNUS order':'Ihre AETERNUS-Bestellung',
    FULFILLMENT_UPDATE:english?'Update on your order':'Neues zu Ihrer Bestellung',
    WITHDRAWAL_RECEIPT:english?'Cancellation received':'Widerruf eingegangen',
    REFUND_RECEIPT:english?'Refund issued':'Erstattung veranlasst',
    MARKET_LIMIT_WARNING:'Shop: 80 % der Verkaufsgrenze erreicht'
  }:{
    ORDER_RECEIPT:english?'Your AETERNUS test order':'Ihre AETERNUS-Testbestellung',
    FULFILLMENT_UPDATE:english?'Update on your test order':'Neues zu Ihrer Testbestellung',
    WITHDRAWAL_RECEIPT:english?'Withdrawal received':'Widerruf eingegangen',
    REFUND_RECEIPT:english?'Test refund recorded':'Testerstattung erfasst',
    MARKET_LIMIT_WARNING:'Testbetrieb: 80 % der Verkaufsgrenze erreicht'
  };
  if(kind==='MARKET_LIMIT_WARNING') {
    const text=[`Markt ${details.market}: ${details.percent} % der hinterlegten Verkaufsgrenze erreicht (${details.gross} von ${details.limit} Cent ${details.currency}, ${details.count} Bestellungen seit ${details.since}).`,
      'Bei 100 % nimmt der Shop in diesem Markt keine Bestellungen mehr an, bis die Steuerregistrierung geprüft ist.'].join('\n');
    return {subject:titles[kind],text,details};
  }
  const lines=[english?'Hello,':'Guten Tag,','',`${titles[kind]} · ${reference}`];
  if(kind==='ORDER_RECEIPT') {
    for(const item of order.data.items)lines.push(`${item.quantity} × ${item.title} · ${item.format} · ${amounts.format(item.unit*item.quantity/100)}`);
    lines.push(`${english?'Shipping':'Versand'}: ${amounts.format(order.data.delivery/100)}`);
    lines.push(`${english?'Total':'Gesamt'}: ${amounts.format(order.data.total/100)}`);
    if(live&&details.invoice_number)lines.push(`${english?'Invoice':'Rechnung'}: ${details.invoice_number}`);
  }
  if(kind==='FULFILLMENT_UPDATE') {
    const stages=english?{IN_PRODUCTION:'Your order is being printed.',SHIPPED:'Your order has been shipped.',DELIVERED:'The carrier reports that your order has been delivered.'}
      :{IN_PRODUCTION:'Ihre Bestellung wird gedruckt.',SHIPPED:'Ihre Bestellung ist unterwegs.',DELIVERED:'Der Versanddienst meldet die Zustellung.'};
    lines.push(stages[details.status]||`${english?'Status':'Stand'}: ${details.status}`);
    const urls=details.status==='SHIPPED'?[...new Set((details.tracking||[]).flatMap(item=>[item?.tracking_urls,item?.status?.messages?.tracking_urls]).flat().filter(url=>/^https:\/\/\S+$/.test(url||'')))]:[];
    for(const url of urls)lines.push(`${english?'Track your parcel':'Sendung verfolgen'}: ${url}`);
  }
  if(kind==='WITHDRAWAL_RECEIPT')lines.push(`${english?'Received':'Eingang'}: ${details.received}`,`${english?'Reference':'Vorgang'}: ${details.request_id}`);
  if(kind==='REFUND_RECEIPT')lines.push(`${english?'Amount':'Betrag'}: ${amounts.format(details.amount/100)}`,`${english?'Provider status':'Anbieterstand'}: ${details.provider_status}`);
  if(live) {
    if(kind==='ORDER_RECEIPT'&&env.TERMS_URL&&env.WITHDRAWAL_URL)lines.push('',
      english?`Terms of sale: ${env.TERMS_URL}`:`Allgemeine Geschäftsbedingungen: ${env.TERMS_URL}`,
      english?`Cancellation and returns: ${env.WITHDRAWAL_URL}`:`Widerrufsbelehrung und Muster-Widerrufsformular: ${env.WITHDRAWAL_URL}`);
    lines.push('',env.SELLER_NAME||'AETERNUS',env.SELLER_ADDRESS||'',env.CUSTOMER_EMAIL||env.OPERATOR_EMAIL||'');
    return {subject:`${titles[kind]} ${reference}`,text:lines.filter((l,i,a)=>!(l===''&&a[i-1]==='')).join('\n'),details};
  }
  lines.push('',english?'TEST MODE: no real payment, production or shipment.':'TESTBETRIEB: keine echte Zahlung, Produktion oder Lieferung.','AETERNUS');
  return {subject:`[TEST] ${titles[kind]} ${reference}`,text:lines.join('\n'),details};
}

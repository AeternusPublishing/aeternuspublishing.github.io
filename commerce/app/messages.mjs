// Customer messages. Test wording only outside production; production messages carry the
// legal links (terms, withdrawal/cancellation) the order confirmation must point to.
import {useTaxNotice} from './public/checkout-notice.js';
const day=(value,english)=>new Intl.DateTimeFormat(english?'en-US':'de-DE',{dateStyle:'long',timeZone:'UTC'}).format(new Date(value));
const alerts={
  PRINT_SUBMISSION_UNKNOWN:()=>['Unklar, ob der Druckauftrag angekommen ist','Die Kundin oder der Kunde hat bezahlt. Der Shop schickt den Auftrag nicht von selbst noch einmal, damit nichts doppelt gedruckt wird.','Bitte bei Lulu nachsehen: Ist der Auftrag da, seine Nummer in der Shopverwaltung zuordnen. Fehlt er, von Hand klären oder erstatten.'],
  PRINT_JOB_FAILED:d=>['Druckauftrag gescheitert',`Lulu meldet: ${d.status}. Das Buch wird so nicht gedruckt, die Zahlung ist aber eingegangen.`,'Bitte den Grund bei Lulu ansehen, danach neu drucken lassen oder den Betrag in Stripe erstatten und dem Kunden schreiben.'],
  PRINT_UNPAID:()=>['Druckauftrag bei Lulu nicht bezahlt','Lulu wartet seit über einer Stunde auf die Zahlung und druckt so lange nicht.','Bitte im Lulu-Konto die hinterlegte Karte prüfen.'],
  PRINT_STATUS_UNKNOWN:d=>['Unbekannte Meldung der Druckerei',`Lulu meldet: ${d.status}. Diesen Stand kennt der Shop nicht.`,'Bitte den Auftrag bei Lulu ansehen.'],
  PRINT_STATUS_UNREACHABLE:()=>['Stand des Druckauftrags seit über einem Tag nicht abrufbar','Bitte den Auftrag bei Lulu ansehen.'],
  PRINT_NOT_STARTED:d=>['Bezahlte Bestellung wird nicht gedruckt',`Der Shop hat den Druck nicht begonnen: ${d.reason}`,'Bitte klären. Sonst den Betrag in Stripe erstatten.'],
  REFUNDED_STILL_PRINTING:()=>['Voll erstattet, der Druckauftrag läuft noch','Der Kunde hat sein Geld zurück, das Buch wird aber weiter gedruckt.','Bitte sofort im Lulu-Konto versuchen, den Auftrag zu stornieren.'],
  PARTIAL_REFUND_BEFORE_PRINT:()=>['Teilerstattung vor dem Druck, Druck angehalten','Der Shop druckt Bestellungen mit Teilerstattung nicht von selbst.','Bitte den Rest in Stripe erstatten oder den Druck bei Lulu von Hand veranlassen und dem Kunden schreiben.'],
  PRINT_RELEASE_NEEDED:()=>['Bezahlte Bestellung wartet auf die Druckfreigabe','Die Stornofrist ist abgelaufen. Der Shop druckt zurzeit nicht von selbst.','Bitte die Bestellung in der Shopverwaltung ansehen und den Druckauftrag starten.'],
  DISPATCH_DEADLINE:d=>['Bestellung nach 14 Tagen noch nicht versandt',`Bezahlt am ${d.paid}. Zugesagt ist der Versand binnen 30 Tagen.`,'Bitte bei Lulu nachfragen. Reicht die Zeit nicht, in der Shopverwaltung bei der Bestellung „Verzögerung mitteilen“ wählen.'],
  DISPATCH_NOTICE_DUE:d=>[`Versandfrist läuft am ${d.date} ab`,'Die Bestellung ist noch nicht versandt.','Bitte heute klären. Geht sie nicht rechtzeitig raus, in der Shopverwaltung „Verzögerung mitteilen“ wählen: Der Kunde bekommt das neue Datum und die kostenlose Stornierung angeboten. Das ist nur vor Ablauf der Frist möglich.'],
  DISPATCH_OVERDUE:d=>['Versandfrist abgelaufen, Bestellung stornieren',`Die Frist endete am ${d.date}, und der Shop sieht keinen Versand.`,'Bitte bei Lulu nachsehen. Ist das Buch nicht unterwegs, den Auftrag stornieren und heute den vollen Betrag samt Versand in Stripe erstatten.'],
  REFUND_DUE:()=>['Zugesagte Erstattung steht noch aus','Die Stornierung ist über drei Tage alt. Zugesagt ist das Geld binnen sieben Kalendertagen.','Bitte heute den vollen Betrag samt Versand in Stripe erstatten.'],
  BILLING_COUNTRY_DIFFERS:d=>[`Rechnungsland der Zahlung ist ${d.billing}`,'Der Kunde hat erklärt, gewöhnlich im Lieferland zu leben. Die Zahlungsangaben nennen ein anderes Land.','Bitte vor der Druckfreigabe ansehen. Im Zweifel den Kunden fragen, wo er gewöhnlich lebt; ohne Klärung nicht drucken, sondern erstatten.'],
  CANCELLATION_REQUEST:d=>d.stopped?['Bestellung storniert, Druck angehalten','Das Buch wird nicht gedruckt.','Bitte möglichst heute, spätestens binnen sieben Kalendertagen, den vollen Betrag samt Versand in Stripe erstatten.']
    :d.late?['Bestellung wegen Lieferverzögerung storniert','Der Kunde bekommt in jedem Fall sein Geld zurück, auch wenn der Druck nicht mehr anzuhalten ist.','Bitte den Auftrag im Lulu-Konto stornieren und möglichst heute, spätestens binnen sieben Kalendertagen, den vollen Betrag samt Versand in Stripe erstatten.']
    :['Stornowunsch nach Übergabe an die Druckerei','Bitte sofort im Lulu-Konto versuchen, den Auftrag zu stornieren.','Gelingt das, den vollen Betrag in Stripe erstatten. Dem Kunden in jedem Fall schreiben.']
};
export function renderMessage(order,kind,details,env={}) {
  const english=order.data.language==='en';
  const live=order.data.live===true;
  // Customers outside the EU and UK have a cancellation policy, not the EU right of withdrawal.
  const us=order.data.returns_policy?order.data.returns_policy==='CANCELLATION':order.data.address?.country_code==='US';
  const returnsUrl=order.data.returns_url||env.WITHDRAWAL_URL;
  const reference=order.id.slice(0,8).toUpperCase();
  const amounts=new Intl.NumberFormat(english?'en':'de',{style:'currency',currency:order.data.currency});
  const titles=live?{
    ORDER_RECEIPT:english?'Your AETERNUS order':'Ihre AETERNUS-Bestellung',
    FULFILLMENT_UPDATE:english?'Update on your order':'Neues zu Ihrer Bestellung',
    DELAY_NOTICE:english?'Your order is delayed: please read':'Ihre Bestellung verzögert sich: bitte lesen',
    WITHDRAWAL_RECEIPT:english?'Cancellation received':us?'Stornierung eingegangen':'Widerruf eingegangen',
    REFUND_RECEIPT:english?'Refund issued':'Erstattung veranlasst',
    MARKET_LIMIT_WARNING:'Shop: 80 % der Verkaufsgrenze erreicht',
    OPERATOR_ALERT:'Shop'
  }:{
    ORDER_RECEIPT:english?'Your AETERNUS test order':'Ihre AETERNUS-Testbestellung',
    FULFILLMENT_UPDATE:english?'Update on your test order':'Neues zu Ihrer Testbestellung',
    DELAY_NOTICE:english?'Your test order is delayed':'Ihre Testbestellung verzögert sich',
    WITHDRAWAL_RECEIPT:english?(us?'Cancellation received':'Withdrawal received'):us?'Stornierung eingegangen':'Widerruf eingegangen',
    REFUND_RECEIPT:english?'Test refund recorded':'Testerstattung erfasst',
    MARKET_LIMIT_WARNING:'Testbetrieb: 80 % der Verkaufsgrenze erreicht',
    OPERATOR_ALERT:'Testbetrieb'
  };
  if(kind==='MARKET_LIMIT_WARNING') {
    const text=[`Markt ${details.market}: ${details.percent} % der hinterlegten Verkaufsgrenze erreicht (${details.gross} von ${details.limit} Cent ${details.currency}, ${details.count} Bestellungen seit ${details.since}).`,
      'Bei 100 % nimmt der Shop in diesem Markt keine Bestellungen mehr an, bis die Steuerregistrierung geprüft ist.'].join('\n');
    return {subject:titles[kind],text,details};
  }
  if(kind==='OPERATOR_ALERT') {
    // To the publisher, always German: what happened, what to do, no customer address.
    const [subject,...todo]=alerts[details.code](details);
    return {subject:`${titles[kind]}: ${subject} (${reference})`,text:[`${subject}.`,'',...todo,'',`Bestellung: ${order.id}`,...(details.job_id?[`Druckauftrag bei Lulu: ${details.job_id}`]:[]),
      `Betrag: ${new Intl.NumberFormat('de',{style:'currency',currency:order.data.currency}).format(order.data.total/100)}`].join('\n'),details};
  }
  const lines=[english?'Hello,':'Guten Tag,','',`${titles[kind]} · ${reference}`];
  if(kind==='ORDER_RECEIPT') {
    for(const item of order.data.items)lines.push(`${item.quantity} × ${item.title} · ${item.format} · ${amounts.format(item.unit*item.quantity/100)}`);
    lines.push(`${english?'Shipping':'Versand'}: ${amounts.format(order.data.delivery/100)}`);
    lines.push(`${english?'Total':'Gesamt'}: ${amounts.format(order.data.total/100)}`);
    if(order.data.shop_url&&order.token)lines.push('',`${english?'View or cancel your order':'Bestellung ansehen oder stornieren'}: ${order.data.shop_url}/shop/?order=${order.id}&lang=${english?'en':'de'}#key=${order.token}`);
    if(us){
      const tax=useTaxNotice(order.data.address?.country_code,order.data.language);
      lines.push('',english?'Printing usually takes three to five business days, and delivery about seven more. We email you when your order ships. If we cannot ship within 30 days of your payment, we write to you first and offer a free cancellation.':'Der Druck dauert in der Regel drei bis fünf Werktage, die Zustellung etwa sieben weitere. Beim Versand schreiben wir Ihnen. Können wir nicht binnen 30 Tagen nach Ihrer Zahlung versenden, melden wir uns vorher und bieten die kostenlose Stornierung an.');
      if(tax)lines.push('',tax);
    }
    if(live&&details.invoice_number)lines.push(`${english?'Invoice':'Rechnung'}: ${details.invoice_number}`);
  }
  if(kind==='FULFILLMENT_UPDATE') {
    const stages=english?{IN_PRODUCTION:'Your order is being printed.',SHIPPED:'Your order has been shipped.',DELIVERED:'The carrier reports that your order has been delivered.'}
      :{IN_PRODUCTION:'Ihre Bestellung wird gedruckt.',SHIPPED:'Ihre Bestellung ist unterwegs.',DELIVERED:'Der Versanddienst meldet die Zustellung.'};
    lines.push(stages[details.status]||`${english?'Status':'Stand'}: ${details.status}`);
    const urls=details.status==='SHIPPED'?[...new Set((details.tracking||[]).flatMap(item=>[item?.tracking_urls,item?.status?.messages?.tracking_urls]).flat().filter(url=>/^https:\/\/\S+$/.test(url||'')))]:[];
    for(const url of urls)lines.push(`${english?'Track your package':'Sendung verfolgen'}: ${url}`);
  }
  if(kind==='DELAY_NOTICE') {
    const link=order.data.shop_url&&order.token?`${order.data.shop_url}/shop/?order=${order.id}&lang=${english?'en':'de'}#key=${order.token}`:null;
    const until=day(details.until,english),respond=day(details.respond_by,english);
    if(english)lines.push('',`We cannot ship your order by the promised date. We now expect to ship it by ${until}.`,`Reason: ${details.reason}`,'',
      'You can cancel free of charge at any time before it ships. We then refund the full amount, including shipping, within seven days.','',
      details.consent_required?`If you agree to the new date, please accept it on your order page by ${respond}. If we do not hear from you by then, we will cancel your order and refund you in full.`
        :`If you are happy to wait, you do not need to do anything. If we do not hear from you before the book ships, and by ${until} at the latest, we take it that you agree to the new date.`);
    else lines.push('',`Wir können Ihre Bestellung nicht zum zugesagten Termin versenden. Wir rechnen jetzt mit dem Versand bis zum ${until}.`,`Grund: ${details.reason}`,'',
      'Sie können jederzeit vor dem Versand kostenlos stornieren. Dann erstatten wir den vollen Betrag samt Versand binnen sieben Tagen.','',
      details.consent_required?`Sind Sie einverstanden, bestätigen Sie den neuen Termin bitte bis zum ${respond} auf Ihrer Bestellseite. Hören wir bis dahin nichts von Ihnen, stornieren wir die Bestellung und erstatten den vollen Betrag.`
        :`Möchten Sie warten, müssen Sie nichts tun. Hören wir vor dem Versand und spätestens bis zum ${until} nichts von Ihnen, gehen wir von Ihrem Einverständnis mit dem neuen Termin aus.`);
    if(link)lines.push('',`${english?'Accept the new date or cancel':'Neuen Termin bestätigen oder stornieren'}: ${link}`);
    lines.push(english?'You can also simply reply to this email.':'Sie können auch einfach auf diese E-Mail antworten.');
  }
  if(kind==='WITHDRAWAL_RECEIPT')lines.push(details.lapsed
    ?(english?'You have not accepted the new shipping date, so we have cancelled your order. We will refund the full amount, including shipping, to your original payment method within seven days.':'Sie haben dem neuen Versandtermin nicht zugestimmt. Wir haben Ihre Bestellung deshalb storniert und erstatten den vollen Betrag samt Versand binnen sieben Tagen auf Ihrem Zahlungsweg.')
    :details.late
    ?(english?'Your order is cancelled because of the delay. We will refund the full amount, including shipping, to your original payment method within seven days.':'Ihre Bestellung ist wegen der Verzögerung storniert. Wir erstatten den vollen Betrag samt Versand binnen sieben Tagen auf Ihrem Zahlungsweg.')
    :details.stopped
    ?(english?'Your order had not gone to print and will not be printed. We will refund the full amount, including shipping, to your original payment method within seven days.':'Ihre Bestellung war noch nicht im Druck und wird nicht gedruckt. Wir erstatten den vollen Betrag samt Versand binnen sieben Tagen auf Ihrem Zahlungsweg.')
    :(english?'Your order has already been passed to the printer. We will check whether it can still be stopped and email you either way.':'Ihre Bestellung ist bereits an die Druckerei übergeben. Wir prüfen, ob sie sich noch anhalten lässt, und schreiben Ihnen in jedem Fall.'),
    `${english?'Received':'Eingang'}: ${details.received}`,`${english?'Reference':'Vorgang'}: ${details.request_id}`);
  if(kind==='REFUND_RECEIPT')lines.push(`${english?'Amount':'Betrag'}: ${amounts.format(details.amount/100)}`,live?(english?'The money goes back to the payment method you used. Your bank may need a few days to show it.':'Das Geld geht auf Ihr ursprüngliches Zahlungsmittel zurück. Bis es dort erscheint, können einige Tage vergehen.'):`${english?'Provider status':'Anbieterstand'}: ${details.provider_status}`);
  if(live) {
    if(kind==='ORDER_RECEIPT'&&env.TERMS_URL&&returnsUrl)lines.push('',
      english?`Terms of sale: ${env.TERMS_URL}`:`Allgemeine Geschäftsbedingungen: ${env.TERMS_URL}`,
      english?`Cancellation and returns: ${returnsUrl}`:`${us?'Storno und Rückgabe':'Widerrufsbelehrung und Muster-Widerrufsformular'}: ${returnsUrl}`);
    lines.push('',env.SELLER_NAME||'AETERNUS',env.SELLER_ADDRESS||'',env.CUSTOMER_EMAIL||env.OPERATOR_EMAIL||'');
    return {subject:`${titles[kind]} ${reference}`,text:lines.filter((l,i,a)=>!(l===''&&a[i-1]==='')).join('\n'),details};
  }
  lines.push('',english?'TEST MODE: no real payment, production or shipment.':'TESTBETRIEB: keine echte Zahlung, Produktion oder Lieferung.','AETERNUS');
  return {subject:`[TEST] ${titles[kind]} ${reference}`,text:lines.join('\n'),details};
}

// Plain-language returns and delivery notice shown next to the pay button, before payment, per country.
// A country without a text here gets none and cannot open under a cancellation policy (country-config.mjs).
// Keep it in step with the cancellation and shipping pages. The shop itself holds a paid order for
// this long before it goes to the printer (service.mjs); Lulu then adds the delay providers.mjs requests.
export const CANCEL_WINDOW_MINUTES=120;
export function checkoutNotice(country,lang) {
  if(country==='AU'||country==='NZ') {
    const law=country==='AU'?'Australian Consumer Law':'Consumer Guarantees Act 1993';
    return lang==='de'?{title:'Für Sie gedruckt: keine Rückgabe bei Nichtgefallen',lines:[
      'Sie können mit voller Erstattung stornieren, solange wir den Druckauftrag noch anhalten können, in der Regel rund zwei Stunden nach der Bestellung. Danach nehmen wir Bücher bei Nichtgefallen nicht zurück.',
      `Kommt ein Buch beschädigt, fehlerhaft oder falsch an, wählen Sie Ersatz oder volle Erstattung. Ihre gesetzlichen Rechte (${law}) bleiben unberührt.`,
      country==='AU'?'Übliche Lieferzeit: zwei bis drei Wochen.':'Übliche Lieferzeit: drei bis vier Wochen.'
    ]}:{title:'Printed for you: no change-of-mind returns',lines:[
      'You can cancel for a full refund until we can no longer stop the print order, usually about two hours after you order. After that, we do not accept returns or exchanges for a change of mind.',
      `If a book arrives damaged, faulty or is not the one you ordered, you can choose a replacement or a full refund. Your rights under the ${law} are not affected.`,
      country==='AU'?'Usual delivery: two to three weeks.':'Usual delivery: three to four weeks.'
    ]};
  }
  if(country==='CA')return lang==='de'?{title:'Für Sie gedruckt: keine Rückgabe bei Nichtgefallen',lines:[
    'Sie können mit voller Erstattung stornieren, solange wir den Druckauftrag noch anhalten können, in der Regel rund zwei Stunden nach der Bestellung. Danach nehmen wir Bücher bei Nichtgefallen nicht zurück.',
    'Beschädigte, fehlerhafte oder falsche Bücher ersetzen oder erstatten wir vollständig. Ihre Rechte nach dem Verbraucherrecht Ihrer Provinz bleiben unberührt.',
    'Übliche Lieferzeit: zwei bis drei Wochen.'
  ]}:{title:'Printed for you: no change-of-mind returns',lines:[
    'You can cancel for a full refund until we can no longer stop the print order, usually about two hours after you order. After that, we do not accept returns or exchanges for a change of mind.',
    'Damaged, defective or wrong books are replaced or refunded in full. Your rights under the consumer protection law of your province or territory are not affected.',
    'Usual delivery: two to three weeks.'
  ]};
  if(country!=='US')return null;
  // One text for all states: the wording follows the strictest disclosure rules (HI 481B-5.5, CT 42-110aa, NY GBL 218-a, CA BPC 17538, MD COMAR 02.01.05.04).
  return lang==='de'?{title:'Für Sie gedruckt: nach Druckbeginn keine Rückgabe gegen Erstattung, Gutschrift oder Umtausch',lines:[
    'Sie können mit voller Erstattung stornieren, solange wir den Druckauftrag noch anhalten können, in der Regel rund zwei Stunden nach der Bestellung. Danach nehmen wir ein Buch nicht zurück, weil Sie es sich anders überlegt haben oder es Ihnen nicht gefällt. Das gilt auch für preisreduzierte Bücher.',
    'Ist ein Buch beschädigt, fehlerhaft, falsch geliefert oder auf dem Versandweg verloren, erhalten Sie kostenlosen Ersatz oder den vollen Betrag samt Versand zurück. Erstattet wird auf Ihr ursprüngliches Zahlungsmittel, nicht als Gutschein. Gebühren berechnen wir nicht.',
    'Der Druck dauert in der Regel drei bis fünf Werktage, die Zustellung danach etwa sieben weitere. Die meisten Bestellungen kommen nach zwei bis drei Wochen an. Können wir nicht binnen 30 Tagen versenden, schreiben wir Ihnen und bieten die kostenlose Stornierung an.',
    'Ihre Rechte nach dem Recht Ihres Bundesstaates bleiben unberührt. Diese Bedingungen schicken wir Ihnen auf Wunsch schriftlich.'
  ]}:{title:'Printed for you: no returns for refunds, merchandise credits or exchanges once printing starts',lines:[
    'You can cancel for a full refund until we can no longer stop the print order, usually about two hours after you order. After that, we do not take a book back because you changed your mind or did not like it. This also applies to books sold at a reduced price.',
    'If a book arrives damaged or defective, is not the one you ordered, or is lost on the way, you get a free replacement or a full refund, including shipping. Refunds go to your original payment method, not to store credit. We charge no fees.',
    'Printing usually takes three to five business days, and delivery about seven more. Most orders arrive in two to three weeks. If we cannot ship within 30 days, we will write to you and offer a free cancellation.',
    'Your rights under the law of your state are not affected. We will send you this policy in writing if you ask.'
  ]};
}
// Sellers who collect no sales tax must say so in some states (e.g. Oklahoma, Vermont); shown to every US customer.
export const useTaxNotice=(country,lang)=>country!=='US'?null:lang==='de'
  ?'Wir erheben auf diese Bestellung keine Sales oder Use Tax. Ein Kauf ist nicht schon deshalb steuerfrei, weil er über das Internet erfolgt. Ihr Bundesstaat kann verlangen, dass Sie den Kauf selbst melden und Use Tax darauf zahlen.'
  :'We do not collect sales or use tax on this order. A purchase is not exempt from tax just because it is made online. Your state may require you to report the purchase and pay use tax on it yourself.';

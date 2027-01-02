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
  return lang==='de'?{title:'Für Sie gedruckt: keine Rückgabe bei Nichtgefallen',lines:[
    'Sie können mit voller Erstattung stornieren, solange wir den Druckauftrag noch anhalten können, in der Regel rund zwei Stunden nach der Bestellung. Danach nehmen wir Bücher bei Nichtgefallen nicht zurück.',
    'Beschädigte, fehlerhafte oder falsche Bücher ersetzen oder erstatten wir vollständig.',
    'Übliche Lieferzeit: zwei bis drei Wochen.'
  ]}:{title:'Printed for you: no change-of-mind returns',lines:[
    'You can cancel for a full refund until we can no longer stop the print order, usually about two hours after you order. After that, we do not accept returns or exchanges for a change of mind.',
    'Damaged, defective or wrong books are replaced or refunded in full.',
    'Usual delivery: two to three weeks.'
  ]};
}

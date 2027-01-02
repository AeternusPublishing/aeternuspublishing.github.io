// Plain-language returns and delivery notice shown next to the pay button, before payment (US pilot).
// Keep it in step with the cancellation and shipping pages. The shop itself holds a paid order for
// this long before it goes to the printer (service.mjs); Lulu then adds the delay providers.mjs requests.
export const CANCEL_WINDOW_MINUTES=120;
export function checkoutNotice(country,lang) {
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

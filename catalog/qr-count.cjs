'use strict';
// Counted QR scans. Every printed QR code opens a short address (/qr/<name>/) that forwards to the
// author or book page. The visitor count (Cloudflare Web Analytics) drops query strings, so utm tags
// never show up there; the scan is only visible as a page view of the short address itself.
// The counter sends an ordinary request that a page change would cancel, so the forwarding waits until
// that request (/cdn-cgi/rum) has finished, 1.2 seconds at most.
// A blocked or slow counter never holds a reader back; without JavaScript the page forwards at once.
const REFRESH = /<meta\s+http-equiv=["']refresh["'][^>]*>/i;
const GO = 'function qrGo(u){var d=0,f=function(){if(!d){d=1;window.location.replace(u)}};setTimeout(f,1200);' +
    'try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){' +
    'if(e.name.indexOf("/cdn-cgi/rum")>0)f()})}).observe({type:"resource",buffered:true})}catch(e){}}';
const STYLE = '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#161311;' +
    'font:18px/1.5 Georgia,serif;text-align:center}a{color:#d4af37}</style>';

const isQrForward = (html, url) => REFRESH.test(html) &&
    (/^\/qr\//.test(url || '') || html.includes('"book_qr"'));

function countScan(html, url) {
    if (!isQrForward(html, url)) return html;
    const tag = html.match(REFRESH)[0];
    const target = tag.match(/url=([^"']+)/i)[1].trim().replaceAll('&amp;', '&');
    const scripted = html.includes('window.location.replace(');
    const start = scripted ? '' : `qrGo(${JSON.stringify(target).replaceAll('<', '\\u003c')});`;
    const [before, after] = [html.slice(0, html.indexOf(tag)), html.slice(html.indexOf(tag) + tag.length)];
    const swap = part => part.replaceAll('window.location.replace(', 'qrGo(');
    // The function goes first: some stubs forward before their refresh tag.
    const head = `${STYLE}<noscript>${tag}</noscript><script>${GO}${start}</script>`;
    return before.includes('window.location.replace(')
        ? swap(before).replace(/<script\b/i, () => `<script>${GO}</script><script`) + `${STYLE}<noscript>${tag}</noscript>` + swap(after)
        : before + head + swap(after);
}

module.exports = { countScan, isQrForward };

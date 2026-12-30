'use strict';
// Cloudflare Web Analytics for aeternus-verlag.de. Described in src/datenschutz.njk, section 4;
// removing or replacing this service requires changing that text as well.
const SITE = '910ec9d0a16b49cc9d07391c5b32e5aa';
const SNIPPET = `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: SITE })}'></script>`;

function inject(html) {
    const end = html.lastIndexOf('</body>');
    if (end < 0 || html.includes('static.cloudflareinsights.com')) return html;
    return html.slice(0, end) + SNIPPET + html.slice(end);
}

module.exports = { inject, SNIPPET };

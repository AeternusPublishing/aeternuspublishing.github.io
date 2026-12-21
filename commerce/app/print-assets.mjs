const assetPath = /^\/print-assets\/([a-f0-9]{64})\/(cover|interior)\.pdf$/;
const lifetimeSeconds = 72 * 60 * 60;
const encoder = new TextEncoder();
const origins = {
  sandbox: 'https://sandbox-shop.aeternuspublishing.com',
  production: 'https://shop.aeternuspublishing.com'
};

function signingKey(env) {
  if (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 32) throw new Error('Print asset signing unavailable');
  return crypto.subtle.importKey('raw', encoder.encode(env.ADMIN_TOKEN), {name:'HMAC', hash:'SHA-256'}, false, ['sign','verify']);
}

function signedMessage(url, expires) {
  return encoder.encode(`aeternus-print-asset-v1\n${url.origin}\n${url.pathname}\n${expires}`);
}

export async function luluAssetUrl(asset, env) {
  const url = new URL(asset.url);
  if (!Object.values(origins).includes(url.origin)) return asset.url;
  const match = url.pathname.match(assetPath);
  if (url.origin !== origins[env.MODE] || !match || match[1] !== asset.sha256 ||
      url.search || url.hash || url.username || url.password) throw new Error('Invalid print asset binding');
  const expires = String(Math.floor(Date.now() / 1000) + lifetimeSeconds);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', await signingKey(env), signedMessage(url, expires)));
  url.searchParams.set('expires', expires);
  url.searchParams.set('signature', Array.from(signature, byte => byte.toString(16).padStart(2, '0')).join(''));
  return url.href;
}

export async function servePrintAsset(request, env) {
  const url = new URL(request.url);
  const expires = url.searchParams.get('expires') || '';
  const signature = url.searchParams.get('signature') || '';
  const now = Math.floor(Date.now() / 1000);
  const notFound = () => new Response('Not found', {status:404,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
  if (!['GET','HEAD'].includes(request.method) || url.origin !== origins[env.MODE] || !assetPath.test(url.pathname) ||
      !/^\d{10}$/.test(expires) || Number(expires) <= now || Number(expires) > now + lifetimeSeconds ||
      !/^[a-f0-9]{64}$/.test(signature)) return notFound();
  const bytes = Uint8Array.from(signature.match(/../g), pair => Number.parseInt(pair,16));
  if (!await crypto.subtle.verify('HMAC', await signingKey(env), bytes, signedMessage(url, expires))) return notFound();
  url.search = '';
  const response = await env.ASSETS.fetch(new Request(url, {method:request.method,headers:request.headers}));
  const headers = new Headers(response.headers);
  headers.set('Cache-Control','private, no-store');
  headers.set('X-Robots-Tag','noindex, nofollow');
  headers.set('Referrer-Policy','no-referrer');
  headers.set('X-Content-Type-Options','nosniff');
  return new Response(response.body,{status:response.status,headers});
}

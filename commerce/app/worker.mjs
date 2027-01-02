import {createService} from './service.mjs';
import {verifyAccess} from './access.mjs';
import {sendOutbox, sendSetupMailProbe} from './mailer.mjs';
import {servePrintAsset} from './print-assets.mjs';
// The sandbox is private. Provider-specific routes check their signatures before any data access.
// production: the shop and its customer API are public; /admin and /api/admin stay behind Access and the admin token.
const isAdminPath = path => ['/admin','/admin.html','/api/admin'].includes(path) ||
  path.startsWith('/admin/') || path.startsWith('/api/admin/');
export default {
  async scheduled(_controller,env,ctx) {
    const sandboxReady = env.MODE==='sandbox' && env.PRIVATE_DEPLOYMENT_VERIFIED==='true';
    const productionReady = env.MODE==='production' && env.PRODUCTION_DEPLOYMENT_VERIFIED==='true';
    const print = env.AUTO_FULFILLMENT==='true';
    if(productionReady || (sandboxReady && print))ctx.waitUntil(createService(env).processQueue({print}));
    if(productionReady)ctx.waitUntil(createService(env).purgeUnpaid().catch(()=>null));
    // Queued messages go out on every run once mail is configured (MAIL_READY + SMTP secret).
    if(sandboxReady || productionReady)ctx.waitUntil(sendOutbox(env).catch(()=>null));
    if(env.MODE==='production' && !productionReady)ctx.waitUntil(sendSetupMailProbe(env));
  },
  async fetch(request,env) {
    const live = env.MODE === 'production';
    if (env.MODE !== 'sandbox' && !live) return new Response('Sandbox or production configuration required',{status:503});
    if (!env.ACCESS_AUDIENCE || !env.ADMIN_TOKEN) return new Response('Private access configuration required',{status:503});
    if (!live && env.PRIVATE_DEPLOYMENT_VERIFIED !== 'true') return new Response('Private deployment not provisioned',{status:503});
    if (live && env.PRODUCTION_DEPLOYMENT_VERIFIED !== 'true') return new Response('Production deployment not provisioned',{status:503});
    const rawPath=new URL(request.url).pathname;
    if (/%(?:2f|5c|25)/i.test(rawPath)) return new Response('Not found',{status:404});
    let path;
    try {path=decodeURIComponent(rawPath);}
    catch {return new Response('Not found',{status:404});}
    if (/^\/+print-assets(?:\/|$)/i.test(path)) {
      try {return await servePrintAsset(request,env);}
      catch {return new Response('Not found',{status:404});}
    }
    // The signed Stripe endpoint authenticates the raw body itself.
    const needsAccess = path !== '/api/webhooks/stripe' && (!live || isAdminPath(path));
    // legal.html describes the test environment only.
    if (live && /^\/legal(?:\.html)?\/?$/.test(path)) return Response.redirect(env.TERMS_URL,302);
    if (needsAccess && !await verifyAccess(request.headers.get('Cf-Access-Jwt-Assertion'),env)) return new Response('Private access required',{status:401});
    let response;
    try {response=path.startsWith('/api/') ? await createService(env).route(request) : await env.ASSETS.fetch(request);}
    catch {response=new Response(JSON.stringify({error:'Shop temporarily unavailable'}),{status:503,headers:{'Content-Type':'application/json; charset=utf-8'}});}
    const headers=new Headers(response.headers);
    headers.set('Cache-Control','no-store');
    if (!live || isAdminPath(path) || path.startsWith('/api/')) headers.set('X-Robots-Tag','noindex, nofollow');
    headers.set('X-Content-Type-Options','nosniff'); headers.set('Referrer-Policy','no-referrer');
    headers.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self' https://checkout.stripe.com; base-uri 'none'");
    return new Response(response.body,{status:response.status,headers});
  }
};

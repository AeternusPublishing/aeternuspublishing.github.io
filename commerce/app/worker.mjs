import {createService} from './service.mjs';
import {verifyAccess} from './access.mjs';
import {sendOutbox} from './mailer.mjs';
// sandbox: the whole shop is private behind Cloudflare Access (only the signed Stripe webhook is open).
// production: the shop and its customer API are public; /admin and /api/admin stay behind Access and the admin token.
const isAdminPath = path => path === '/admin' || path.startsWith('/admin/') || path.startsWith('/api/admin/');
export default {
  async scheduled(_controller,env,ctx) {
    const sandboxReady = env.MODE==='sandbox' && env.PRIVATE_DEPLOYMENT_VERIFIED==='true';
    const productionReady = env.MODE==='production' && env.PRODUCTION_DEPLOYMENT_VERIFIED==='true';
    if((sandboxReady || productionReady) && env.AUTO_FULFILLMENT==='true')ctx.waitUntil(createService(env).processQueue());
    // Queued messages go out on every run once mail is configured (MAIL_READY + SMTP secret).
    if(sandboxReady || productionReady)ctx.waitUntil(sendOutbox(env).catch(()=>null));
  },
  async fetch(request,env) {
    const live = env.MODE === 'production';
    if (env.MODE !== 'sandbox' && !live) return new Response('Sandbox or production configuration required',{status:503});
    if (!env.ACCESS_AUDIENCE || !env.ADMIN_TOKEN) return new Response('Private access configuration required',{status:503});
    if (!live && env.PRIVATE_DEPLOYMENT_VERIFIED !== 'true') return new Response('Private deployment not provisioned',{status:503});
    if (live && env.PRODUCTION_DEPLOYMENT_VERIFIED !== 'true') return new Response('Production deployment not provisioned',{status:503});
    const path=new URL(request.url).pathname;
    // The signed Stripe endpoint authenticates the raw body itself.
    const needsAccess = path !== '/api/webhooks/stripe' && (!live || isAdminPath(path));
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

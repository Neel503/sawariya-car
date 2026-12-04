const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/main-BnZBapFI.js","assets/main-DR09NAB6.css"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))u(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&u(r)}).observe(document,{childList:!0,subtree:!0});function c(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function u(e){if(e.ep)return;e.ep=!0;const t=c(e);fetch(e.href,t)}})();const y="modulepreload",g=function(d){return"/sawariya-car/"+d},p={},v=function(s,c,u){let e=Promise.resolve();if(c&&c.length>0){let r=function(n){return Promise.all(n.map(l=>Promise.resolve(l).then(a=>({status:"fulfilled",value:a}),a=>({status:"rejected",reason:a}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),f=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));e=r(c.map(n=>{if(n=g(n),n in p)return;p[n]=!0;const l=n.endsWith(".css"),a=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${n}"]${a}`))return;const i=document.createElement("link");if(i.rel=l?"stylesheet":y,l||(i.as="script"),i.crossOrigin="",i.href=n,f&&i.setAttribute("nonce",f),document.head.appendChild(i),l)return new Promise((h,m)=>{i.addEventListener("load",h),i.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${n}`)))})}))}function t(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return e.then(r=>{for(const o of r||[])o.status==="rejected"&&t(o.reason);return s().catch(t)})};location.protocol==="file:"?document.querySelector("#app").innerHTML=`
          <style>
            body{margin:0;background:#f7f6f0;color:#182522;font:15px/1.7 'DM Sans',Arial,sans-serif}
            .launch-note{max-width:680px;margin:12vh auto;padding:48px;background:#fffefa;box-shadow:0 18px 70px #17333112}
            .launch-note .eyebrow{font-size:10px;letter-spacing:.2em;color:#89714d;font-weight:700}
            .launch-note h1{font:600 clamp(34px,6vw,52px)/1.1 'Manrope',Arial,sans-serif;letter-spacing:-.05em;margin:18px 0}
            .launch-note p{color:#777777}.launch-note code{display:block;background:#F3F3F3;padding:13px 15px;margin:12px 0;color:#191919;overflow-wrap:anywhere}
            .launch-note a{color:#191919}.launch-note li{margin:8px 0}
          </style>
          <section class="launch-note">
            <div class="eyebrow">SAWARIYA CAR SERVICE HUB</div>
            <h1>This site needs a local preview server.</h1>
            <p>You opened <code>index.html</code> directly from your files. The website uses Vite modules, which browsers do not load from a <code>file://</code> address.</p>
            <ol>
              <li>Install Node.js LTS if it is not already installed.</li>
              <li>Open PowerShell in the project folder.</li>
              <li>Run <code>npm install</code>, then <code>npm run dev</code>.</li>
              <li>Open the local address Vite prints, usually <code>http://localhost:5173</code>.</li>
            </ol>
            <p>For live forms and the admin dashboard, configure the Supabase values in <code>.env</code> as described in README.md.</p>
          </section>`:v(()=>import("./main-BnZBapFI.js"),__vite__mapDeps([0,1]));

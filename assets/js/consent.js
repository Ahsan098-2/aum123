(function(){
  var K='dt-consent',v=null;
  try{v=localStorage.getItem(K)}catch(e){}
  function apply(x){if(typeof window.gtag!=='function')return;var s=x==='granted'?'granted':'denied';
    window.gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});}
  if(v){apply(v);return}
  var b=document.createElement('div');
  b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie consent');
  b.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:auto;background:#111;color:#fff;border:1px solid #c9a227;border-radius:12px;padding:14px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)';
  b.innerHTML='<p style="margin:0 0 10px;color:#fff">We use cookies for analytics and ads. You can accept or reject them. <a href="/privacy" style="color:#e5c158">Privacy Policy</a></p><div style="display:flex;gap:8px"><button type="button" data-c="denied" style="flex:1;padding:9px;border-radius:8px;border:1px solid #c9a227;background:transparent;color:#fff;cursor:pointer">Reject</button><button type="button" data-c="granted" style="flex:1;padding:9px;border-radius:8px;border:1px solid #c9a227;background:#c9a227;color:#111;font-weight:600;cursor:pointer">Accept</button></div>';
  b.addEventListener('click',function(e){var c=e.target.getAttribute&&e.target.getAttribute('data-c');if(!c)return;
    try{localStorage.setItem(K,c)}catch(x){}apply(c);b.remove()});
  document.body.appendChild(b);
})();

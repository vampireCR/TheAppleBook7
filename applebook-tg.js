/* Apple Book — Telegram-style shell: liquid-glass bottom tabs, Chats / Contacts / Calls / Settings,
   sliding settings panels, colour styles, Saved Messages, privacy, storage and power saving. */
(function(){
'use strict';
var $=function(s,r){return(r||document).querySelector(s)};
var E=function(s){return typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var me_=function(){try{return typeof cu==='function'?cu():null}catch(e){return null}};
var hist=[],dir='tab',stack=[];
var TABS=[['contacts','tgcontacts','Contacts'],['calls','tgcalls','Calls'],['chats','tgchats','Chats'],['settings','tgset','Settings']];

/* ---------- icons ---------- */
var IC={
 contacts:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.6-3.6 3.6-5.6 7.5-5.6s6.9 2 7.5 5.6"/>',
 calls:'<path d="M5 4h3.2l1.6 4-2 1.4a10.5 10.5 0 0 0 5.8 5.8l1.4-2 4 1.6V18a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 chats:'<path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.4-4.3A7.5 7.5 0 1 1 20 11.5z"/>',
 settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 cloud:'<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10a4 4 0 0 1-.5 8z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 data:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
 bolt:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',feed:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>',
 group:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.4-3.3 3-5 6-5s5.6 1.7 6 5M16 5.3a3.2 3.2 0 0 1 0 5.9M18 15.3c1.8.6 3 2 3.2 4.7"/>',
 cal:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',bell:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
 flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
 cake:'<path d="M12 6c-.9-1-.9-2 0-3 .9 1 .9 2 0 3zM4 20v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M4 17c2 1.5 3.5 1.5 4.7 0 1.3 1.5 2.7 1.5 3.3 0 .7 1.5 2.1 1.5 3.3 0 1.2 1.5 2.7 1.5 4.7 0M12 12V6"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',cam:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
 send:'<path d="M4 12l16-8-6 17-3-7z"/>',clip:'<path d="M20 12l-7.5 7.5a5 5 0 0 1-7-7L13 5a3.4 3.4 0 0 1 5 5l-7.5 7.5a1.8 1.8 0 0 1-2.5-2.5L14 9"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.2c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.5h.01M15 9.5h.01"/>',
 trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 8l9 6 9-6"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M16 16l4.5 4.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 block:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
 pen:'<path d="M4 20l1-4L17 4l3 3L8 19z"/>',layout:'<rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M3.5 9.5h17M9.5 9.5V20"/>',
};
function I(n,s){return '<svg class="tgi" viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(IC[n]||'')+'</svg>'}

/* ---------- colours ---------- */
var PAL=[['#3a8ee6'],['#3aa832'],['#d9791e'],['#d0544f'],['#8a5ad6'],['#2fa3b8'],['#c9508f'],['#7f90a3'],
 ['#63cdf2','#3a72c4'],['#b6e35c','#2e9a58'],['#f6bb4c','#d4683a'],['#ff9a74','#c8455f'],['#ec8cf4','#7f55d0'],['#80e6c8','#2a8cc6'],['#ff90a6','#bd4585'],['#bac2cc','#5f6c7a']];
function swBg(c){return c.length>1?'linear-gradient(135deg,'+c[0]+','+c[1]+')':c[0]}
function nameCss(c){if(!c||!c.length)return '';return c.length>1?'background:linear-gradient(90deg,'+c[0]+','+c[1]+');-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent':'color:'+c[0]}
function nameHtml(u){return '<span style="'+nameCss(u&&u.nameColor)+'">'+E(u?u.name:'')+'</span>'}
function ring(u){var c=u&&u.profColor;return c&&c.length?swBg(c):'linear-gradient(135deg,#a3425d,#5b1a2e)'}

/* ---------- prefs / power saving ---------- */
var PD={ps:false,auto:true,lvl:25,vid:true,fx:true,pre:true,bg:true,dlP:true,dlV:true,dlF:false};
var prefs=(function(){try{return Object.assign({},PD,JSON.parse(localStorage.getItem('tg-prefs')||'{}'))}catch(e){return Object.assign({},PD)}})();
var batt={level:null,charging:true};
function savePrefs(){try{localStorage.setItem('tg-prefs',JSON.stringify(prefs))}catch(e){}}
function psActive(){return prefs.ps||(prefs.auto&&batt.level!=null&&!batt.charging&&batt.level*100<=prefs.lvl)}
function applyMedia(root){if(!psActive())return;(root||document).querySelectorAll('video,audio').forEach(function(m){if(!prefs.pre)m.preload='none';if(!prefs.vid&&m.tagName==='VIDEO'&&m.autoplay){m.autoplay=false;m.removeAttribute('autoplay');try{m.pause()}catch(e){}}})}
function applyPower(){var a=psActive(),h=document.documentElement.classList;h.toggle('tg-ps',a);h.toggle('tg-nofx',a&&!prefs.fx);applyMedia();var b=$('#tg-psb');if(b)b.classList.toggle('on',a)}
if(navigator.getBattery){navigator.getBattery().then(function(b){var up=function(){batt.level=b.level;batt.charging=b.charging;applyPower()};up();b.addEventListener('levelchange',up);b.addEventListener('chargingchange',up)}).catch(function(){})}
try{new MutationObserver(function(m){if(psActive())applyMedia()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}

/* ---------- styles ---------- */
function css(){if($('#tg-css'))return;var s=document.createElement('style');s.id='tg-css';s.textContent=`
:root{--tgb:#150e12;--tgc:#241a20;--tgc2:#2d2128;--tgl:rgba(255,255,255,.08);--tgt:#f6eef1;--tgm:#a99aa2;--tga:#c4506f;--tgease:cubic-bezier(.32,.72,0,1)}
html.tg-on #hd,html.tg-on #sd,html.tg-on #bn,html.tg-on #ft,html.tg-on #abx-menu-overlay,html.tg-on #abx-menu-button{display:none!important}
html.tg-on #mn{margin:0 auto;padding:0 12px;max-width:640px;display:block}
html.tg-on #ct{padding-bottom:120px;padding-top:env(safe-area-inset-top,0px)}
html.tg-on #ts{bottom:calc(104px + env(safe-area-inset-bottom,0px))}
.tgi{display:block;flex:none}
/* page enter animation */
@keyframes tgTab{from{opacity:0;transform:translateY(14px) scale(.985);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes tgPush{from{opacity:0;transform:translateX(34px)}to{opacity:1;transform:none}}
@keyframes tgPop{from{opacity:0;transform:translateX(-34px)}to{opacity:1;transform:none}}
#ct.tg-a-tab{animation:tgTab .5s var(--tgease)}#ct.tg-a-push{animation:tgPush .42s var(--tgease)}#ct.tg-a-back{animation:tgPop .42s var(--tgease)}
/* glass tab bar */
.tg-bar{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(92vw,400px);height:68px;transform:translateX(-50%);z-index:30;display:grid;grid-template-columns:repeat(4,1fr);padding:6px;border-radius:36px;
 background:linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.06) 55%,rgba(255,255,255,.12));-webkit-backdrop-filter:blur(28px) saturate(200%) brightness(1.08);backdrop-filter:blur(28px) saturate(200%) brightness(1.08);
 border:1px solid rgba(255,255,255,.24);box-shadow:inset 0 1.5px 1px rgba(255,255,255,.5),inset 0 -1.5px 2px rgba(255,255,255,.1),inset 0 0 24px rgba(255,255,255,.06),0 14px 40px rgba(0,0,0,.5),0 2px 8px rgba(0,0,0,.35);
 transition:transform .5s var(--tgease),opacity .3s}
.tg-bar::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(120% 90% at 20% -20%,rgba(255,255,255,.32),transparent 55%)}
.tg-bar.hide{transform:translate(-50%,160%);opacity:0;pointer-events:none}
.tg-thumb{position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/4);border-radius:30px;background:linear-gradient(160deg,rgba(255,255,255,.3),rgba(196,80,111,.32));
 box-shadow:inset 0 1px 1px rgba(255,255,255,.7),inset 0 -1px 2px rgba(255,255,255,.18),0 6px 18px rgba(120,20,50,.35);transition:transform .55s cubic-bezier(.34,1.35,.5,1)}
.tg-tab{position:relative;z-index:1;border:0;background:none;color:rgba(255,255,255,.62);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:600 10.5px/1 system-ui,-apple-system,sans-serif;letter-spacing:.02em;cursor:pointer;border-radius:30px;transition:color .3s,transform .25s;-webkit-tap-highlight-color:transparent;min-height:0}
.tg-tab.on{color:#fff}.tg-tab:active{transform:scale(.92)}.tg-tab .tgi{transition:transform .4s cubic-bezier(.34,1.5,.5,1)}.tg-tab.on .tgi{transform:translateY(-1px) scale(1.1)}
.tg-badge{position:absolute;top:6px;left:calc(50% + 6px);min-width:17px;height:17px;border-radius:9px;background:#e8435f;color:#fff;font:700 10px/17px system-ui;text-align:center;padding:0 5px;box-shadow:0 0 0 2px rgba(30,16,22,.8)}
.tg-dot{position:absolute;top:9px;left:calc(50% + 9px);width:9px;height:9px;border-radius:50%;background:#e8435f;box-shadow:0 0 0 2px rgba(30,16,22,.8)}
/* screens */
.tgv{color:var(--tgt);font-family:system-ui,-apple-system,"SF Pro Display","Segoe UI",sans-serif;padding:14px 2px 0}
.tgv h1{font-size:32px;letter-spacing:-.02em;margin:6px 4px 12px;font-weight:800}
.tgv .tgtop{display:flex;align-items:center;justify-content:space-between}
.tgsearch{display:flex;align-items:center;gap:8px;background:var(--tgl);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:0 12px;margin:0 0 12px;color:var(--tgm);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.tgsearch input{flex:1;background:none!important;border:0!important;color:var(--tgt)!important;margin:0;padding:11px 0;outline:0;font-size:16px!important}
.tgsearch input::placeholder{color:var(--tgm)!important}
.tgpill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.12);background:var(--tgl);color:var(--tgt);border-radius:20px;padding:8px 14px;font:600 13px system-ui;cursor:pointer;transition:transform .15s,background .2s}.tgpill:active{transform:scale(.95)}
.tgcircle{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:var(--tgl);color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .15s}.tgcircle:active{transform:scale(.9)}
.tgrow{display:flex;align-items:center;gap:13px;padding:10px 8px;border-radius:16px;cursor:pointer;transition:background .2s,transform .15s}.tgrow:active{background:var(--tgl);transform:scale(.985)}
.tgrow .tgmid{flex:1;min-width:0}.tgrow .tgl1{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.tgrow b{font-size:16px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tgrow .tgt{font-size:12px;color:var(--tgm);flex:none}
.tgrow .tgl2{display:flex;justify-content:space-between;gap:8px;margin-top:2px}.tgrow .tgp2{font-size:14px;color:var(--tgm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tgun{background:var(--tga);color:#fff;border-radius:11px;min-width:22px;height:22px;font:700 12px/22px system-ui;text-align:center;padding:0 6px;flex:none}
.tgletter{font:700 12px system-ui;color:var(--tgm);letter-spacing:.08em;padding:14px 8px 4px;text-transform:uppercase}
.tgempty{text-align:center;color:var(--tgm);padding:60px 24px}.tgempty .big{width:84px;height:84px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:var(--tgl);color:var(--tgt)}
.tgempty h3{color:var(--tgt);margin:0 0 6px;font-size:19px}.tgempty p{margin:0 0 14px;font-size:14px;line-height:1.45}
.tgava{border-radius:50%;padding:2px;flex:none;display:inline-block;line-height:0}.tgava>*{border:2px solid var(--tgb);border-radius:50%}
.tgsaved{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#d86283,#8a2a47);color:#fff;flex:none}
/* settings */
.tgs-head{text-align:center;padding:4px 0 8px;position:relative}
.tgs-edit{position:absolute;left:2px;top:0}
.tgs-head .tgava{padding:3px;margin-top:34px}.tgs-name{font-size:25px;font-weight:800;letter-spacing:-.01em;margin:12px 0 4px}
.tgs-sub{display:flex;justify-content:center;gap:14px;font-size:14px;color:var(--tgm);flex-wrap:wrap}
.tgg{background:var(--tgc);border:1px solid rgba(255,255,255,.06);border-radius:20px;margin:16px 0 0;overflow:hidden}
.tgg .tgrow{border-radius:0;padding:12px 14px;position:relative}.tgg .tgrow+.tgrow::before{content:"";position:absolute;left:62px;right:0;top:0;border-top:1px solid rgba(255,255,255,.07)}
.tgrow .ico{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:#fff;flex:none}
.tgrow .tgv2{color:var(--tgm);font-size:15px;max-width:48%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tgrow .tgc{color:var(--tgm);opacity:.7}
.tgfoot{font-size:12.5px;color:var(--tgm);padding:8px 16px 0;line-height:1.45}
/* panels */
.tgp{position:fixed;inset:0;z-index:50;background:var(--tgb);color:var(--tgt);transform:translateX(100%);transition:transform .45s var(--tgease),box-shadow .45s;box-shadow:-30px 0 60px rgba(0,0,0,0);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;display:flex;flex-direction:column}
.tgp.in{transform:none;box-shadow:-30px 0 60px rgba(0,0,0,.5)}.tgp.out{transform:translateX(100%)}
.tgp-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:linear-gradient(rgba(21,14,18,.92),rgba(21,14,18,.7));-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);z-index:2;min-height:56px}
.tgp-back{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.05));color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:inset 0 1px 1px rgba(255,255,255,.35);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);padding:0}
.tgp-back:active{transform:scale(.9)}.tgp-title{font-size:17px;font-weight:700;flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tgp-right{min-width:42px;display:flex;justify-content:flex-end}
.tgp-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:6px 16px calc(40px + env(safe-area-inset-bottom,0px));-webkit-overflow-scrolling:touch;max-width:640px;width:100%;margin:0 auto}
.tgp .tgp-body.flex{display:flex;flex-direction:column;padding-bottom:0}
.tgp input,.tgp textarea{font:inherit;font-size:16px;color:var(--tgt)!important;background:none!important;border:0!important;outline:0;width:100%;margin:0;padding:0;border-radius:0!important;box-shadow:none!important}
.tgp input::placeholder,.tgp textarea::placeholder{color:#7d6e76!important}
.tgfield{background:var(--tgc);border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:0 16px;margin-top:10px;transition:border-color .25s,box-shadow .25s}
.tgfield:focus-within{border-color:#c4506f;box-shadow:0 0 0 3px rgba(196,80,111,.2)}
.tgfield.stack{padding:0}.tgfield.stack>div{padding:0 16px}.tgfield.stack>div.tgdr{padding:15px 16px}.tgfield.stack>div+div{border-top:1px solid rgba(255,255,255,.08)}
.tgfield input,.tgfield textarea{padding:15px 0!important;font-size:17px}
.tgfield textarea{resize:none;min-height:54px}
.tgcap{font-size:12.5px;color:var(--tgm);padding:7px 16px 0;line-height:1.4}
.tgchange{display:block;margin:12px auto 0;background:none;border:0;color:#e7809a;font:600 17px/1 Georgia,"Times New Roman",serif;font-style:italic;letter-spacing:.01em;cursor:pointer;padding:6px 10px}
.tgdr{display:flex;align-items:center;gap:13px;padding:15px 16px;position:relative}.tgdr .l{font-size:17px}.tgdr .r{margin-left:auto;color:var(--tgm);font-size:16px}.tgdr .ic{color:#e7809a;width:26px;display:grid;place-items:center}
.tgdr input[type=date]{position:absolute;inset:0;opacity:0;width:100%!important;height:100%;cursor:pointer}
.tgat{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#d86283,#8a2a47);color:#fff;font:700 15px/1 system-ui;flex:none}
.tgtxtin{flex:1;text-align:right}.tgtxtin input{text-align:right;color:var(--tgt)}
.tgbtn{width:100%;border:0;border-radius:16px;padding:15px;font:700 16px system-ui;cursor:pointer;color:#fff;background:linear-gradient(135deg,#d0506f,#8e2c4a);box-shadow:0 8px 22px rgba(160,40,75,.35);transition:transform .15s,filter .2s}.tgbtn:active{transform:scale(.97);filter:brightness(.92)}
.tgbtn.red{background:var(--tgc);color:#ff6b7f;box-shadow:none;border:1px solid rgba(255,255,255,.06)}
.tgc2 .x{display:none}
/* segmented */
.tgseg{position:relative;display:flex;padding:4px;border-radius:22px;background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 1px rgba(255,255,255,.3);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.tgseg i{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/var(--n,2));border-radius:18px;background:linear-gradient(160deg,rgba(255,255,255,.28),rgba(196,80,111,.35));box-shadow:inset 0 1px 1px rgba(255,255,255,.6),0 4px 12px rgba(0,0,0,.3);transition:transform .45s cubic-bezier(.34,1.3,.5,1)}
.tgseg button{position:relative;flex:1;border:0;background:none;color:rgba(255,255,255,.7);font:650 15px system-ui;padding:9px 18px;cursor:pointer;border-radius:18px;transition:color .25s;min-height:0}.tgseg button.on{color:#fff}
/* color picker */
.cp-stage{border-radius:24px;padding:22px 18px;margin-top:14px;text-align:center;transition:background .5s;position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.08)}
.cp-stage .bub{background:rgba(30,20,26,.88);border-radius:20px 20px 20px 6px;padding:12px 14px;text-align:left;max-width:330px;margin:0 auto;font-size:16px;line-height:1.4;color:#fff}
.cp-stage .nm{font-weight:700;font-size:16px;margin-bottom:6px;transition:color .3s}
.cp-stage .rp{border-left:3px solid;border-radius:4px;padding:5px 10px;margin:4px 0 8px;font-size:14px;background:rgba(255,255,255,.06);transition:border-color .3s}
.cp-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:10px;margin-top:16px;padding:16px 14px;background:var(--tgc);border-radius:22px}
.cp-sw{aspect-ratio:1;border-radius:50%;border:0;cursor:pointer;padding:0;position:relative;min-height:0;transition:transform .25s cubic-bezier(.34,1.6,.5,1);box-shadow:inset 0 1px 2px rgba(255,255,255,.4),inset 0 -2px 4px rgba(0,0,0,.2)}
.cp-sw:active{transform:scale(.85)}.cp-sw.on{transform:scale(1.08);box-shadow:0 0 0 2.5px var(--tgc),0 0 0 4.5px #fff}
.cp-apply{position:sticky;bottom:calc(14px + env(safe-area-inset-bottom,0px));margin-top:24px}
.cp-apply .tgbtn{border-radius:30px;padding:17px;background:linear-gradient(145deg,rgba(255,150,175,.5),rgba(190,50,85,.85));border:1px solid rgba(255,255,255,.3);box-shadow:inset 0 1.5px 1px rgba(255,255,255,.55),0 10px 30px rgba(120,20,50,.5);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
/* saved chat */
.tgsv-list{flex:1;overflow-y:auto;padding:10px 4px;display:flex;flex-direction:column;gap:6px}
.tgsv-empty{margin:auto;text-align:center;color:var(--tgm);padding:20px;max-width:300px}.tgsv-empty .big{width:92px;height:92px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;background:linear-gradient(145deg,#d86283,#8a2a47);color:#fff}
.tgsv-empty h3{color:var(--tgt);margin:0 0 6px;font-size:20px}.tgsv-empty p{margin:0;font-size:13.5px;line-height:1.45}
.tgsb{align-self:flex-end;max-width:82%;background:linear-gradient(145deg,#8e2c4a,#6b1f37);color:#fff;border-radius:18px 18px 5px 18px;padding:8px 12px 5px;word-wrap:break-word;animation:tgPush .3s var(--tgease);position:relative}
.tgsb img{display:block;max-width:100%;max-height:300px;border-radius:12px;margin:0 0 3px}.tgsb.st{background:none;padding:0;font-size:64px;line-height:1.1}
.tgsb small{display:flex;gap:8px;justify-content:flex-end;align-items:center;font-size:10.5px;opacity:.75;color:inherit}.tgsb small button{background:none;border:0;color:inherit;padding:0;cursor:pointer;min-height:0;opacity:.8}
.tgsv-comp{display:flex;align-items:center;gap:8px;padding:10px 0 calc(12px + env(safe-area-inset-bottom,0px));position:relative}
.tgsv-comp .in{flex:1;background:var(--tgc);border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:0 14px}.tgsv-comp .in input{padding:12px 0!important}
.tgsv-pick{position:absolute;left:0;right:0;bottom:70px;background:rgba(36,26,32,.96);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:12px;display:none;grid-template-columns:repeat(6,1fr);gap:6px;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}.tgsv-pick.open{display:grid;animation:tgTab .3s var(--tgease)}
.tgsv-pick button{background:none;border:0;font-size:34px;cursor:pointer;border-radius:12px;padding:4px;min-height:0}.tgsv-pick button:active{background:var(--tgl);transform:scale(.9)}
/* switch */
.tgsw{position:relative;width:51px;height:31px;flex:none;display:inline-block}.tgsw input{opacity:0;position:absolute;inset:0;width:100%!important;height:100%;margin:0;z-index:2;cursor:pointer}
.tgsw i{position:absolute;inset:0;border-radius:16px;background:#4a3d44;transition:background .3s}.tgsw i::after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);transition:transform .35s cubic-bezier(.34,1.4,.5,1)}
.tgsw input:checked+i{background:linear-gradient(135deg,#d0506f,#9a2f50)}.tgsw input:checked+i::after{transform:translateX(20px)}
.tgtg{display:flex;align-items:center;gap:12px;padding:13px 16px;position:relative}.tgtg+.tgtg::before{content:"";position:absolute;left:16px;right:0;top:0;border-top:1px solid rgba(255,255,255,.07)}.tgtg .l{flex:1;font-size:16px}.tgtg small{display:block;color:var(--tgm);font-size:12.5px;margin-top:2px}
.tgsl{padding:16px}.tgsl .val{font-size:34px;font-weight:800;text-align:center;letter-spacing:-.02em}
.tgsl input[type=range]{-webkit-appearance:none;appearance:none;height:8px;border-radius:4px;background:linear-gradient(90deg,#d0506f var(--p,50%),#4a3d44 var(--p,50%))!important;margin:14px 0 4px!important;padding:0!important}
.tgsl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.4)}
.tgsl input[type=range]::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#fff;border:0}
.tgsl .ticks{display:flex;justify-content:space-between;color:var(--tgm);font-size:12px}
.tgpsb{display:none;margin-top:12px;padding:12px 14px;border-radius:16px;background:rgba(80,200,120,.14);border:1px solid rgba(80,200,120,.3);color:#9be3b3;font-size:14px}.tgpsb.on{display:block}
/* storage */
.tgbar{display:flex;height:16px;border-radius:9px;overflow:hidden;background:#3a2d34;gap:2px}.tgbar span{height:100%;width:0;transition:width 1s var(--tgease)}
.tgtot{text-align:center;margin:8px 0 18px}.tgtot b{font-size:38px;letter-spacing:-.02em;display:block}.tgtot span{color:var(--tgm);font-size:13px}
.tgst{display:grid;grid-template-columns:auto 1fr auto auto;gap:0 12px;align-items:center;padding:12px 16px}.tgst .d{width:12px;height:12px;border-radius:4px}.tgst .tgnm{font-size:15px}.tgst .s{font-size:15px;font-weight:650}.tgst .pc{font-size:12.5px;color:var(--tgm);width:42px;text-align:right}
.tgst small{grid-column:2/5;color:var(--tgm);font-size:12px}
.tgp2d{font-size:15px;color:var(--tgm)}
html.tg-on #ct>.c,html.tg-on #ct>.c li,html.tg-on #ct>.c td,html.tg-on #ct>.c label,html.tg-on #ct>.c b,html.tg-on #ct>.c div{color:#f4eaf0}html.tg-on #ct>.c th,html.tg-on #ct>.c small,html.tg-on #ct>.c .mu{color:#c5b4bd}html.tg-on #ct>.c h2{color:#f2a3b8}html.tg-on #ct>.c a{color:#f09bb2}
#lay-my .c{background:var(--tgc);color:var(--tgt);border:1px solid rgba(255,255,255,.06);border-radius:20px;padding:16px;margin:12px 0 0;overflow:hidden}#lay-my .heading{color:var(--tgt)}#lay-my,#lay-my .c{position:relative}#lay-my{isolation:isolate;overflow:hidden;contain:paint;padding:2px;border-radius:22px}#lay{position:relative;isolation:isolate;overflow:hidden;contain:paint;border-radius:18px}
.lchips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 12px;scrollbar-width:none}.chip{flex:none;border:1px solid rgba(255,255,255,.14);background:var(--tgl);color:var(--tgt);border-radius:18px;padding:7px 13px;font:600 13px system-ui;cursor:pointer;min-height:0}.chip i{opacity:.6;font-style:normal;margin-left:3px}.chip.on{background:linear-gradient(135deg,#d0506f,#8e2c4a);border-color:transparent}
.lcard{background:var(--tgc);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:14px;margin-bottom:14px;cursor:pointer;transition:transform .2s}.lcard:active{transform:scale(.985)}.lh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.lh b{font-size:17px}.lh span{font-size:12px;color:var(--tgm)}.ls{font-size:12.5px;color:var(--tgm);margin:2px 0 10px}
.lpv{border-radius:14px;overflow:hidden;pointer-events:none;max-height:210px;position:relative}.lpvin{position:relative;isolation:isolate;overflow:hidden;contain:paint;padding:8px;font:13px/1.45 system-ui}.lpvin .c{margin:0 0 8px;padding:12px 14px}
.lcode{display:block;width:100%;min-height:190px;font:12.5px/1.45 ui-monospace,Menlo,Consolas,monospace!important;background:#0e090c!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:14px!important;padding:12px!important;color:#e9d9df!important;margin-top:6px;resize:vertical}
html.tg-guest #hd,html.tg-guest #bn,html.tg-guest #sd,html.tg-guest #abx-menu-overlay,html.tg-guest #abx-menu-button{display:none!important}
html.tg-guest #mn{max-width:640px;margin:0 auto;padding:0 12px;display:block}
html.tg-auth body{background:#0e080b!important}
.tga{position:relative;min-height:calc(100dvh - 120px);display:flex;align-items:center;justify-content:center;padding:34px 6px 10px}
.tga-bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.tga-bg i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;animation:tgaF 14s ease-in-out infinite alternate}
.tga-bg i:nth-child(1){width:360px;height:360px;background:#b8325a;top:-90px;left:-80px}
.tga-bg i:nth-child(2){width:300px;height:300px;background:#5a1f8f;bottom:-60px;right:-60px;animation-delay:-5s}
.tga-bg i:nth-child(3){width:240px;height:240px;background:#d8643a;top:45%;left:55%;opacity:.28;animation-delay:-9s}
@keyframes tgaF{to{transform:translate(40px,-30px) scale(1.15)}}
.tga-in{position:relative;z-index:1;width:min(100%,420px);text-align:center;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;animation:tgTab .7s var(--tgease)}
.tga-logo{width:104px;height:104px;margin:0 auto 16px;border-radius:30px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(255,255,255,.28),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.3);box-shadow:inset 0 2px 2px rgba(255,255,255,.55),0 20px 50px rgba(160,30,70,.5);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);animation:tgaB 4s ease-in-out infinite}
@keyframes tgaB{50%{transform:translateY(-6px)}}
.tga-t{font:800 42px/1.05 system-ui,-apple-system,sans-serif;letter-spacing:-.03em;margin:0;background:linear-gradient(135deg,#fff,#ffb3c6 60%,#ff6f91);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.tga-s{color:#cdb8c1;margin:10px 0 16px;font-size:15.5px;line-height:1.45}
.tga-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:22px}.tga-chips span{padding:7px 13px;border-radius:20px;font:600 13px system-ui;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14)}
.tga-card{text-align:left;padding:20px;border-radius:30px;background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1.5px 1px rgba(255,255,255,.4),0 24px 60px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(28px) saturate(180%);backdrop-filter:blur(28px) saturate(180%)}
.tga-f{display:block;margin-bottom:14px}.tga-f span{display:block;font:600 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#d8bfca;margin:0 0 6px 4px}
.tga input{width:100%;box-sizing:border-box;background:rgba(0,0,0,.28)!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:16px!important;color:#fff!important;padding:15px 16px!important;font-size:16px!important;margin:0!important;outline:0}
.tga input:focus{border-color:#ff7a9c!important;box-shadow:0 0 0 3px rgba(255,122,156,.25)!important}
html.tg-auth .tga-go,html.tg-auth .tga-alt{display:block;width:100%;border:0;border-radius:18px;padding:16px;font:700 16px system-ui;cursor:pointer;transition:transform .15s,filter .2s}
html.tg-auth .tga-go:active,html.tg-auth .tga-alt:active{transform:scale(.97)}
html.tg-auth .tga-go{background:linear-gradient(135deg,#ff6f91,#b8325a)!important;color:#fff!important;box-shadow:0 10px 26px rgba(184,50,90,.5),inset 0 1px 1px rgba(255,255,255,.5);margin-top:4px}
html.tg-auth .tga-alt{background:rgba(255,255,255,.08)!important;color:#fff!important;margin-top:10px;border:1px solid rgba(255,255,255,.16)}
.tga-m{color:#ff9aa8;font-size:13.5px;margin-top:10px;text-align:center}
.tga-r{color:#a58f99;font-size:13px;margin-top:16px}.tga-r a{color:#ff9db7!important;cursor:pointer}
html.tg-auth #ct>.c{background:linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.04))!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:30px!important;-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);color:#fff!important;padding:22px!important;margin:24px auto;box-shadow:0 24px 60px rgba(0,0,0,.45)!important}
html.tg-auth #ct>.c h2{color:#fff!important;font-size:30px;letter-spacing:-.02em}html.tg-auth #ct>.c label{color:#d8bfca!important}
html.tg-auth #ct>.c input,html.tg-auth #ct>.c select{background:rgba(0,0,0,.28)!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:16px!important;color:#fff!important;padding:14px 15px!important}
html.tg-auth #ct>.c .b{background:linear-gradient(135deg,#ff6f91,#b8325a)!important;color:#fff!important;border:0!important;border-radius:16px!important;padding:14px 20px!important}
html.tg-auth #ft{color:#a58f99!important;position:relative;z-index:1}html.tg-auth #ft a{color:#ff9db7!important}
/* chat */
html.tg-on #ct.tg-chat{padding-bottom:0}
.tg-chat>.c{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;display:flex;flex-direction:column;height:calc(100dvh - env(safe-area-inset-top,0px) - 4px)}
.tg-chat>.c>.ph:first-child{display:flex;align-items:center;gap:10px;padding:9px 12px;margin:8px 0 6px;border-radius:28px;background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 1px rgba(255,255,255,.35),0 8px 24px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);color:#fff}
.tg-chat .ph a:first-child{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);color:#fff!important;flex:none;cursor:pointer}
.tg-chat .ph .b{padding:7px 12px!important;font-size:12px!important;border-radius:14px!important;background:rgba(255,255,255,.1)!important;color:#fff!important}
#ct.tg-chat #mb{flex:1;max-height:none!important;border:0!important;padding:8px 2px!important;display:flex;flex-direction:column;gap:3px;overflow-y:auto;overscroll-behavior:contain}
.tg-chat .dp{text-align:center;margin:12px 0 6px}.tg-chat .dp span{background:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);padding:4px 13px;border-radius:12px;font-size:12px;color:#d8c8cf}
.tg-chat .bm{max-width:80%;padding:9px 13px 6px!important;border-radius:20px!important;line-height:1.4;font-size:15.5px;box-shadow:0 2px 8px rgba(0,0,0,.25);word-wrap:break-word;animation:tgPush .3s var(--tgease)}
.tg-chat .bm.me{align-self:flex-end;margin-left:auto;background:linear-gradient(145deg,#cc4a6e,#8e2c4a)!important;color:#fff!important;border-bottom-right-radius:6px!important}
.tg-chat .bm.th{align-self:flex-start;background:#2d2128!important;color:#f6eef1!important;border-bottom-left-radius:6px!important}
.tg-chat .bm small{display:block;text-align:right;opacity:.7;font-size:10.5px;margin-top:2px;color:inherit!important}
.tg-chat .bm img.ab-msg-image{border-radius:14px;max-width:100%}
.tg-chat .cm{background:rgba(255,255,255,.08)!important;border:0!important;border-left:3px solid #ff7a9c!important;border-radius:12px!important;color:#f6eef1!important;margin:6px 0}
.tg-chat>.c>div:last-child{display:flex!important;gap:8px;align-items:flex-end;padding:8px 0 calc(12px + env(safe-area-inset-bottom,0px));margin:0!important}
.tg-chat #mt:not(.ab-chat-textarea){flex:1;border-radius:24px!important;background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.16)!important;color:#fff!important;padding:13px 17px!important;resize:none;max-height:120px;font-size:16px!important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.tg-chat>.c>div:last-child{width:100%;display:block!important}
.tg-chat #ab-chat-composer{width:100%;box-sizing:border-box;margin:0!important;padding:7px 8px!important;border-radius:32px!important;background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.05))!important;border:1px solid rgba(255,255,255,.2)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.35),0 8px 24px rgba(0,0,0,.35)!important;-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);align-items:center!important}
.tg-chat #ab-chat-composer button{border-radius:50%!important;border:0;background:rgba(255,255,255,.1)!important;color:#fff!important;display:grid;place-items:center;flex:none}
.tg-chat #ab-chat-composer .ab-chat-send{width:44px;height:44px;background:linear-gradient(135deg,#ff6f91,#b8325a)!important;box-shadow:0 6px 18px rgba(184,50,90,.5)}
.tg-chat #mt.ab-chat-textarea{color:#fff!important;font-size:16px!important;padding:11px 8px!important}.tg-chat #mt.ab-chat-textarea::placeholder{color:#a58f99}
/* groups & channels */
html.tg-on .abx-page-head h2{font-size:32px;font-weight:800;letter-spacing:-.02em}html.tg-on .abx-sub{color:#b8a5ae!important}
html.tg-on .abx-card{background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.03))!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:26px!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:inset 0 1px 1px rgba(255,255,255,.2),0 14px 40px rgba(0,0,0,.3)!important;padding:18px!important;color:#f6eef1!important}
html.tg-on .abx-card h3{color:#fff!important}
html.tg-on .abx-grid{grid-template-columns:1fr!important;gap:10px!important}
html.tg-on .abx-community{background:var(--tgc)!important;border:1px solid rgba(255,255,255,.07)!important;border-radius:20px!important;padding:12px 14px!important;color:#f6eef1!important;transition:transform .2s,background .2s}
html.tg-on .abx-community:active{transform:scale(.98)}
html.tg-on .abx-community-icon{width:52px!important;height:52px!important;border-radius:50%!important;background:linear-gradient(145deg,#e0708f,#8a2a47)!important;color:#fff!important}
html.tg-on .abx-community:nth-child(3n+2) .abx-community-icon{background:linear-gradient(145deg,#6aa8f7,#3a5fc4)!important}
html.tg-on .abx-community:nth-child(3n) .abx-community-icon{background:linear-gradient(145deg,#6fd392,#2e8f5a)!important}
html.tg-on .abx-community-main b{font-size:16.5px;color:#fff}html.tg-on .abx-community-main small{color:#b8a5ae!important}
html.tg-on .abx-pill{background:rgba(255,255,255,.12)!important;color:#fff!important;border-radius:14px!important;padding:6px 12px!important}
html.tg-on .abx-field label{color:#d8bfca!important}
html.tg-on .abx-field input,html.tg-on .abx-field textarea,html.tg-on .abx-field select,html.tg-on #abx-community-visibility,html.tg-on #abx-chat-input,html.tg-on #abx-chat-search{background:rgba(0,0,0,.28)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:16px!important;color:#fff!important;padding:13px 15px!important}
html.tg-on .abx-empty{border:1px dashed rgba(255,255,255,.2)!important;border-radius:22px!important;color:#b8a5ae!important}
html.tg-on .abx-page .b{border-radius:16px!important;background:linear-gradient(135deg,#d0506f,#8e2c4a)!important;color:#fff!important;border:0!important;padding:12px 18px!important}
html.tg-on .abx-page .b.g{background:rgba(255,255,255,.1)!important}
html.tg-on .abx-chat-log{max-height:none!important;height:calc(100dvh - 360px);min-height:260px;display:flex;flex-direction:column;gap:2px;padding:8px 2px!important}
html.tg-on .abx-bubble{max-width:82%!important;border-radius:20px 20px 20px 6px!important;background:#2d2128!important;color:#f6eef1!important;padding:9px 13px!important;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.25);animation:tgPush .3s var(--tgease)}
html.tg-on .abx-bubble b{display:block;font-size:12.5px;color:#ff9db7;margin-bottom:2px}
html.tg-on .abx-bubble.mine{margin-left:auto!important;background:linear-gradient(145deg,#cc4a6e,#8e2c4a)!important;border-radius:20px 20px 6px 20px!important}html.tg-on .abx-bubble.mine b{display:none}
html.tg-on .abx-bubble small{text-align:right;opacity:.65;color:inherit!important}

#lay-bg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
html.tg-lay #mn{position:relative;z-index:1}html.tg-lay #ct{position:relative;z-index:1}
.lay-main{position:relative}.lpvin>.lay-main{position:relative;z-index:1}.lpvin{background:transparent}
.tgx{overflow:hidden}.tgfs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center}
.tgfa{display:block;cursor:pointer;font-size:11.5px;line-height:1.3;text-decoration:none}.tgfa span{display:block;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tgfa img,.tgfa svg,.tgfa .av{width:100%!important;height:auto!important;aspect-ratio:1;border-radius:16px;object-fit:cover;display:block}
.tgdisc{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:4px}
.tgdc{position:relative;background:var(--tgc);border:1px solid rgba(255,255,255,.07);border-radius:22px;padding:14px 6px 12px;text-align:center;cursor:pointer;transition:transform .2s}.tgdc:active{transform:scale(.96)}
.tgdc .tgava{margin-bottom:8px}.tgdc b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px}.tgdc small{display:block;font-size:11.5px;color:var(--tgm);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px}
.tgon{position:absolute;top:14px;right:calc(50% - 40px);width:13px;height:13px;border-radius:50%;background:#4cd964;border:2.5px solid var(--tgc)}
/* legacy page back bar */
.tg-back{position:sticky;top:env(safe-area-inset-top,0px);z-index:6;padding:10px 0;display:flex}
.tg-back button{display:flex;align-items:center;gap:4px;border:1px solid rgba(255,255,255,.25);background:linear-gradient(145deg,rgba(40,20,28,.8),rgba(20,10,15,.7));color:#fff;border-radius:22px;padding:8px 16px 8px 10px;font:650 15px system-ui;cursor:pointer;box-shadow:inset 0 1px 1px rgba(255,255,255,.4);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);min-height:0}
html.tg-nofx *,html.tg-nofx *::before,html.tg-nofx *::after{animation:none!important;transition:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.tg-nofx .tg-bar{background:#2c1f26}html.tg-nofx .tgp.in{transform:none}
@media(prefers-reduced-motion:reduce){#ct,.tg-thumb,.tgp{animation:none!important;transition-duration:.01ms!important}}
@media(max-width:380px){.cp-grid{gap:7px;padding:12px 10px}}
`;document.head.appendChild(s)}

/* ---------- helpers ---------- */
function fmtB(iso){if(!iso)return '';var d=new Date(iso+'T00:00:00');return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}
function fmtSize(b){if(b<1024)return b+' B';if(b<1048576)return (b/1024).toFixed(1)+' KB';if(b<1073741824)return (b/1048576).toFixed(1)+' MB';return (b/1073741824).toFixed(2)+' GB'}
function nameParts(u){var f=u.fname,l=u.lname;if(f==null&&l==null){var p=String(u.name||'').trim().split(/\s+/);f=p.shift()||'';l=p.join(' ')}return [f||'',l||'']}
function handle(u){var h=u.tgUsername||u.username||'';return h?'@'+h.replace(/^@/,''):''}
function avr(u,s){return '<span class="tgava" style="background:'+ring(u)+'">'+(typeof av==='function'?av(u,s):'')+'</span>'}
function toastx(m){if(typeof toast==='function')toast(m)}
function persist(){if(typeof save==='function')save()}
function hm2(t){var d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
function pv(m,u){if(m.del)return 'Message deleted';var t=m.txt||'';var pre=m.from===u.id?'You: ':'';if(/^\[\[ABVOICE:/.test(t))return pre+'🎤 Voice message';if(/^\[\[ABSTICKER:/.test(t))return pre+'Sticker';if(m.image_url||m.image_path)return pre+(/\.(webm|ogg|oga|mp3|m4a|wav)(\?|$)/i.test(m.image_url||'')?'🎤 Voice message':'📷 Photo');return pre+t}
function shrink(file,max,q){return new Promise(function(res,rej){var r=new FileReader();r.onerror=rej;r.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q))};im.src=r.result};r.readAsDataURL(file)})}

P.login=function(){return '<div class="tga"><div class="tga-bg"><i></i><i></i><i></i></div><div class="tga-in"><div class="tga-logo"><svg viewBox="0 0 24 24" width="62" height="62"><defs><linearGradient id="tgag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ff9db7"/></linearGradient></defs><path fill="url(#tgag)" d="M16.4 12.8c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.800.9s-2-.9-3.300-.9C6.100 7.100 4.500 8.100 3.700 9.600c-1.800 3.100-.5 7.700 1.300 10.200.9 1.200 1.900 2.600 3.300 2.500 1.300-.1 1.800-.8 3.400-.8s2 .8 3.400.8c1.400 0 2.300-1.200 3.100-2.400 1-1.400 1.400-2.800 1.400-2.900-.1 0-2.700-1-2.800-4.200zM14.200 5.500c.7-.9 1.200-2 1-3.200-1 .1-2.300.7-3 1.600-.7.800-1.200 2-1.100 3.100 1.100.1 2.300-.6 3.100-1.500z"/></svg></div><h1 class="tga-t">Apple Book</h1><p class="tga-s">Chat with friends, join groups and make your profile truly yours.</p><div class="tga-chips"><span>💬 Chats</span><span>👥 Groups</span><span>🎨 Layouts</span><span>☁️ Saved</span></div><div class="tga-card"><label class="tga-f"><span>Email</span><input id="e" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false"></label><label class="tga-f"><span>Password</span><input id="p" type="password" autocomplete="current-password" onkeydown="if(event.key===\'Enter\')A(\'login\')"></label><button class="tga-go" onclick="A(\'login\')">Log in</button><button class="tga-alt" onclick="A(\'go\',\'reg\')">Create account</button><div id="m" class="tga-m"></div></div><p class="tga-r">By using Apple Book you accept the <a onclick="A(\'go\',\'rules\')">Rules</a>.</p></div></div>'};
/* ---------- page: chats ---------- */
function chatList(q){var u=me_();if(!u)return '';q=(q||'').trim().toLowerCase();var map={};
 (S.msgs||[]).forEach(function(m){if(!(m.from===u.id||m.to===u.id)||(m.dfm||[]).indexOf(u.id)>-1)return;var p=m.from===u.id?m.to:m.from;if(p===u.id)return;var o=map[p]||(map[p]={id:p,last:m,un:0});if(m.t>=o.last.t)o.last=m;if(m.to===u.id&&!m.read&&!m.del)o.un++});
 var rows=Object.keys(map).map(function(k){return map[k]}).filter(function(o){var a=U(o.id);return a&&a.state==='ok'&&(!q||a.name.toLowerCase().indexOf(q)>-1)}).sort(function(a,b){return b.last.t-a.last.t});
 var saved=(!q||'saved messages'.indexOf(q)>-1)?'<div class="tgrow" onclick="TG.saved()"><span class="tgsaved">'+I('cloud',26)+'</span><div class="tgmid"><div class="tgl1"><b>Saved Messages</b></div><div class="tgl2"><span class="tgp2">'+E(lastSaved(u))+'</span></div></div></div>':'';
 var h=saved+rows.map(function(o){var a=U(o.id);return '<div class="tgrow" onclick="A(\'go\',\'msgs\',\''+a.id+'\')">'+avr(a,52)+'<div class="tgmid"><div class="tgl1"><b>'+nameHtml(a)+'</b><span class="tgt">'+hm2(o.last.t)+'</span></div><div class="tgl2"><span class="tgp2">'+E(pv(o.last,u))+'</span>'+(o.un?'<span class="tgun">'+o.un+'</span>':'')+'</div></div></div>'}).join('');
 if(!rows.length&&!q)h+='<div class="tgempty"><div class="big">'+I('chats',38)+'</div><h3>No chats yet</h3><p>Add friends in Contacts and start a conversation.</p><button class="tgpill" onclick="TG.tab(\'contacts\')">'+I('contacts',18)+'Open contacts</button></div>';
 if(!rows.length&&q)h+='<div class="tgempty"><p>No chats match “'+E(q)+'”.</p></div>';return h}
function lastSaved(u){var s=u.saved||[];if(!s.length)return 'Your cloud storage';var l=s[s.length-1];return l.k==='i'?'📷 Photo':l.k==='s'?l.v+' Sticker':l.v}
P.tgchats=function(){return '<div class="tgv"><div class="tgtop"><h1>Chats</h1><div style="display:flex;gap:8px"><button class="tgcircle" aria-label="Groups" onclick="A(\'go\',\'groups\')">'+I('group',20)+'</button><button class="tgcircle" aria-label="New chat" onclick="TG.tab(\'contacts\')">'+I('pen',20)+'</button></div></div><label class="tgsearch">'+I('search',18)+'<input placeholder="Search chats" oninput="TG.fc(this.value)" autocomplete="off"></label><div id="tg-cl">'+chatList('')+'</div></div>'};

/* ---------- page: contacts ---------- */
function contactRow(a){return '<div class="tgrow" onclick="A(\'go\',\'msgs\',\''+a.id+'\')"><span onclick="event.stopPropagation();A(\'go\',\'prof\',\''+a.id+'\')">'+avr(a,48)+'</span><div class="tgmid"><b>'+nameHtml(a)+'</b><div class="tgp2">'+(typeof pres==='function'?pres(a).replace(/<[^>]+>/g,''):'')+'</div></div></div>'}
function contactList(q){var u=me_();if(!u)return '';q=(q||'').trim().toLowerCase();var bl=u.blocked||[];
 var fr=(u.friends||[]).map(U).filter(function(a){return a&&a.state==='ok'&&bl.indexOf(a.id)<0&&(!q||a.name.toLowerCase().indexOf(q)>-1||(a.tgUsername||a.username||'').toLowerCase().indexOf(q)>-1)}).sort(function(a,b){return a.name.localeCompare(b.name)});
 var h='',cur='';fr.forEach(function(a){var l=(a.name[0]||'#').toUpperCase();if(l!==cur){cur=l;h+='<div class="tgletter">'+E(l)+'</div>'}h+=contactRow(a)});
 if(q.length>1){var oth=(S.users||[]).filter(function(a){return a.id!==u.id&&a.state==='ok'&&bl.indexOf(a.id)<0&&(u.friends||[]).indexOf(a.id)<0&&(a.name.toLowerCase().indexOf(q)>-1||(a.tgUsername||a.username||'').toLowerCase().indexOf(q)>-1)}).slice(0,20);if(oth.length)h+='<div class="tgletter">Global search</div>'+oth.map(function(a){return '<div class="tgrow" onclick="A(\'go\',\'prof\',\''+a.id+'\')">'+avr(a,48)+'<div class="tgmid"><b>'+nameHtml(a)+'</b><div class="tgp2">'+E(handle(a))+'</div></div></div>'}).join('')}
 if(!h)h='<div class="tgempty"><div class="big">'+I('contacts',38)+'</div><h3>'+(q?'Nobody found':'No contacts yet')+'</h3><p>'+(q?'Try another name or @username.':'Search for people above and send a friend request.')+'</p></div>';return h}
P.tgcontacts=function(){var u=cu(),rq=(u.reqs||[]).length;kq='';return '<div class="tgv"><div class="tgtop"><h1>Contacts</h1></div><label class="tgsearch">'+I('search',18)+'<input placeholder="Search people and @username" oninput="TG.fk(this.value)" autocomplete="off"></label><div class="lchips" id="tg-km">'+kmodesHtml()+'</div>'+(rq?'<div class="tgrow" onclick="A(\'go\',\'friends\')"><span class="ico" style="width:44px;height:44px;border-radius:50%;background:linear-gradient(145deg,#d86283,#8a2a47);display:grid;place-items:center;color:#fff">'+I('plus',22)+'</span><div class="tgmid"><b>Friend requests</b><div class="tgp2">'+rq+' waiting</div></div><span class="tgun">'+rq+'</span></div>':'')+'<div id="tg-kl">'+(kmode==='contacts'?contactList(''):discoverList('',kmode))+'</div></div>'};

/* ---------- page: calls ---------- */
P.tgcalls=function(){return '<div class="tgv"><div class="tgtop"><h1>Calls</h1></div><div class="tgempty"><div class="big">'+I('calls',38)+'</div><h3>No calls yet</h3><p>Voice and video calls are coming soon to Apple Book. Your call history will appear here.</p><button class="tgpill" onclick="TG.tab(\'contacts\')">'+I('contacts',18)+'Open contacts</button></div></div>'};

/* ---------- page: settings ---------- */
function row(ico,bg,label,val,on){return '<div class="tgrow" onclick="'+on+'"><span class="ico" style="background:'+bg+'">'+I(ico,20)+'</span><span style="flex:1;font-size:16px">'+label+'</span>'+(val?'<span class="tgv2">'+val+'</span>':'')+'<span class="tgc">'+I('chev',18)+'</span></div>'}
function headHtml(){var u=cu(),ph=u.phone?E(u.phone):'',hn=handle(u);return '<button class="tgpill tgs-edit" onclick="TG.edit()">Edit</button>'+avr(u,104)+'<div class="tgs-name">'+nameHtml(u)+'</div><div class="tgs-sub">'+(ph?'<span>'+ph+'</span>':'')+(hn?'<span>'+E(hn)+'</span>':'')+(!ph&&!hn?'<span>online</span>':'')+'</div>'}
P.tgset=function(){var u=cu();var more=[['feed','#3a8ee6','Feed','feed'],['group','#3aa832','Groups','groups'],['cal','#d9791e','Events','events'],['bell','#d0544f','Notifications','notes'],['flag','#7f90a3','Rules','rules']];if(typeof mod==='function'&&mod())more.push(['shield','#8a5ad6','Admin panel','admin']);
 return '<div class="tgv"><div class="tgs-head" id="tgs-head">'+headHtml()+'</div>'
 +'<div class="tgg">'+row('user','linear-gradient(145deg,#4da3f0,#2a68c8)','My Profile','','TG.my()')+'</div>'
 +'<div class="tgg">'+row('cloud','linear-gradient(145deg,#4cc4e8,#2a86c8)','Saved Messages','','TG.saved()')+'</div>'
 +'<div class="tgg">'+row('layout','linear-gradient(145deg,#ec8cf4,#8a5ad6)','Layouts',u.layout?E(u.layout.title):'','TG.layouts()')+'</div>'
 +'<div class="tgg">'+row('lock','linear-gradient(145deg,#8f94a3,#5b6070)','Privacy and Security','','TG.privacy()')+row('data','linear-gradient(145deg,#5fd37a,#2e9a4c)','Data and Storage','','TG.data()')+row('bolt','linear-gradient(145deg,#f7b955,#e0782a)','Power Saving',psActive()?'On':'Off','TG.power()')+'</div>'
 +'<div class="tgg">'+more.map(function(m){return row(m[0],m[1],m[2],'',"A('go','"+m[3]+"')")}).join('')+'</div></div>'};

/* ---------- panels ---------- */
function push(title,build,onclose){var el=document.createElement('div');el.className='tgp';el.innerHTML='<div class="tgp-top"><button class="tgp-back" aria-label="Back">'+I('back',22)+'</button><div class="tgp-title">'+E(title)+'</div><div class="tgp-right"></div></div><div class="tgp-body"></div>';document.body.appendChild(el);
 $('.tgp-back',el).onclick=pop;el.__close=onclose;build($('.tgp-body',el),$('.tgp-right',el),el);stack.push(el);void el.offsetWidth;requestAnimationFrame(function(){el.classList.add('in')});return el}
function pop(){var el=stack.pop();if(!el)return;el.classList.remove('in');el.classList.add('out');var a=document.activeElement;if(a&&a.blur)a.blur();setTimeout(function(){el.remove()},480);if(el.__close)try{el.__close()}catch(e){}}
function closeAll(){stack.splice(0).forEach(function(e){e.remove()})}
function seg(labels,idx,cb){var s=document.createElement('div');s.className='tgseg';s.style.setProperty('--n',labels.length);s.innerHTML='<i></i>'+labels.map(function(l,i){return '<button type="button">'+l+'</button>'}).join('');var th=$('i',s),bs=s.querySelectorAll('button');function set(i,silent){th.style.transform='translateX('+(i*100)+'%)';bs.forEach(function(b,j){b.classList.toggle('on',i===j)});if(!silent)cb(i)}bs.forEach(function(b,i){b.onclick=function(){set(i)}});set(idx,true);s.set=set;return s}
function sw(on,cb){var l=document.createElement('label');l.className='tgsw';l.innerHTML='<input type="checkbox"'+(on?' checked':'')+'><i></i>';$('input',l).onchange=function(){cb(this.checked)};return l}

/* edit profile */
function editPanel(){push('Edit Profile',function(b,r,el){var u=cu(),np=nameParts(u),own=u.id==='owner';
 b.innerHTML='<div style="text-align:center;padding-top:8px"><div id="tge-av">'+avr(u,112)+'</div><button class="tgchange" id="tge-ph">Change photo</button><input type="file" accept="image/*" id="tge-f" style="display:none"></div>'
 +'<div class="tgfield stack"><div><input id="tge-fn" placeholder="First name" maxlength="30" value="'+E(np[0])+'"'+(own?' disabled':'')+'></div><div><input id="tge-ln" placeholder="Last name" maxlength="30" value="'+E(np[1])+'"'+(own?' disabled':'')+'></div></div>'
 +'<div class="tgcap">Enter your name and add profile photo</div>'
 +'<div class="tgfield" style="margin-top:22px"><textarea id="tge-bio" rows="2" maxlength="140" placeholder="Bio">'+E(u.bio||'')+'</textarea></div><div class="tgcap">A few words about you</div>'
 +'<div class="tgfield stack" style="margin-top:22px"><div class="tgdr"><span class="ic">'+I('cake',24)+'</span><span class="l">Birthday</span><span class="r" id="tge-bd">'+(fmtB(u.bday)||'8 Apr 2007')+'</span><input type="date" id="tge-bdi" value="'+E(u.bday||'')+'"></div>'
 +'<div class="tgdr"><span class="ic">'+I('phone',22)+'</span><span class="l">Number</span><span class="tgtxtin"><input id="tge-ph2" type="tel" inputmode="tel" maxlength="20" placeholder="+380 99 999 99 99" value="'+E(u.phone||'')+'"></span></div>'
 +'<div class="tgdr"><span class="tgat">@</span><span class="l">Username</span><span class="tgtxtin"><input id="tge-un" maxlength="25" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="@username" value="'+E(handle(u))+'"></span></div>'
 +'<div class="tgdr" id="tge-col" style="cursor:pointer"><span class="ic">'+I('pen',22)+'</span><span class="l">Color</span><span class="r" id="tge-dots" style="display:flex;gap:6px">'+dots(u)+'</span><span class="tgc" style="color:var(--tgm)">'+I('chev',18)+'</span></div>'
 +'<div class="tgdr" id="tge-sec" style="cursor:pointer"><span class="ic">'+I('feed',22)+'</span><span class="l">Profile sections</span><span class="tgc" style="color:var(--tgm);margin-left:auto">'+I('chev',18)+'</span></div>'
 +'<div class="tgdr" id="tge-lay" style="cursor:pointer"><span class="ic">'+I('layout',22)+'</span><span class="l">Layout</span><span class="r">'+E(u.layout?u.layout.title:'None')+'</span><span class="tgc" style="color:var(--tgm)">'+I('chev',18)+'</span></div></div>'
 +'<button class="tgbtn red" id="tge-out" style="margin-top:26px;display:flex;gap:8px;align-items:center;justify-content:center">'+I('logout',20)+'Log out</button>';
 r.innerHTML='<button class="tgpill" id="tge-done">Done</button>';
 var q=function(id){return $('#'+id,b)};
 var reload=function(){q('tge-av').innerHTML=avr(cu(),112)};
 q('tge-ph').onclick=function(){q('tge-f').click()};
 q('tge-f').onchange=function(){var f=this.files[0];if(!f)return;shrink(f,320,.82).then(function(d){u.pic=d;persist();reload();headRefresh();toastx('Photo updated')}).catch(function(){toastx('Could not read this image.')})};
 var nameSave=function(){if(own)return;var f=q('tge-fn').value.trim(),l=q('tge-ln').value.trim();if(!f){toastx('First name is required.');q('tge-fn').value=nameParts(u)[0];return}var full=(f+' '+l).trim();if(typeof res==='function'&&res(full)){toastx('This name is reserved.');return}u.fname=f;u.lname=l;u.name=full;persist();headRefresh()};
 q('tge-fn').onchange=nameSave;q('tge-ln').onchange=nameSave;
 q('tge-bio').onchange=function(){u.bio=this.value.trim().slice(0,140);persist()};
 q('tge-bdi').onchange=function(){u.bday=this.value;q('tge-bd').textContent=fmtB(this.value)||'8 Apr 2007';persist()};
 q('tge-ph2').onchange=function(){this.value=this.value.replace(/[^\d+ ()\-]/g,'').trim();u.phone=this.value;persist();headRefresh()};
 q('tge-un').onchange=function(){var v=this.value.trim().replace(/^@/,'').toLowerCase();if(!v){u.tgUsername='';this.value='';persist();headRefresh();return}
  if(!/^[a-z0-9_]{3,24}$/.test(v)){toastx('Username: 3–24 letters, digits or _');this.value=handle(u);return}
  if((S.users||[]).some(function(z){return z.id!==u.id&&((z.tgUsername||'').toLowerCase()===v||(z.username||'').toLowerCase()===v)})){toastx('This username is taken.');this.value=handle(u);return}
  u.tgUsername=v;this.value='@'+v;persist();headRefresh();toastx('Username saved')};
 q('tge-col').onclick=function(){colorPanel(function(){q('tge-dots').innerHTML=dots(cu())})};
 q('tge-lay').onclick=function(){layoutsPanel()};q('tge-sec').onclick=sectionsPanel;
 q('tge-out').onclick=function(){closeAll();A('out')};
 $('#tge-done',r).onclick=function(){document.activeElement&&document.activeElement.blur&&document.activeElement.blur();setTimeout(function(){persist();pop()},60)};
 })}
function dots(u){var h='';[u.profColor,u.nameColor].forEach(function(c){h+='<span style="width:18px;height:18px;border-radius:50%;background:'+(c&&c.length?swBg(c):'#5b4a53')+';display:inline-block"></span>'});return h}
function headRefresh(){var h=$('#tgs-head');if(h&&cu())h.innerHTML=headHtml()}

/* colour panel */
function colorPanel(done){push('Color',function(b,r,el){var u=cu(),pend={p:u.profColor||null,n:u.nameColor||null},tab=0;
 b.innerHTML='<div id="cp-seg" style="display:flex;justify-content:center;margin-top:4px"></div><div class="cp-stage" id="cp-stage"></div><div class="cp-grid" id="cp-grid"></div><div class="tgcap" id="cp-cap" style="text-align:center"></div><div class="cp-apply"><button class="tgbtn" id="cp-ok">Apply Style</button></div>';
 var stage=$('#cp-stage',b),grid=$('#cp-grid',b),cap=$('#cp-cap',b);
 function draw(){var c=tab?pend.n:pend.p,sel=JSON.stringify(c||null);
  if(!tab){stage.style.background=c&&c.length?'linear-gradient(160deg,'+c[0]+'33,'+(c[1]||c[0])+'55),#211820':'linear-gradient(160deg,#5a1f33,#211820)';stage.innerHTML='<span class="tgava" style="background:'+(c&&c.length?swBg(c):ring({}))+'">'+av(u,92)+'</span><div style="font-size:24px;font-weight:800;margin-top:10px">'+E(u.name)+'</div><div style="color:#d3c4cb;margin-top:2px">online</div>';cap.textContent='Your profile card and cover use this color.'}
  else{var col=c&&c.length?c:null,bc=col?col[0]:'#c4506f';stage.style.background='linear-gradient(160deg,#3b2430,#1b1217)';stage.innerHTML='<div class="bub"><div class="nm" style="'+(col?nameCss(col):'color:#e7809a')+'">'+E(u.name)+'</div><div class="rp" style="border-color:'+bc+'"><div class="nm" style="font-size:14px;margin:0;'+(col?nameCss(col):'color:#e7809a')+'">'+E(u.name)+'</div>Reply to your message</div>Your name and replies to your messages will appear in the selected color.</div>';cap.textContent='This color is used for your name and replies to your messages.'}
  grid.innerHTML=PAL.map(function(c,i){return '<button type="button" class="cp-sw'+(JSON.stringify(c)===sel?' on':'')+'" data-i="'+i+'" style="background:'+swBg(c)+'" aria-label="Color '+(i+1)+'"></button>'}).join('');
  grid.querySelectorAll('.cp-sw').forEach(function(bt){bt.onclick=function(){var c=PAL[+bt.dataset.i],cur=tab?pend.n:pend.p,v=JSON.stringify(cur)===JSON.stringify(c)?null:c;if(tab)pend.n=v;else pend.p=v;draw()}})}
 var sg=seg(['Profile','Name'],0,function(i){tab=i;stage.style.opacity=0;setTimeout(function(){draw();stage.style.opacity=1},140)});stage.style.transition='opacity .18s,background .5s';$('#cp-seg',b).appendChild(sg);draw();
 $('#cp-ok',b).onclick=function(){u.profColor=pend.p;u.nameColor=pend.n;persist();headRefresh();toastx('Style applied');pop()}},done)}

/* my profile */
function myPanel(){push('My Profile',function(b){var u=cu();var rw=function(i,l,v){return '<div class="tgdr"><span class="ic">'+i+'</span><span class="l">'+l+'</span><span class="r">'+(v?E(v):'Not set')+'</span></div>'};
 b.innerHTML='<div id="lay-my" class="profile general-about"><div class="c section profile-info" style="text-align:center"><div class="cv" style="height:70px;margin:-16px -16px 0;border-radius:20px 20px 0 0;background:'+ring(u)+'"></div><div class="profile-pic" style="margin-top:-46px">'+avr(u,104)+'</div><h2 class="heading" style="font-size:25px;margin:10px 0 2px">'+nameHtml(u)+'</h2><div style="color:var(--tgm);font-size:14px">online</div></div>'
 +'<div class="c section" style="padding:0">'+rw(I('phone',22),'Mobile',u.phone)+rw('<span class="tgat">@</span>','Username',handle(u))+rw(I('cake',24),'Birthday',fmtB(u.bday))+'</div>'
 +(u.bio?'<div class="c section"><h3 class="heading" style="margin:0 0 6px;font-size:13px">Bio</h3><div style="font-size:16px;line-height:1.4">'+E(u.bio)+'</div></div>':'')+'</div>'
 +'<div style="display:flex;gap:10px;margin-top:6px"><button class="tgpill" id="mp-lay" style="flex:1;justify-content:center">'+I('layout',18)+(u.layout?'Layout: '+E(u.layout.title):'Choose layout')+'</button><button class="tgpill" id="mp-open" style="flex:1;justify-content:center">Open full profile</button></div>';
 if(u.layout&&u.layout.css)mountScoped($('#lay-my',b),'lay-my',u.layout.css);
 $('#mp-lay',b).onclick=layoutsPanel;$('#mp-open',b).onclick=function(){closeAll();A('go','prof',u.id)}})}

/* saved messages */
var STK=['😀','😂','😍','🥳','😎','🤩','🥹','😴','🤯','🔥','❤️','💯','👍','🙏','🎉','✨','🍎','🦆','🐱','🌹','☕','🎧','🚀','🌈'];
function savedPanel(){push('Saved Messages',function(b,r,el){b.classList.add('flex');var u=cu();u.saved=u.saved||[];
 b.innerHTML='<div class="tgsv-list" id="sv-l"></div><div class="tgsv-comp"><div class="tgsv-pick" id="sv-p">'+STK.map(function(s){return '<button type="button">'+s+'</button>'}).join('')+'</div><button class="tgcircle" id="sv-a" aria-label="Attach photo">'+I('clip',20)+'</button><div class="in"><input id="sv-t" placeholder="Message" autocomplete="off"></div><button class="tgcircle" id="sv-s" aria-label="Stickers">'+I('smile',22)+'</button><button class="tgcircle" id="sv-go" aria-label="Send" style="background:linear-gradient(135deg,#d0506f,#8e2c4a)">'+I('send',20)+'</button></div><input type="file" accept="image/*" id="sv-f" style="display:none">';
 var L=$('#sv-l',b);
 function draw(scroll){var s=u.saved;L.innerHTML=s.length?s.map(function(m,i){var t=new Date(m.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});var inner=m.k==='i'?'<img src="'+E(m.v)+'" alt="">':m.k==='s'?'':E(m.v);return '<div class="tgsb'+(m.k==='s'?' st':'')+'">'+(m.k==='s'?E(m.v):inner)+'<small>'+t+'<button data-d="'+i+'" aria-label="Delete">'+I('trash',13)+'</button></small></div>'}).join(''):'<div class="tgsv-empty"><div class="big">'+I('cloud',44)+'</div><h3>Your cloud storage</h3><p>Save notes, photos and stickers here. It is your private space — only you can see it, on every device you sign in on.</p></div>';
  L.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){u.saved.splice(+x.dataset.d,1);persist();draw()}});if(scroll!==false)L.scrollTop=L.scrollHeight}
 function add(k,v){u.saved.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:Date.now(),k:k,v:v});if(u.saved.length>300)u.saved.shift();persist();draw()}
 function sendT(){var t=$('#sv-t',b);var v=t.value.trim();if(!v)return;add('t',v.slice(0,2000));t.value=''}
 $('#sv-go',b).onclick=sendT;$('#sv-t',b).onkeydown=function(e){if(e.key==='Enter')sendT()};
 $('#sv-a',b).onclick=function(){$('#sv-f',b).click()};
 $('#sv-f',b).onchange=function(){var f=this.files[0];this.value='';if(!f)return;shrink(f,800,.65).then(function(d){add('i',d)}).catch(function(){toastx('Could not read this image.')})};
 $('#sv-s',b).onclick=function(){$('#sv-p',b).classList.toggle('open')};
 $('#sv-p',b).querySelectorAll('button').forEach(function(x){x.onclick=function(){add('s',x.textContent);$('#sv-p',b).classList.remove('open')}});
 draw()})}

/* privacy */
function privacyPanel(){push('Privacy and Security',function(b){var u=cu();var n=(u.blocked||[]).length;
 b.innerHTML='<div class="tgg" style="margin-top:10px">'+row('block','linear-gradient(145deg,#f0716f,#c4393f)','Blocked Users',String(n),'TG.blocked()')+row('key','linear-gradient(145deg,#5fd37a,#2e9a4c)','Two-Step Verification','Off','TG.two()')+'</div><div class="tgfoot">Control who can contact you and how your account is protected.</div>'})}
function blockedPanel(){push('Blocked Users',function(b){var u=cu();function draw(){var l=(u.blocked||[]).map(U).filter(Boolean);b.innerHTML=l.length?'<div class="tgg" style="margin-top:10px">'+l.map(function(a){return '<div class="tgrow" style="cursor:default">'+avr(a,44)+'<div class="tgmid"><b>'+nameHtml(a)+'</b><div class="tgp2">'+E(handle(a))+'</div></div><button class="tgpill" data-u="'+a.id+'">Unblock</button></div>'}).join('')+'</div><div class="tgfoot">Blocked users cannot message you or see your profile.</div>':'<div class="tgempty"><div class="big">'+I('block',38)+'</div><h3>No blocked users</h3><p>People you block will appear here.</p></div>';
  b.querySelectorAll('[data-u]').forEach(function(x){x.onclick=function(){u.blocked=(u.blocked||[]).filter(function(i){return i!==x.dataset.u});persist();toastx('User unblocked');draw()}})}draw()})}
function twoPanel(){push('Two-Step Verification',function(b){var em=typeof OE==='string'?OE:'';b.innerHTML='<div style="text-align:center;padding:28px 6px 8px"><div style="width:96px;height:96px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#5fd37a,#2e9a4c);color:#fff">'+I('key',46)+'</div><h2 style="margin:0 0 10px;font-size:22px;color:var(--tgt)">Extra layer of security</h2><p style="color:var(--tgm);line-height:1.5;margin:0 0 18px;font-size:15px">To enable two-step verification, you need to contact the administrator. To get in touch, write to this email:</p></div><a href="mailto:'+E(em)+'" class="tgbtn" style="display:flex;gap:10px;justify-content:center;align-items:center;text-decoration:none;color:#fff">'+I('mail',20)+E(em)+'</a>'})}

/* data & storage */
function dataPanel(){push('Data and Storage',function(b){b.innerHTML='<div class="tgg" style="margin-top:10px">'+row('data','linear-gradient(145deg,#4da3f0,#2a68c8)','Storage Usage','','TG.usage()')+'</div>'
 +'<div class="tgcap" style="margin-top:22px;text-transform:uppercase;letter-spacing:.06em">Automatic media download</div><div class="tgg" style="margin-top:6px" id="dl"></div><div class="tgfoot">Photos, voice messages and files can be downloaded automatically while you are online.</div>'
 +'<div class="tgg"><div class="tgrow" id="dc" style="color:#ff6b7f"><span class="ico" style="background:linear-gradient(145deg,#f0716f,#c4393f)">'+I('trash',20)+'</span><span style="flex:1;font-size:16px">Clear cache</span></div></div><div class="tgfoot">Removes temporary files stored by this app. Your messages and photos stay safe.</div>';
 var dl=$('#dl',b);[['dlP','Photos'],['dlV','Voice messages'],['dlF','Files']].forEach(function(x){var d=document.createElement('div');d.className='tgtg';d.innerHTML='<span class="l">'+x[1]+'</span>';d.appendChild(sw(prefs[x[0]],function(v){prefs[x[0]]=v;savePrefs()}));dl.appendChild(d)});
 $('#dc',b).onclick=function(){var p=window.caches?caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}):Promise.resolve();p.then(function(){toastx('Cache cleared')}).catch(function(){toastx('Could not clear cache')})}})}
function usagePanel(){push('Storage Usage',function(b){var u=cu();b.innerHTML='<div class="tgtot"><b id="su-t">…</b><span>used by Apple Book on this device</span></div><div class="tgbar" id="su-b"></div><div class="tgg" id="su-l" style="margin-top:18px"></div><div class="tgfoot">Sizes are approximate. Cached files can be removed in Data and Storage.</div>';
 var photos=0,pc=0,voice=0,vc=0,txt=0,tc=0,sv=0,sc=0;
 (S.msgs||[]).forEach(function(m){if(m.from!==u.id&&m.to!==u.id)return;var url=m.image_url||'',t=m.txt||'';if(/^\[\[ABVOICE:/.test(t)){voice+=t.length;vc++;return}if(url){var aud=/\.(webm|ogg|oga|mp3|m4a|wav)(\?|$)/i.test(url)||/^data:audio/.test(url);if(aud){vc++;voice+=/^data:/.test(url)?url.length:0}else{pc++;photos+=/^data:/.test(url)?url.length:0}}else{tc++;txt+=t.length+120}});
 if(u.pic){photos+=u.pic.length;pc++}(u.saved||[]).forEach(function(m){sc++;sv+=String(m.v).length+60});
 var ls=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);ls+=k.length+(localStorage.getItem(k)||'').length}}catch(e){}
 var other=Math.max(0,ls-photos-voice-txt-sv);
 var go=function(cache){var rows=[['Photos',photos,'#f06a8a',pc+' items'],['Voice messages',voice,'#f5a04a',vc+' items'],['Saved Messages',sv,'#5aa9f0',sc+' items'],['Messages',txt,'#5fd37a',tc+' messages'],['App data',other,'#a07af0','Profile, settings, drafts'],['Cache',cache,'#8d99a8','Temporary files']];
  var tot=rows.reduce(function(a,r){return a+r[1]},0)||1;$('#su-t',b).textContent=fmtSize(tot===1?0:tot);
  $('#su-l',b).innerHTML=rows.map(function(r){return '<div class="tgst"><span class="d" style="background:'+r[2]+'"></span><span class="tgnm">'+r[0]+'</span><span class="s">'+fmtSize(r[1])+'</span><span class="pc">'+Math.round(r[1]/tot*100)+'%</span><small>'+r[3]+'</small></div>'}).join('');
  $('#su-b',b).innerHTML=rows.map(function(r){return '<span style="background:'+r[2]+'" data-w="'+(r[1]/tot*100)+'"></span>'}).join('');setTimeout(function(){b.querySelectorAll('#su-b span').forEach(function(s){s.style.width=s.dataset.w+'%'})},60)};
 if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){go(Math.max(0,(e.usage||0)-ls))}).catch(function(){go(0)});else go(0)})}

/* power saving */
function powerPanel(){push('Power Saving',function(b,r,el){
 b.innerHTML='<div id="ps-seg" style="margin-top:8px"></div><div class="tgpsb" id="tg-psb">Power saving is active — heavy effects are limited.</div>'
 +'<div class="tgcap" style="margin-top:22px;text-transform:uppercase;letter-spacing:.06em">Power saving mode</div><div class="tgg" style="margin-top:6px"><div class="tgtg" id="ps-auto"><span class="l">Turn on automatically<small>Switches on by itself when the battery is low</small></span></div><div class="tgsl" id="ps-sl"><div class="tgcap" style="padding:0;text-align:center">When below</div><div class="val" id="ps-v"></div><input type="range" id="ps-r" min="5" max="50" step="5"><div class="ticks"><span>5%</span><span>25%</span><span>50%</span></div></div></div><div class="tgfoot" id="ps-bt"></div>'
 +'<div class="tgcap" style="margin-top:22px;text-transform:uppercase;letter-spacing:.06em">Resource-intensive processes</div><div class="tgg" style="margin-top:6px" id="ps-res"></div><div class="tgfoot">Choose what is allowed to keep running while power saving is on.</div>';
 var s=seg(['Off','On'],prefs.ps?1:0,function(i){prefs.ps=!!i;savePrefs();applyPower();upd()});$('#ps-seg',b).appendChild(s);
 $('#ps-auto',b).appendChild(sw(prefs.auto,function(v){prefs.auto=v;savePrefs();applyPower();upd()}));
 var rg=$('#ps-r',b);rg.value=prefs.lvl;function paint(){$('#ps-v',b).textContent=prefs.lvl+'%';rg.style.setProperty('--p',((prefs.lvl-5)/45*100)+'%')}paint();rg.oninput=function(){prefs.lvl=+rg.value;paint();savePrefs();applyPower();upd()};
 function upd(){$('#ps-sl',b).style.opacity=prefs.auto?1:.4;$('#ps-sl',b).style.pointerEvents=prefs.auto?'':'none';$('#tg-psb',b).classList.toggle('on',psActive());$('#ps-bt',b).textContent=batt.level!=null?'Battery: '+Math.round(batt.level*100)+'%'+(batt.charging?' · charging':''):'Battery level is not available in this browser.'}upd();
 var rs=$('#ps-res',b);[['vid','Autoplay video','Play videos automatically'],['fx','Interface effects','Animations and glass blur'],['pre','Preload media','Load media before you open it'],['bg','Background update','Refresh data in the background']].forEach(function(x){var d=document.createElement('div');d.className='tgtg';d.innerHTML='<span class="l">'+x[1]+'<small>'+x[2]+'</small></span>';d.appendChild(sw(prefs[x[0]],function(v){prefs[x[0]]=v;savePrefs();applyPower()}));rs.appendChild(d)});
 },function(){var h=$('#tgs-head');var rw=document.querySelector('.tgv .tgrow .tgv2');})}

/* ---------- layouts (profile themes) ---------- */
function mk(id,title,tags,o){var r=o.rad==null?12:o.rad,btn=o.btn||[o.link,o.alt||'#fff'];return {id:id,title:title,tags:tags,css:
`body{background:${o.bg};color:${o.txt};font-family:${o.font||'system-ui,-apple-system,Segoe UI,sans-serif'};padding:14px${r>16?';border-radius:'+r+'px':''}}
.section,.profile-info{background:${o.card}!important;border:${o.bd}!important;border-radius:${r}px!important;color:${o.txt}!important;box-shadow:${o.sh||'none'}!important}
.heading,h2,h3{color:${o.head}!important;${o.hx||''}}
a{color:${o.link}!important}
.profile-pic img{${o.pic||'border-radius:50%!important'}}
.cv{background:${o.cv||o.link}!important}
button,.b{background:${btn[0]}!important;color:${btn[1]}!important;border:0!important;border-radius:${Math.min(r,18)}px!important}${o.x?'\n'+o.x:''}`}}
var BUILT=[
/* adapted from your layouts */
{id:'b-silver',title:'Silver Gothic',tags:['gothic','minimal','serif','light'],css:`:root{--text:#181a1f;--accent:#2b3a4a;--blood:#7a1515;--line:#9aa5b4;--font:Georgia,'Times New Roman',serif}
body{font-family:var(--font);color:var(--text);background:radial-gradient(circle at center,#f6f8fb,#dde3eb 90%);padding:14px;border:3px double #7c8796}
a{color:var(--accent)!important;font-weight:600}
a:hover{color:var(--blood)!important;text-decoration:underline}
.section,.profile-info{background:rgba(248,250,252,.9)!important;border:1px dashed var(--line)!important;border-radius:0!important;box-shadow:none!important;color:var(--text)!important}
.profile-info{border:3px double #7c8796!important;background:linear-gradient(180deg,#fff,#e4e9f0)!important}
.heading,h2,h3{color:var(--text)!important;text-align:center;letter-spacing:.08em;font-family:var(--font);text-shadow:0 1px 0 #fff}
.profile-pic img{filter:grayscale(1) contrast(1.2);border:2px solid #7c8796;border-radius:0!important}
.cv{background:linear-gradient(120deg,#9aa5b4,#e4e9f0)!important}
button,.b{background:#fff!important;color:var(--text)!important;border:1px solid var(--line)!important;border-radius:0!important}
td:first-child,th{background:linear-gradient(180deg,#fff,#dce3ec);color:var(--text)!important}
::selection{background:#2b3a4a;color:#fff}`},
{id:'x-emo',title:'Emo Old School (B/W/Red)',tags:['emo','dark','red','retro'],css:`body{background:#000 repeating-linear-gradient(135deg,transparent 0 8px,rgba(255,255,255,.04) 8px 9px);color:#fff;font-family:'Arial Black',Impact,sans-serif;padding:14px;letter-spacing:.04em}
.section,.profile-info{background:rgba(0,0,0,.55)!important;border:3px solid #fff!important;border-radius:0!important;box-shadow:0 0 10px #000,6px 6px 0 #e00000!important;color:#fff!important}
.heading,h2,h3{color:#fff!important;text-transform:uppercase;border-bottom:2px solid #e00000;padding-bottom:4px}
a{color:#fff!important;text-decoration:underline dotted}
a:hover{color:#ff1a1a!important}
.profile-pic img{border:10px solid transparent!important;box-shadow:0 0 10px #000;filter:grayscale(1) contrast(1.3);border-radius:0!important}
.cv{background:linear-gradient(90deg,#000,#e00000)!important}
td,th{border:2px solid #fff}
input,textarea{background:#fff!important;color:#000!important;border:3px solid #e00000!important;border-radius:0!important}
button,.b{background:#e00000!important;color:#fff!important;border:2px solid #fff!important;border-radius:0!important;text-transform:uppercase}
::selection{background:#e00000;color:#fff}`},
{id:'x-noir',title:'Goth Noir',tags:['gothic','dark','mono','serif'],css:`body{background:radial-gradient(circle at 50% 0,#262626,#000 70%);color:#fff;font-family:'Palatino Linotype',Palatino,Georgia,serif;padding:14px;font-size:92%}
.section,.profile-info{background:rgba(0,0,0,.65)!important;border:1px solid #fff!important;border-radius:5px!important;box-shadow:0 0 5px #000,0 0 10px #000!important;color:#fff!important}
.heading,h2,h3{background:#000;color:#fff!important;border-bottom:1px dashed #fff;text-align:center;text-transform:uppercase;font-size:84%!important;border-radius:5px;padding:5px;letter-spacing:.12em}
.heading::before,h2::before{content:'† ';opacity:.7}
a{color:#d3d3d3!important;font-style:italic;text-shadow:0 0 10px currentColor}
a:hover{color:#888!important;text-transform:uppercase}
.profile-pic img{filter:grayscale(1) contrast(1.5);border:1px dashed #fff!important;outline:1px solid #fff;border-radius:15px!important}
.cv{background:repeating-linear-gradient(90deg,#111 0 6px,#000 6px 12px)!important;border-bottom:1px solid #fff}
td:first-child,th{background:#000;color:#fff!important;font-weight:bold}
td{border:1px solid #fff}
button,.b,input{background:#000!important;color:#fff!important;border:1px solid #fff!important;border-radius:5px!important}
::selection{background:#fff;color:#000}`},
{id:'x-blood',title:'Blood Moon',tags:['gothic','dark','red','glow'],css:`:root{--br:#d00000;--bb:#ff1a1a;--tx:#f0e6e6}
body{background:radial-gradient(circle at 50% -10%,#5a0000,#1a0000 45%,#050000);color:var(--tx);font-family:'Palatino Linotype',Georgia,serif;font-size:105%;padding:14px;border:1px solid rgba(208,0,0,.6);box-shadow:inset 0 0 40px rgba(208,0,0,.35)}
.section,.profile-info{background:linear-gradient(rgba(40,0,0,.45),rgba(20,0,0,.65))!important;border:1px solid rgba(208,0,0,.5)!important;border-left:5px solid var(--bb)!important;border-radius:4px 12px 12px 4px!important;color:var(--tx)!important;box-shadow:0 10px 30px rgba(0,0,0,.7),inset 0 0 20px rgba(208,0,0,.3)!important;text-shadow:1px 1px 3px #000}
.heading,h2,h3{color:var(--bb)!important;letter-spacing:.14em;text-shadow:0 0 8px var(--bb);text-transform:uppercase}
a{color:var(--bb)!important;font-weight:bold;text-shadow:0 0 5px rgba(255,26,26,.8)}
a:hover{color:#ff6666!important}
.profile-pic img{border-radius:50%!important;border:3px dashed var(--br);padding:3px;background:#000;filter:contrast(1.1) sepia(.2) hue-rotate(-20deg);animation:pulseBlood 2s infinite alternate}
@keyframes pulseBlood{0%{box-shadow:0 0 10px var(--br),inset 0 0 5px var(--br)}100%{box-shadow:0 0 30px var(--bb),inset 0 0 15px var(--bb)}}
.cv{background:linear-gradient(90deg,#3c0000,#d00000)!important}
td:first-child,th{background:rgba(60,0,0,.85);color:var(--bb)!important}
button,.b{background:#1a0000!important;color:var(--bb)!important;border:1px solid var(--br)!important;border-radius:4px!important;box-shadow:0 0 10px rgba(208,0,0,.5)}`},
/* Apple Book originals */
{id:'b-glass',title:'Burgundy Glass',tags:['dark','glass','burgundy'],css:`body{background:linear-gradient(160deg,#4a1226,#12080d);padding:14px;border-radius:24px;color:#fbeff3}
.section,.profile-info{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:20px!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fbeff3!important;box-shadow:0 10px 30px rgba(0,0,0,.35)!important}
.heading,h2,h3{color:#ffb3c6!important;letter-spacing:.04em}
a{color:#ff9db7!important}
.profile-pic img{border-radius:50%!important;box-shadow:0 0 0 3px #ff9db7,0 0 24px rgba(255,77,122,.5)}
.cv{background:linear-gradient(120deg,#ff4d7a,#7a1d3d)!important}`},
{id:'b-neon',title:'Neon Night',tags:['dark','neon','glow','mono'],css:`body{background:#05060f;padding:14px;color:#d9f6ff;font-family:ui-monospace,Menlo,Consolas,monospace}
.section,.profile-info{background:#0b0d1f!important;border:1px solid #00e5ff!important;border-radius:6px!important;box-shadow:0 0 14px rgba(0,229,255,.35),inset 0 0 18px rgba(0,229,255,.1)!important;color:#d9f6ff!important}
.heading,h2,h3{color:#ff3df2!important;text-shadow:0 0 10px rgba(255,61,242,.7);text-transform:uppercase;letter-spacing:.12em}
a{color:#00e5ff!important}
.profile-pic img{border:2px solid #ff3df2;box-shadow:0 0 18px #ff3df2;border-radius:6px!important}
.cv{background:linear-gradient(90deg,#ff3df2,#00e5ff)!important}`},
{id:'b-paper',title:'Soft Paper',tags:['light','cute','warm','serif'],css:`body{background:#f7efe2;padding:14px;color:#3a2e22;font-family:Georgia,serif;border-radius:18px}
.section,.profile-info{background:#fffaf0!important;border:1px solid #d9c7a6!important;border-radius:14px!important;color:#3a2e22!important;box-shadow:3px 4px 0 #e5d6b8!important}
.heading,h2,h3{color:#8a4b2a!important;font-style:italic}
a{color:#a3552b!important}
.profile-pic img{border-radius:12px!important;border:4px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.2);transform:rotate(-2deg)}
.cv{background:linear-gradient(120deg,#e8b07a,#f7d9b0)!important}`},
/* minimal */
mk('m-paper','Paper White',['minimal','light'],{bg:'#fafafa',txt:'#1a1a1a',card:'#fff',bd:'1px solid #e5e5e5',head:'#111',link:'#111',rad:6,font:'Helvetica,Arial,sans-serif',cv:'#e5e5e5',btn:['#111','#fff']}),
mk('m-ink','Mono Ink',['minimal','mono','light'],{bg:'#fff',txt:'#000',card:'#fff',bd:'2px solid #000',head:'#000',link:'#000',rad:0,font:'ui-monospace,Menlo,Consolas,monospace',sh:'4px 4px 0 #000',cv:'#000',btn:['#000','#fff'],pic:'border-radius:0!important;border:2px solid #000;filter:grayscale(1)',x:'a{text-decoration:underline}'}),
mk('m-mist','Soft Mist',['minimal','light','soft'],{bg:'linear-gradient(160deg,#e8eef5,#f6f8fb)',txt:'#243447',card:'rgba(255,255,255,.75)',bd:'1px solid #d6e0ec',head:'#3b5b7d',link:'#3b5b7d',rad:18,cv:'linear-gradient(120deg,#9db7d5,#d9e5f2)'}),
mk('m-sand','Sand',['minimal','light','warm'],{bg:'#f3ead9',txt:'#4a3b2a',card:'#fbf5e8',bd:'1px solid #e0d2b4',head:'#8a5a2b',link:'#8a5a2b',rad:12,font:'Georgia,serif',cv:'linear-gradient(120deg,#d9b98a,#f0dfc0)'}),
mk('m-dark','Dark Minimal',['minimal','dark'],{bg:'#0d0d0d',txt:'#e8e8e8',card:'#181818',bd:'1px solid #2a2a2a',head:'#fff',link:'#9ab8ff',rad:10,cv:'#2a2a2a'}),
mk('m-mint','Mint Clean',['minimal','light','fresh'],{bg:'#effaf5',txt:'#17382c',card:'#fff',bd:'1px solid #cdeedd',head:'#1f9d6b',link:'#1f9d6b',rad:16,cv:'linear-gradient(120deg,#7fe0b4,#c9f3de)'}),
mk('m-lav','Lavender Light',['minimal','light','cute'],{bg:'#f4effd',txt:'#2e2347',card:'#fff',bd:'1px solid #e1d6f7',head:'#7a4fd6',link:'#7a4fd6',rad:18,cv:'linear-gradient(120deg,#b79cf2,#e5dbfb)'}),
/* aesthetic */
mk('a-midnight','Midnight Blue',['dark','glass','blue'],{bg:'linear-gradient(180deg,#0a1230,#05081a)',txt:'#dfe8ff',card:'rgba(255,255,255,.06)',bd:'1px solid rgba(120,150,255,.25)',head:'#8fb0ff',link:'#8fb0ff',rad:18,sh:'0 8px 30px rgba(0,0,40,.5)',cv:'linear-gradient(120deg,#3b5bdb,#0a1230)',alt:'#05081a'}),
mk('a-forest','Forest Night',['dark','green','calm'],{bg:'linear-gradient(#0e1f17,#08110c)',txt:'#dff3e6',card:'rgba(255,255,255,.05)',bd:'1px solid rgba(110,200,140,.25)',head:'#7be0a0',link:'#7be0a0',rad:16,cv:'linear-gradient(120deg,#2e8f5a,#0e1f17)',alt:'#08110c'}),
mk('a-sunset','Sunset Gradient',['glass','warm','gradient'],{bg:'linear-gradient(160deg,#ff9a5a,#d6457a 55%,#4b2a8a)',txt:'#fff',card:'rgba(255,255,255,.18)',bd:'1px solid rgba(255,255,255,.35)',head:'#fff',link:'#ffe9a8',rad:22,cv:'linear-gradient(120deg,#ffd36b,#ff6f91)',alt:'#7a1d3d',x:'.section,.profile-info{-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}'}),
mk('a-ocean','Ocean Glass',['glass','blue','fresh'],{bg:'linear-gradient(160deg,#0b5d8f,#07213f)',txt:'#eaf7ff',card:'rgba(255,255,255,.12)',bd:'1px solid rgba(255,255,255,.28)',head:'#9fe6ff',link:'#9fe6ff',rad:22,cv:'linear-gradient(120deg,#35c4f0,#0b5d8f)',alt:'#07213f',x:'.section,.profile-info{-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}'}),
mk('a-rose','Rose Quartz',['light','cute','pink'],{bg:'linear-gradient(160deg,#ffe3ec,#f7c6d8)',txt:'#5a2a3c',card:'rgba(255,255,255,.65)',bd:'1px solid #f1b4c8',head:'#c2467a',link:'#c2467a',rad:22,cv:'linear-gradient(120deg,#ff9ec0,#ffd3e2)'}),
mk('a-cherry','Cherry Soda',['dark','red','pop'],{bg:'#2a0a12',txt:'#ffe6ea',card:'#3b1018',bd:'2px solid #ff3d5a',head:'#ff7088',link:'#ff7088',rad:14,sh:'0 0 20px rgba(255,61,90,.27)',cv:'linear-gradient(120deg,#ff3d5a,#7a1030)',alt:'#2a0a12'}),
mk('a-lime','Cyber Lime',['dark','neon','mono'],{bg:'#0a0a0a',txt:'#eaffd0',card:'#121212',bd:'1px solid #b6ff2e',head:'#b6ff2e',link:'#b6ff2e',rad:4,font:'ui-monospace,Menlo,Consolas,monospace',sh:'0 0 14px rgba(182,255,46,.2)',cv:'linear-gradient(90deg,#b6ff2e,#0a0a0a)',alt:'#0a0a0a'}),
mk('a-vapor','Vaporwave',['retro','neon','gradient'],{bg:'linear-gradient(180deg,#2b0a4d,#ff4fa3 70%,#ffd36b)',txt:'#fff',card:'rgba(20,0,50,.55)',bd:'2px solid #7df9ff',head:'#7df9ff',link:'#ffd36b',rad:0,font:"'Trebuchet MS',sans-serif",sh:'6px 6px 0 #ff4fa3',cv:'linear-gradient(90deg,#7df9ff,#ff4fa3)',alt:'#2b0a4d'}),
mk('a-synth','Synthwave',['retro','neon','dark'],{bg:'linear-gradient(#10002b,#240046 60%,#3c096c)',txt:'#f3e8ff',card:'rgba(10,0,30,.7)',bd:'1px solid #ff2e97',head:'#ff2e97',link:'#00e5ff',rad:8,sh:'0 0 18px rgba(255,46,151,.4)',cv:'linear-gradient(90deg,#ff2e97,#00e5ff)',alt:'#10002b'}),
mk('a-matcha','Matcha',['light','calm','green'],{bg:'#e9efdd',txt:'#33402a',card:'#f6f9ee',bd:'1px solid #c7d4ad',head:'#5e7a3a',link:'#5e7a3a',rad:20,cv:'linear-gradient(120deg,#a8c47a,#dfe9c7)'}),
mk('a-coffee','Coffee',['dark','warm','serif'],{bg:'#2b1d14',txt:'#f3e4d3',card:'#3a281c',bd:'1px solid #5a4030',head:'#e0a96d',link:'#e0a96d',rad:14,font:'Georgia,serif',cv:'linear-gradient(120deg,#8a5a35,#3a281c)',alt:'#2b1d14'}),
/* funny / retro */
mk('f-term','Terminal Green',['funny','retro','mono','dark'],{bg:'repeating-linear-gradient(0deg,rgba(0,255,70,.06) 0 2px,transparent 2px 4px),#000',txt:'#33ff66',card:'#001a06',bd:'1px solid #33ff66',head:'#33ff66',link:'#9dffb5',rad:0,font:'ui-monospace,Menlo,Consolas,monospace',cv:'linear-gradient(90deg,#001a06,#33ff66)',alt:'#000',x:'.heading::before,h2::before{content:"> "}'}),
mk('f-win98','Windows 98',['funny','retro','2000s'],{bg:'#008080',txt:'#000',card:'#c0c0c0',bd:'2px outset #fff',head:'#fff',link:'#0000ee',rad:0,font:'Tahoma,Verdana,sans-serif',cv:'linear-gradient(90deg,#000080,#1084d0)',btn:['#c0c0c0','#000'],hx:'background:linear-gradient(90deg,#000080,#1084d0);padding:3px 8px;font-size:14px',x:'button,.b{border:2px outset #fff!important}'}),
mk('f-comic','Comic Pop',['funny','pop','light'],{bg:'radial-gradient(#ffe14d 20%,transparent 21%) 0 0/16px 16px,#ffcf1f',txt:'#111',card:'#fff',bd:'3px solid #111',head:'#e8173a',link:'#0a4dff',rad:14,font:"'Comic Sans MS','Chalkboard SE',cursive",sh:'5px 5px 0 #111',cv:'#e8173a',alt:'#fff',pic:'border-radius:50%!important;border:3px solid #111'}),
mk('f-bubble','Bubblegum',['funny','cute','pink'],{bg:'linear-gradient(160deg,#ffd1ec,#c9b6ff)',txt:'#5a2a6a',card:'rgba(255,255,255,.7)',bd:'3px dotted #ff7ac6',head:'#ff4fa3',link:'#8a4bff',rad:28,font:"'Comic Sans MS',cursive",cv:'linear-gradient(120deg,#ff7ac6,#b79cf2)'}),
mk('f-pizza','Pizza Party',['funny','warm','light'],{bg:'repeating-linear-gradient(45deg,#fff3d6 0 14px,#ffe2a8 14px 28px)',txt:'#5a1f0e',card:'#fff',bd:'3px dashed #d2342a',head:'#d2342a',link:'#2e7d32',rad:16,cv:'linear-gradient(90deg,#d2342a,#f2a33a)',x:'.heading::before,h2::before{content:"🍕 "}'}),
mk('f-cat','Cat Mode',['funny','cute','dark'],{bg:'#1c1824',txt:'#f2ecff',card:'#2a2336',bd:'2px solid #b59cff',head:'#d9c9ff',link:'#ffb3d9',rad:24,cv:'linear-gradient(120deg,#b59cff,#ffb3d9)',alt:'#1c1824',x:'.heading::before,h2::before{content:"🐾 "}'}),
mk('f-banana','Banana',['funny','light','yellow'],{bg:'#fff3a8',txt:'#4a3b00',card:'#fffbe0',bd:'3px solid #f2c200',head:'#b38600',link:'#b38600',rad:30,cv:'linear-gradient(120deg,#f2c200,#fff3a8)',x:'.heading::before,h2::before{content:"🍌 "}'}),
mk('f-ghost','Ghost Mode',['funny','dark','spooky'],{bg:'#0b0e14',txt:'#cfd8e8',card:'rgba(255,255,255,.04)',bd:'1px dashed #6b7a99',head:'#aab8d6',link:'#aab8d6',rad:20,cv:'linear-gradient(120deg,#3a4256,#0b0e14)',alt:'#0b0e14',pic:'border-radius:50%!important;opacity:.85;filter:grayscale(1) blur(.4px)',x:'.heading::after,h2::after{content:" 👻"}'}),
mk('f-drama','Drama Queen',['funny','dark','serif'],{bg:'linear-gradient(#3a0010,#120005)',txt:'#fff0e0',card:'rgba(0,0,0,.45)',bd:'2px double #ffcc66',head:'#ffcc66',link:'#ffcc66',rad:6,font:'Georgia,serif',cv:'linear-gradient(90deg,#ffcc66,#7a1030)',alt:'#120005',hx:'font-style:italic;text-transform:uppercase;letter-spacing:.2em'})
];
function tileCss(svg,w,h,dur,id,sel){return (sel||'body::before')+'{content:"";position:fixed;inset:0;pointer-events:none;background-image:url("data:image/svg+xml;utf8,'+svg+'");background-size:'+w+'px '+h+'px;animation:'+id+' '+dur+'s linear infinite}@keyframes '+id+'{to{background-position:0 '+h+'px}}'}
var STAR="M10 1l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 14.5 4.6 17.5l1.2-6L1.3 7.3l6.1-.7z";
function stars(cols){return "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>"+[[20,30,1.1],[130,10,.8],[190,90,1.3],[60,120,.9],[150,170,1],[15,200,.7],[100,70,.6]].map(function(s,i){return "<path d='"+STAR+"' transform='translate("+s[0]+","+s[1]+") scale("+s[2]+")' fill='"+cols[i%cols.length]+"' opacity='.75'/>"}).join('')+"</svg>"}
function dots(col,n){var o="<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>";for(var i=0;i<n;i++){o+="<circle cx='"+((i*97)%300)+"' cy='"+((i*61)%300)+"' r='"+(1.5+(i%3))+"' fill='"+col+"' opacity='"+(.5+(i%4)*.12)+"'/>"}return o+"</svg>"}
var BUBS="url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><radialGradient id='g' cx='35%25' cy='30%25' r='70%25'><stop offset='0%25' stop-color='rgba(255,255,255,0.95)'/><stop offset='20%25' stop-color='rgba(255,255,255,0.05)'/><stop offset='70%25' stop-color='rgba(180,230,255,0.1)'/><stop offset='100%25' stop-color='rgba(120,200,255,0.8)'/></radialGradient></defs><circle cx='50' cy='50' r='48' fill='url(%23g)' stroke='rgba(255,255,255,0.85)' stroke-width='0.7'/><ellipse cx='34' cy='28' rx='9' ry='5' fill='white' opacity='0.9' transform='rotate(-25 34 28)'/></svg>\")";
var WINBTN="url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 22'><defs><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'><stop offset='0%25' stop-color='%23f9fcff'/><stop offset='50%25' stop-color='%23b9d6ec'/><stop offset='100%25' stop-color='%23e2f0fa'/></linearGradient><linearGradient id='c' x1='0' y1='0' x2='0' y2='1'><stop offset='0%25' stop-color='%23fcd4d4'/><stop offset='50%25' stop-color='%23ce2b2b'/><stop offset='100%25' stop-color='%23eb6e6e'/></linearGradient></defs><rect x='1' y='1' width='26' height='20' rx='4' fill='url(%23b)' stroke='%2384b0d0'/><rect x='9' y='14' width='10' height='2' fill='white'/><rect x='33' y='1' width='26' height='20' rx='4' fill='url(%23b)' stroke='%2384b0d0'/><rect x='40' y='7' width='12' height='9' fill='none' stroke='white' stroke-width='1.5'/><rect x='65' y='1' width='30' height='20' rx='4' fill='url(%23c)' stroke='%23a32a2a'/><path d='M73 7L83 17M83 7L73 17' stroke='white' stroke-width='2' stroke-linecap='round'/></svg>\")";
var HEART="M30 54C-8 24 14-6 30 14 46-6 68 24 30 54Z";
var NEW_BUILT=[
{id:'x-aero',title:'Frutiger Aero (Win7 windows)',tags:['retro','2000s','glass','blue'],css:`:root{--deep:#0a3b52;--win7:#7eb4d6}
body{background:linear-gradient(180deg,#dff4ff 0%,#9fdcf5 40%,#4aa9cf 70%,#1d6f92 100%);color:var(--deep);font-family:Tahoma,Verdana,sans-serif;padding:14px}
body::after{content:"";position:fixed;left:0;right:0;top:100%;height:100%;pointer-events:none;background-image:${BUBS},${BUBS},${BUBS},${BUBS},${BUBS},${BUBS};background-position:10% 15%,28% 55%,45% 30%,62% 75%,78% 40%,92% 85%;background-size:40px 40px,56px 56px,30px 30px,50px 50px,44px 44px,60px 60px;background-repeat:no-repeat;animation:faBub 24s linear infinite}
@keyframes faBub{to{transform:translateY(-200%)}}
main{background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.28));border:1px solid rgba(255,255,255,.85);border-radius:18px;padding:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.95),0 14px 30px rgba(0,60,90,.28);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.section,.profile-info{background:linear-gradient(180deg,rgba(255,255,255,.78),rgba(255,255,255,.45))!important;border:1px solid var(--win7)!important;border-radius:12px!important;color:var(--deep)!important;box-shadow:inset 0 1px 0 #fff,0 6px 16px rgba(0,60,90,.2)!important}
h3.heading{background:linear-gradient(180deg,#eafcff 0%,#a9e6ff 45%,#3aa8d1 100%)!important;color:#073a4f!important;border:1px solid var(--win7);border-radius:10px 10px 0 0;margin:-14px -16px 10px!important;padding:6px 84px 6px 12px!important;position:relative;text-shadow:0 1px 0 rgba(255,255,255,.8);font-size:14px}
h3.heading::after{content:"";position:absolute;right:6px;top:50%;transform:translateY(-50%);width:62px;height:15px;background:${WINBTN} no-repeat center/contain}
h2.heading{color:#073a4f!important;text-shadow:0 1px 0 #fff}
a{color:#005a8a!important;font-weight:bold;text-decoration:underline}
a:hover{color:#ff6600!important;text-decoration:none}
.profile-pic img{border-radius:50%!important;border:3px solid #fff;box-shadow:0 0 0 7px rgba(190,230,255,.55),0 10px 22px rgba(0,60,90,.35);animation:faFloat 3.5s ease-in-out infinite}
@keyframes faFloat{50%{transform:translateY(-6px) rotate(-2deg)}}
.cv{background:linear-gradient(180deg,#cdeeff 0%,#79c7e6 55%,#2f93bb 100%)!important}
td:first-child,th{background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(190,235,255,.5));color:#073a4f!important;font-weight:bold}
button,.b{background:linear-gradient(180deg,#eaffff 0%,#9fe4ff 45%,#3fb6e0 55%,#1f8db8 100%)!important;color:#053a4d!important;border:1px solid rgba(255,255,255,.9)!important;border-radius:999px!important;box-shadow:inset 0 1px 0 #fff,0 5px 12px rgba(0,90,130,.28)!important;font-weight:bold}`},
{id:'x-adidas',title:'Adidas Black (3 stripes)',tags:['dark','sport','mono','retro'],css:`body{background:#050505 linear-gradient(90deg,transparent 0 72%,#fff 72% 73.2%,transparent 73.2% 74.4%,#fff 74.4% 75.6%,transparent 75.6% 76.8%,#fff 76.8% 78%,transparent 78% 100%);color:#fff;font-family:Tahoma,Verdana,Arial,sans-serif;padding:14px}
body::before{content:"";position:fixed;left:6px;top:6px;width:90px;height:76px;opacity:.85;filter:drop-shadow(0 0 9px rgba(255,255,255,.65));background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 76'><path fill='white' d='M14 70L28 70L34 44L20 44ZM36 70L50 70L62 28L48 28ZM58 70L72 70L90 4L76 4Z'/></svg>") no-repeat center/contain;animation:dvdX 12s linear infinite alternate,dvdY 9.2s linear infinite alternate}
@keyframes dvdX{to{left:calc(100% - 96px)}}
@keyframes dvdY{to{top:calc(100% - 86px)}}
.section,.profile-info{position:relative;background:linear-gradient(180deg,rgba(48,48,48,.9) 0%,rgba(16,16,16,.93) 48%,rgba(4,4,4,.96) 52%,rgba(22,22,22,.93) 100%)!important;border:1px solid rgba(255,255,255,.34)!important;border-radius:10px!important;color:#fff!important;box-shadow:0 0 12px rgba(255,255,255,.25),inset 0 1px 1px rgba(255,255,255,.6),inset 0 -3px 6px rgba(0,0,0,.95)!important;text-shadow:0 1px 3px rgba(0,0,0,.95)}
.section::after{content:"///ADIDAS///";position:absolute;top:8px;right:11px;font:800 9px 'Arial Black',Tahoma,sans-serif;letter-spacing:1px;color:rgba(255,255,255,.72);pointer-events:none}
.heading,h2,h3{color:#fff!important;letter-spacing:.06em}
h3.heading{background:linear-gradient(180deg,#424242 0%,#1d1d1d 50%,#070707 51%,#1b1b1b 100%);border:1px solid rgba(255,255,255,.28);border-radius:7px;padding:6px 10px;box-shadow:0 0 8px rgba(255,255,255,.22),inset 0 1px 0 rgba(255,255,255,.65)}
a{color:#fff!important}a:hover{color:#e5e5e5!important;text-decoration:underline;text-shadow:0 0 8px rgba(255,255,255,.85)}
.profile-pic img{border-radius:50%!important;aspect-ratio:1/1;object-fit:cover;border:2px solid rgba(255,255,255,.9)!important;box-shadow:0 0 16px rgba(255,255,255,.5);animation:spinAvatar 16s linear infinite}
@keyframes spinAvatar{to{transform:rotate(360deg)}}
.cv{background:linear-gradient(180deg,#343434,#040404 52%,#1c1c1c)!important;border-bottom:1px solid rgba(255,255,255,.4)}
td{background:rgba(12,12,12,.72);border:1px solid rgba(255,255,255,.14);border-radius:5px}
button,.b,input{background:linear-gradient(180deg,#303030,#0d0d0d)!important;color:#fff!important;border:1px solid rgba(255,255,255,.4)!important;border-radius:6px!important;box-shadow:0 0 8px rgba(255,255,255,.2)!important}`},
{id:'x-hack',title:'Hacker Red Glitch',tags:['dark','red','retro','mono','glitch'],css:`body{background:#070707;color:#c9b8a8;font-family:"Courier New","Lucida Console",monospace;font-size:13px;letter-spacing:.5px;padding:14px}
body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.2;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")}
body::after{content:"";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0,rgba(0,0,0,.35) 1px,transparent 1px,transparent 3px)}
.section,.profile-info{background:#0a0a0a repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0 1px,transparent 1px 3px)!important;border:1px solid #5a0a0a!important;border-radius:0!important;box-shadow:none!important;color:#c9b8a8!important}
.heading,h2,h3{background:#1a0000!important;color:#d10000!important;border-bottom:2px solid #7a0000!important;text-transform:lowercase;letter-spacing:3px;padding:4px 8px!important;text-shadow:2px 0 #440000,-2px 0 #330000}
h2.heading{animation:glitch 3s infinite steps(1)}
h2.heading::after{content:"_";color:#d10000;animation:blink 1s infinite steps(1)}
a{color:#ff2a2a!important;text-decoration:none}
a:hover{color:#0d0d0d!important;background:#d10000;animation:glitch .4s infinite steps(1)}
.profile-pic img{filter:grayscale(.85) contrast(1.3) brightness(.8) sepia(.25);image-rendering:pixelated;border:1px solid #5a0a0a!important;border-radius:0!important}
.profile-pic img:hover{filter:grayscale(0) contrast(1.4) saturate(2) hue-rotate(-20deg)}
.cv{background:linear-gradient(180deg,#b30000 0%,#5a0000 55%,#2a0000 100%)!important;border-bottom:1px solid #ff2a2a}
td:first-child,th{background:#130000;color:#a08c7c!important}
button,.b,input,textarea{background:#2a0000!important;color:#d10000!important;border:1px solid #7a0000!important;border-radius:0!important;font-family:inherit}
button:hover,.b:hover{background:#d10000!important;color:#000!important}
::selection{background:#d10000;color:#000}
@keyframes glitch{0%,92%{transform:translate(0)}94%{transform:translate(-2px,1px);text-shadow:3px 0 #f00,-3px 0 #0ff}96%{transform:translate(2px,-1px)}98%{transform:translate(-1px,0);text-shadow:-3px 0 #f00}100%{transform:translate(0)}}
@keyframes blink{50%{opacity:0}}`},
{id:'p-mist',title:'Pastel Mist Stars',tags:['light','cute','stars','animated','glass'],css:`body{background:linear-gradient(180deg,#eef3f8,#d9e3ee 60%,#c8d6e5);color:#2b3a4d;font-family:Arial,Helvetica,sans-serif;padding:14px}
${tileCss(stars(['%23f7a8d8','%23a8d8f7','%23c8f7a8','%23f7d8a8','%23c8a8f7']),240,240,26,'starsFall')}
.section,.profile-info{background:rgba(255,255,255,.5)!important;border:2px solid #fff!important;border-radius:14px!important;color:#2b3a4d!important;box-shadow:0 6px 18px rgba(80,100,130,.25)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);text-shadow:0 1px 0 rgba(255,255,255,.9)}
h3.heading{background:#7b8ea2;color:#fff!important;text-align:center;border-radius:12px 12px 0 0;margin:-14px -16px 10px!important;padding:5px!important;text-shadow:0 1px 2px rgba(0,0,0,.4)}
h2.heading{color:#2b3a4d!important;text-shadow:0 1px 0 #fff}
a{color:#38557a!important;font-weight:bold}
.profile-pic img{border-radius:50%!important;border:3px solid #fff;box-shadow:0 4px 12px rgba(80,100,130,.4)}
.tgfa img,.tgfa svg{clip-path:path('${HEART}');width:60px!important;height:60px!important;border-radius:0!important;margin:0 auto}
.cv{background:linear-gradient(120deg,#f7a8d8,#a8d8f7)!important}
button,.b{background:#7b8ea2!important;color:#fff!important;border:0!important;border-radius:14px!important}`},
{id:'p-starry',title:'Starry Night',tags:['dark','stars','animated','calm'],css:`body{background:linear-gradient(180deg,#05071a,#0d1b4a 70%,#1b2d6b);color:#e6ecff;padding:14px}
${tileCss(stars(['%23ffffff','%23ffe9a8','%23b8c8ff']),240,240,40,'twinkFall')}
.section,.profile-info{background:rgba(10,18,50,.6)!important;border:1px solid rgba(150,170,255,.3)!important;border-radius:18px!important;color:#e6ecff!important;box-shadow:0 8px 30px rgba(0,0,30,.5)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.heading,h2,h3{color:#ffe9a8!important}a{color:#9fb6ff!important}
.profile-pic img{border-radius:50%!important;box-shadow:0 0 0 3px #ffe9a8,0 0 24px rgba(255,233,168,.6)}
.cv{background:linear-gradient(120deg,#1b2d6b,#05071a)!important}`},
{id:'p-snow',title:'Snowfall',tags:['dark','animated','calm','winter'],css:`body{background:linear-gradient(180deg,#0b1b33,#1c3a63);color:#eaf4ff;padding:14px}
${tileCss(dots('white',26),300,300,14,'snowFall')}
.section,.profile-info{background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.3)!important;border-radius:20px!important;color:#eaf4ff!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.heading,h2,h3{color:#bfe3ff!important}a{color:#8fd0ff!important}
.profile-pic img{border-radius:50%!important;border:3px solid #fff;box-shadow:0 0 20px rgba(160,210,255,.7)}
.cv{background:linear-gradient(120deg,#5fa8e8,#1c3a63)!important}`},
{id:'p-sakura',title:'Sakura Petals',tags:['light','cute','pink','animated'],css:`body{background:linear-gradient(180deg,#fff0f5,#ffd6e5);color:#5a2a3c;padding:14px}
${tileCss("<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'>"+[[30,40,-20],[150,20,30],[220,120,10],[80,150,-40],[170,210,50]].map(function(s){return "<ellipse cx='"+s[0]+"' cy='"+s[1]+"' rx='7' ry='4' fill='%23ff9ec0' opacity='.7' transform='rotate("+s[2]+" "+s[0]+" "+s[1]+")'/>"}).join('')+"</svg>",260,260,16,'sakuraFall')}
.section,.profile-info{background:rgba(255,255,255,.7)!important;border:1px solid #ffb6cf!important;border-radius:22px!important;color:#5a2a3c!important;box-shadow:0 8px 20px rgba(220,100,150,.2)!important}
.heading,h2,h3{color:#d6457a!important}a{color:#c2467a!important}
.profile-pic img{border-radius:50%!important;border:4px solid #fff;box-shadow:0 0 0 3px #ffb6cf}
.cv{background:linear-gradient(120deg,#ff9ec0,#ffd6e5)!important}`},
{id:'p-bubbles',title:'Aqua Bubbles',tags:['light','fresh','animated','blue'],css:`body{background:linear-gradient(180deg,#bdf0ff,#4fb3e0 70%,#1e7fb0);color:#07344a;padding:14px}
body::after{content:"";position:fixed;left:0;right:0;top:100%;height:100%;pointer-events:none;background-image:${BUBS},${BUBS},${BUBS},${BUBS},${BUBS};background-position:8% 20%,30% 60%,52% 35%,74% 80%,92% 45%;background-size:46px 46px,64px 64px,34px 34px,54px 54px,40px 40px;background-repeat:no-repeat;animation:bubRise 18s linear infinite}
@keyframes bubRise{to{transform:translateY(-200%)}}
.section,.profile-info{background:rgba(255,255,255,.55)!important;border:1px solid rgba(255,255,255,.9)!important;border-radius:22px!important;color:#07344a!important;box-shadow:inset 0 1px 0 #fff,0 10px 26px rgba(0,70,110,.25)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.heading,h2,h3{color:#0a5f80!important}a{color:#0a5f80!important;font-weight:bold}
.profile-pic img{border-radius:50%!important;border:3px solid #fff;box-shadow:0 0 0 8px rgba(255,255,255,.4)}
.cv{background:linear-gradient(120deg,#35c4f0,#bdf0ff)!important}`},
{id:'p-hearts',title:'Falling Hearts',tags:['dark','cute','pink','animated'],css:`body{background:linear-gradient(180deg,#2a0a1c,#5a1636);color:#ffe6f0;padding:14px}
${tileCss("<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>"+[[30,30,.7],[150,60,1],[90,150,.6],[200,190,.8],[40,200,.9]].map(function(s){return "<path d='M10 18C-4 8 3-2 10 4 17-2 24 8 10 18Z' transform='translate("+s[0]+","+s[1]+") scale("+s[2]+")' fill='%23ff6fa5' opacity='.6'/>"}).join('')+"</svg>",240,240,18,'heartFall')}
.section,.profile-info{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,140,180,.4)!important;border-radius:22px!important;color:#ffe6f0!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.heading,h2,h3{color:#ff8fb8!important}a{color:#ffb3d0!important}
.profile-pic img{border-radius:50%!important;border:3px solid #ff6fa5;box-shadow:0 0 22px rgba(255,111,165,.6)}
.cv{background:linear-gradient(120deg,#ff6fa5,#5a1636)!important}`}
];
BUILT=BUILT.concat(NEW_BUILT);
function splitTop(s,ch){var o=[],d=0,q='',b='';for(var i=0;i<s.length;i++){var c=s[i];if(q){b+=c;if(c==='\\'){b+=s[++i]||''}else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;b+=c;continue}if(c==='('||c==='[')d++;if(c===')'||c===']')d--;if(c===ch&&d<=0){o.push(b);b=''}else b+=c}if(b.trim())o.push(b);return o}
var ROOTRE=/^((?:(?:html|body|:root)(?![\w-])\s*(?:>\s*)?)+)/i;
function scopeSel(sel,scope){sel=sel.trim();if(!sel)return null;var m=sel.match(ROOTRE);if(m){var rest=sel.slice(m[0].length);if(/^[~+]/.test(rest))return null;if(!rest.trim())return scope;return (/^[.:\[#]/.test(rest)&&!/\s$/.test(m[0]))?scope+rest:scope+' '+rest}if(/^[~+]/.test(sel))return null;sel=sel.replace(/^main(?![\w-])/i,'.lay-main');return scope+' '+sel}
function scopeCss(src,scope,bg){bg=bg||scope;var text=String(src||'').slice(0,30000).replace(/<\/?\s*style[^>]*>/gi,'');var sheet;
 try{sheet=new CSSStyleSheet();sheet.replaceSync(text)}catch(e){try{var d=document.implementation.createHTMLDocument(''),s=d.createElement('style');s.textContent=text;d.head.appendChild(s);sheet=s.sheet}catch(e2){return ''}}
 if(!sheet)return '';var pre=scope.replace(/\W/g,'')+'-',kf={},count=0;
 (function find(rs){for(var i=0;i<rs.length;i++){var r=rs[i];if(r.type===7)kf[r.name]=pre+r.name;else if(r.cssRules&&(r.type===4||r.type===12))find(r.cssRules)}})(sheet.cssRules);
 function bad(v){return /expression\s*\(|javascript:|behavior\s*:|-moz-binding|@import/i.test(v)}
 function urlOk(v){var m=v.match(/url\(\s*(?:'[^']*'|"[^"]*"|[^)]*)\)/gi);if(!m)return true;return m.every(function(u){return /^url\(\s*['"]?\s*data:image\/(png|jpe?g|gif|webp|svg\+xml)/i.test(u)})}
 function decl(css){var o=[];splitTop(css,';').forEach(function(x){var i=x.indexOf(':');if(i<1)return;var p=x.slice(0,i).trim().toLowerCase(),v=x.slice(i+1).trim();if(!v||bad(v)||bad(p)||!urlOk(v))return;if(p==='position'&&/fixed|sticky/i.test(v))v='absolute';if(p==='animation'||p==='animation-name')v=v.replace(/[\w-]+/g,function(w){return kf[w]||w});o.push([p,v])});return o}
 function str(a){return a.map(function(x){return x[0]+':'+x[1]+';'}).join('')}
 function proc(rs,depth){var o='';for(var i=0;i<rs.length&&count<1500;i++){var r=rs[i];count++;
  if(r.type===1){var dc=decl(r.style.cssText);if(!dc.length)continue;var norm=[],root=false,pse=[];
   splitTop(r.selectorText,',').forEach(function(s){s=s.trim();var m=s.match(ROOTRE);if(m){var rest=s.slice(m[0].length).trim();if(!rest){root=true;return}if(/^::?(before|after)$/i.test(rest)){pse.push((bg)+rest);return}}var x=scopeSel(s,scope);if(x)norm.push(x)});
   if(norm.length)o+=norm.join(',')+'{'+str(dc)+'}';
   if(root){if(bg===scope)o+=scope+'{'+str(dc)+'}';else{var b=[],rest=[];dc.forEach(function(x){if(/^background/.test(x[0]))b.push(x);else{rest.push(x);if(x[0].indexOf('--')===0)b.push(x)}});if(rest.length)o+=scope+'{'+str(rest)+'}';if(b.length)o+=bg+'{'+str(b)+'}'}}
   if(pse.length)o+=pse.join(',')+'{'+str(dc)+'}'}
  else if((r.type===4||r.type===12)&&depth<2){var inner=proc(r.cssRules,depth+1);if(inner)o+=(r.type===4?'@media ':'@supports ')+r.conditionText+'{'+inner+'}'}
  else if(r.type===7){var fr='';for(var j=0;j<r.cssRules.length;j++)fr+=r.cssRules[j].keyText+'{'+str(decl(r.cssRules[j].style.cssText))+'}';o+='@keyframes '+kf[r.name]+'{'+fr+'}'}}
  return o}
 return proc(sheet.cssRules,0).slice(0,90000)}
function mountScoped(el,id,css){var st=document.createElement('style');st.textContent=scopeCss(css,'#'+id);el.appendChild(st)}
var lpvN=0;
function previewBox(css){var u=cu(),id='lpv'+(++lpvN);var d=document.createElement('div');d.className='lpv';d.innerHTML='<div id="'+id+'" class="lpvin profile general-about"><div class="lay-main"><div class="c section profile-info"><div class="cv" style="height:46px;margin:-14px -16px 0;border-radius:0"></div><div class="profile-pic" style="display:flex;gap:12px;align-items:center;margin-top:-20px">'+av(u,60)+'<div><h2 class="heading" style="margin:0;font-size:17px">'+E(u.name)+'</h2><small>online</small></div></div></div><div class="c section"><h3 class="heading">About me</h3><p style="margin:0 0 8px">Hello! This is how your profile looks. <a>A link</a></p><button class="b" type="button">Message</button></div></div></div>';mountScoped(d,id,css);return d}
function allLayouts(){var l=BUILT.map(function(b){return {id:b.id,title:b.title,tags:b.tags,css:b.css,by:null,t:1}});(S.users||[]).forEach(function(a){(a.layouts||[]).forEach(function(x){l.push({id:x.id,title:x.title,tags:x.tags||[],css:x.css,by:a.id,t:x.t||0})})});
 l.forEach(function(x){x.uses=(S.users||[]).filter(function(a){return a.layout&&a.layout.src===x.id}).length});return l}
function useLayout(L){var u=cu();u.layout={src:L.id||'',title:L.title||'Custom',css:String(L.css).slice(0,30000)};persist();toastx('Layout applied to your profile');closeAll();setTimeout(function(){A('go','prof',u.id)},120)}
function removeLayout(){var u=cu();u.layout=null;persist();toastx('Layout removed')}
function layoutsPanel(){push('Layouts',function(b,r){var u=cu(),tab=0,tag='';
 r.innerHTML='<button class="tgcircle" id="ly-new" aria-label="Share a layout" style="width:42px;height:42px">'+I('plus',22)+'</button>';
 b.innerHTML='<div id="ly-seg" style="margin-top:6px"></div><div class="tgfoot" id="ly-cur" style="padding-top:12px"></div><div class="lchips" id="ly-tags"></div><div id="ly-list"></div>';
 var list=$('#ly-list',b);
 function draw(){var all=allLayouts(),fav=u.favLayouts||[];
  $('#ly-cur',b).innerHTML=u.layout?'Your profile uses <b style="color:var(--tgt)">'+E(u.layout.title)+'</b>. <a href="#" id="ly-see" style="color:#e7809a">View profile</a> · <a href="#" id="ly-rm" style="color:#e7809a">Remove</a>':'Pick a layout to restyle your profile. Everyone who visits you will see it.';
  var sp=$('#ly-see',b);if(sp)sp.onclick=function(e){e.preventDefault();closeAll();A('go','prof',u.id)};var rm=$('#ly-rm',b);if(rm)rm.onclick=function(e){e.preventDefault();removeLayout();draw()};
  var cnt={};all.forEach(function(x){x.tags.forEach(function(t){cnt[t]=(cnt[t]||0)+1})});
  var tags=Object.keys(cnt).sort(function(a,c){return cnt[c]-cnt[a]}).slice(0,14);
  $('#ly-tags',b).innerHTML=tags.map(function(t){return '<button type="button" class="chip'+(t===tag?' on':'')+'" data-t="'+E(t)+'">'+E(t)+' <i>'+cnt[t]+'</i></button>'}).join('');
  $('#ly-tags',b).querySelectorAll('.chip').forEach(function(c){c.onclick=function(){tag=tag===c.dataset.t?'':c.dataset.t;draw()}});
  var l=all.filter(function(x){return(!tag||x.tags.indexOf(tag)>-1)&&(tab!==2||fav.indexOf(x.id)>-1)});
  l.sort(function(a,c){return tab===1?c.t-a.t:(c.uses-a.uses)||(c.t-a.t)});
  list.innerHTML='';if(!l.length){list.innerHTML='<div class="tgempty"><p>'+(tab===2?'No favorite layouts yet. Open a layout and tap the heart.':'No layouts found.')+'</p></div>';return}
  l.forEach(function(x){var by=x.by?U(x.by):null,c=document.createElement('div');c.className='lcard';c.innerHTML='<div class="lh"><b>'+E(x.title)+'</b><span>'+(x.uses?x.uses+' using':'')+'</span></div><div class="ls">'+(by?'by '+E(by.name):'Apple Book')+' · '+x.tags.map(E).join(' · ')+'</div>';c.appendChild(previewBox(x.css));c.onclick=function(){layoutDetail(x,draw)};list.appendChild(c)})}
 var sg=seg(['Popular','Recent','Favorite'],0,function(i){tab=i;draw()});$('#ly-seg',b).appendChild(sg);$('#ly-new',r).onclick=function(){layoutCreate(draw)};draw()})}
function layoutDetail(x,after){push(x.title,function(b){var u=cu(),fav=function(){return(u.favLayouts||[]).indexOf(x.id)>-1},by=x.by?U(x.by):null;
 b.innerHTML='<div class="ls" style="padding:6px 2px">'+(by?'by '+E(by.name):'Apple Book')+' · '+x.tags.map(E).join(' · ')+'</div><div id="ld-pv"></div><div class="tgcap" style="margin-top:14px">Code</div><textarea id="ld-code" readonly class="lcode"></textarea><div style="display:flex;gap:10px;margin-top:12px"><button class="tgpill" id="ld-copy" style="flex:1;justify-content:center">Copy code</button><button class="tgpill" id="ld-fav" style="flex:1;justify-content:center"></button></div><div style="margin-top:14px"><button class="tgbtn" id="ld-use">Use on my profile</button></div>'+(x.by===u.id?'<button class="tgbtn red" id="ld-del" style="margin-top:10px">Delete my layout</button>':'')+'<div class="tgfoot">You can also paste this code in Share a Layout to make your own version.</div>';
 $('#ld-pv',b).appendChild(previewBox(x.css));$('#ld-code',b).value=x.css;
 var fb=$('#ld-fav',b);function fl(){fb.innerHTML=(fav()?'♥ Favorited':'♡ Add to favorites')}fl();
 fb.onclick=function(){u.favLayouts=u.favLayouts||[];var i=u.favLayouts.indexOf(x.id);if(i>-1)u.favLayouts.splice(i,1);else u.favLayouts.push(x.id);persist();fl()};
 $('#ld-copy',b).onclick=function(){var t=$('#ld-code',b);t.select();try{navigator.clipboard.writeText(x.css).then(function(){toastx('Code copied')},function(){document.execCommand('copy');toastx('Code copied')})}catch(e){document.execCommand('copy');toastx('Code copied')}};
 $('#ld-use',b).onclick=function(){useLayout(x)};
 var dl=$('#ld-del',b);if(dl)dl.onclick=function(){u.layouts=(u.layouts||[]).filter(function(z){return z.id!==x.id});persist();toastx('Layout deleted');pop();if(after)after()}},null)}
function layoutCreate(after){push('Share a Layout',function(b){var u=cu();
 b.innerHTML='<div class="tgfield"><input id="lc-t" maxlength="40" placeholder="Layout name"></div><div class="tgfield"><input id="lc-g" maxlength="60" placeholder="Tags: dark, glass, neon"></div><div class="tgcap" style="margin-top:14px">CSS code</div><textarea id="lc-c" class="lcode" placeholder="body{background:#111;color:#fff}\n.section{border-radius:20px}\na{color:hotpink!important}"></textarea><div class="tgfoot" id="lc-n"></div><div style="display:flex;gap:10px;margin-top:8px"><button class="tgpill" id="lc-img" style="flex:1;justify-content:center">Insert image</button><button class="tgpill" id="lc-help" style="flex:1;justify-content:center">Selectors</button></div><input type="file" accept="image/*" id="lc-f" style="display:none"><div class="tgcap" style="margin-top:16px">Preview</div><div id="lc-pv"></div><div style="margin-top:16px"><button class="tgbtn" id="lc-use">Use on my profile</button></div><button class="tgbtn red" id="lc-pub" style="margin-top:10px">Publish to Layouts</button>';
 var q=function(i){return $('#'+i,b)},cur=u.layout&&u.layout.src&&u.layout.src.charAt(0)!=='b'?'':'';
 if(u.layout&&u.layout.css)q('lc-c').value=u.layout.css;var tm=0;
 function prev(){var p=q('lc-pv');p.innerHTML='';p.appendChild(previewBox(q('lc-c').value||'/* empty */'));q('lc-n').textContent=q('lc-c').value.length+' / 30000 characters'}
 q('lc-c').oninput=function(){clearTimeout(tm);tm=setTimeout(prev,300)};prev();
 q('lc-img').onclick=function(){q('lc-f').click()};
 q('lc-f').onchange=function(){var f=this.files[0];this.value='';if(!f)return;shrink(f,520,.55).then(function(d){var t=q('lc-c'),s=t.selectionStart||t.value.length;var ins="url('"+d+"')";t.value=t.value.slice(0,s)+ins+t.value.slice(s);prev();toastx('Image inserted ('+Math.round(d.length/1024)+' KB)')}).catch(function(){toastx('Could not read this image.')})};
 q('lc-help').onclick=function(){alert('Selectors you can style:\nbody — whole profile background and text\n.profile-info — top card (avatar, name)\n.section — every card\n.heading, h2, h3 — card titles\n.profile-pic img — avatar\n.cv — cover banner\na, button, input — links and controls\n:root{--x:..} — CSS variables\n\nImages must be data: URLs (use Insert image). External links are blocked for safety.')};
 function code(){var c=q('lc-c').value.trim();if(!c){toastx('Paste or write some CSS first.');return null}return c}
 q('lc-use').onclick=function(){var c=code();if(!c)return;useLayout({id:'',title:q('lc-t').value.trim()||'My layout',css:c})};
 q('lc-pub').onclick=function(){var c=code(),t=q('lc-t').value.trim();if(!c)return;if(!t){toastx('Give your layout a name.');return}u.layouts=u.layouts||[];if(u.layouts.length>=6){toastx('You can publish up to 6 layouts. Delete one first.');return}
  var L={id:u.id.slice(0,6)+Date.now().toString(36),title:t,tags:q('lc-g').value.split(',').map(function(s){return s.trim().toLowerCase().slice(0,16)}).filter(Boolean).slice(0,6),css:c.slice(0,30000),t:Date.now()};u.layouts.push(L);persist();toastx('Layout published');pop();if(after)after()}},null)}
function layoutOff(){var st=$('#lay-css'),bg=$('#lay-bg');if(st)st.remove();if(bg)bg.remove();document.documentElement.classList.remove('tg-lay')}
function layoutOnProfile(){var ct=$('#ct'),t=(window.R&&R.p==='prof')?U(R.a):null;
 if(!t||!t.layout||!t.layout.css||!ct){layoutOff();return}if($('#lay',ct))return;if(!ct.querySelector(':scope>.c'))return;
 var w=document.createElement('div');w.id='lay';w.className='profile general-about';var mn=document.createElement('div');mn.className='lay-main';w.appendChild(mn);Array.prototype.slice.call(ct.children).forEach(function(c){if(!c.classList.contains('tg-back'))mn.appendChild(c)});ct.appendChild(w);
 w.querySelectorAll('.c').forEach(function(c,i){c.classList.add('section');if(!i)c.classList.add('profile-info')});w.querySelectorAll('h2,h3').forEach(function(h){h.classList.add('heading')});w.querySelectorAll('table').forEach(function(x){x.classList.add('details-table')});
 var im=w.querySelector('.c img');if(im&&im.parentNode)im.parentNode.classList.add('profile-pic');
 var bg=$('#lay-bg');if(!bg){bg=document.createElement('div');bg.id='lay-bg';document.body.appendChild(bg)}
 var st=$('#lay-css');if(!st){st=document.createElement('style');st.id='lay-css';document.head.appendChild(st)}
 st.textContent=scopeCss(t.layout.css,'#lay','#lay-bg');document.documentElement.classList.add('tg-lay')}

/* ---------- profile sections (mood, blurbs, interests, friend space, links, relationship) ---------- */
var RELS=['In a relationship','Close bond','Best friend','Crush','Family'];
function profileExtras(){var ct=$('#ct');if(!ct||R.p!=='prof'||$('.tgx',ct))return;var a=U(R.a);if(!a)return;var cards=ct.querySelectorAll(':scope>.c');if(cards.length<2||cards[1].classList.contains('mu'))return;
 var mk=function(h){var d=document.createElement('div');d.className='c tgx';d.innerHTML=h;return d};
 var after=cards[1],list=[];
 if(a.mood){var m=mk('<div style="display:flex;gap:8px;align-items:baseline"><b>Mood:</b><span>'+E(a.mood)+'</span></div>');cards[0].parentNode.insertBefore(m,cards[1])}
 var b=a.blurbs||{};if(b.about)list.push(mk('<h3>About me</h3><p style="margin:0;white-space:pre-wrap">'+E(b.about)+'</p>'));if(b.meet)list.push(mk('<h3>Who I’d like to meet</h3><p style="margin:0;white-space:pre-wrap">'+E(b.meet)+'</p>'));
 var it=a.ints||{},rows=[['General','general'],['Music','music'],['Movies','movies'],['Television','tv'],['Books','books'],['Heroes','heroes']].filter(function(r){return it[r[1]]});
 if(rows.length)list.push(mk('<h3>Interests</h3><table>'+rows.map(function(r){return '<tr><td class="mu" style="width:34%">'+r[0]+'</td><td>'+E(it[r[1]])+'</td></tr>'}).join('')+'</table>'));
 var fr=(a.friends||[]).map(U).filter(function(f){return f&&f.state==='ok'});
 if(fr.length)list.push(mk('<h3>'+E(a.name.split(' ')[0])+'’s Friend Space</h3><p class="mu" style="margin:0 0 10px">'+a.friends.length+' friend'+(a.friends.length===1?'':'s')+'</p><div class="tgfs">'+fr.slice(0,8).map(function(f){return '<a class="tgfa" onclick="A(\'go\',\'prof\',\''+f.id+'\')">'+av(f,64)+'<span>'+E(f.name.split(' ')[0])+'</span></a>'}).join('')+'</div>'));
 var ls=(a.plinks||[]).filter(function(l){return l&&/^https:\/\//i.test(l.u||'')});
 if(ls.length)list.push(mk('<h3>Links</h3>'+ls.map(function(l){return '<div style="margin:5px 0"><a href="'+E(l.u)+'" target="_blank" rel="noopener noreferrer nofollow">'+E(l.t||l.u)+'</a></div>'}).join('')));
 if(a.rel&&a.rel.id&&U(a.rel.id)){var rf=U(a.rel.id);list.push(mk('<h3>Relationship</h3><div style="display:flex;align-items:center;gap:10px">'+av(rf,34)+'<span>'+E(a.rel.type||'Close bond')+': <a onclick="A(\'go\',\'prof\',\''+rf.id+'\')">'+E(rf.name)+'</a></span></div>'))}
 var ref=after;list.forEach(function(c){ref.parentNode.insertBefore(c,ref.nextSibling);ref=c})}
function sectionsPanel(){push('Profile sections',function(b,r){var u=cu();u.blurbs=u.blurbs||{};u.ints=u.ints||{};u.plinks=u.plinks||[];u.rel=u.rel||{};
 var fld=function(id,ph,v,ml,ta){return '<div class="tgfield">'+(ta?'<textarea id="'+id+'" rows="2" maxlength="'+ml+'" placeholder="'+ph+'">'+E(v||'')+'</textarea>':'<input id="'+id+'" maxlength="'+ml+'" placeholder="'+ph+'" value="'+E(v||'')+'">')+'</div>'};
 var fr=(u.friends||[]).map(U).filter(Boolean);
 b.innerHTML='<div class="tgcap" style="text-transform:uppercase;letter-spacing:.06em;margin-top:6px">Mood</div>'+fld('sx-mood','How are you feeling? e.g. 😌 chill',u.mood,60)
 +'<div class="tgcap" style="text-transform:uppercase;letter-spacing:.06em;margin-top:18px">Blurbs</div>'+fld('sx-about','About me',u.blurbs.about,500,1)+fld('sx-meet','Who I’d like to meet',u.blurbs.meet,300,1)
 +'<div class="tgcap" style="text-transform:uppercase;letter-spacing:.06em;margin-top:18px">Interests</div>'+[['general','General'],['music','Music'],['movies','Movies'],['tv','Television'],['books','Books'],['heroes','Heroes']].map(function(x){return fld('sx-i-'+x[0],x[1],u.ints[x[0]],200)}).join('')
 +'<div class="tgcap" style="text-transform:uppercase;letter-spacing:.06em;margin-top:18px">Links (https only)</div>'+[0,1,2].map(function(i){var l=u.plinks[i]||{};return '<div style="display:flex;gap:8px"><div class="tgfield" style="flex:1"><input id="sx-lt'+i+'" maxlength="30" placeholder="Title" value="'+E(l.t||'')+'"></div><div class="tgfield" style="flex:2"><input id="sx-lu'+i+'" maxlength="200" placeholder="https://" value="'+E(l.u||'')+'"></div></div>'}).join('')
 +'<div class="tgcap" style="text-transform:uppercase;letter-spacing:.06em;margin-top:18px">Relationship</div><div style="display:flex;gap:8px"><div class="tgfield" style="flex:1"><select id="sx-rt" style="width:100%;background:none;border:0;color:var(--tgt);font:inherit;font-size:16px;padding:15px 0;outline:0"><option value="">None</option>'+RELS.map(function(x){return '<option'+(u.rel.type===x?' selected':'')+'>'+x+'</option>'}).join('')+'</select></div><div class="tgfield" style="flex:1"><select id="sx-rf" style="width:100%;background:none;border:0;color:var(--tgt);font:inherit;font-size:16px;padding:15px 0;outline:0"><option value="">Pick a friend</option>'+fr.map(function(f){return '<option value="'+f.id+'"'+(u.rel.id===f.id?' selected':'')+'>'+E(f.name)+'</option>'}).join('')+'</select></div></div><div class="tgfoot">Everything saves automatically and appears on your profile.</div>';
 var q=function(i){return $('#'+i,b)};
 q('sx-mood').onchange=function(){u.mood=this.value.trim();persist()};
 q('sx-about').onchange=function(){u.blurbs.about=this.value.trim();persist()};q('sx-meet').onchange=function(){u.blurbs.meet=this.value.trim();persist()};
 ['general','music','movies','tv','books','heroes'].forEach(function(k){q('sx-i-'+k).onchange=function(){u.ints[k]=this.value.trim();persist()}});
 function links(){u.plinks=[0,1,2].map(function(i){var t=q('sx-lt'+i).value.trim(),l=q('sx-lu'+i).value.trim();return /^https:\/\//i.test(l)?{t:t.slice(0,30),u:l.slice(0,200)}:null}).filter(Boolean);persist()}
 [0,1,2].forEach(function(i){q('sx-lt'+i).onchange=links;q('sx-lu'+i).onchange=function(){if(this.value&&!/^https:\/\//i.test(this.value.trim())){toastx('Links must start with https://');this.value=''}links()}});
 function rel(){u.rel={type:q('sx-rt').value,id:q('sx-rf').value};if(!u.rel.type||!u.rel.id)u.rel={};persist()}q('sx-rt').onchange=rel;q('sx-rf').onchange=rel})}

/* ---------- discover ---------- */
var kmode='contacts',kq='';
function isOnline(a){try{return /online/i.test(String(pres(a)).replace(/<[^>]+>/g,''))&&!/offline|ago/i.test(String(pres(a)).replace(/<[^>]+>/g,''))}catch(e){return false}}
function discoverList(q,mode){var u=cu(),bl=u.blocked||[];q=(q||'').trim().toLowerCase();
 var l=(S.users||[]).filter(function(a){return a.id!==u.id&&a.state==='ok'&&bl.indexOf(a.id)<0&&(!q||a.name.toLowerCase().indexOf(q)>-1||(a.tgUsername||a.username||'').toLowerCase().indexOf(q)>-1)});
 if(mode==='online')l=l.filter(isOnline);
 l.sort(mode==='new'?function(a,b){return (b.joined||0)-(a.joined||0)}:function(a,b){return a.name.localeCompare(b.name)});
 if(mode==='new')l=l.slice(0,30);
 if(!l.length)return '<div class="tgempty"><div class="big">'+I('contacts',38)+'</div><h3>'+(mode==='online'?'Nobody online':'No people found')+'</h3><p>'+(mode==='online'?'Check back in a little while.':'Try another name.')+'</p></div>';
 return '<div class="tgdisc">'+l.map(function(a){return '<div class="tgdc" onclick="A(\'go\',\'prof\',\''+a.id+'\')">'+avr(a,64)+'<b>'+nameHtml(a)+'</b><small>'+E(handle(a)||(a.school||''))+'</small>'+(isOnline(a)?'<i class="tgon"></i>':'')+'</div>'}).join('')+'</div>'}
function kmodesHtml(){return [['contacts','Contacts'],['all','Discover'],['new','New'],['online','Online']].map(function(x){return '<button type="button" class="chip'+(kmode===x[0]?' on':'')+'" onclick="TG.km(\''+x[0]+'\')">'+x[1]+'</button>'}).join('')}

/* ---------- public API ---------- */
window.TG={tab:function(n){var t=TABS.filter(function(x){return x[0]===n})[0];if(!t)return;if(window.R&&R.p===t[1]&&!stack.length){window.scrollTo({top:0,behavior:'smooth'});return}hist=[];dir='tab';closeAll();window.R={p:t[1]};render()},
 back:function(){var h=hist.pop();dir='back';if(!me_()){window.R={p:'login'};render();return}if(h){window.R={p:h.p,a:h.a};render()}else{window.R={p:'tgchats'};render()}},
 edit:editPanel,layouts:layoutsPanel,my:myPanel,saved:savedPanel,privacy:privacyPanel,blocked:blockedPanel,two:twoPanel,data:dataPanel,usage:usagePanel,power:powerPanel,
 fc:function(v){var e=$('#tg-cl');if(e)e.innerHTML=chatList(v)},fk:function(v){kq=v;var e=$('#tg-kl');if(e)e.innerHTML=kmode==='contacts'?contactList(v):discoverList(v,kmode)},km:function(m){kmode=m;var c=$('#tg-km');if(c)c.innerHTML=kmodesHtml();var e=$('#tg-kl');if(e)e.innerHTML=m==='contacts'?contactList(kq):discoverList(kq,m)},sections:sectionsPanel};

/* ---------- shell ---------- */
function activeTab(){var p=(window.R&&R.p)||'';if(p==='tgcalls')return 2-1;if(p==='tgcontacts'||p==='friends'||p==='search'||(p==='prof'&&R.a!==me))return 0;if(p==='tgchats'||p==='msgs'||p==='groups'||p==='channels')return 2;return 3}
function barHtml(){return '<div class="tg-thumb"></div>'+TABS.map(function(t,i){return '<button class="tg-tab" data-i="'+i+'" onclick="TG.tab(\''+t[0]+'\')" aria-label="'+t[2]+'">'+I(t[0],24)+'<span>'+t[2]+'</span></button>'}).join('')}
function ensureBar(){var b=$('#tg-bar');if(!b){b=document.createElement('nav');b.id='tg-bar';b.className='tg-bar';b.innerHTML=barHtml();document.body.appendChild(b)}return b}
function post(){var u=me_(),on=!!u,h=document.documentElement.classList;h.toggle('tg-on',on);h.toggle('tg-guest',!on);h.toggle('tg-auth',!on&&(R.p==='login'||R.p==='reg'));var bar=ensureBar();
 if(!on){bar.classList.add('hide');var gc=$('#ct');if(gc&&R.p!=='login'&&!$('.tg-back',gc)){var gb=document.createElement('div');gb.className='tg-back';gb.innerHTML='<button type="button">'+I('back',20)+'Back</button>';$('button',gb).onclick=function(){window.R={p:'login'};render()};gc.insertBefore(gb,gc.firstChild)}return}
 var p=R.p,open=(p==='msgs'&&R.a);bar.classList.toggle('hide',!!open);var idx=activeTab();
 $('.tg-thumb',bar).style.transform='translateX('+(idx*100)+'%)';bar.querySelectorAll('.tg-tab').forEach(function(t,i){t.classList.toggle('on',i===idx);var o=t.querySelector('.tg-badge,.tg-dot');if(o)o.remove()});
 try{var c=unread(),tabs=bar.querySelectorAll('.tg-tab');if(c.m){var bd=document.createElement('span');bd.className='tg-badge';bd.textContent=c.m>99?'99+':c.m;tabs[2].appendChild(bd)}if(c.n||c.r){var dt=document.createElement('span');dt.className='tg-dot';tabs[3].appendChild(dt)}}catch(e){}
 var ct=$('#ct');if(!/^tg/.test(p)&&ct&&!$('.tg-back',ct)){var bk=document.createElement('div');bk.className='tg-back';bk.innerHTML='<button type="button">'+I('back',20)+'Back</button>';$('button',bk).onclick=TG.back;ct.insertBefore(bk,ct.firstChild)}
 if(p==='prof'){var t=U(R.a);if(t&&t.profColor&&t.profColor.length){var cv=$('.cv');if(cv)cv.style.setProperty('background',swBg(t.profColor),'important')}}
 var chat=(p==='msgs'&&R.a);if(ct)ct.classList.toggle('tg-chat',!!chat);if(chat&&ct){var bkb=$('.tg-back',ct);if(bkb)bkb.remove();var ha=$('.ph a',ct);if(ha)ha.innerHTML=I('back',22);var mb=$('#mb',ct);if(mb)setTimeout(function(){mb.scrollTop=mb.scrollHeight},30)}
 profileExtras();layoutOnProfile();var ab=$('#abx-personalization');if(ab)ab.remove();
 if(ct){ct.classList.remove('tg-a-tab','tg-a-push','tg-a-back');void ct.offsetWidth;ct.classList.add(dir==='push'?'tg-a-push':dir==='back'?'tg-a-back':'tg-a-tab')}
 dir='tab';applyMedia(ct)}

function install(){css();applyPower();
 var nm0=window.nm;if(typeof nm0==='function')window.nm=function(u){var h=nm0.apply(this,arguments);if(u&&u.nameColor&&u.nameColor.length&&h.indexOf('<a ')===0)h=h.replace('<a ','<a style="'+nameCss(u.nameColor)+'" ');return h};
 var A0=window.A;window.A=function(a,x,y){if(a==='go'){var m=x;if(x==='home'||x==='chats'||(x==='msgs'&&!y))m='tgchats';else if(x==='set')m='tgset';else if(x==='calls')m='tgcalls';x=m;if(window.R&&R.p&&R.p!==x){hist.push({p:R.p,a:R.a});if(hist.length>20)hist.shift()}dir='push';closeAll()}return A0.call(this,a,x,y)};
 var r0=window.render;window.render=function(){var u=me_();if(u&&window.R){var p=R.p;if(p==='home'||p==='chats'||(p==='msgs'&&!R.a))window.R={p:'tgchats'};else if(p==='set')window.R={p:'tgset'};else if(p==='calls')window.R={p:'tgcalls'}}
  var out=r0.apply(this,arguments);try{post()}catch(e){console.error('tg post',e)}return out};
 try{if(me_()){var p=R.p;if(p==='home'||p==='chats'||p==='msgs'&&!R.a)window.R={p:'tgchats'}}render()}catch(e){console.error(e)}
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&stack.length)pop()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(install,0)});else setTimeout(install,0);
})();

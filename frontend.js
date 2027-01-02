// 내 단축어: 입력창 위에 뜨는 목록, 추가/수정 화면
const SAVEIC = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18L18 6"/><circle cx="7.500" cy="7.500" r="2.300"/><circle cx="16.500" cy="16.500" r="2.300"/></svg>';
const PICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="3.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.500 17l4.800-4.300 3.200 2.800 2.700-2.400 4.800 4.200"/></svg>';
const CSS = `
.msl{position:fixed;inset:0;z-index:10002;display:grid;place-items:center;padding:24px;background:rgba(0,0,0,.38);font-size:14px;line-height:1.55}
.msl[hidden]{display:none}
.msl-b{width:min(330px,100%);padding:16px 18px 18px;border-radius:22px;background:var(--lumiverse-bg-elevated,#fff);color:var(--lumiverse-text,#1c1c1e);box-shadow:0 18px 50px rgba(0,0,0,.28)}
.msl-t{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}.msl-t b{font-size:15px;font-weight:600}
.msl button{font:inherit;color:inherit;border:0;cursor:pointer}
.msl-x{width:36px;height:36px;margin:-4px -8px -4px 0;background:none;font-size:13px!important;opacity:.6}
.msl p{margin:8px 0 0}.msl p.n{margin-top:10px;font-size:16px;font-weight:600}.msl p.s{font-size:12.5px;color:var(--lumiverse-text-muted,#8a8a8e)}.msl p.bad{color:var(--lumiverse-danger,#d33)}
.msl-p{height:6px;margin-top:14px;border-radius:3px;background:var(--lumiverse-fill,rgba(128,128,128,.18));overflow:hidden}.msl-p i{display:block;height:100%;border-radius:3px;background:var(--lumiverse-primary,#d92f62);transition:width .3s}
.msl-g{width:100%;min-height:44px;margin-top:16px;border-radius:13px;background:var(--lumiverse-primary,#d92f62)!important;color:#fff!important;font-weight:600!important}
.msl-w{max-height:min(86dvh,620px);overflow-y:auto}.msl-r{margin:12px 0 2px;border-top:1px solid var(--lumiverse-border,#8883)}.msl-r>div{display:flex;gap:10px;padding:7px 2px;border-bottom:1px solid var(--lumiverse-border,#8883);font-size:12.5px}.msl-r span:nth-child(2){flex:1;text-align:right;opacity:.7}.msl-r b{width:44px;text-align:right}
.msl-s{display:flex;align-items:center;gap:12px;margin-top:14px;cursor:pointer}.msl-s span{flex:1}.msl-s b{display:block;font-size:13px}.msl-s small{display:block;font-size:11.5px;line-height:1.45;opacity:.7}.msl-s input{width:18px;height:18px;accent-color:var(--lumiverse-primary,#d92f62)}
.msl-u{width:100%;min-height:40px;margin-top:12px;border-radius:13px;background:var(--lumiverse-fill,rgba(128,128,128,.14))!important;font-size:13px!important}
.msc-panel{position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:30;display:flex;flex-direction:column;overflow:hidden;
 max-height:var(--msc-h,min(430px,calc(52dvh / var(--lumiverse-ui-scale,1))));border:1px solid var(--lumiverse-border,#8883);border-radius:16px;
 background:var(--lumiverse-bg-elevated,#1c1c1e);color:var(--lumiverse-text,#eee);box-shadow:0 10px 30px rgba(0,0,0,.22);font-size:var(--msc-fs,calc(14px*var(--lumiverse-font-scale,1)));line-height:1.45;text-align:left}
.msc-panel[hidden]{display:none}
.msc-panel *{box-sizing:border-box}
.msc-list{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:6px;flex:1 1 auto;min-height:0}
.msc-row{display:flex;align-items:center;border-radius:11px}
.msc-row[data-on]{background:var(--lumiverse-fill,rgba(128,128,128,.14))}
.msc-pick{flex:1;min-width:0;display:flex;align-items:center;gap:9px;min-height:36px;padding:0 10px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.msc-name{flex:0 1 auto;min-width:0;max-width:70%;font-weight:600;font-size:1em;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden}
.msc-name svg{opacity:.55;flex:none}
.msc-desc{flex:1 1 0;min-width:0;color:var(--lumiverse-text-muted,#999);font-size:.9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.msc-more{flex:none;width:44px;height:36px;border:0;border-radius:10px;background:none;color:var(--lumiverse-text-muted,#999);font:700 17px/1 sans-serif;cursor:pointer}
.msc-menu{display:flex;flex-wrap:wrap;gap:6px;padding:2px 10px 10px}
.msc-panel:has(>.msc-mid){max-height:min(var(--msc-h,340px),340px);font-size:12.5px;line-height:1.35}
.msc-mid{position:relative;display:flex;flex-direction:column;flex:1 1 auto;min-height:0}.msc-mid>.msc-list{padding:4px 12px 4px 4px;scrollbar-width:none}.msc-mid>.msc-list::-webkit-scrollbar{display:none}
.msc-bar{position:absolute;z-index:1;right:0;top:0;bottom:0;width:20px;touch-action:none;cursor:pointer}.msc-bar[hidden]{display:none}.msc-bar i{position:absolute;right:4px;top:0;width:5px;border-radius:3px;background:var(--lumiverse-text-muted,#999);opacity:.55}.msc-bar[data-drag] i{width:7px;opacity:.85}
.msc-find{flex:none;display:flex;align-items:center;gap:7px;height:34px;margin:7px 8px 2px;padding:0 4px 0 10px;border-radius:10px;background:var(--lumiverse-fill,rgba(128,128,128,.14))}.msc-find>svg{flex:none;width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;opacity:.55}.msc-find .msc-fit{flex:1;width:auto;min-width:0;height:34px}
.msc-find input{margin:0;padding:0;border:0;border-radius:0;outline:0!important;background:none!important;box-shadow:none!important;color:inherit;font-family:inherit;-webkit-appearance:none;appearance:none}.msc-find input::placeholder{color:var(--lumiverse-text-muted,#999);opacity:.9}.msc-find small{flex:none;padding-right:6px;font-size:11px;color:var(--lumiverse-text-muted,#999)}.msc-find button{flex:none;display:grid;place-items:center;width:30px;height:30px;padding:0;border:0;background:none;color:var(--lumiverse-text-muted,#999);cursor:pointer}.msc-find button[hidden]{display:none}.msc-find button svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
.msc-list .msc-row{border-radius:8px}
.msc-list .msc-pick{min-height:28px;gap:7px;padding:0 8px}
.msc-list .msc-name{gap:4px}.msc-list .msc-name svg{width:10px;height:10px}
.msc-list .msc-more{width:38px;height:28px;font-size:14px}
.msc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 10px;border-top:1px solid var(--lumiverse-border,#8883);flex:none}
.msc-mid~.msc-foot{gap:5px;padding:5px 7px}.msc-mid~.msc-foot .msc-btn,.msc-list .msc-menu .msc-btn{min-height:28px;padding:3px 10px;border-radius:8px}
.msc-sp{flex:1}
.msc-btn{min-height:36px;padding:6px 13px;border:0;border-radius:10px;background:var(--lumiverse-fill,rgba(128,128,128,.16));color:inherit;font:inherit;cursor:pointer}
.msc-btn.main{background:var(--lumiverse-text,#eee);color:var(--lumiverse-bg-elevated,#111);font-weight:600}
.msc-btn.bad{color:var(--lumiverse-danger,#e5484d)}
.msc-btn:disabled{opacity:.5}
/* 단축어를 쓰고 고치는 화면. 휴대폰에서는 시계 자리부터 화면 전체를 쓴다 */
.msc-page{position:fixed;inset:0;z-index:10001;display:flex;flex-direction:column;background:linear-gradient(var(--lumiverse-bg-deep,#e8e8e3),var(--lumiverse-bg-deep,#e8e8e3)),var(--sl-solid,Canvas);color:var(--lumiverse-text,#222);font:14px/1.5 var(--lumiverse-font-family,system-ui,sans-serif);text-align:left;word-break:keep-all;overflow-wrap:anywhere;--msc-k:.875;padding-top:var(--app-interactive-safe-top,env(safe-area-inset-top,0px))}
.msc-page[hidden]{display:none}
.msc-page *{box-sizing:border-box}
.msc-page button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}
.msc-ph{flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:46px;padding:0 14px 2px}
.msc-ph b{font-size:15.5px;font-weight:600}
.msc-page .msc-pc{justify-self:start;height:40px;padding:0 10px 0 4px;font-size:15px;color:var(--lumiverse-text-muted,#666)}
.msc-page .msc-ps{justify-self:end;height:32px;padding:0 14px;border-radius:11px;background:var(--lumiverse-text,#222);color:var(--lumiverse-bg-elevated,#fff);font-size:13.5px;font-weight:600}
.msc-page .msc-ps:disabled{opacity:.5}
.msc-form{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:6px 14px max(14px,env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain}
.msc-page[data-cut] .msc-form{padding-bottom:10px}
@media (max-width:600px){.msc-page[data-cut]{box-shadow:0 90px 0 0 var(--lumiverse-bg-deep,#e8e8e3)}}
.msc-gr{flex:none;border-radius:14px;background:linear-gradient(var(--lumiverse-bg-elevated,#fff),var(--lumiverse-bg-elevated,#fff))}
.msc-gr label{display:flex;align-items:center;height:44px;padding-left:14px}
.msc-gr label+label{position:relative}.msc-gr label+label::before{content:"";position:absolute;left:14px;right:0;top:0;height:1px;background:var(--lumiverse-border,#8883)}
.msc-gr label>small{flex:none;width:48px;font-size:13px;color:var(--lumiverse-text-muted,#777)}
.msc-gr label>i{flex:none;font-style:normal;font-weight:600}
.msc-gr .msc-fit{flex:1;width:auto;min-width:0;height:44px}
.msc-gr input[data-k=name]{font-weight:600}
.msc-tx{flex:1 0 170px;min-height:0;display:flex;flex-direction:column;border-radius:14px;background:linear-gradient(var(--lumiverse-bg-elevated,#fff),var(--lumiverse-bg-elevated,#fff));overflow:hidden}
.msc-tx>small{flex:none;padding:11px 14px 0;font-size:13px;color:var(--lumiverse-text-muted,#777)}
.msc-tx .msc-fit.big{flex:1;height:auto;min-height:0}
.msc-page input,.msc-page textarea{margin:0;padding:0 14px 0 0;border:0;border-radius:0;outline:0;background:none;box-shadow:none;color:inherit;font-family:inherit;-webkit-appearance:none;appearance:none}
.msc-page textarea{padding:7px 16px 16px;line-height:1.58;resize:none;overflow-y:auto;overscroll-behavior:contain}
.msc-page :is(input,textarea)::placeholder{color:var(--lumiverse-text-muted,#777);opacity:.8}
.msc-page .msc-btn{align-self:flex-start;background:var(--lumiverse-fill,rgba(128,128,128,.16))}
.msc-page .msc-btn.main{background:var(--lumiverse-text,#222)}
.msc-page>div{display:flex;flex-direction:column;flex:1;min-height:0;width:100%}
@media (min-width:601px){.msc-page{inset:0;align-items:center;justify-content:center;padding:24px;background:rgba(12,12,14,.42)}.msc-page>div{flex:0 1 auto;width:min(560px,100%);height:min(640px,100%);padding-top:8px;border-radius:24px;overflow:hidden;background:linear-gradient(var(--lumiverse-bg-deep,#e8e8e3),var(--lumiverse-bg-deep,#e8e8e3)),var(--sl-solid,Canvas);box-shadow:0 18px 60px rgba(0,0,0,.3)}}
.msc-note{margin:0;font-size:.92em;color:var(--lumiverse-text-muted,#999)}
.msc-err{margin:0;font-size:.92em;color:var(--lumiverse-danger,#e5484d)}
.msc-warn{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--lumiverse-border,#8883);font-size:.92em;flex:none}
.msc-empty{padding:20px 14px;text-align:center;color:var(--lumiverse-text-muted,#999)}
.msc-slash{width:36px;height:40px;border:0;border-radius:12px;background:transparent;color:var(--lumiverse-text-dim,var(--lumiverse-text-muted,#999));font:600 18px/1 sans-serif;cursor:pointer;padding:0}
.msc-ink{position:absolute;z-index:2;margin:0;border-style:solid;border-color:transparent;background:none;overflow-x:hidden;overflow-y:auto;pointer-events:none;user-select:none;-webkit-user-select:none;font-synthesis:none;-webkit-text-size-adjust:100%;text-size-adjust:100%}
.msc-ink::-webkit-scrollbar{width:3px}
.msc-ink::-webkit-scrollbar-thumb,.msc-ink::-webkit-scrollbar-track{background:transparent}
.msc-ink span{color:#2757b1;-webkit-text-fill-color:#2757b1;-webkit-text-stroke:.7px #2757b1}
html[data-theme-mode="dark"] .msc-ink span{color:#8fb4ff;-webkit-text-fill-color:#8fb4ff;-webkit-text-stroke-color:#8fb4ff}
textarea[data-msc-ink]{color:transparent!important;-webkit-text-fill-color:transparent!important;caret-color:var(--msc-caret)!important}
.msc-slash[data-on],.msc-slash:hover{color:var(--lumiverse-text,#eee);background:var(--lumiverse-fill,rgba(128,128,128,.14))}
:root{--ph-sms:block;--ph-rep:none}
.sms{--b:#fff;--h:#fff5f7;--t:#241a1e;--m:#7a666d;--l:#f0dfe4;--o:#f1f0f3;--p:#d92f62;--pt:#fff;--f:#f7f3f5;position:fixed;inset:0;z-index:10001;display:grid;place-items:center;padding:20px;background:rgba(20,8,14,.42);font:15.5px/1.5 var(--lumiverse-font-family,system-ui,sans-serif);color:var(--t);word-break:keep-all;overflow-wrap:anywhere;text-align:left}
html[data-theme-mode="dark"] .sms{--b:#161214;--h:#21181c;--t:#f7eff2;--m:#b7a2aa;--l:#382a30;--o:#2c2629;--p:#d92f62;--f:#251d21}
.sms[hidden]{display:none}
.sms *{box-sizing:border-box}
.sms button,.sms textarea,.sms input{font:inherit;color:inherit}
.sms-win{display:flex;flex-direction:column;width:min(430px,100%);height:min(760px,100%);overflow:hidden;border-radius:26px;background:var(--b);box-shadow:0 18px 60px rgba(0,0,0,.35)}
.sms-top{flex:none;display:flex;align-items:center;gap:8px;min-height:62px;padding:8px 10px 8px 14px;background:var(--h);border-bottom:1px solid var(--l)}
.sms-top h2{flex:1;min-width:0;margin:0;font-size:19px;line-height:1.35;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sms-ib{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer}
.sms-ib:hover{background:var(--f)}
.sms-ib svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sms-av{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#8a5d74 center 22%/cover;color:#fff;font-size:20px;font-weight:700}
.sms-av.s{width:38px;height:38px;font-size:15px}
.sms-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 0}
.sms-row{display:flex;align-items:center;gap:13px;width:100%;padding:10px 16px;border:0;background:transparent;text-align:left;cursor:pointer}
.sms-row:hover{background:var(--f)}
.sms-row div{flex:1;min-width:0}
.sms-row b,.sms-row small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sms-row b{font-size:16.5px;font-weight:600}
.sms-row small{font-size:14px;color:var(--m)}
.sms-add{display:flex;gap:8px;padding:12px 16px}
.sms-add input{flex:1;min-width:0;min-height:44px;padding:8px 14px;border:1px solid var(--l);border-radius:12px;background:var(--b);font-size:16px}
.sms-btn{min-height:44px;padding:8px 16px;border:0;border-radius:12px;background:var(--f);font-weight:600;cursor:pointer}
.sms-btn.main{background:var(--p);color:var(--pt)}
.sms .sms-btn.bad{color:#d3283c}
html[data-theme-mode="dark"] .sms .sms-btn.bad{color:#ff8a98}
.sms-know{flex:none;display:flex;align-items:center;gap:10px;min-height:46px;padding:6px 16px;border-bottom:1px solid var(--l);font-size:14px;color:var(--m);cursor:pointer}
.sms-know span{flex:1}
.sms-know input{appearance:none;flex:none;position:relative;width:46px;height:28px;margin:0;border-radius:99px;background:#b9acb1;cursor:pointer}
.sms-know input::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff}
.sms-know input:checked{background:var(--p)}
.sms-know input:checked::after{left:21px}
.sms-log{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px 14px 10px;display:flex;flex-direction:column;gap:4px}
.sms-log>:first-child{margin-top:auto}
.sms-b{max-width:80%;padding:9px 14px;border:0;border-radius:20px;background:var(--o);text-align:left;white-space:pre-wrap;cursor:pointer;align-self:flex-start}
.sms-b em{display:block;margin-top:1px;font-style:normal;font-size:14px;color:var(--m)}
.sms-b.me{align-self:flex-end;background:var(--p);color:var(--pt)}
.sms .sms-b.me{color:var(--pt)}
.sms-b.me:has(+.sms-b:not(.me)),.sms-b:not(.me):has(+.sms-b.me){margin-bottom:10px}
.sms-note{align-self:center;margin:6px 0;font-size:13px;color:var(--m);text-align:center}
.sms-seen{align-self:flex-end;margin:1px 6px 6px;font-size:12.5px;color:var(--m)}
.sms-acts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}
.sms-acts.r{justify-content:flex-end}
.sms-acts button{min-height:38px;padding:4px 13px;border:1px solid var(--l);border-radius:99px;background:transparent;font-size:13.5px;color:var(--m);cursor:pointer}
.sms-dots{display:flex;gap:5px;align-self:flex-start;padding:15px 16px;border-radius:20px;background:var(--o)}
.sms-dots i{width:8px;height:8px;border-radius:50%;background:var(--m);animation:smsd 1.1s infinite}
.sms-dots i:nth-child(2){animation-delay:.18s}.sms-dots i:nth-child(3){animation-delay:.36s}
@keyframes smsd{0%,60%,100%{opacity:.35}30%{opacity:1}}
/* PC에서는 창 제목 줄 아래에서 시작한다 */
@media (min-width:601px){.sms{padding-top:calc(20px + var(--app-interactive-safe-top,0px))}}
@media (prefers-reduced-motion:reduce){.sms-dots i{animation:none}}
.sms-err{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px 16px;background:#fde8eb;color:#8c1428;font-size:14px}
.sms-tip{display:flex;align-items:center;gap:10px;padding:10px 16px;font-size:13px;line-height:1.45;color:var(--m)}.sms-tip span{flex:1}
.sms-err span{flex:1;min-width:180px}
.sms-in{flex:none;display:flex;align-items:flex-end;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--l)}
.sms-in textarea{flex:1;min-width:0;height:44px;max-height:130px;padding:10px 16px;border:1px solid var(--l);border-radius:22px;background:var(--f);font-size:16px;line-height:22px;resize:none;outline:none}
.sms-in textarea:focus{border-color:var(--p)}
.sms-in .go{background:var(--p);color:#fff}
.sms-in .go:hover{background:var(--p)}
.sms-in .go:disabled{opacity:.45;cursor:default}
.sms button:focus-visible,.sms input:focus-visible{outline:2px solid var(--p);outline-offset:2px}
@media (max-width:600px){.sms{padding:0;place-items:start stretch}.sms-win{width:100%;height:100%;border-radius:0}.sms-top{padding-top:calc(8px + var(--app-interactive-safe-top,env(safe-area-inset-top,0px)))}}
.sms.tx{--b:#fff;--h:rgba(249,249,251,.98);--t:#0b0b0d;--m:#6c6c73;--l:#d9d9de;--o:#e7e7ec;--p:#0a70eb;--pt:#fff;--f:#f1f1f4;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Pretendard",system-ui,sans-serif;font-size:14.5px;line-height:1.34}
html[data-theme-mode="dark"] .sms.tx{--b:#000;--h:rgba(22,22,24,.98);--t:#f7f7f9;--m:#98989f;--l:#2b2b2f;--o:#28282c;--p:#0a70eb;--f:#1c1c1f}
.tx .sms-win{position:relative}
.tx-top{flex:none;position:relative;display:grid;grid-template-columns:52px minmax(0,1fr) 52px;align-items:start;padding:8px 6px 9px;background:var(--h);border-bottom:1px solid var(--l)}
.tx-top .sms-ib{color:var(--p)}
.tx-top .sms-ib:last-child{justify-self:end}
.tx-top .sms-ib svg{width:25px;height:25px}
.tx-who{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;min-height:44px;padding:0 4px;border:0;background:transparent;cursor:pointer}
.tx-who span:last-child{display:flex;align-items:center;gap:1px;max-width:100%;font-size:14px;line-height:1.3}
.tx-who svg{width:12px;height:12px;fill:none;stroke:var(--m);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.tx .sms-log{gap:2px;padding:12px 16px 8px}
.tx .sms-b{position:relative;max-width:76%;padding:7px 13px 8px;border-radius:19px;font-size:15px;line-height:1.32;z-index:0}
.tx .sms-b.me{background:var(--p);color:#fff}
.tx .sms-b.end{margin-bottom:9px}
.tx .sms-b.end::before,.tx .sms-b.end::after{content:"";position:absolute;bottom:0;height:17px;z-index:-1}
.tx .sms-b.end::before{left:-6px;width:19px;background:var(--o);border-bottom-right-radius:15px}
.tx .sms-b.end::after{left:-9px;width:9px;background:var(--b);border-bottom-right-radius:9px}
.tx .sms-b.me.end::before{left:auto;right:-6px;background:var(--p);border-radius:0 0 0 15px}
.tx .sms-b.me.end::after{left:auto;right:-9px;border-radius:0 0 0 9px}
.tx .sms-b em{display:none}
.tx-ko{align-self:flex-start;max-width:80%;margin:1px 0 6px 13px;font-size:12.5px;line-height:1.45;color:var(--m)}
.tx-ko.r{align-self:flex-end;margin:1px 13px 6px 0;text-align:right}
.tx .sms-seen{margin:-4px 4px 8px;font-size:12px;font-weight:600}
.tx .sms-note{margin:4px 0 12px;font-size:12.5px}
.tx .sms-note b{font-weight:600}
.tx .sms-dots{padding:14px 14px;border-radius:19px;margin-bottom:8px}
.tx .sms-acts{margin:0 0 8px}
.tx .sms-acts button{min-height:36px;padding:2px 12px;border:0;color:var(--p);font-size:14px}
.tx .sms-acts .bad{color:#d3283c}
html[data-theme-mode="dark"] .tx .sms-acts button{color:#4b9bff}
html[data-theme-mode="dark"] .tx .sms-acts .bad{color:#ff7a88}
.tx .sms-in{position:relative;padding:8px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:0}
.tx .sms-in{align-items:flex-end}
.tx .sms-in textarea{height:40px;padding:9px 46px 9px 15px;border-radius:21px;background:transparent;font-size:max(16px,calc(17px*var(--msc-k,1)))!important;line-height:22px}
.sms.tx[data-kb] .sms-in,.sms.tx[data-kb] .sms-add{padding-bottom:10px}
.sms.tx[data-kb] .sms-in .go{bottom:10px}
.tx .sms-in textarea::placeholder{color:var(--m)}
.tx .sms-in textarea:focus{border-color:var(--l);box-shadow:none}
.tx .sms-in .go{position:absolute;right:14px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:40px;height:40px;background:transparent}
.tx .sms-in .go::before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--p)}
.tx .sms-in .go svg{position:relative;width:18px;height:18px;stroke-width:2.7}
.tx .sms-in .go:disabled{display:none}
/* 시각, 반응, 사진, 쓰다 만 문자 */
.tx-day{align-self:center;padding:4px 0 10px;font-size:11.5px;color:var(--m)}.tx-day b{font-weight:650}
.tx .sms-log>.tx-day:first-child{margin-top:auto}
.tx .sms-b,.tx-pic{-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.tx .fl{margin-top:17px}
.tx-tap{position:absolute;top:-17px;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--o);box-shadow:0 0 0 2px var(--b);color:var(--m);font-size:14px;line-height:1;z-index:2}
.tx-tap.r{right:-15px;background:var(--p);color:#fff}.tx-tap.l{left:-15px}
.tx-tap b,.tx-rx b{font:800 8.5px/1 system-ui,sans-serif;text-align:center}.tx-tap b.w,.tx-rx b.w{font-size:15px}
.tx-tap svg,.tx-rx svg{width:16px;height:16px;fill:#ff8fb0;stroke:none}
.tx-pic{position:relative;align-self:flex-start;max-width:62%;padding:0;border:0;border-radius:19px;background:var(--o);cursor:pointer;margin-bottom:3px}
.tx-pic.me{align-self:flex-end}.tx-pic.end{margin-bottom:9px}
.tx-pic img{display:block;width:176px;max-width:100%;max-height:235px;border-radius:19px;object-fit:cover;object-position:50% 20%}
.tx-pic .no{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;width:176px;max-width:100%;min-height:132px;padding:16px;text-align:center;font-size:13px;line-height:1.4;color:var(--m)}
.tx-pic .no svg,.tx-cam svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tx-cap{align-self:flex-end;margin:-4px 6px 8px;font-size:12px;color:var(--m)}
.tx .tx-gh{display:flex;align-items:center;gap:8px;align-self:flex-start;margin:4px 0 8px;padding:0;border:0;background:none;cursor:pointer;color:var(--p);font-size:12.5px;font-weight:600}
.tx-gh .sms-dots{margin:0!important}.tx-gh.old .sms-dots{padding:8px 10px!important;border-radius:14px}.tx-gh.old .sms-dots i{width:5px;height:5px;animation:none}
.tx .tx-cam{flex:none;display:grid;place-items:center;width:38px;height:38px;margin-bottom:1px;padding:0;border:0;border-radius:50%;background:var(--o);color:var(--m);cursor:pointer}.tx-cam svg{width:20px;height:20px}
.tx-dim{position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.38)}
.tx-pop{position:absolute;z-index:6;left:14px;right:14px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;pointer-events:none}.tx-pop>*{pointer-events:auto}.tx-pop.me{align-items:flex-end}
.tx-rx{display:flex;gap:2px;padding:5px 6px;border-radius:26px;background:var(--b);box-shadow:0 6px 24px rgba(0,0,0,.2)}
.tx .tx-rx button{display:grid;place-items:center;width:42px;height:42px;padding:0;border:0;border-radius:50%;background:none;color:var(--m);font-size:20px;line-height:1;cursor:pointer}.tx-rx svg{width:22px;height:22px}.tx-rx b{font-size:11px}.tx-rx b.w{font-size:20px}.tx .tx-rx [aria-pressed=true]{background:var(--p);color:#fff}
html[data-theme-mode="dark"] .tx-rx,html[data-theme-mode="dark"] .tx-mn{background:#2c2c30}html[data-theme-mode="dark"] .tx-sheet{background:#17171a}html[data-theme-mode="dark"] .tx-mn .bad{color:#ff7a88}
.tx-pop .sms-b{zoom:var(--msc-p,1.15)}
.tx-pop .sms-b,.tx-pop .tx-pic{margin:0!important;max-height:240px;overflow:hidden;align-self:inherit}
.tx-mn{width:212px;border-radius:15px;overflow:hidden;background:var(--b);box-shadow:0 6px 24px rgba(0,0,0,.2)}
.tx .tx-mn button{display:block;width:100%;min-height:43px;padding:9px 16px;border:0;border-top:1px solid var(--l);background:none;text-align:left;font-size:14px;cursor:pointer}.tx .tx-mn button:first-child{border-top:0}.tx .tx-mn .bad{color:#d3283c}
.tx-sheet{position:absolute;z-index:6;left:0;right:0;bottom:0;max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:10px 18px calc(22px + env(safe-area-inset-bottom,0px));border-radius:26px 26px 0 0;background:var(--b)}
.tx-sheet u{display:block;width:38px;height:5px;margin:0 auto 12px;border-radius:3px;background:var(--l)}
.tx-sheet h3{margin:0;font-size:18px;font-weight:700}.tx-sheet>p{margin:2px 0 12px;font-size:14px;color:var(--m)}
.tx-dr{margin-bottom:8px;padding:12px 15px;border-radius:18px;background:var(--f)}
.tx-dr small{display:flex;justify-content:space-between;gap:10px;margin-bottom:4px;font-size:13px;color:var(--m)}.tx-dr p{margin:0;font-size:16.5px;line-height:1.42}.tx-dr span{display:block;margin-top:3px;font-size:14px;line-height:1.45;color:var(--m)}.tx-dr s{opacity:.62;text-decoration-color:#e0405c}
.tx-two{display:flex;gap:9px;margin-top:14px}.tx .tx-two button{flex:1;min-height:44px;padding:6px 10px;border:0;border-radius:22px;background:var(--o);font-size:15px;font-weight:600;cursor:pointer}.tx .tx-two .main{background:var(--p);color:#fff}.tx .tx-two button:disabled{opacity:.5}
.tx-sheet .sms-dots{width:max-content;margin:14px auto 22px}
.tx-sheet .shot{display:block;max-width:100%;max-height:min(38vh,300px);margin:4px auto 12px;border-radius:16px}
.tx .tx-sheet input{display:block;width:100%;height:44px;padding:0 16px;border:1px solid var(--l);border-radius:22px;outline:0;background:var(--b);font-size:14px!important}
.tx-full{position:absolute;z-index:7;inset:0;display:grid;place-items:center;padding:0;border:0;background:rgba(0,0,0,.92);cursor:pointer}.tx-full img{max-width:100%;max-height:100%;object-fit:contain}
.tx .sms-row{position:relative;padding-left:22px}.tx .sms-row .nw{position:absolute;left:8px;top:50%;width:9px;height:9px;margin-top:-5px;border-radius:50%;background:var(--p)}
.tx .sms-row b{display:flex;align-items:baseline;justify-content:space-between;gap:10px}.tx .sms-row time{flex:none;font-size:12px;font-weight:400;color:var(--m)}
.tx .sms-row .sms-dots{display:inline-flex;margin:3px 0 0;padding:7px 10px;border-radius:13px}.tx .sms-row .sms-dots i{width:6px;height:6px}
.tx-h{flex:none;display:flex;align-items:center;justify-content:flex-end;padding:8px 6px 0}
.tx-h .sms-ib{color:var(--p)}
.tx h2.big{flex:none;margin:0;padding:0 18px 8px;font-size:26px;line-height:1.2;font-weight:700;letter-spacing:-.01em}
.tx .sms-row{position:relative;gap:12px;padding:9px 18px 10px}
.tx .sms-row::after{content:"";position:absolute;left:82px;right:0;bottom:0;height:1px;background:var(--l)}
.tx .sms-row b{font-size:15px}
.tx .sms-row small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;font-size:13px;line-height:1.35}
.tx .sms-row>svg{flex:none;width:15px;height:15px;fill:none;stroke:var(--m);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:.7}
.tx .sms-av{background-color:#8f94a3}
.tx .sms-av.s{width:50px;height:50px;font-size:20px}
.tx .sms-add{padding-bottom:calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--l)}
.tx .sms-add input{border-radius:21px;background:transparent}
.tx .sms-btn{border-radius:21px;color:var(--p)}
.tx .sms-btn.main{color:#fff}
.tx-info{flex:1;min-height:0;overflow-y:auto;padding:6px 16px 20px;background:var(--f)}
.tx-card{margin:14px 0;border-radius:14px;background:var(--b);overflow:hidden}
html[data-theme-mode="dark"] .tx-info{background:#000}
html[data-theme-mode="dark"] .tx-card{background:#1c1c1f}
.tx-card>*{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:9px 16px;border:0;border-bottom:1px solid var(--l);background:transparent;text-align:left;font-size:15px;cursor:pointer}
.tx-card>:last-child{border-bottom:0}
.tx-card span{flex:1}
.tx .sms-add input{font-size:14px!important}
.tx-card>button,.tx-card b{font-size:15px}
.tx-card small{display:block;margin-top:1px;font-size:12px;color:var(--m)}
.tx-card .bad{color:#d3283c}
.tx-card select{flex:none;width:46%;height:38px;padding:0 12px;border:1px solid var(--l);border-radius:19px;background:var(--o);color:var(--t);font:inherit;font-size:13.5px;font-weight:600}
html[data-theme-mode="dark"] .tx-card .bad{color:#ff7a88}
.tx-card input{appearance:none;flex:none;position:relative;width:50px;height:30px;margin:0;border-radius:99px;background:#b4b4bb;cursor:pointer}
.tx-card input::after{content:"";position:absolute;left:2px;top:2px;width:26px;height:26px;border-radius:50%;background:#fff}
.tx-card input:checked{background:#1d9a45}
.tx-card input:checked::after{left:22px}
@media (max-width:600px){.sms.tx .tx-top,.sms.tx .tx-h{padding-top:calc(8px + var(--app-interactive-safe-top,env(safe-area-inset-top,0px)))}}
html .sms.note{--b:#f4f4f7;--c:#fff;--t:#16161a;--m:#62626c;--l:#dfdfe6;--o:#ececf1;--f:#e6e6eb;--on:#fff;--p:var(--lumiverse-primary,#1f74ea);--pt:var(--lumiverse-primary-contrast,#fff);--lk:color-mix(in srgb,var(--lumiverse-primary,#1f74ea) 74%,#000)}
html[data-theme-mode="dark"] .sms.note{--b:#111114;--c:#1d1d22;--t:#f5f5f8;--m:#a6a6b0;--l:#34343c;--o:#2b2b32;--f:#1d1d22;--on:#3a3a42;--p:var(--lumiverse-primary,#3b8cff);--pt:var(--lumiverse-primary-contrast,#fff);--lk:var(--lumiverse-primary-text,#8dbcff)}
/* 유저노트 글씨는 채팅 글씨보다 한 단계 크게, 다만 너무 커지지 않게 */
.sms.note{--nk:min(var(--msc-p,1.03),max(1.03,var(--msc-k,1)));font-size:calc(16px*var(--nk));background:rgba(8,8,12,.46);outline:none}
.sms.note .sms-win{border-radius:32px}
@media (max-width:600px){.sms.note .sms-win{border-radius:0}}
.sms.note .sms-top{gap:10px;min-height:0;padding:14px 18px 4px;background:none;border:0}
@media (max-width:600px){html .sms.note .sms-top{padding-top:calc(10px + var(--app-interactive-safe-top,env(safe-area-inset-top,0px)))}}
.sms.note .sms-top h2{font-size:26px;letter-spacing:-.02em}
.sms.note .sms-ib{background:var(--c)}
.sms.note .sms-ib svg{width:20px;height:20px}
.sms.note textarea,.sms.note input{width:100%;padding:0;border:0;border-radius:0;background:none;line-height:1.7;outline:none}
.sms.note textarea{resize:none;overflow:hidden}
.sms.note textarea::placeholder,.sms.note input::placeholder{color:var(--m);opacity:1}
.nt-tabs{flex:none;display:flex;margin:12px 18px 4px;padding:4px;border-radius:99px;background:var(--f)}
.nt-tabs button{flex:1;min-width:0;min-height:40px;padding:4px 6px;border:0;border-radius:99px;background:none;color:var(--m);font-size:.88em;font-weight:600;white-space:nowrap;cursor:pointer}
.nt-tabs button[aria-selected=true]{background:var(--on);color:var(--t)}
.nt-body{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:12px 18px 20px;overflow-y:auto;overscroll-behavior:contain;-webkit-mask-image:linear-gradient(transparent,#000 12px,#000 calc(100% - 12px),transparent);mask-image:linear-gradient(transparent,#000 12px,#000 calc(100% - 12px),transparent)}
.nt-body>*{flex:none}
.nt-body p{margin:0;font-size:.86em;color:var(--m)}
.nt-body>p{padding:0 4px}
.nt-body h3{margin:14px 4px 0;font-size:1em;font-weight:650}
.nt-foot{flex:none;padding:10px 18px max(18px,calc(env(safe-area-inset-bottom,0px) - 6px))}
.note.cut .nt-foot{padding-bottom:10px}
.nt-card{padding:18px 20px 6px;border-radius:28px;background:var(--c);cursor:text}
.nt-card.t .msc-fit:not(.big){height:34px;margin-bottom:10px}
.nt-card.t input{font-weight:650}
.nt-line{display:flex;align-items:center;gap:10px;min-height:48px;margin-top:6px;font-size:.8em;color:var(--m);cursor:default}
.nt-line output{flex:1;min-width:0}
.sms .nt-link{min-height:44px;margin:0 -8px 0 auto;padding:4px 8px;border:0;background:none;color:var(--lk);font-size:calc(13.2px*var(--nk));font-weight:600;white-space:nowrap;cursor:pointer}
.sms .nt-link:disabled{color:var(--m);opacity:.6;cursor:default}
.nt-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sms .nt-tile{position:relative;display:flex;flex-direction:column;min-width:0;padding:16px;border:0;border-radius:22px;background:var(--c);text-align:left;cursor:pointer}
.nt-tile b,.nt-tile small{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.nt-tile b{font-size:calc(15px*var(--nk));line-height:1.35;font-weight:650}
.nt-tile small{margin-top:5px;font-size:calc(12.8px*var(--nk));line-height:1.45;color:var(--m)}
.sms .nt-tile.big{min-height:156px;padding-bottom:6px}
.sms .nt-tile .open{padding:0;border:0;background:none;text-align:left;cursor:pointer}
.nt-tile .open::after{content:"";position:absolute;inset:0;border-radius:22px}
.nt-tile .open:focus-visible{outline:none!important}
.nt-tile .open:focus-visible::after{outline:2px solid var(--p);outline-offset:2px}
.sms .nt-tile .nt-link{position:relative;z-index:1;margin:auto auto 0 -8px}
.sms .nt-tile.new{align-items:center;justify-content:center;gap:8px;padding:16px;background:none;box-shadow:inset 0 0 0 1.5px var(--l)}
.nt-tile.new svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
@media (hover:hover){.sms.note .sms-ib:hover,.sms .nt-tile:hover,.sms.note .sms-row:hover{background:var(--o)}}
.sms.note .sms-btn{min-height:46px;padding:8px 18px;border-radius:99px;background:var(--c);font-size:.92em}
.sms.note .sms-btn.main{background:var(--p);color:var(--pt)}
.sms.note .sms-btn:disabled{background:var(--c);color:var(--m);opacity:1;cursor:default}
.nt-acts{display:flex;gap:10px}
.sms.note .nt-acts .sms-btn{min-height:50px}
.sms.note .nt-acts .main{flex:1;font-size:1em;font-weight:650}
.sms.note .nt-more{flex-direction:column}
.nt-ask{display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:26px;background:var(--c)}
.sms .nt-ask p{margin:0;font-size:.92em;color:var(--t)}
.nt-ask div{display:flex;flex-wrap:wrap;gap:8px}
.sms.note .nt-ask .sms-btn:not(.main){background:var(--o)}
.nt-ask>.msc-fit{display:flex;height:46px;overflow:hidden;border-radius:16px;background:var(--o)}
.sms.note .nt-ask input{padding:0 16px}
.nt-names{margin:0;padding:0 0 0 18px;max-height:min(34dvh,260px);overflow:auto;color:var(--t);font-size:.86em;line-height:1.6;list-style:disc}
.sms.note .sms-row{padding:14px 18px;border-radius:22px;background:var(--c)}
.sms.note .sms-row b{font-size:.94em}
.sms.note .sms-row small{margin-top:2px;font-size:.8em}
.nt-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.nt-chips button{flex:none;max-width:220px;min-height:44px;padding:6px 16px;border:0;border-radius:99px;background:var(--c);font-size:.87em;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.nt-chips button[aria-pressed=true]{background:var(--p);color:var(--pt)}
.nt-fam{display:flex;flex-direction:column;gap:10px;color:var(--t);font-size:.93em;line-height:1.65;user-select:text;-webkit-user-select:text}
.nt-body .nt-fam h3{margin:6px 4px 0;font-size:1.32em;line-height:1.35;font-weight:700}
.nt-fam h3 small{margin-left:8px;font-size:.66em;font-weight:600;color:var(--lk)}
.nt-body .nt-fam .nt-sub{margin:-7px 4px 4px;color:var(--m);font-size:.93em}
.nt-fam section{padding:16px 20px 18px;border-radius:26px;background:var(--c)}
.nt-fam h4{margin:0 0 6px;font-size:.9em;font-weight:650;color:var(--lk)}
.nt-fam h5{margin:12px 0 1px;font-size:1.03em;font-weight:650}
.nt-fam h4+h5{margin-top:0}
.nt-body .nt-fam p{margin:0;color:inherit;font-size:inherit}
.nt-fam ul{margin:0;padding:0 0 0 17px;list-style:disc}
.nt-fam li{margin:2px 0}
.nt-fam li::marker{color:var(--m)}
/* 아이폰은 입력칸 글씨가 16px보다 작으면 화면을 확대해 버린다. 진짜 크기는 16px로 두고 보이는 크기만 줄인다. */
.msc-fit{position:relative;display:block;width:100%;flex:none;height:42px}
.msc-fit.big{height:max(150px,min(24dvh,230px))}
.sms.note .msc-fit.big{height:150px;min-height:150px}
.sms.note .msc-fit>textarea,.sms.note .msc-fit>input{width:calc(100%/var(--nk))!important;height:calc(100%/var(--nk))!important;transform:scale(var(--nk))}
.msc-fit>textarea,.msc-fit>input{position:absolute;left:0;top:0;width:calc(100%/var(--msc-k,1))!important;height:calc(100%/var(--msc-k,1))!important;min-height:0!important;max-width:none;font-size:16px!important;transform:scale(var(--msc-k,1));transform-origin:0 0}
.sms.tx .sms-log,.sms.tx .sms-list,.sms.tx .tx-info{zoom:var(--msc-p,1.15)}
.tx h2.big{font-size:calc(27px*var(--msc-p,1.15))}
body:has(.msc-panel:not([hidden])) [data-component="ScrollToBottom"]{visibility:hidden}
[class*="_addonCard_"] textarea[class*="_addonContent_"]{min-height:200px;max-height:52vh;max-height:52dvh;field-sizing:content;padding:12px 14px;font-size:16px;line-height:1.65}
[class*="_addonCard_"] input[class*="_addonLabelInput_"]{min-height:40px;font-size:16px}
[class*="_modal_"]:has([class*="_addonCard_"]){max-width:min(860px,100%)!important}
.msc-panel button:focus-visible,.msc-slash:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
`;
const PIN = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 2 8 2v2l1 1v6l-3 3v2h5v6l1 1 1-1v-6h5v-2l-3-3V5l1-1z"/></svg>';

// 여러 개 한꺼번에 넣기: 첫 줄 "/이름 | 설명", 다음 줄부터 내용, 구분은 === 한 줄
export function parseBulk(text) {
  return text.replace(/\r/g, "").split(/^[ \t]*={3,}[ \t]*$/m).map((b) => b.trim()).filter(Boolean).map((b) => {
    const cut = b.indexOf("\n");
    const head = (cut < 0 ? b : b.slice(0, cut)).trim();
    const bar = head.search(/[|｜]/);
    return {
      name: (bar < 0 ? head : head.slice(0, bar)).trim().replace(/^[/／]+/, "").replace(/\s+/g, ""),
      desc: bar < 0 ? "" : head.slice(bar + 1).trim(),
      content: cut < 0 ? "" : b.slice(cut + 1).trim(),
    };
  });
}
export const toBulk = (items) => items.map((x) => `/${x.name}${x.desc ? ` | ${x.desc}` : ""}\n${x.content}`).join("\n===\n");
// 입력창에서 파랗게 칠할 단축어 자리. 서버가 단축어로 알아보는 규칙과 같다.
export function findTokens(text, names) {
  const list = names.filter(Boolean).sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!list.length) return [];
  const re = new RegExp(`(^|\\s)[/／](?:${list.join("|")})(?=$|[\\s.,!?~])`, "g");
  return [...text.matchAll(re)].map((m) => [m.index + m[1].length, m.index + m[0].length]);
}
// 입력칸은 글자 일부만 색칠할 수 없어서, 똑같은 글을 위에 겹쳐 그리고 원래 글자는 투명하게 둔다.
// 굵게 하면 글자 폭이 달라져 커서가 어긋나므로 획만 두껍게 한다.
const SAME = ["fontFamily", "fontSize", "fontWeight", "fontStyle", "fontStretch", "fontVariantLigatures", "fontVariantNumeric", "fontFeatureSettings", "fontKerning", "lineHeight", "letterSpacing", "wordSpacing", "textAlign", "textIndent", "textTransform", "textRendering", "direction", "tabSize", "whiteSpace", "overflowWrap", "wordBreak", "scrollbarGutter", "scrollbarWidth", "boxSizing", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"];
function setupInk(field, names) {
  let layer = null, ta = null, frame = 0, inner = null;
  const watch = typeof ResizeObserver === "function" ? new ResizeObserver(() => paint()) : null;
  // 아이폰은 입력칸 안쪽에 보이지 않는 여백이 더 있다. 줄이 바뀌는 폭을 비교해서 잰다.
  function innerPad() {
    if (inner !== null) return inner;
    const least = (tag) => {
      const n = document.createElement(tag); if (tag === "textarea") n.rows = 1;
      n.setAttribute("aria-hidden", "true"); n.tabIndex = -1;
      n.style.cssText = "position:fixed;left:-999px;top:0;visibility:hidden;box-sizing:content-box;height:20px;min-height:0;min-width:0;max-width:none;margin:0;padding:0;border:0;overflow:hidden;scrollbar-gutter:auto;font:16px/20px monospace;letter-spacing:0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal";
      if (tag === "textarea") n.value = "mmmmmmmm"; else n.textContent = "mmmmmmmm";
      document.body.append(n);
      let lo = 20, hi = 260;
      while (hi - lo > 0.25) { const w = (lo + hi) / 2; n.style.width = `${w}px`; if (n.scrollHeight > 25) lo = w; else hi = w; }
      n.remove(); return hi;
    };
    try { const d = (least("textarea") - least("div")) / 2; inner = d > 0.5 && d < 8 ? Math.round(d) : 0; } catch { inner = 0; }
    return inner;
  }
  function off() {
    layer?.remove(); layer = null;
    if (ta) { ta.removeAttribute("data-msc-ink"); ta.style.removeProperty("--msc-caret"); watch?.unobserve(ta); ta = null; }
  }
  function paint() {
    try {
      const f = field(), text = f?.value || "", hits = f && f.parentElement ? findTokens(text, names()) : [];
      if (ta && ta !== f) off();
      if (!hits.length) { off(); return; }
      if (!ta) { ta = f; watch?.observe(f); }
      f.removeAttribute("data-msc-ink"); // 원래 글자색을 읽으려고 잠깐 끈다
      const cs = getComputedStyle(f);
      if (!layer || layer.parentElement !== f.parentElement) { layer?.remove(); layer = document.createElement("div"); layer.className = "msc-ink"; layer.setAttribute("aria-hidden", "true"); f.parentElement.append(layer); }
      for (const k of SAME) layer.style[k] = cs[k];
      const pad = innerPad(), fill = cs.webkitTextFillColor || cs.color;
      if (pad) { layer.style.paddingLeft = `${parseFloat(cs.paddingLeft) + pad}px`; layer.style.paddingRight = `${parseFloat(cs.paddingRight) + pad}px`; }
      Object.assign(layer.style, { left: `${f.offsetLeft}px`, top: `${f.offsetTop}px`, width: `${f.offsetWidth}px`, height: `${f.offsetHeight}px`, color: fill, opacity: cs.opacity });
      f.style.setProperty("--msc-caret", cs.caretColor === "auto" ? fill : cs.caretColor);
      const parts = []; let at = 0;
      for (const [a, b] of hits) { if (a > at) parts.push(text.slice(at, a)); const n = document.createElement("span"); n.textContent = text.slice(a, b); parts.push(n); at = b; }
      parts.push(`${text.slice(at)}\u200b`);
      layer.replaceChildren(...parts);
      // 줄바꿈이 다르게 되면 글자가 어긋나 보인다. 그럴 땐 색칠을 포기하고 원래대로 둔다.
      if (Math.abs(layer.scrollHeight - f.scrollHeight) > (parseFloat(cs.lineHeight) || 20) / 2) { off(); return; }
      f.setAttribute("data-msc-ink", "");
      layer.scrollTop = f.scrollTop;
    } catch { off(); }
  }
  const soon = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); };
  const onInput = (e) => { if (e.target === field()) { paint(); soon(); } };
  const onScroll = (e) => { if (layer && e.target === ta) layer.scrollTop = ta.scrollTop; };
  document.addEventListener("input", onInput, true);
  document.addEventListener("scroll", onScroll, true);
  const theme = typeof MutationObserver === "function" ? new MutationObserver(soon) : null;
  theme?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-mode", "class"] });
  return { soon, dispose() { cancelAnimationFrame(frame); document.removeEventListener("input", onInput, true); document.removeEventListener("scroll", onScroll, true); theme?.disconnect(); off(); watch?.disconnect(); } };
}
function shrink(n) { const w = document.createElement("span"); w.className = n.tagName === "TEXTAREA" ? "msc-fit big" : "msc-fit"; w.append(n); return w; }
// 채팅 글씨 크기를 재서 단축어 목록, 유저노트, 레딧 카드가 똑같이 따라가게 한다.
function setupSize() {
  const doc = document.documentElement, done = new WeakSet(), sheets = [];
  let timer = 0, sheet = null;
  try { sheet = new CSSStyleSheet(); sheet.replaceSync(".rd{zoom:var(--msc-rd,1)}"); } catch { sheet = null; }
  const put = (k, v) => { if (doc.style.getPropertyValue(k) !== v) doc.style.setProperty(k, v); };
  const islands = () => document.querySelectorAll("[data-lumiverse-html-island]");
  // 카드 안에서 제일 긴 글(본문)의 글씨 크기
  function bodySize(card) {
    let best = null, len = 0;
    for (const n of card.querySelectorAll("*")) { let c = 0; for (const t of n.childNodes) if (t.nodeType === 3) c += t.data.trim().length; if (c > len) { len = c; best = n; } }
    return best && len > 20 ? parseFloat(getComputedStyle(best).fontSize) : 0;
  }
  function measure() {
    timer = 0;
    try {
      const p = document.querySelector('[class*="_prose_"] p') || document.querySelector('[data-component="MessageContent"]');
      const fs = p ? parseFloat(getComputedStyle(p).fontSize) : 0;
      if (!(fs >= 9 && fs <= 32)) return;
      put("--msc-fs", `${fs}px`); put("--msc-k", String(Math.round(fs / 16 * 10000) / 10000)); put("--msc-p", String(Math.round(fs / 16 * 11500) / 10000));
      for (const h of islands()) { const card = h.shadowRoot?.querySelector(".rd"), size = card && bodySize(card); if (size) { put("--msc-rd", String(Math.round(Math.min(1.5, Math.max(0.65, fs / size)) * 1000) / 1000)); break; } }
    } catch { /* 못 재면 기본 크기를 쓴다 */ }
  }
  const soon = () => { if (!timer) timer = setTimeout(measure, 250); };
  function scan() {
    if (sheet) for (const h of islands()) { const r = h.shadowRoot; if (!r || done.has(r)) continue; try { r.adoptedStyleSheets = [...r.adoptedStyleSheets, sheet]; done.add(r); sheets.push(new WeakRef(r)); } catch { /* 이 카드는 원래 크기로 둔다 */ } }
    soon();
  }
  const seen = new MutationObserver(scan), look = new MutationObserver(soon);
  seen.observe(document.body, { childList: true, subtree: true });
  look.observe(doc, { attributes: true, attributeFilter: ["class", "data-theme-mode", "style"] });
  scan(); measure();
  return { measure, dispose() { clearTimeout(timer); seen.disconnect(); look.disconnect(); for (const w of sheets) { const r = w.deref(); if (r) r.adoptedStyleSheets = r.adoptedStyleSheets.filter((x) => x !== sheet); } doc.style.removeProperty("--msc-fs"); doc.style.removeProperty("--msc-k"); doc.style.removeProperty("--msc-p"); doc.style.removeProperty("--msc-rd"); } };
}
export function findQuery(text, caret) {
  const m = /(^|\s)[/／]([^\s/／]*)$/.exec(text.slice(0, caret));
  return m ? { start: m.index + m[1].length, end: caret, q: m[2] } : null;
}
// 가나다, ABC, 숫자와 기호 순. 같은 이름 뒤 숫자는 1, 2, 10 순으로 둔다
const group = (n) => (/^[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(n) ? 0 : /^[a-z]/i.test(n) ? 1 : 2);
const byName = (a, b) => group(a) - group(b) || a.localeCompare(b, "ko", { numeric: true, sensitivity: "base" });
// ㅈㅇ처럼 첫소리만 쳐도 찾는다
const CHOS = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", choOf = (t) => t.replace(/[가-힣]/g, (c) => CHOS[Math.floor((c.charCodeAt(0) - 0xac00) / 588)]);
export function filterItems(items, q) {
  const k = q.toLowerCase().replace(/^[/／]+/, "").trim(), tight = k.replace(/\s+/g, ""), cho = /^[ㄱ-ㅎ]+$/.test(tight);
  const hit = (x) => {
    const n = x.name.toLowerCase(), d = (x.desc || "").toLowerCase(); if (cho) { const c = choOf(n); return c.startsWith(tight) ? 0 : c.includes(tight) ? 1 : 9; }
    return n.startsWith(tight) ? 0 : n.includes(tight) ? 1 : d.includes(k) || d.replace(/\s+/g, "").includes(tight) ? 2 : k.length > 1 && (x.content || "").toLowerCase().includes(k) ? 3 : 9;
  };
  return items.map((x, i) => ({ x, i, h: k ? hit(x) : 0 })).filter((r) => r.h < 9)
    .sort((a, b) => a.h - b.h || Number(b.x.pinned) - Number(a.x.pinned) || (a.x.pinned ? 0 : byName(a.x.name, b.x.name)) || a.i - b.i).map((r) => r.x);
}

const ICON = {
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  fam: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6zM9 11.500l2 2 4-4"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/></svg>',
  find: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>',
  note: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h14v12l-6 6H5zM13 21v-6h6M9 8h6M9 12h3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.200" r="3.500"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
};
// 받침에 맞는 조사
const josa = (n, a, b) => { const c = n.charCodeAt(n.length - 1) - 0xac00; return n + (c >= 0 && c < 11172 ? (c % 28 ? a : b) : b); };
// 이야기 속 시각
const clock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const FEEL = [["heart", "Love"], ["up", "Like"], ["down", "Dislike"], ["haha", "Laugh"], ["wow", "Emphasize"], ["q", "Question"]];
const feelIcon = { heart: ICON.heart, up: "👍", down: "👎", haha: "<b>HA<br>HA</b>", wow: '<b class="w">!!</b>', q: '<b class="w">?</b>' };
// 휴대폰 문자 화면
function setupSms(ctx, el) {
  const composer = ctx.composer;
  let chat = null, names = [], threads = {}, avatars = {}, open = false, who = null, error = "", needPermission = false, needPhotos = false, menu = false, sure = "", picked = null, adding = "", loading = false, en = {}, call = {}, prefs = { en: true, ko: false }, now = null, links = [], conn = "", spent = null;
  let sheet = null, tease = "", waitPeek = "";
  const drafts = new Map(), pics = new Map(), asking = new Set(), shown = new Map(); let step = 0;
  const root = el("div", "sms tx");
  root.hidden = true;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Messages");
  document.body.append(root);
  const send = (msg) => ctx.sendToBackend({ chatId: chat, ...msg });
  const button = (cls, label, fn, text) => {
    const b = el("button", cls, text); b.type = "button"; if (label) b.setAttribute("aria-label", label);
    b.addEventListener("click", fn); return b;
  };
  const icon = (name, label, fn, cls = "") => { const b = button(`sms-ib ${cls}`.trim(), label, fn); b.innerHTML = ICON[name]; return b; };
  // 채팅에 나온 캐릭터 그림을 프로필로 쓴다
  const same = (a, b) => a === b || a.startsWith(b + " ") || b.startsWith(a + " ");
  // 파일에 담긴 사진은 길어서 작은 프로필 크기로 줄여 쓴다
  function thumb(img) {
    const w = img.naturalWidth, h = img.naturalHeight, side = Math.min(w, h);
    if (!side) return "";
    try {
      const c = document.createElement("canvas"); c.width = c.height = 160;
      c.getContext("2d").drawImage(img, (w - side) / 2, (h - side) / 2, side, side, 0, 0, 160, 160);
      return c.toDataURL("image/jpeg", 0.82);
    } catch { return ""; }
  }
  function findPhoto(name) {
    for (const img of document.querySelectorAll('[data-component="MessageContent"] img[alt]')) {
      const alt = img.getAttribute("alt").trim();
      if (alt && same(alt, name)) {
        const src = img.getAttribute("src") || "";
        if (/^(https?:|\/)/.test(src)) return src;
        if (/^data:image\//.test(src)) { const t = thumb(img); if (t) return t; }
      }
    }
    return "";
  }
  function avatar(name, small) {
    const a = el("span", small ? "sms-av s" : "sms-av"); a.setAttribute("aria-hidden", "true");
    const src = avatars[name] || findPhoto(name);
    if (src) a.style.backgroundImage = `url("${src.replace(/["\\()\s]/g, (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))}")`;
    else a.textContent = label(name)[0] || "?";
    return a;
  }
  // 화면에는 영어 이름을 보이고, 안에서는 원래 이름으로 찾는다
  const label = (n) => (call[n] ? `${call[n]} (${en[n] || n})` : en[n] || n);
  const keyOf = (n) => { const kin = n && Object.keys(call).find((k) => call[k].toLowerCase() === n.trim().toLowerCase()); if (kin) return kin; if (!n || !/^[A-Za-z]/.test(n)) return n; const first = n.split(/\s+/)[0].toLowerCase(); return Object.keys(en).find((k) => en[k].toLowerCase() === first) || n; };
  function openApp(name) {
    const id = composer.getState().chatId;
    if (!id) return;
    if (chat !== id) { threads = {}; names = []; avatars = {}; en = {}; call = {}; pics.clear(); asking.clear(); now = null; }
    shown.clear(); sheet = null; tease = "";
    chat = id; open = true; who = keyOf(name) || null; error = ""; menu = false; picked = null; sure = ""; loading = true;
    root.hidden = false;
    needPhotos = false;
    ask();
    render(true);
  }
  const character = () => { try { const c = ctx.getActiveChat(); return c.chatId === chat ? c.characterId || "" : ""; } catch { return ""; } };
  function ask() { send({ type: "sms_open", characterId: character() }); }
  // 정규식의 캐릭터 사진을 작은 프로필로 줄여 저장한다
  function takePhotos(map, id) {
    for (const [n, src] of Object.entries(map)) {
      const img = new Image();
      img.onload = () => {
        const t = thumb(img);
        if (!t) return;
        ctx.sendToBackend({ chatId: id, type: "sms_avatars", face: true, map: { [n]: t } });
        if (chat === id) { avatars[n] = t; if (open) render(); }
      };
      img.src = /^(?:data:|\/)/.test(src) ? src : `/api/v1/images/remote?url=${encodeURIComponent(src)}`;
    }
  }
  function closeApp() { open = false; clearTimeout(step); sheet = null; root.hidden = true; root.replaceChildren(); }
  const contacts = () => [...new Set([...Object.keys(threads).filter((n) => threads[n].items?.length || threads[n].keep || threads[n].busy || names.some((x) => same(x, n))).sort((a, b) => stamp(b) - stamp(a)), ...names.filter((n) => !Object.keys(threads).some((t) => same(t, n)))])];
  const stamp = (n) => { const i = threads[n]?.items; return i?.length ? parseInt(i[i.length - 1].id.slice(0, 8), 36) || 0 : 0; };
  const show = (x) => (x.seen ? "Read" : x.pic ? (x.me ? "You sent a photo" : "Photo") : x.text);
  const svg = (name, tag = "span", cls = "") => { const s = el(tag, cls); s.innerHTML = ICON[name]; return s.firstElementChild; };

  // 대화 화면 위쪽: 뒤로, 사진과 이름(누르면 설정), 닫기
  function top() {
    const h = el("div", "tx-top"), mid = button("tx-who", `${label(who)} details`, () => { menu = !menu; sure = ""; render(); });
    const line = el("span", "", label(who)); line.append(svg("next")); mid.append(avatar(who, true), line); mid.setAttribute("aria-expanded", String(menu));
    h.append(icon("back", menu ? "Back to conversation" : "Back to messages", () => { if (menu) { menu = false; sure = ""; render(true); return; } who = null; picked = null; sure = ""; error = ""; render(true); }), mid, icon("x", "Close messages", closeApp));
    return h;
  }
  function errorBar() {
    const e = el("div", "sms-err"); e.setAttribute("role", "alert");
    e.append(el("span", "", error));
    if (needPermission) e.append(button("sms-btn main", "", allow, "허용하기"));
    return e;
  }
  async function allow() {
    try { await ctx.permissions.request(["generation", "chat_mutation"], { reason: "문자 답장을 AI에게 받아 오고, 지금 이야기를 참고하기 위해 필요해요." }); } catch { /* 거절하면 안내를 그대로 둔다 */ }
    try { const g = await ctx.permissions.getGranted(); if (g.includes("generation") && g.includes("chat_mutation")) { error = ""; needPermission = false; loading = true; ask(); } } catch { /* 다음에 다시 */ }
    render();
  }
  async function allowPhotos() {
    try { await ctx.permissions.request(["regex_scripts"], { reason: "정규식에 넣어 둔 캐릭터 사진을 문자 프로필로 보여 주기 위해 읽기만 해요." }); } catch { /* 거절하면 글자 프로필을 쓴다 */ }
    try { if ((await ctx.permissions.getGranted()).includes("regex_scripts")) { needPhotos = false; ask(); } } catch { /* 다음에 다시 */ }
    render();
  }
  function listView() {
    const list = el("div", "sms-list");
    for (const n of contacts()) {
      const row = button("sms-row", "", () => { who = n; error = ""; picked = null; menu = false; shown.delete(n); if (!threads[n]) send({ type: "sms_add", name: n }); render(true); });
      const t = threads[n]?.items || [], end = t[t.length - 1], last = [...t].reverse().find((x) => !x.ghost), box = el("div"), title = el("b", "", label(n)), timed = [...t].reverse().find((x) => Number.isFinite(x.m));
      if (timed) title.append(el("time", "", now && timed.d !== now.d ? timed.d : clock(timed.m)));
      box.append(title); if (threads[n]?.busy || (end?.ghost && !end.drafts)) { box.append(dots()); } else box.append(el("small", "", last ? show(last) : "No messages yet"));
      if (threads[n]?.fresh) { const d = el("span", "nw"); d.setAttribute("aria-label", "New message"); row.append(d); }
      row.append(avatar(n), box, svg("next")); list.append(row);
    }
    if (needPhotos && !error) {
      const tip = el("div", "sms-tip");
      tip.append(el("span", "", "프로필 사진을 모두 불러오려면 허용이 한 번 필요해요."), button("sms-btn main", "", allowPhotos, "허용하기"));
      list.prepend(tip);
    }
    if (!contacts().length) list.append(el("p", "sms-note", loading ? "Loading contacts…" : "No contacts yet. Add a name below."));
    const add = el("div", "sms-add"), input = el("input");
    input.type = "text"; input.placeholder = "New contact"; input.value = adding; input.setAttribute("aria-label", "Name of the new contact");
    input.addEventListener("input", () => { adding = input.value; });
    const go = () => { const n = keyOf(adding.trim()); if (!n) return; adding = ""; menu = false; send({ type: "sms_add", name: n, keep: true }); who = n; render(true); };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) go(); });
    add.append(input, button("sms-btn", "", go, "Add"));
    const h = el("div", "tx-h"); h.append(icon("x", "Close messages", closeApp));
    return [h, el("h2", "big", "Messages"), ...(error ? [errorBar()] : []), list, add];
  }
  function toggle(text, hint, on, fn) {
    const l = el("label"), s = el("span", "", text), i = el("input"); s.append(el("small", "", hint));
    i.type = "checkbox"; i.checked = on; i.setAttribute("role", "switch"); i.addEventListener("change", () => fn(i.checked)); l.append(s, i); return l;
  }
  function infoView(t) {
    const page = el("div", "tx-info"), a = el("div", "tx-card"), b = el("div", "tx-card"), c = el("div", "tx-card");
    a.append(toggle("Remember in the story", t.linked ? `본편의 ${label(who)}도 이 문자를 기억해요.` : "본편에서는 이 문자를 몰라요.", t.linked, (v) => { t.linked = v; send({ type: "sms_link", name: who, on: v }); render(); }));
    b.append(toggle("Show Korean", "한국어 뜻을 말풍선 아래에 늘 보여 줘요. 꺼져 있어도 말풍선을 누르면 보여요.", prefs.ko, (v) => { prefs = { ...prefs, ko: v }; send({ type: "sms_prefs", ko: v }); render(); }),
      toggle("Phone in English", "답장 끝에 나오는 휴대폰 화면을 영어로 써요. 다음 답장부터 바뀌어요.", prefs.en, (v) => { prefs = { ...prefs, en: v }; send({ type: "sms_prefs", en: v }); render(); }));
    { const l = el("label"), s = el("span"), k = el("select"); s.append(el("b", "", "문자에 쓸 AI"), el("small", "", spent ? `방금 쓴 토큰 ${spent.i.toLocaleString("ko-KR")} → ${spent.o.toLocaleString("ko-KR")}` : "본편은 바뀌지 않아요."));
      k.setAttribute("aria-label", "문자에 쓸 AI"); k.append(new Option("본편과 같은 AI", "")); for (const x of links) k.append(new Option(x.name, x.id)); k.value = conn; if (k.selectedIndex < 0) k.value = ""; k.addEventListener("change", () => { conn = k.value; send({ type: "sms_prefs", conn }); }); l.append(s, k); b.append(l); }
    c.append(button("", "", () => { menu = false; shown.set(who, t.items.length); send({ type: "sms_more", name: who, characterId: character() }); if (threads[who]) threads[who].busy = true; render(true); }, `Let ${label(who)} text first`));
    c.append(button("", "", () => { menu = false; peek(""); }, `See what ${label(who)} didn't send`));
    if (sure === "clear") c.append(button("bad", "", () => { send({ type: "sms_clear", name: who }); menu = false; sure = ""; render(); }, "Delete everything? Tap again to confirm"));
    else if (t.items.length) c.append(button("bad", "", () => { sure = "clear"; render(); }, "Delete conversation"));
    page.append(a, b, c); return page;
  }
  function threadView() {
    const t = threads[who] || { items: [], linked: true, busy: false };
    if (menu) return [top(), ...(error ? [errorBar()] : []), infoView(t)];
    const parts = [top()];
    const log = el("div", "sms-log"); log.setAttribute("aria-live", "polite");
    if (t.fresh) { t.fresh = false; send({ type: "sms_read", name: who }); }
    // 새로 온 말풍선은 진짜 문자처럼 하나씩 나온다
    const all = t.items, count = shown.has(who) ? Math.min(all.length, shown.get(who)) : all.length, items = all.slice(0, count), coming = count < all.length;
    if (!items.length && !t.busy) log.append(el("p", "sms-note", `Say hi to ${label(who)}`));
    const mine = items.findLastIndex((x) => x.me); let before = null;
    items.forEach((x, i) => {
      if (Number.isFinite(x.m)) { if (!before || before.d !== x.d || x.m - before.m >= 30) { const p = el("p", "tx-day"); p.append(el("b", "", !x.d || x.d === now?.d ? "Today" : x.d), document.createTextNode(` ${clock(x.m)}`)); log.append(p); } before = x; }
      if (x.ghost) { log.append(ghost(x, i === all.length - 1)); return; }
      if (x.seen) return;
      const next = items.slice(i + 1).find((v) => !v.seen), end = !next || next.ghost || !!next.me !== !!x.me, on = picked === x.id;
      const b = bubble(x, end); let held = false;
      b.addEventListener("click", () => { if (held) { held = false; return; } if (x.pic) { const src = pics.get(picKey(x)); if (src) { sheet = { kind: "full", src }; render(); } return; } picked = on ? null : x.id; render(); });
      hold(b, () => { held = true; setTimeout(() => { held = false; }, 700); openPop(x, b); });
      log.append(b);
      if (x.pic && x.me && x.pic.cap) log.append(el("div", "tx-cap", x.pic.cap));
      if (x.ko && !x.pic && (prefs.ko || on)) log.append(el("div", `tx-ko${x.me ? " r" : ""}`, x.ko));
      if (i === mine) { const read = all.slice(i + 1).find((v) => !v.me), line = el("span", "sms-seen", read || t.busy ? "Read" : "Delivered"); if (read && Number.isFinite(read.m)) line.append(document.createTextNode(` ${clock(read.m)}`)); log.append(line); }
    });
    const last = all[all.length - 1];
    if (t.busy || coming) { const d = dots(); d.setAttribute("aria-label", `${label(who)} is typing`); log.append(d); }
    else if (last && !last.main) { const a = el("div", `sms-acts${last.me ? " r" : ""}`); a.append(button("", "", () => { error = ""; let c = all.length; while (c && !all[c - 1].me && !all[c - 1].main) c--; shown.set(who, c); send({ type: "sms_again", name: who, characterId: character() }); if (threads[who]) threads[who].busy = true; render(true); }, last.me ? "Get a reply" : "Try another reply")); log.append(a); }
    if (coming) { clearTimeout(step); const n = who; step = setTimeout(() => { if (!open || who !== n) return; shown.set(n, count + 1); render(true); }, all[count].ghost ? 1500 : Math.min(1500, 520 + (all[count].text || "").length * 14)); }
    parts.push(log);
    if (error) parts.push(errorBar());
    const bar = el("div", "sms-in"), ta = el("textarea");
    ta.rows = 1; ta.placeholder = "Text Message"; ta.value = drafts.get(who) || ""; ta.setAttribute("aria-label", `Message to ${label(who)}`);
    const go = icon("up", "Send", () => submit(ta), "go"); go.disabled = t.busy || !ta.value.trim();
    const fit = () => { ta.style.height = "40px"; ta.style.height = Math.min(ta.scrollHeight + 2, 130) + "px"; };
    ta.addEventListener("input", () => { drafts.set(who, ta.value); go.disabled = !!threads[who]?.busy || !ta.value.trim(); fit(); });
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); submit(ta); } });
    const cam = icon("cam", "Send a photo", choosePhoto, "tx-cam"); cam.disabled = t.busy; bar.append(cam, ta, go); parts.push(bar);
    requestAnimationFrame(fit);
    return parts;
  }
  const dots = () => { const d = el("div", "sms-dots"); d.append(el("i"), el("i"), el("i")); return d; };
  const picKey = (x) => (x.me ? x.pic.id : `${who}:${x.pic.tag}`);
  function bubble(x, end) {
    let b;
    if (x.pic) {
      b = button(`tx-pic${x.me ? " me" : ""}${end ? " end" : ""}`, x.me ? "Photo you sent" : "Photo", () => {}); const k = picKey(x), src = pics.get(k);
      if (src) { const i = el("img"); i.addEventListener("load", () => { const l = root.querySelector(".sms-log"); if (l?.dataset.stick) l.scrollTop = l.scrollHeight; }); i.src = src; i.alt = x.me ? x.pic.cap || "" : x.ko || x.pic.tag; b.append(i); }
      else { const n = el("span", "no"); n.innerHTML = ICON.cam; n.append(document.createTextNode(x.me ? "" : x.ko || x.pic.tag)); b.append(n); if ((x.me || x.pic.have) && !asking.has(k)) { asking.add(k); send({ type: "sms_pic", name: who, key: k, characterId: character(), ...(x.me ? { id: x.pic.id } : { tag: x.pic.tag }) }); } }
    } else { b = button(`sms-b${x.me ? " me" : ""}${end ? " end" : ""}`, "", () => {}); b.append(document.createTextNode(x.text)); }
    if (x.r) { b.classList.add("fl"); const r = el("span", `tx-tap ${x.me ? "l" : "r"}`); r.innerHTML = feelIcon[x.r] || ""; r.setAttribute("aria-label", FEEL.find((f) => f[0] === x.r)?.[1] || ""); b.append(r); }
    return b;
  }
  function ghost(x, last) {
    const b = button(`tx-gh${last ? "" : " old"}`, `See what ${label(who)} didn't send`, () => peek(x.id)); b.append(dots()); if (last) b.append(document.createTextNode(x.drafts ? "다시 보기" : "쓰다 말았어요. 눌러서 훔쳐보기")); return b;
  }
  // 꾹 누르기
  function hold(b, fn) { let t = 0, px = 0, py = 0; const stop = () => { clearTimeout(t); t = 0; }; b.addEventListener("pointerdown", (e) => { px = e.clientX; py = e.clientY; stop(); if (e.button === 0) t = setTimeout(() => { t = 0; fn(); }, 430); }); b.addEventListener("pointermove", (e) => { if (t && Math.hypot(e.clientX - px, e.clientY - py) > 9) stop(); }); for (const k of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(k, stop); b.addEventListener("contextmenu", (e) => { e.preventDefault(); if (t) { stop(); fn(); } }); }
  function openPop(x, b) { if (x.id === "tmp") return; const w = root.querySelector(".sms-win").getBoundingClientRect(), r = b.getBoundingClientRect(); sheet = { kind: "pop", id: x.id, y: r.top - w.top, k: w.height / (root.querySelector(".sms-win").offsetHeight || w.height) || 1 }; root.querySelector(".sms-in textarea")?.blur(); render(); }
  function placePop(win) { const p = win.querySelector(".tx-pop"); if (!p) return; const h = p.offsetHeight, up = p.querySelector(".tx-rx") ? 62 : 0; p.style.top = `${Math.max(12, Math.min(win.offsetHeight - h - 16, sheet.y / sheet.k - up))}px`; }
  const shut = () => { sheet = null; render(); };
  function peek(id) { error = ""; sheet = { kind: "peek", id }; const x = threads[who]?.items.find((v) => v.id === id); if (!x?.drafts) { waitPeek = id || "new"; send({ type: "sms_peek", name: who, id }); } render(); }
  const struck = (tag, cls, text) => { const n = el(tag, cls); String(text).split(/~~/).forEach((p, i) => { if (p) n.append(i % 2 ? el("s", "", p) : document.createTextNode(p)); }); return n; };
  function sheetView() {
    const t = threads[who], x = t?.items.find((v) => v.id === sheet.id);
    if (sheet.kind === "full") { const b = button("tx-full", "Close photo", shut), i = el("img"); i.src = sheet.src; i.alt = ""; b.append(i); return [b]; }
    const dim = el("div", "tx-dim"); dim.addEventListener("click", shut);
    if (sheet.kind === "pop") {
      if (!x) { sheet = null; return []; } const p = el("div", `tx-pop${x.me ? " me" : ""}`), m = el("div", "tx-mn"); p.addEventListener("click", (e) => { if (e.target === p) shut(); });
      if (!x.me) { const rx = el("div", "tx-rx"); for (const [k, n] of FEEL) { const b = button("", n, () => { send({ type: "sms_react", name: who, id: x.id, r: k }); x.r = x.r === k ? undefined : k; shut(); }); b.innerHTML = feelIcon[k]; b.setAttribute("aria-pressed", String(x.r === k)); rx.append(b); } p.append(rx); }
      const copy = bubble({ ...x, r: undefined }, false); copy.tabIndex = -1; p.append(copy); const add = (n, fn, c = "") => m.append(button(c, "", fn, n));
      if (x.ko && !x.pic) add("한국어로 보기", () => { picked = x.id; shut(); });
      if (x.text) add("복사", async () => { try { await navigator.clipboard.writeText(x.text); } catch { /* 막혀 있으면 넘어간다 */ } shut(); });
      add("이야기에 넣기", () => toStory(x)); add("지우기", () => { send({ type: "sms_del", name: who, id: x.id }); t.items = t.items.filter((v) => v !== x); shown.delete(who); shut(); }, "bad"); p.append(m); return [dim, p];
    }
    const s = el("div", "tx-sheet"); s.append(el("u")); s.setAttribute("role", "dialog");
    if (sheet.kind === "peek") {
      s.append(el("h3", "", "보내려다 만 문자"), el("p", "", "내가 본 줄 아무도 몰라요. 이야기에도 안 들어가요."));
      if (x?.drafts) for (const d of x.drafts) { const c = el("div", "tx-dr"), h = el("small", "", Number.isFinite(d.m) ? clock(d.m) : ""); h.append(el("span", "", d.how || "보내지 않음")); h.lastChild.style.margin = "0"; c.append(h, struck("p", "", d.text)); if (d.ko) c.append(struck("span", "", d.ko)); s.append(c); }
      else if (sheet.message) s.append(el("p", "sms-note", sheet.message)); else s.append(dots());
      const two = el("div", "tx-two"); two.append(button("", "", shut, "닫기")); if (x?.drafts) two.append(button("main", "", () => { tease = x.id; drafts.set(who, "What were you typing?"); shut(); root.querySelector(".sms-in textarea")?.focus({ preventScroll: true }); }, "눈치챈 척하기")); else if (sheet.message) two.append(button("main", "", () => peek(sheet.id), "다시 훔쳐보기")); s.append(two);
    }
    if (sheet.kind === "photo") {
      const i = el("img", "shot"), cap = el("input"), two = el("div", "tx-two"), go = button("main", "", () => sendPhoto(cap.value), "보내기"); i.src = sheet.src; i.alt = ""; cap.type = "text"; cap.maxLength = 200; cap.placeholder = "예: 차고에 세워 둔 내 차"; cap.value = sheet.cap || ""; cap.setAttribute("aria-label", "무슨 사진인지"); cap.addEventListener("input", () => { sheet.cap = cap.value; go.disabled = !cap.value.trim(); }); go.disabled = !cap.value.trim();
      s.append(el("h3", "", "무슨 사진이에요?"), el("p", "", "AI는 사진을 직접 못 봐요. 여기 적은 걸 보고 답해요."), i, cap); two.append(button("", "", shut, "취소"), go); s.append(two);
    }
    return [dim, s];
  }
  // 채팅 입력창에 문자를 옮겨 적는다. 보내는 건 직접 한다
  function toStory(x) {
    const what = x.pic ? `(사진: ${x.me ? x.pic.cap || "사진" : x.ko || x.pic.tag})` : `"${x.text}"${x.ko ? ` (${x.ko})` : ""}`, line = x.me ? `*${label(who)}에게 보낸 문자: ${what}*` : `*${label(who)}에게서 온 문자: ${what}*`, old = composer.getState().text || "";
    closeApp(); composer.setText(old.trim() ? `${old.trimEnd()}\n${line}` : line);
  }
  async function choosePhoto() {
    const n = who; try {
      const [f] = await ctx.uploads.pickFile({ accept: ["image/*"], multiple: false, maxSizeBytes: 40 * 1024 * 1024 }); if (!f || who !== n || !open) return;
      const url = URL.createObjectURL(new Blob([f.bytes], { type: f.mimeType })), i = new Image(); await new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new Error("이 사진은 열 수 없어요. 다른 사진을 골라 주세요.")); i.src = url; });
      let src = ""; for (const [side, q] of [[1000, 0.82], [800, 0.75], [640, 0.65]]) { const k = Math.min(1, side / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); src = c.toDataURL("image/jpeg", q); if (src.length < 800000) break; }
      URL.revokeObjectURL(url); sheet = { kind: "photo", src }; render();
    } catch (e) { const m = String(e?.message || e); if (/cancel|abort/i.test(m)) return; error = /size|large|exceed/i.test(m) ? "사진이 너무 커요. 40MB보다 작은 사진을 골라 주세요." : m.slice(0, 120); render(); }
  }
  function sendPhoto(cap) {
    const n = who, src = sheet?.src; if (!src || threads[n]?.busy || !cap.trim()) return; sheet = null; error = "";
    threads[n] = threads[n] || { items: [], linked: true }; pics.set("tmp", src); threads[n].items = [...threads[n].items, { id: "tmp", me: true, text: "", pic: { id: "tmp", cap: cap.trim() } }]; threads[n].busy = true; shown.set(n, threads[n].items.length);
    send({ type: "sms_send", name: n, photo: src, cap: cap.trim(), characterId: character() }); render(true);
  }
  function submit(ta) {
    const text = ta.value.trim(), n = who;
    if (!text || threads[n]?.busy) return;
    drafts.delete(n); error = ""; picked = null;
    threads[n] = threads[n] || { items: [], linked: true };
    threads[n].items = [...threads[n].items, { id: "tmp", me: true, text }]; threads[n].busy = true; shown.set(n, threads[n].items.length);
    send({ type: "sms_send", name: n, text, characterId: character(), ...(tease ? { tease } : {}) }); tease = "";
    render(true);
    root.querySelector(".sms-in textarea")?.focus({ preventScroll: true });
  }
  function render(bottom) {
    if (!open) return;
    const oldLog = root.querySelector(".sms-log"), oldTa = root.querySelector(".sms-in textarea,.sms-add input");
    const stick = bottom || !oldLog || oldLog.scrollHeight - oldLog.scrollTop - oldLog.clientHeight < 60;
    const keep = oldLog?.scrollTop || 0, focus = oldTa && document.activeElement === oldTa ? [oldTa.tagName, oldTa.selectionStart, oldTa.selectionEnd] : null;
    const win = el("div", "sms-win"); win.append(...(who ? threadView() : listView())); if (sheet && who) win.append(...sheetView());
    root.replaceChildren(win); if (sheet?.kind === "pop") placePop(win);
    const log = root.querySelector(".sms-log"); if (log) { log.scrollTop = stick ? log.scrollHeight : keep; if (stick) log.dataset.stick = "1"; }
    const f = focus && root.querySelector(".sms-in textarea,.sms-add input");
    if (f && f.tagName === focus[0]) { f.focus({ preventScroll: true }); try { f.setSelectionRange(focus[1], focus[2]); } catch { /* 길이가 바뀐 경우 */ } }
  }
  // 휴대폰 키보드가 올라오면 그만큼 줄인다
  const vv = window.visualViewport;
  const fitView = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1; const cut = window.innerHeight - vv.height > 120; root.toggleAttribute("data-kb", cut); root.style.height = cut ? `${vv.height / scale}px` : ""; root.style.bottom = cut ? "auto" : ""; root.style.top = cut ? `${vv.offsetTop / scale}px` : ""; const log = root.querySelector(".sms-log"); if (cut && log) log.scrollTop = log.scrollHeight; };
  vv?.addEventListener("resize", fitView);
  const onPhone = (e) => {
    const hit = e.composedPath().find((n) => n instanceof Element && n.getAttribute("data-ph") === "sms");
    if (!hit) return;
    e.preventDefault(); openApp((hit.getAttribute("data-n") || "").trim());
  };
  document.addEventListener("click", onPhone, true);
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (sheet) shut(); else closeApp(); } e.stopPropagation(); });
  root.addEventListener("pointerdown", (e) => { if (e.target === root) closeApp(); });
  return {
    openApp,
    message(m) {
      if (m?.type === "sms" && m.chatId === chat) {
        threads = m.threads || {}; now = m.now || now; avatars = { ...avatars, ...(m.avatars || {}) }; en = m.en || en; call = m.call || call; prefs = m.prefs || prefs; if (Array.isArray(m.links)) links = m.links; if (typeof m.conn === "string") conn = m.conn; spent = m.spent || spent; if (who) who = keyOf(who);
        if (m.names) {
          names = m.names; loading = false;
          if (m.need) { error = "주요 인물을 불러오고 답장을 받으려면 허용이 한 번 필요해요."; needPermission = true; }
          const map = {};
          for (const n of contacts()) if (!avatars[n]) { const src = findPhoto(n); if (src) avatars[n] = map[n] = src; }
          if (Object.keys(map).length) send({ type: "sms_avatars", map });
        }
        render(); return true;
      }
      if (m?.type === "sms_pic" && m.chatId === chat) { if (m.src) { pics.set(m.key, m.src); render(); } return true; }
      if (m?.type === "sms_peek" && m.chatId === chat) { if (sheet?.kind === "peek" && who === keyOf(m.name) && (sheet.id || "") === m.asked) { sheet.id = m.id; if (m.message) sheet.message = m.message; shown.delete(who); render(); } return true; }
      if (m?.type === "sms_photos") {
        if (m.chatId === chat && m.need) { needPhotos = true; render(); }
        if (m.map) takePhotos(m.map, m.chatId);
        return true;
      }
      if (m?.type === "sms_error" && m.chatId === chat) { error = m.message || "답장을 받지 못했어요."; shown.clear(); needPermission = m.permission === true; loading = false; render(); return true; }
      return false;
    },
    chatChanged(id) { if (open && id !== chat) closeApp(); },
    dispose() { document.removeEventListener("click", onPhone, true); vv?.removeEventListener("resize", fitView); root.remove(); },
  };
}

// 사진 가볍게: 정규식 속 사진을 보관소로 옮기는 작은 창
function setupLite(ctx, el) {
  let open = false, m = null, error = "", sure = false; const PERMS = ["images", "regex_scripts", "regex_scripts_unrestricted"];
  const root = el("div", "msl"); root.hidden = true; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "사진 가볍게"); document.body.append(root);
  const btn = (cls, text, fn) => { const b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; }, send = (type) => ctx.sendToBackend({ type });
  const mb = (n) => `${(n / 1048576).toFixed(1)}MB`, close = () => { open = false; root.hidden = true; sure = false; };
  async function start(type) {
    error = ""; try { let g = await ctx.permissions.getGranted(); if (PERMS.some((p) => !g.includes(p))) { await ctx.permissions.request(PERMS.filter((p) => !g.includes(p)), { reason: "정규식에 든 사진을 루미버스 사진 보관소로 옮기고, 정규식에 짧은 주소를 남기기 위해 필요해요." }); g = await ctx.permissions.getGranted(); } if (PERMS.some((p) => !g.includes(p))) { error = "허용을 해야 옮길 수 있어요. 아직 아무것도 바뀌지 않았어요."; return render(); } } catch { error = "허용 창을 열지 못했어요. 확장 기능에서 권한을 켜 주세요."; return render(); }
    sure = false; m = { run: { at: 0, of: 0, back: type === "lite_back" } }; render(); send(type);
  }
  function render() {
    if (!open) return; const box = el("div", "msl-b"), top = el("div", "msl-t"); top.append(el("b", "", "사진 가볍게"), btn("msl-x", "✕", close)); top.lastChild.setAttribute("aria-label", "닫기"); box.append(top);
    const p = (t, c = "") => box.append(el("p", c, t)), run = m?.run;
    if (error) p(error, "bad");
    if (!m) { if (!error) p("사진을 세는 중이에요…"); }
    else if (run) { p(run.back ? "사진을 정규식으로 되돌리는 중이에요." : "사진을 보관소로 옮기는 중이에요."); const bar = el("div", "msl-p"), i = el("i"); i.style.width = `${run.of ? (run.at / run.of) * 100 : 2}%`; bar.append(i); box.append(bar); p(run.of ? `${run.at} / ${run.of}장` : "준비 중…", "s"); p("이 창은 닫아도 계속돼요. 앱은 끄지 말아 주세요.", "s"); }
    else {
      if (m.heavy) { p(`사진 ${m.heavy}장 · 약 ${mb(m.bytes)}`, "n"); p("지금은 앱을 켤 때마다 이 사진을 전부 불러와요. 옮기면 화면에 나올 때만 불러와요."); p("사진과 이름은 그대로예요. 나중에 되돌릴 수도 있어요.", "s"); box.append(btn("msl-g", "옮기기", () => start("lite_go"))); }
      else if (m.light) { p(`사진 ${m.light}장이 가벼워졌어요`, "n"); p(m.auto ? "화면에 나올 때만 불러와요. 앞으로 정규식에 넣는 사진도 알아서 옮겨요." : "화면에 나올 때만 불러와요."); }
      else p("정규식에 옮길 사진이 없어요.");
      if (m.bad?.length) p(`${m.bad.length}장은 못 옮겨서 원래대로 뒀어요: ${m.bad.slice(0, 5).join(", ")}`, "s");
      if (m.light) box.append(btn("msl-u", sure ? "한 번 더 누르면 되돌려요" : "되돌리기", () => { if (!sure) { sure = true; render(); } else start("lite_back"); }));
    }
    root.replaceChildren(box);
  }
  root.addEventListener("pointerdown", (e) => { if (e.target === root) close(); }); root.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); e.stopPropagation(); });
  return { openLite() { open = true; m = null; error = ""; sure = false; root.hidden = false; render(); send("lite_open"); }, message(x) { if (x?.type !== "lite") return false; if (x.error) { error = x.error === "perm" ? "허용이 한 번 필요해요. ‘옮기기’를 다시 눌러 주세요." : `멈췄어요. 옮기지 못한 사진은 그대로 있어요. (${x.error})`; m = null; if (open) { render(); if (x.error !== "perm") setTimeout(() => send("lite_open"), 800); else { m = { heavy: 0, light: 0 }; } } } else { m = x; } render(); return true; }, dispose() { root.remove(); } };
}

// 답장마다 할인을 얼마나 받았는지 보여 준다
function setupSave(ctx, el) {
  let open = false, m = null, all = false, copied = false; const root = el("div", "msl"); root.hidden = true; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "캐싱"); document.body.append(root);
  const btn = (cls, text, fn) => { const b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; }, close = () => { open = false; root.hidden = true; }, n = (v) => v.toLocaleString("ko-KR"), pct = (r) => (r.in ? Math.round(r.hit / r.in * 100) : 0), hm = (t) => { const d = new Date(t); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
  const why = (r) => (r.hit ? "" : r.same < 0 ? "이 방 첫 기록이라 아직 비교할 게 없어요" : r.same < 30 ? `바뀐 곳: ${r.where}${r.spot ? ` · “${r.spot}…”` : ""}` : "글은 같은데 AI 회사 쪽에 남아 있지 않았어요");
  function render() {
    if (!open) return; const box = el("div", "msl-b msl-w"), top = el("div", "msl-t"), p = (t, c = "") => box.append(el("p", c, t)); top.append(el("b", "", "캐싱"), btn("msl-x", "✕", close)); top.lastChild.setAttribute("aria-label", "닫기"); box.append(top);
    if (!m) p("불러오는 중이에요…"); else {
      const r = m.rows[0]; if (!r) p("답장을 한 번 받으면 여기에 나와요."); else { p(r.hit ? `지난번엔 ${pct(r)}% 캐싱됐어요` : "지난번엔 캐싱이 안 됐어요", "n"); p(`보낸 글 ${n(r.in)}토큰 중 ${n(r.hit)}토큰`); if (why(r)) p(why(r), "s"); }
      if (m.rows.length > 1) { const l = el("div", "msl-r"); for (const x of m.rows.slice(0, all ? 30 : 6)) { const d = el("div"); d.append(el("span", "", hm(x.at)), el("span", "", n(x.in)), el("b", "", `${pct(x)}%`)); l.append(d); } box.append(l); if (m.rows.length > 6 && !all) box.append(btn("msl-u", "더 보기", () => { all = true; render(); })); }
      const t = el("label", "msl-s"), i = el("input"); i.type = "checkbox"; i.checked = m.on; i.setAttribute("role", "switch"); i.addEventListener("change", () => { m.on = i.checked; ctx.sendToBackend({ type: "save_on", on: m.on }); }); const q = el("span"); q.append(el("b", "", "캐싱 켜기"), el("small", "", "늘 같은 글은 앞에, 매번 바뀌는 기억과 메모는 뒤에 모아 보내요.")); t.append(q, i); box.append(t);
      if (r) box.append(btn("msl-u", copied ? "복사했어요" : "기록 복사", async () => { const text = m.rows.map((x) => `${hm(x.at)} ${x.model} 입력 ${x.in} 캐싱 ${x.hit} (${pct(x)}%) 출력 ${x.out} 같은글 ${x.same}% ${x.where}${x.spot ? ` “${x.spot}”` : ""}${x.cost ? ` $${x.cost}` : ""}`).join("\n"); try { await navigator.clipboard.writeText(text); copied = true; } catch { copied = false; } render(); setTimeout(() => { copied = false; render(); }, 2000); }));
    }
    root.replaceChildren(box);
  }
  root.addEventListener("pointerdown", (e) => { if (e.target === root) close(); }); root.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); e.stopPropagation(); });
  return { openSave() { open = true; all = copied = false; root.hidden = false; render(); ctx.sendToBackend({ type: "save_open" }); }, message(x) { if (x?.type !== "save_rows") return false; m = { on: x.on, rows: x.rows || [] }; render(); return true; }, dispose() { root.remove(); } };
}

// 본문에 [[줄리안:소파]]처럼 글자로 남은 사진 이름을 사진으로 바꿔 보여 준다. 저장된 대화는 바꾸지 않는다
function setupPics(ctx) {
  const TAG = /\[\[\s*((?:[A-Z][A-Z0-9]{0,5}_)?[가-힣]{1,10})\s*(?:[:：]\s*([^\[\]\n]{1,20}?)\s*)?\]\]/, got = new Map(), asked = new Map(), broken = new Map(); let made = [], timer = 0, chat = "";
  const ROOT = '[data-component="MessageContent"]', soon = () => { if (!timer) timer = setTimeout(scan, 700); };
  const now = () => { try { return ctx.getActiveChat() || {}; } catch { return {}; } };
  function scan() {
    timer = 0; const c = now(); if (!c.chatId) return; if (c.chatId !== chat) { chat = c.chatId; got.clear(); asked.clear(); broken.clear(); }
    // 답장이 다시 그려지면 전에 넣은 사진을 치운다
    made = made.filter((x) => { if (x.node.isConnected && x.node.data === x.left && x.img.isConnected) return true; x.img.remove(); return false; });
    const need = new Set(), ask = (k) => { if (Date.now() - (asked.get(k) || 0) > 60000) { asked.set(k, Date.now()); need.add(k); } };
    for (const img of document.querySelectorAll(`${ROOT} img[alt]`)) if (img.complete && !img.naturalWidth && img.getAttribute("src") && img.loading !== "lazy") onError({ target: img });
    for (const root of document.querySelectorAll(ROOT)) {
      if (root.hasAttribute("data-message-streaming") || root.hasAttribute("data-display-pending") || !root.textContent.includes("[[")) continue;
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = []; while (walk.nextNode()) if (walk.currentNode.data.includes("[[") && !walk.currentNode.parentElement?.closest("code,pre,textarea,mark")) nodes.push(walk.currentNode);
      for (const node of nodes) {
        for (let guard = 0; guard < 6; guard++) {
          const m = TAG.exec(node.data); if (!m) break; const k = `${m[1]}:${(m[2] || "기본").trim()}`; if (!got.has(k)) { ask(k); break; } const hit = got.get(k); if (!hit) break;
          node.data = node.data.slice(0, m.index) + node.data.slice(m.index + m[0].length); for (const x of made) if (x.node === node) x.left = node.data;
          if (hit.src) { const img = document.createElement("img"), like = document.querySelector(`${ROOT} img[class*="proseImage"]`); img.src = hit.src; img.alt = hit.who; img.dataset.mscPic = "1"; if (like) img.className = like.className; node.before(img); made.push({ img, node, left: node.data }); }
        }
      }
    }
    if (need.size) ctx.sendToBackend({ type: "pic_fix", chatId: chat, characterId: c.characterId || "", tags: [...need] });
  }
  // 주소가 죽어서 깨진 사진도 파일에 담긴 기본 사진으로 바꾼다
  const onError = (e) => {
    const img = e.target; if (!(img instanceof HTMLImageElement) || img.dataset.mscFix || !img.closest(ROOT)) return; const who = /^((?:[A-Z][A-Z0-9]{0,5}_)?[가-힣]{1,10})(?:\s|$)/.exec(img.alt || "")?.[1], c = now(); if (!who || !c.chatId) return;
    img.dataset.mscFix = "1"; const k = `!${who}:기본`, l = broken.get(k) || []; l.push(img); broken.set(k, l); if (got.get(k)?.src) { img.src = got.get(k).src; return; }
    if (Date.now() - (asked.get(k) || 0) > 60000) { asked.set(k, Date.now()); ctx.sendToBackend({ type: "pic_fix", chatId: c.chatId, characterId: c.characterId || "", tags: [k] }); }
  };
  const eye = new MutationObserver(soon); eye.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-message-streaming", "data-display-pending"] });
  document.addEventListener("error", onError, true); soon();
  return {
    message(m) { if (m?.type !== "pic_fix") return false; if (m.chatId !== now().chatId) return true; if (chat !== m.chatId) scan(); for (const [k, v] of Object.entries(m.map || {})) { got.set(k, v); if (k[0] === "!" && v?.src) { for (const img of broken.get(k) || []) img.src = v.src; broken.delete(k); } } soon(); return true; },
    dispose() { eye.disconnect(); clearTimeout(timer); document.removeEventListener("error", onError, true); for (const x of made) x.img.remove(); },
  };
}

// 유저노트 화면: 이 채팅의 노트와, 꺼내 쓰는 보관함
function setupNote(ctx, el) {
  const composer = ctx.composer;
  const MAX = 20000;
  let famSeen = null, famLink = false, famWho = "";
  let chat = null, open = false, loaded = false, tab = "chat", text = "", saved = "", list = [], error = "", status = "", ask = null, edit = null, timer = 0, tries = 0, req = 0, waiting = null, canUndo = false, canReturn = false, manage = false, filling = [], fams = null, famId = "", famNeed = false, famAll = false, famBusy = false, famSaid = "", famTimer = 0;
  const root = el("div", "sms note");
  root.hidden = true; root.tabIndex = -1;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "유저노트");
  document.body.append(root);
  const send = (msg) => { waiting = `n${++req}`; error = ""; ctx.sendToBackend({ chatId: chat, req: waiting, ...msg }); };
  const button = (cls, text, fn, label) => { const b = el("button", cls, text); b.type = "button"; if (label) b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b; };
  const icon = (name, label, fn) => { const b = button("sms-ib", undefined, fn, label); b.innerHTML = ICON[name]; return b; };
  const dirty = () => loaded && (text !== saved || !!(edit && (edit.title !== edit.was.title || edit.text !== edit.was.text)));

  function openNote(first) {
    const id = composer.getState().chatId;
    if (!id) return;
    chat = id; open = true; loaded = false; tab = first || "chat"; fams = null; famId = famSaid = ""; famNeed = famAll = famBusy = false; text = saved = ""; error = status = ""; ask = edit = null; tries = 0;
    root.hidden = false;
    fetchNote(); render(); if (tab === "fam") openFam();
  }
  function fetchNote() {
    clearTimeout(timer);
    if (!open || loaded) return;
    send({ type: "note_open" });
    if (++tries === 5) { error = "아직 못 불러왔어요. 저장한 노트는 그대로 있으니 새로고침해 보세요."; render(); }
    timer = setTimeout(fetchNote, 1500);
  }
  function shut() { clearTimeout(timer); clearTimeout(famTimer); open = false; root.hidden = true; root.replaceChildren(); }
  function close() { if (dirty()) { ask = { kind: "leave" }; render(); } else shut(); }

  function save() { status = "저장하는 중이에요…"; send({ type: "note_save", text }); text = text.slice(0, MAX); render(); }
  function use(n, how) {
    text = how === "add" ? `${text.trimEnd()}\n\n${n.text}` : n.text;
    tab = "chat"; edit = null; ask = null; save();
  }
  function pick(n) {
    if (!text.trim() || text === n.text) use(n); else { ask = { kind: "use", n }; tab = "chat"; edit = null; render(); }
  }

  function area(value, label, hint, onInput) {
    const t = el("textarea"); t.value = value; t.maxLength = MAX; t.placeholder = hint; t.setAttribute("aria-label", label);
    t.addEventListener("input", () => { onInput(t.value); grow(); });
    return shrink(t);
  }
  const count = (n) => `${n.toLocaleString("ko-KR")}자`;
  const gist = (n) => (n.text.trim().replace(/^\[[^\]\n]*\]\s*/, "") || n.text).replace(/\{\{user\}\}/gi, "나").replace(/[■#*]+/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
  const put = (body, foot) => { const f = document.createDocumentFragment(); f.append(body); if (foot) { const b = el("div", "nt-foot"); b.append(foot); f.append(b); } return f; };
  // 글이 길어지는 만큼 카드가 자란다. 끝에서 쓰는 중이면 쓰는 줄이 보이게 따라간다.
  function grow() {
    const ta = root.querySelector("textarea"), fit = ta?.parentNode, body = ta?.closest(".nt-body");
    if (!body || !ta.offsetWidth) return;
    ta.style.setProperty("height", "0px", "important");
    const need = ta.scrollHeight * (fit.clientWidth / ta.offsetWidth);
    ta.style.removeProperty("height");
    fit.style.height = `${Math.max(150, Math.ceil(need) + 2)}px`; ta.scrollTop = 0;
    if (document.activeElement === ta && ta.selectionEnd === ta.value.length) { const over = fit.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 12; if (over > 0) body.scrollTop += over; }
  }
  function card(...nodes) {
    const box = el("div", "nt-card"); box.append(...nodes);
    box.addEventListener("click", (e) => { if (e.target === box) box.querySelector("textarea")?.focus(); });
    return box;
  }
  function askBox(message, ...buttons) {
    const box = el("div", "nt-ask"), row = el("div");
    row.append(...buttons); box.append(el("p", "", message), row); box.setAttribute("role", "alertdialog");
    return box;
  }
  const cancel = () => button("sms-btn", "취소", () => { ask = null; render(); });

  function wrong(body) { if (error) { const e = el("p", "", error); e.style.color = "var(--lumiverse-danger,#e5484d)"; e.setAttribute("role", "alert"); body.append(e); } }
  function chatView() {
    const body = el("div", "nt-body");
    if (!loaded) { body.append(el("p", "", error || "노트를 불러오는 중이에요…")); return put(body); }
    const line = el("div", "nt-line"), num = el("span", "", count(text.length)), out = el("output", "", status);
    const keep = button("nt-link", "보관함에 저장", () => { ask = { kind: "keep", title: list.find((n) => n.text === saved)?.title || "" }; render(); root.querySelector(".nt-ask input")?.focus(); });
    const go = button("sms-btn main", "저장", save);
    const fresh = () => { num.textContent = count(text.length); go.disabled = text === saved; keep.disabled = !text.trim(); };
    const ta = area(text, "이 채팅의 유저노트", "예) 줄리안과는 소꿉친구 사이다.\n예) 답장은 500단어 정도로 쓴다.", (v) => { text = v; status = ""; out.textContent = ""; fresh(); });
    fresh();
    line.append(num, out, keep); body.append(card(ta, line));
    wrong(body);
    if (list.length) {
      const tiles = el("div", "nt-tiles");
      for (const n of list.slice(0, 4)) { const b = button("nt-tile", undefined, () => pick(n), `‘${n.title}’ 꺼내 쓰기`); b.append(el("b", "", n.title), el("small", "", gist(n))); tiles.append(b); }
      body.append(el("h3", "", "꺼내 쓰기"), tiles);
      if (list.length > 4) body.append(button("sms-btn", `보관함 ${list.length}개 모두 보기`, () => { tab = "box"; ask = null; error = status = ""; render(); }));
    } else if (!canReturn) { // 노트를 치운 뒤에는 다시 권하지 않는다
      const row = el("div", "nt-chips"); row.append(button("", "애드온 가져오기", bring)); body.append(row);
    }
    if (ask?.kind === "use") {
      const n = ask.n;
      return put(body, askBox(`이미 적은 내용이 있어요. ‘${n.title}’ 노트를 어떻게 넣을까요?`, button("sms-btn main", "바꾸기", () => use(n)), button("sms-btn", "밑에 이어 붙이기", () => use(n, "add")), cancel()));
    }
    if (ask?.kind === "keep") {
      const input = el("input"); input.type = "text"; input.maxLength = 40; input.value = ask.title; input.placeholder = "예) 알렉스 설정"; input.setAttribute("aria-label", "보관할 노트 제목");
      const same = () => list.find((n) => n.title === ask.title.trim());
      const ok = button("sms-btn main", same() ? "덮어쓰기" : "보관하기", () => { if (!ask.title.trim()) { input.focus(); return; } status = "보관하는 중이에요…"; send({ type: "note_keep", id: same()?.id, title: ask.title, text }); });
      input.addEventListener("input", () => { ask.title = input.value; ok.textContent = same() ? "덮어쓰기" : "보관하기"; });
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) ok.click(); });
      const box = askBox("다른 채팅에서도 꺼내 쓸 수 있게 제목을 붙여 주세요.", ok, cancel());
      box.insertBefore(shrink(input), box.lastChild); return put(body, box);
    }
    const acts = el("div", "nt-acts"); acts.append(go); return put(body, acts);
  }
  function editView() {
    const body = el("div", "nt-body"), input = el("input");
    input.type = "text"; input.maxLength = 40; input.value = edit.title; input.placeholder = "노트 제목"; input.setAttribute("aria-label", "노트 제목");
    input.addEventListener("input", () => { edit.title = input.value; fresh(); });
    const line = el("div", "nt-line"), num = el("span");
    const go = button("sms-btn main", "저장", () => { status = "저장하는 중이에요…"; send({ type: "note_keep", id: edit.id, title: edit.title, text: edit.text }); });
    const fresh = () => { num.textContent = count(edit.text.length); go.disabled = !edit.title.trim() || !edit.text.trim() || (edit.title === edit.was.title && edit.text === edit.was.text); };
    const ta = area(edit.text, "노트 내용 고치기", "노트 내용", (v) => { edit.text = v; fresh(); });
    fresh(); line.append(num); const page = card(shrink(input), ta, line); page.classList.add("t"); body.append(page);
    wrong(body);
    if (ask?.kind === "drop") return put(body, askBox("보관함에서 지울까요? 이미 채팅에 넣은 노트는 그대로 있어요.", button("sms-btn bad", "지우기", () => { send({ type: "note_drop", id: edit.id }); edit = ask = null; render(); }), cancel()));
    const acts = el("div", "nt-acts");
    if (edit.id) acts.append(button("sms-btn bad", "지우기", () => { ask = { kind: "drop" }; render(); }));
    acts.append(go); return put(body, acts);
  }
  const addNew = () => startEdit({ id: "", title: "", text: "" });
  function boxView() {
    const body = el("div", "nt-body");
    if (!list.length) body.append(el("p", "", "자주 쓰는 노트를 보관해 두면 어느 채팅에서든 꺼내 쓸 수 있어요."));
    const s = status || error; if (s) { const p = el("p", "", error || status); p.setAttribute("role", "status"); if (error) p.style.color = "var(--lumiverse-danger,#e5484d)"; body.append(p); }
    const tiles = el("div", "nt-tiles");
    for (const n of list) {
      const box = el("div", "nt-tile big"), b = button("open", undefined, () => startEdit(n), `‘${n.title}’ 고치기`);
      b.append(el("b", "", n.title), el("small", "", gist(n))); box.append(b, button("nt-link", "꺼내 쓰기", () => pick(n), `‘${n.title}’ 꺼내 쓰기`)); tiles.append(box);
    }
    const more = button("nt-tile big new", undefined, addNew); more.innerHTML = ICON.plus; more.append(el("b", "", "새 노트")); tiles.append(more);
    body.append(tiles);
    const tool = button("sms-btn", manage ? "애드온 관리 닫기" : "애드온 관리", () => { manage = !manage; status = error = ""; render(); if (manage) { const b = root.querySelector(".nt-body"); b.scrollTop = b.scrollHeight; } });
    tool.setAttribute("aria-expanded", String(manage)); body.append(tool);
    if (manage) {
      const all = el("div", "nt-acts nt-more");
      all.append(button("sms-btn", "파일로 애드온 채우기", fillFrom), button("sms-btn", "애드온 가져오기", bring));
      if (list.length) all.append(button("sms-btn", "애드온에 있는 노트 치우기", tidy));
      if (canUndo) all.append(button("sms-btn", "채우기 되돌리기", () => { ask = { kind: "undo" }; status = error = ""; render(); }));
      if (canReturn) all.append(button("sms-btn", "치운 노트 되살리기", () => { status = "되살리는 중이에요…"; send({ type: "note_tidy_undo" }); render(); }));
      body.append(all);
    }
    if (ask?.kind === "fill") {
      const a = ask.look.length, b = ask.notes.length, c = (ask.make || []).length, n = a + b + c, box = askBox(n ? [a + b && `${[a && `애드온 ${a}개`, b && `보관함 노트 ${b}개`].filter(Boolean).join("와 ")}를 파일에 있는 글로 고칠게요.`, c && `새 글 ${c}개는 빈 애드온에 이름까지 채울게요.`, "지금 글은 따로 보관해서 되돌릴 수 있어요."].filter(Boolean).join(" ") : ask.same ? "이미 파일과 똑같아요. 바꿀 것이 없어요." : "이 파일에 맞는 애드온을 찾지 못했어요.", ...(n ? [button("sms-btn main", c ? "모두 넣기" : "모두 바꾸기", () => { const items = ask.items; ask = null; status = "바꾸는 중이에요…"; send({ type: "note_fill", items }); render(); })] : []), n ? cancel() : button("sms-btn", "닫기", () => { ask = null; render(); }));
      const names = el("ul", "nt-names"); for (const x of ask.make || []) names.append(el("li", "", `새로 넣기 · ${x}`)); for (const x of new Set([...ask.look, ...ask.notes])) names.append(el("li", "", x)); if (n) box.insertBefore(names, box.lastChild);
      if (ask.need) box.insertBefore(el("p", "", `새 글을 넣을 빈 애드온이 ${ask.need}개 모자라요. 페르소나 탭의 ‘전역 애드온 라이브러리’에서 ‘전역 애드온 추가’를 ${ask.need}번 누른 다음, 파일을 다시 골라 주세요. 이름은 안 적어도 돼요.`), box.lastChild);
      if (ask.miss.length) box.insertBefore(el("p", "", `못 찾아서 그대로 두는 것: ${ask.miss.join(", ")}`), box.lastChild);
      return put(body, box);
    }
    if (ask?.kind === "undo") return put(body, askBox("파일로 채우기 전 글로 되돌릴까요? 그 뒤에 직접 고친 글은 그대로 둬요.", button("sms-btn main", "되돌리기", () => { ask = null; status = "되돌리는 중이에요…"; send({ type: "note_fill_undo" }); render(); }), cancel()));
    if (ask?.kind === "tidy") {
      const n = ask.tidy.length, box = askBox(n ? `애드온에도 있는 노트 ${n}개를 보관함에서 치울까요? 애드온은 그대로 있어요.` : "치울 노트가 없어요. 애드온과 제목이 같은 노트만 찾아요.", ...(n ? [button("sms-btn main", "치우기", () => { ask = null; status = "치우는 중이에요…"; send({ type: "note_tidy" }); render(); }), cancel()] : [button("sms-btn", "닫기", () => { ask = null; render(); })]));
      const names = el("ul", "nt-names"); for (const x of ask.tidy) names.append(el("li", "", x)); if (n) box.insertBefore(names, box.lastChild);
      return put(body, box);
    }
    return put(body);
  }
  // 가문 탭: 전역 애드온의 가문 글을 보기 좋게 보여 준다. 읽기만 한다.
  async function openFam(asked) {
    let ok = false;
    try { ok = (await ctx.permissions.getGranted()).includes("personas"); } catch { /* 아래에서 안내한다 */ }
    if (!ok && asked) ok = await allowed("전역 애드온 라이브러리에 적어 둔 가문 글을 보여 주기 위해 필요해요.");
    famNeed = !ok; if (ok) error = "";
    if (ok) ctx.sendToBackend({ type: "note_family", chatId: chat });
    render();
  }
  async function linkFam() {
    try {
      await ctx.permissions.request(["chats"], { reason: "이 채팅에서 어떤 가문 애드온을 켜 두었는지 읽기 위해 필요해요. 읽기만 하고 채팅은 바꾸지 않아요." });
      if ((await ctx.permissions.getGranted()).includes("chats")) { error = ""; fams = null; openFam(); return; }
    } catch { /* 아래에서 안내한다 */ }
    error = "허용이 한 번 필요해요. 다시 눌러 주세요."; render();
  }
  // 이 방에서만 가문을 켜고 끈다
  function setFam(f, on) {
    if (famBusy) return;
    famBusy = true; famSaid = error = ""; ctx.sendToBackend({ type: "note_fam_set", chatId: chat, id: f.id, on }); render();
  }
  function famView() {
    const body = el("div", "nt-body");
    wrong(body);
    if (famNeed) { const acts = el("div", "nt-acts"); acts.append(button("sms-btn main", "가문 불러오기", () => openFam(true))); body.append(el("p", "", "애드온에 적어 둔 가문을 여기서 바로 볼 수 있어요."), acts); return put(body); }
    if (!fams) { if (!error) body.append(el("p", "", "가문을 불러오는 중이에요…")); return put(body); }
    if (!fams.length) { body.append(el("p", "", "애드온에서 가문 글을 찾지 못했어요. 애드온 이름에 ‘가문’을 넣으면 여기에 나와요.")); return put(body); }
    if (famLink) { const acts = el("div", "nt-acts"); acts.append(button("sms-btn main", "켜 둔 애드온이랑 연결하기", linkFam)); body.append(el("p", "", "한 번만 허용하면, 페르소나에서 켜 둔 가문이 바로 나와요."), acts); }
    // 켜 둔 가문만 바로 보여 준다. 나머지는 맨 아래 버튼을 눌러야 나온다.
    const on = fams.filter((f) => f.on), now = famAll ? null : fams.find((f) => f.id === famId) || on[0] || (famLink ? null : fams.find((f) => f.def));
    const go = (id, all) => { famId = id; famAll = !!all; famSaid = ""; render(); };
    if (famSaid) { const p = el("p", "", famSaid); p.setAttribute("role", "status"); body.append(p); }
    if (!now) {
      if (on.length) body.append(button("sms-btn", "켜 둔 가문으로 돌아가기", () => go(on[0].id)));
      else body.append(el("p", "", famLink ? "아직 연결 전이라 어떤 가문이 켜져 있는지 몰라요." : `${famWho ? `‘${famWho}’ 페르소나에` : "이 채팅에"} 켜 둔 가문이 없어요. 아래에서 가문을 고르고 ‘이 방에 켜기’를 눌러 주세요.`));
      for (const f of fams.filter((x) => !x.on)) { const row = button("sms-row", undefined, () => go(f.id)), d = el("div"); d.append(el("b", "", f.title), el("small", "", f.sub || "")); row.append(d); body.append(row); }
      return put(body);
    }
    if (!now.on && on.length) body.append(button("sms-btn", "켜 둔 가문으로 돌아가기", () => go(on[0].id)));
    if (now.on && on.length > 1) { const chips = el("div", "nt-chips"); for (const f of on) { const b = button("", f.title, () => go(f.id)); b.setAttribute("aria-pressed", String(f === now)); chips.append(b); } body.append(chips); }
    if (!now.on && !famLink) {
      const acts = el("div", "nt-acts"), b = button("sms-btn main", famBusy ? "켜는 중이에요…" : on.length ? "이 방은 이 가문으로 바꾸기" : "이 방에 켜기", () => setFam(now, true));
      b.disabled = famBusy; acts.append(b);
      if (!on.length) body.append(el("p", "", now.def ? "페르소나에는 켜져 있는데, 이 방에서만 꺼져 있어요." : "이 방에서는 꺼져 있는 가문이에요."));
      body.append(acts);
    }
    const page = el("div", "nt-fam"), title = el("h3", "", now.title);
    if (now.on) title.append(el("small", "", now.why === "name" ? "성이 같은 가문" : "지금 켜짐"));
    page.append(title); if (now.sub) page.append(el("p", "nt-sub", now.sub));
    if (now.on && now.why === "name") page.append(el("p", "nt-sub", "이 채팅의 AI가 읽은 글에서는 가문 내용을 찾지 못했어요. 페르소나에 이 애드온이 켜져 있는지 확인해 주세요."));
    let box = null, ul = null;
    const into = () => { if (!box) { box = el("section"); page.append(box); } return box; };
    for (const raw of now.text.split("\n")) {
      const l = raw.trim(), h = /^(?:■|#{1,4})\s*(.+)$/.exec(l), li = /^[-*•·]\s+(.+)$/.exec(l);
      if (!l) { ul = null; continue; }
      if (h) { box = null; ul = null; into().append(el("h4", "", h[1])); }
      else if (li) { if (!ul) { ul = el("ul"); into().append(ul); } ul.append(el("li", "", li[1])); }
      else { ul = null; into().append(el(/^[^·]{1,14} · .{2,60}[)）]$/.test(l) ? "h5" : "p", "", l)); }
    }
    body.append(page);
    if (fams.length > 1) body.append(button("sms-btn", "다른 가문 보기", () => go("", true)));
    if (now.on && !now.why && !famLink) { const b = button("sms-btn", famBusy ? "바꾸는 중이에요…" : "이 방에서 끄기", () => setFam(now, false)); b.disabled = famBusy; body.append(b); }
    return put(body);
  }
  async function allowed(reason) {
    try {
      let g = await ctx.permissions.getGranted();
      if (!g.includes("personas")) {
        await ctx.permissions.request(["personas"], { reason });
        g = await ctx.permissions.getGranted();
      }
      if (g.includes("personas")) return true;
    } catch { /* 아래에서 안내한다 */ }
    status = ""; error = "애드온을 쓰려면 허용이 한 번 필요해요. 다시 눌러 주세요."; render(); return false;
  }
  // 전역 애드온(가문 등)을 보관함으로 복사한다
  async function bring() {
    if (!(await allowed("전역 애드온 라이브러리에 적어 둔 글을 유저노트 보관함으로 복사하기 위해 필요해요."))) return;
    error = ""; status = "가져오는 중이에요…"; send({ type: "note_import" }); render();
  }
  async function tidy() {
    if (!(await allowed("어떤 노트가 애드온에도 있는지 확인하기 위해 필요해요."))) return;
    error = ""; status = "찾는 중이에요…"; send({ type: "note_tidy_look" }); render();
  }
  // 파일에 적힌 자세한 글로 전역 애드온을 채운다. 무엇이 바뀌는지 먼저 보여 주고 물어본다.
  function fillFrom() {
    const pick = el("input"); pick.type = "file"; pick.accept = ".json,application/json"; pick.style.display = "none"; document.body.append(pick);
    pick.addEventListener("change", async () => {
      const file = pick.files?.[0]; pick.remove();
      if (!file) return;
      let data;
      try { data = file.size < 2e6 ? JSON.parse(await file.text()) : null; } catch { /* 아래에서 안내한다 */ }
      if (data?.type !== "my_shortcuts_addons" || !Array.isArray(data.items)) { status = ""; error = "애드온 채우기 파일이 아니에요. 파일을 다시 확인해 주세요."; render(); return; }
      if (!(await allowed("고른 파일의 글로 전역 애드온을 채우기 위해 필요해요. 바꾸기 전에 한 번 더 물어봐요."))) return;
      error = ""; status = "애드온을 찾는 중이에요…"; filling = data.items; send({ type: "note_fill_look", items: filling }); render();
    });
    pick.click();
  }
  function startEdit(n) { edit = { id: n.id, title: n.title, text: n.text, was: { title: n.title, text: n.text } }; ask = null; error = ""; render(); }

  function render() {
    if (!open) return;
    const old = root.querySelector("textarea"), pos = old && document.activeElement === old ? [old.selectionStart, old.selectionEnd, 0, old.getAttribute("aria-label")] : null;
    const key = `${tab}/${edit ? edit.id : ""}/${!!edit}`, was = root.querySelector(".nt-body"), at = was && was.dataset.k === key ? was.scrollTop : 0;
    const win = el("div", "sms-win"), top = el("div", "sms-top");
    if (edit) top.append(icon("back", "보관함으로", () => { if (edit.title !== edit.was.title || edit.text !== edit.was.text) { ask = { kind: "leave", back: true }; render(); } else { edit = ask = null; error = ""; render(); } }));
    top.append(el("h2", "", edit ? (edit.id ? "노트 고치기" : "새 노트") : "유저노트")); if (!edit && tab === "box") top.append(icon("plus", "새 노트 쓰기", addNew));
    top.append(icon("x", "유저노트 닫기", close));
    win.append(top);
    if (!edit) {
      const tabs = el("div", "nt-tabs"); tabs.setAttribute("role", "tablist");
      for (const [k, label] of [["chat", "이 채팅"], ["box", list.length ? `보관함 ${list.length}` : "보관함"], ["fam", "가문"]]) {
        const b = button("", label, () => { tab = k; ask = null; error = status = ""; render(); if (k === "fam") openFam(); }); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(tab === k)); tabs.append(b);
      }
      win.append(tabs);
    }
    const view = edit ? editView() : tab === "box" ? boxView() : tab === "fam" ? famView() : chatView();
    if (ask?.kind === "leave") {
      const back = ask.back, body = view.querySelector(".nt-body");
      const box = askBox("저장하지 않은 내용이 있어요.", button("sms-btn main", "계속 쓰기", () => { ask = null; render(); }), button("sms-btn bad", "저장 안 하고 나가기", () => { ask = null; edit = null; error = ""; if (back) render(); else shut(); }));
      win.append(put(body, box));
    } else win.append(view);
    const had = root.contains(document.activeElement);
    root.replaceChildren(win); grow(); if (had) root.focus({ preventScroll: true }); // 버튼이 새로 그려져도 Esc가 듣게 한다
    const page = root.querySelector(".nt-body"); page.dataset.k = key; page.scrollTop = at;
    const now = root.querySelector("textarea");
    if (pos && now && now.getAttribute("aria-label") === pos[3]) { now.focus({ preventScroll: true }); now.setSelectionRange(pos[0], pos[1]); }
  }
  const vv = window.visualViewport;
  const fit = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1, cut = window.innerHeight - vv.height > 120; root.style.height = cut ? `${vv.height / scale}px` : ""; root.style.bottom = cut ? "auto" : ""; root.style.top = cut ? `${vv.offsetTop / scale}px` : ""; root.classList.toggle("cut", cut); if (open) grow(); };
  vv?.addEventListener("resize", fit); vv?.addEventListener("scroll", fit);
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); e.stopPropagation(); });
  root.addEventListener("pointerdown", (e) => { if (e.target === root) close(); });
  return {
    openNote,
    message(m) {
      if (m?.type === "note_fam_poke") {
        if (open && tab === "fam" && fams && !famBusy && !famNeed && (!m.chatId || m.chatId === chat)) { clearTimeout(famTimer); famTimer = setTimeout(() => { if (open && tab === "fam" && !famBusy) ctx.sendToBackend({ type: "note_family", chatId: chat }); }, 400); }
        return true;
      }
      if (m?.type === "note_fam") {
        if (!open || m.chatId !== chat) return true;
        if (famBusy && !m.did) return true;
        const was = JSON.stringify([fams, famLink, famWho, error]), onWas = JSON.stringify((fams || []).filter((f) => f.on).map((f) => f.id));
        if (m.did) { famBusy = false; famAll = false; famSaid = m.did.on ? `이 방에 ${m.did.title} 가문을 켰어요. 다음 답장부터 들어가요.` : `이 방에서 ${m.did.title} 가문을 껐어요.`; }
        fams = Array.isArray(m.list) ? m.list : []; famSeen = m.seen || null; famLink = m.link === true; famWho = m.who || "";
        // 켜진 가문이 바뀌면 그 가문을 바로 보여 준다
        const onNow = fams.filter((f) => f.on);
        if (!fams.some((f) => f.id === famId) || (onNow.length && onWas !== JSON.stringify(onNow.map((f) => f.id)))) { famId = onNow[0]?.id || ""; if (onNow.length) famAll = false; }
        if (tab === "fam" && (m.did || was !== JSON.stringify([fams, famLink, famWho, error]))) render();
        return true;
      }
      if (m?.type !== "note" && m?.type !== "note_error") return false;
      if (!open || m.chatId !== chat) return true;
      if (m.type === "note_error") { famBusy = false; error = m.message || "저장하지 못했어요."; status = ""; render(); return true; }
      list = Array.isArray(m.list) ? m.list : [];
      const still = text === saved; saved = String(m.text || ""); if (loaded && still) text = saved; canUndo = !!m.canUndo; canReturn = !!m.canReturn;
      if (!loaded) { loaded = true; clearTimeout(timer); text = saved; error = ""; }
      else if (m.req === waiting) {
        if (status === "저장하는 중이에요…") status = "저장했어요";
        if (status === "보관하는 중이에요…") { status = "보관함에 넣었어요"; ask = null; }
        if (m.fill?.look) { ask = { kind: "fill", ...m.fill, items: filling }; status = ""; }
        else if (m.fill?.tidy) { ask = { kind: "tidy", tidy: m.fill.tidy }; status = ""; }
        else if (m.fill && "tidied" in m.fill) { status = `노트 ${m.fill.tidied}개를 치웠어요. 애드온은 그대로 있어요`; manage = false; }
        else if (m.fill && "returned" in m.fill) status = `노트 ${m.fill.returned}개를 되살렸어요`;
        else if (m.fill && "done" in m.fill) status = [m.fill.done + m.fill.notes && `${[m.fill.done && `애드온 ${m.fill.done}개`, m.fill.notes && `보관함 노트 ${m.fill.notes}개`].filter(Boolean).join("와 ")}를 고쳤어요`, m.fill.made && `새 애드온 ${m.fill.made}개를 채웠어요`].filter(Boolean).join(". ");
        else if (m.fill && "undone" in m.fill) status = `${m.fill.undone}개를 되돌렸어요${m.fill.left ? `. 직접 고친 ${m.fill.left}개는 그대로 뒀어요` : ""}`;
        if (status === "가져오는 중이에요…") status = m.added ? `${m.added}개를 가져왔어요` : "이미 다 가져왔어요";
        if (edit) { const n = list.find((x) => x.title === edit.title.replace(/\s+/g, " ").trim()); if (n && n.text === edit.text) { edit = null; tab = "box"; } }
      }
      render(); return true;
    },
    chatChanged(id) { if (open && id !== chat) shut(); },
    dispose() { clearTimeout(timer); clearTimeout(famTimer); vv?.removeEventListener("resize", fit); vv?.removeEventListener("scroll", fit); root.remove(); },
  };
}

export function setup(ctx) {
  const composer = ctx.composer;
  ctx.dom.addStyle(CSS);
  let items = [];
  let view = "closed"; // closed | list | form | bulk
  let browse = false; // / 버튼으로 연 상태
  let token = null;
  let dismissed = -1;
  let active = 0;
  let menuId = null;
  let confirmId = null;
  let form = null;
  let error = "";
  let pending = null;
  let granted = true;
  let req = 0;

  const panel = document.createElement("div");
  panel.className = "msc-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "내 단축어");
  ctx.ui.mount("chat_composer_above").appendChild(panel);

  const slash = document.createElement("button");
  slash.type = "button";
  slash.className = "msc-slash";
  slash.textContent = "/";
  slash.title = "내 단축어";
  slash.setAttribute("aria-label", "내 단축어 열기");
  ctx.ui.mount("chat_input_tools_left").appendChild(slash);

  const field = () => document.querySelector('[data-component="InputArea"] textarea:not(.msc-panel textarea)');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const size = setupSize();
  const ink = setupInk(field, () => items.map((x) => x.name));
  const sms = setupSms(ctx, el);
  const pics = setupPics(ctx), lite = setupLite(ctx, el), saver = setupSave(ctx, el);
  const note = setupNote(ctx, el);
  // 입력창 ⋯(부가 기능) 메뉴에도 넣는다
  const menus = [];
  for (const [mid, label, icon, run] of [["user-note", "유저노트", ICON.note, () => note.openNote()], ["family", "가문 보기", ICON.fam, () => note.openNote("fam")], ["texts", "문자", ICON.chat, () => sms.openApp()], ["lite-photos", "사진 가볍게", PICON, () => lite.openLite()], ["discount", "캐싱", SAVEIC, () => saver.openSave()]]) {
    try { const h = ctx.ui.registerInputBarAction({ id: mid, label, iconSvg: icon }); h.onClick(run); menus.push(h); } catch { /* 없어도 / 버튼으로 열 수 있다 */ }
  }
  // 서버 쪽이 늦게 켜지면 첫 요청이 사라진다. 목록을 받을 때까지 다시 묻는다.
  let loaded = false, tries = 0, askTimer = 0;
  function fetchList() {
    clearTimeout(askTimer);
    if (loaded) return;
    try { ctx.sendToBackend({ type: "get" }); } catch { /* 연결되면 다시 묻는다 */ }
    tries++;
    if (tries === 9 && view === "list") render();
    askTimer = setTimeout(fetchList, tries < 10 ? 1500 : 10000);
  }
  const btn = (text, cls, onClick) => {
    const b = el("button", `msc-btn ${cls || ""}`.trim(), text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  };
  // 검색칸에 쓴 말이 먼저고, 비어 있으면 입력창의 / 뒤에 친 말로 찾는다
  let word = "";
  const query = () => word || (browse || !token ? "" : token.q), shown = () => filterItems(items, query());
  const finder = el("div", "msc-find"), box = document.createElement("input"), count = el("small"), wipe = el("button");
  box.type = "text"; box.placeholder = "단축어 검색"; box.autocomplete = "off"; box.enterKeyHint = "done"; box.spellcheck = false; box.setAttribute("aria-label", "단축어 검색"); box.setAttribute("autocapitalize", "off");
  wipe.type = "button"; wipe.hidden = true; wipe.innerHTML = ICON.x; wipe.setAttribute("aria-label", "검색 지우기");
  box.addEventListener("input", () => { word = box.value; active = 0; menuId = confirmId = null; toTop = true; render(); });
  box.addEventListener("focus", () => { panel.style.minHeight = `min(${panel.offsetHeight}px,var(--msc-h,340px))`; });
  wipe.addEventListener("click", () => { word = box.value = ""; active = 0; toTop = true; render(); box.focus({ preventScroll: true }); });
  finder.innerHTML = ICON.find; finder.append(shrink(box), count, wipe);
  let toTop = false;
  // 오른쪽 막대. 얼마나 남았는지 보이고, 잡고 끌면 빨리 넘어간다
  function slider(list) {
    const bar = el("div", "msc-bar"), i = el("i"); bar.append(i); let from = null;
    const draw = () => { const h = list.clientHeight, all = list.scrollHeight; bar.hidden = all <= h + 2; if (bar.hidden) return; const t = Math.max(30, (h - 8) * h / all); i.style.height = `${t}px`; i.style.transform = `translateY(${4 + (h - 8 - t) * list.scrollTop / (all - h)}px)`; };
    const to = (e) => { const r = bar.getBoundingClientRect(), k = r.height / (bar.offsetHeight || 1) || 1, t = i.offsetHeight, room = bar.offsetHeight - 8 - t; list.scrollTop = ((e.clientY - r.top) / k - 4 - from) / (room || 1) * (list.scrollHeight - list.clientHeight); };
    bar.addEventListener("pointerdown", (e) => { e.preventDefault(); const r = i.getBoundingClientRect(), k = r.height / (i.offsetHeight || 1) || 1, y = (e.clientY - r.top) / k; from = y >= 0 && y <= i.offsetHeight ? y : i.offsetHeight / 2; bar.setAttribute("data-drag", ""); try { bar.setPointerCapture(e.pointerId); } catch { /* 손이 떨어졌다 */ } to(e); });
    bar.addEventListener("pointermove", (e) => { if (from !== null) to(e); }); for (const n of ["pointerup", "pointercancel"]) bar.addEventListener(n, () => { from = null; bar.removeAttribute("data-drag"); });
    list.addEventListener("scroll", draw, { passive: true }); list.__bar = draw; return bar;
  }

  function close() {
    view = "closed"; browse = false; menuId = confirmId = null; form = null; error = ""; pending = null; word = box.value = ""; panel.style.minHeight = "";
    render();
  }
  function send(msg) {
    pending = `r${++req}`;
    error = "";
    ctx.sendToBackend({ ...msg, req: pending });
  }

  function choose(item) {
    const text = composer.getState().text;
    const put = `/${item.name} `;
    let start, end;
    if (token && !browse) { start = token.start; end = token.end; }
    else { const f = field(); start = f ? f.selectionStart : text.length; end = f ? f.selectionEnd : text.length; }
    const lead = start > 0 && !/\s/.test(text[start - 1]) ? " " : "";
    composer.setText(text.slice(0, start) + lead + put + text.slice(end).replace(/^ /, ""));
    const caret = start + lead.length + put.length;
    token = null; dismissed = -1;
    close();
    composer.focus();
    const f = field();
    if (f) { try { f.setSelectionRange(caret, caret); } catch { /* 입력창이 바뀐 경우 */ } }
  }

  function renderList() {
    const rows = shown();
    if (active >= rows.length) active = 0;
    const list = el("div", "msc-list");
    list.setAttribute("role", "listbox");
    rows.forEach((item, i) => {
      const row = el("div", "msc-row");
      if (i === active) row.setAttribute("data-on", "");
      const pick = el("button", "msc-pick");
      pick.type = "button";
      const name = el("span", "msc-name", `/${item.name}`);
      if (item.pinned) name.insertAdjacentHTML("beforeend", PIN);
      pick.append(name, el("span", "msc-desc", item.desc || item.content.split("\n")[0]));
      pick.addEventListener("click", () => choose(item));
      const more = el("button", "msc-more", "⋯");
      more.type = "button";
      more.setAttribute("aria-label", `/${item.name} 수정 메뉴`);
      more.addEventListener("click", () => { menuId = menuId === item.id ? null : item.id; confirmId = null; render(); });
      row.append(pick, more);
      list.append(row);
      if (menuId !== item.id) return;
      const menu = el("div", "msc-menu");
      if (confirmId === item.id) {
        menu.append(btn("정말 지우기", "bad", () => { send({ type: "delete", id: item.id }); menuId = confirmId = null; render(); }), btn("취소", "", () => { confirmId = null; render(); }));
      } else {
        menu.append(
          btn("수정", "", () => { form = { ...item }; view = "form"; error = ""; render(); }),
          btn(item.pinned ? "고정 해제" : "위에 고정", "", () => { send({ type: "pin", id: item.id, pinned: !item.pinned }); menuId = null; render(); }),
          btn("삭제", "bad", () => { confirmId = item.id; render(); }),
        );
      }
      list.append(menu);
    });
    count.textContent = query() ? `${rows.length}개` : items.length ? `${items.length}개` : ""; wipe.hidden = !word;
    if (!rows.length) list.append(el("div", "msc-empty", !loaded ? (tries > 8 ? "단축어를 아직 못 불러왔어요. 저장한 단축어는 지워지지 않았어요. 새로고침해 보세요." : "단축어를 불러오는 중이에요…") : items.length ? "맞는 단축어가 없어요." : "아직 단축어가 없어요."));
    const foot = el("div", "msc-foot");
    foot.append(
      btn("유저노트", "", () => { close(); note.openNote(); }),
      btn("문자", "", () => { close(); sms.openApp(); }),
      btn("백업", "", () => { form = { text: "" }; view = "bulk"; error = ""; render(); }),
      btn("캐싱", "", () => { close(); saver.openSave(); }),
      el("span", "msc-sp"),
      btn("+ 추가", "main", () => { form = { name: query(), desc: "", content: "" }; view = "form"; error = ""; render(); page.querySelector('[data-k="name"]')?.focus(); }),
    );
    if (error) foot.prepend(el("p", "msc-err", error));
    const mid = el("div", "msc-mid"); mid.append(list, slider(list)); return [mid, foot];
  }
  function input(label, key, opts = {}) {
    const wrap = el("label", opts.area ? "msc-tx" : ""), n = document.createElement(opts.area ? "textarea" : "input");
    wrap.append(el("small", "", label)); if (opts.lead) wrap.append(el("i", "", opts.lead));
    if (!opts.area) n.type = "text";
    n.value = form[key] ?? "";
    n.placeholder = opts.placeholder || "";
    n.dataset.k = key; n.autocomplete = "off"; n.setAttribute("aria-label", label);
    n.addEventListener("input", () => { form[key] = n.value; });
    wrap.append(shrink(n));
    return wrap;
  }
  // 위에 취소와 저장을 두고, 아래는 전부 쓰는 칸으로 쓴다
  function pageOf(name, label, busy, onSave, parts) {
    const head = el("div", "msc-ph"), cancel = el("button", "msc-pc", "취소"), ok = el("button", "msc-ps", pending ? busy : label), body = el("div", "msc-form"), win = el("div");
    cancel.type = ok.type = "button"; cancel.addEventListener("click", back); ok.addEventListener("click", onSave); ok.disabled = !!pending;
    head.append(cancel, el("b", "", name), ok); if (error) { const e = el("p", "msc-err", error); e.setAttribute("role", "alert"); body.append(e); }
    body.append(...parts); win.append(head, body); return win;
  }
  function renderForm() {
    const two = el("div", "msc-gr");
    two.append(input("이름", "name", { placeholder: "예: 질투", lead: "/" }), input("설명", "desc", { placeholder: "예: 질투하는 장면이 보고 싶을 때" }));
    return pageOf(form.id ? "단축어 수정" : "새 단축어", "저장", "저장 중…", () => {
      if (!String(form.name || "").trim() || !String(form.content || "").trim()) { error = "이름과 내용을 모두 적어 주세요."; render(); return; }
      send({ type: "save", item: form }); render();
    }, [two, input("AI에게 시킬 말", "content", { area: true, placeholder: "여기에 지시문을 붙여넣으세요. {user}와 {char}도 쓸 수 있어요." })]);
  }
  function renderBulk() {
    return pageOf("백업", "넣기", "넣는 중…", () => {
      const parsed = parseBulk(form.text || "");
      const bad = parsed.find((x) => !x.name || !x.content);
      if (!parsed.length || bad) { error = bad ? `내용이 비어 있어요: /${bad.name || "이름 없음"}` : "넣을 단축어를 적어 주세요."; render(); return; }
      send({ type: "bulk", items: parsed }); render();
    }, [
      el("p", "msc-note", "한 번에 여러 개를 넣을 수 있어요. 첫 줄은 /이름 | 설명, 다음 줄부터 내용, 단축어 사이에는 === 한 줄을 넣으세요. 이름이 같으면 새 내용으로 바뀌어요."),
      btn("지금 목록 불러오기", "", () => { form.text = toBulk(items); render(); }),
      input("단축어 목록", "text", { area: true, placeholder: "/질투 | 질투 장면\n인물 한 명이 질투를 숨기려다 티가 난다.\n===\n/데이트 | 둘이 외출\n두 사람이 외출하는 장면으로 넘어간다." }),
    ]);
  }
  function back() { view = "list"; browse = true; form = null; error = ""; pending = null; menuId = null; render(); }

  // 화면에 남은 자리만큼만 크게 연다. 키보드가 올라오면 줄어들고, 넘치는 단축어는 목록 안에서 밀어 본다
  let fitted = 0;
  const late = [];
  function fit() {
    if (view === "closed" || !panel.isConnected) return;
    const area = panel.closest('[data-component="InputArea"]') || field()?.closest('[data-component="InputArea"]'); if (!area) return;
    const box = area.getBoundingClientRect(), k = area.offsetHeight ? box.height / area.offsetHeight || 1 : 1, chat = area.closest('[data-component="ChatView"]'), top = Math.max(0, chat ? chat.getBoundingClientRect().top : 0);
    let head = top; for (const n of chat?.querySelectorAll('[data-spindle-mount="chat_column_top"] *') || []) { const r = n.getBoundingClientRect(); if (r.height && r.bottom <= top + 90 * k) head = Math.max(head, r.bottom); }
    const room = (from) => (box.top - from) / k - 16, h = Math.round(Math.max(120, Math.min(480, room(head) >= 200 ? room(head) : room(top))));
    if (h !== fitted) { fitted = h; panel.style.setProperty("--msc-h", `${h}px`); if (view === "list") { const l = panel.querySelector(".msc-list"); if (active) panel.querySelector("[data-on]")?.scrollIntoView({ block: "nearest" }); l?.__bar?.(); } }
  }
  const page = el("div", "msc-page"); page.hidden = true; page.setAttribute("role", "dialog"); page.setAttribute("aria-modal", "true"); document.body.append(page);
  const fitPage = () => { const vv = window.visualViewport; if (!vv || page.hidden) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1, cut = window.innerHeight - vv.height > 120; page.toggleAttribute("data-cut", cut); page.style.height = cut ? `${vv.height / scale}px` : ""; page.style.bottom = cut ? "auto" : ""; page.style.top = cut ? `${vv.offsetTop / scale}px` : ""; };
  window.visualViewport?.addEventListener("resize", fitPage); window.visualViewport?.addEventListener("scroll", fitPage);
  page.addEventListener("keydown", (e) => { if (e.key !== "Escape") e.stopPropagation(); });
  function refit() { fit(); for (const t of late.splice(0)) clearTimeout(t); if (view !== "closed") for (const ms of [60, 200, 450]) late.push(setTimeout(fit, ms)); }
  const keyboard = new MutationObserver(refit); keyboard.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
  window.visualViewport?.addEventListener("resize", refit); window.addEventListener("resize", refit);

  function render() {
    const full = view === "form" || view === "bulk";
    panel.hidden = view !== "list"; page.hidden = !full;
    slash.toggleAttribute("data-on", view !== "closed");
    if (full) {
      const at = page.contains(document.activeElement) ? document.activeElement.dataset?.k : "", pos = at ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] : null, y = page.querySelector("textarea")?.scrollTop || 0;
      page.replaceChildren(view === "form" ? renderForm() : renderBulk()); page.setAttribute("aria-label", page.querySelector(".msc-ph b").textContent); fitPage();
      const n = at && page.querySelector(`[data-k="${at}"]`); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos[0], pos[1]); } catch { /* 글자가 줄어든 경우 */ } } const t = page.querySelector("textarea"); if (t) t.scrollTop = y;
      panel.replaceChildren(); return;
    }
    page.replaceChildren();
    if (view === "closed") { panel.replaceChildren(); return; }
    const scroll = toTop ? 0 : panel.querySelector(".msc-list")?.scrollTop ?? 0; toTop = false;
    const parts = renderList();
    if (!granted) {
      const warn = el("div", "msc-warn");
      warn.append(el("span", "", "단축어가 AI에게 전달되려면 허용이 한 번 필요해요."), btn("허용하기", "main", ask));
      parts.unshift(warn);
    }
    // 검색칸은 그대로 두고 나머지만 바꾼다. 다시 만들면 한글을 치다가 끊긴다
    if (finder.parentNode !== panel) panel.replaceChildren(finder); else for (const n of [...panel.children]) if (n !== finder) n.remove();
    panel.append(...parts);
    const list = panel.querySelector(".msc-list");
    if (list) { list.scrollTop = scroll; list.__bar?.(); }
    refit();
  }

  async function ask() {
    try { await ctx.permissions.request(["interceptor"], { reason: "/단축어를 저장해 둔 지시문으로 바꿔 AI에게 전달합니다." }); }
    catch { /* 거절하면 안내를 그대로 둔다 */ }
    await checkPermission();
  }
  async function checkPermission() {
    try { granted = (await ctx.permissions.getGranted()).includes("interceptor"); } catch { granted = true; }
    render();
  }

  function sync() {
    if (view === "form" || view === "bulk") return;
    const st = composer.getState();
    sms.chatChanged(st.chatId); note.chatChanged(st.chatId);
    if (!st.mounted) { if (view !== "closed") close(); return; }
    if (view === "list" && document.activeElement === box) return; // 검색칸에 쓰는 중
    const f = field();
    const caret = f && document.activeElement === f && f.value === st.text ? f.selectionStart : st.text.length;
    const next = findQuery(st.text, caret);
    if (!next) { token = null; dismissed = -1; if (view === "list" && !browse) close(); return; }
    if (next.start === dismissed) { token = next; return; }
    // 같은 글자 그대로면 다시 그리지 않는다. 목록을 밀고 있을 때 끊기지 않게
    if (view === "list" && !browse && token && token.q === next.q && token.start === next.start) { token = next; return; }
    if (!token || token.q !== next.q) { active = 0; toTop = true; word = box.value = ""; }
    token = next; browse = false;
    view = "list"; menuId = null;
    render();
  }

  // 목록이 열려 있을 때 방향키, 엔터, ESC
  function onKey(e) {
    if (view === "closed") return;
    if (e.key === "Escape") {
      e.preventDefault(); e.stopImmediatePropagation();
      if (view !== "list") { back(); return; }
      dismissed = token ? token.start : -1; close(); return;
    }
    if (view !== "list" || (e.target !== field() && e.target !== box)) return;
    const rows = shown();
    if (!rows.length || !["ArrowDown", "ArrowUp", "Enter", "Tab"].includes(e.key)) return;
    if (e.key === "Enter" && e.shiftKey) return;
    if (e.isComposing || e.keyCode === 229) { if (e.key === "Enter") e.stopImmediatePropagation(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      active = (active + (e.key === "ArrowDown" ? 1 : rows.length - 1)) % rows.length;
      render();
      panel.querySelector("[data-on]")?.scrollIntoView({ block: "nearest" });
    } else choose(rows[active] || rows[0]);
  }
  function onOutside(e) {
    if (view !== "list" || panel.contains(e.target) || slash.contains(e.target) || e.target === field()) return;
    dismissed = token ? token.start : -1; close();
  }
  // 목록을 눌러도 휴대폰 키보드가 내려가지 않게 한다
  panel.addEventListener("mousedown", (e) => { if (view === "list" && !e.target.closest("input,textarea")) e.preventDefault(); });
  panel.addEventListener("keydown", (e) => { if (e.key !== "Escape") e.stopPropagation(); });
  slash.addEventListener("mousedown", (e) => e.preventDefault());
  slash.addEventListener("click", () => { if (view !== "closed") { dismissed = token ? token.start : -1; close(); return; } browse = true; active = 0; view = "list"; render(); });
  window.addEventListener("keydown", onKey, true);
  document.addEventListener("pointerdown", onOutside, true);

  const offs = [
    composer.onChange(() => { ink.soon(); sync(); }),
    ctx.onBackendMessage((m) => {
      if (pics.message(m) || lite.message(m) || saver.message(m) || sms.message(m) || note.message(m)) return;
      if (m?.type === "list") { loaded = true; clearTimeout(askTimer); items = Array.isArray(m.items) ? m.items : []; ink.soon(); if (view === "list") render(); }
      else if (m?.type === "done" && m.req === pending) { pending = null; if (view === "form" || view === "bulk") back(); }
      else if (m?.type === "error" && (m.req === pending || !m.req)) { pending = null; error = m.message || "저장하지 못했어요."; if (view !== "closed") render(); }
    }),
  ];
  fetchList();
  checkPermission();

  return () => {
    window.removeEventListener("keydown", onKey, true);
    document.removeEventListener("pointerdown", onOutside, true);
    for (const off of offs) off();
    clearTimeout(askTimer);
    keyboard.disconnect(); window.visualViewport?.removeEventListener("resize", refit); window.removeEventListener("resize", refit); for (const t of late) clearTimeout(t);
    for (const h of menus) { try { h.destroy(); } catch { /* 이미 정리됨 */ } }
    size.dispose(); ink.dispose(); sms.dispose(); note.dispose(); pics.dispose(); lite.dispose(); saver.dispose(); window.visualViewport?.removeEventListener("resize", fitPage); window.visualViewport?.removeEventListener("scroll", fitPage); page.remove(); panel.remove(); slash.remove();
  };
}

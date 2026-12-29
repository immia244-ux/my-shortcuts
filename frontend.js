// 내 단축어: 입력창 위에 뜨는 목록, 추가/수정 화면
const CSS = `
.msc-panel{position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:30;display:flex;flex-direction:column;overflow:hidden;
 max-height:min(430px,calc(52dvh / var(--lumiverse-ui-scale,1)));border:1px solid var(--lumiverse-border,#8883);border-radius:16px;
 background:var(--lumiverse-bg-elevated,#1c1c1e);color:var(--lumiverse-text,#eee);box-shadow:0 10px 30px rgba(0,0,0,.22);font-size:14px;line-height:1.45;text-align:left}
.msc-panel[hidden]{display:none}
.msc-panel *{box-sizing:border-box}
.msc-list{overflow-y:auto;overscroll-behavior:contain;padding:6px;flex:1 1 auto;min-height:0}
.msc-row{display:flex;align-items:center;border-radius:11px}
.msc-row[data-on]{background:var(--lumiverse-fill,rgba(128,128,128,.14))}
.msc-pick{flex:1;min-width:0;display:block;padding:9px 10px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.msc-name{font-weight:600;font-size:15px;display:flex;align-items:center;gap:6px}
.msc-name svg{opacity:.55;flex:none}
.msc-desc{display:block;color:var(--lumiverse-text-muted,#999);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.msc-more{flex:none;width:44px;height:44px;border:0;border-radius:10px;background:none;color:var(--lumiverse-text-muted,#999);font:700 17px/1 sans-serif;cursor:pointer}
.msc-menu{display:flex;flex-wrap:wrap;gap:6px;padding:2px 10px 10px}
.msc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 10px;border-top:1px solid var(--lumiverse-border,#8883);flex:none}
.msc-sp{flex:1}
.msc-btn{min-height:36px;padding:6px 13px;border:0;border-radius:10px;background:var(--lumiverse-fill,rgba(128,128,128,.16));color:inherit;font:inherit;cursor:pointer}
.msc-btn.main{background:var(--lumiverse-text,#eee);color:var(--lumiverse-bg-elevated,#111);font-weight:600}
.msc-btn.bad{color:var(--lumiverse-danger,#e5484d)}
.msc-btn:disabled{opacity:.5}
.msc-form{display:flex;flex-direction:column;gap:9px;padding:14px;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:0}
.msc-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--lumiverse-text-muted,#999)}
.msc-form input,.msc-form textarea{width:100%;padding:9px 11px;border:1px solid var(--lumiverse-border,#8884);border-radius:10px;background:var(--lumiverse-fill-subtle,rgba(128,128,128,.08));color:var(--lumiverse-text,#eee);font:inherit;font-size:16px}
.msc-form textarea{min-height:120px;resize:vertical;line-height:1.5}
.msc-note{margin:0;font-size:13px;color:var(--lumiverse-text-muted,#999)}
.msc-err{margin:0;font-size:13px;color:var(--lumiverse-danger,#e5484d)}
.msc-warn{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--lumiverse-border,#8883);font-size:13px;flex:none}
.msc-empty{padding:20px 14px;text-align:center;color:var(--lumiverse-text-muted,#999)}
.msc-slash{width:36px;height:40px;border:0;border-radius:12px;background:transparent;color:var(--lumiverse-text-dim,var(--lumiverse-text-muted,#999));font:600 18px/1 sans-serif;cursor:pointer;padding:0}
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
@media (max-width:600px){.sms{padding:0;place-items:start stretch}.sms-win{width:100%;height:100%;border-radius:0}.sms-top{padding-top:calc(8px + env(safe-area-inset-top,0px))}}
.sms.tx{--b:#fff;--h:rgba(249,249,251,.98);--t:#0b0b0d;--m:#6c6c73;--l:#d9d9de;--o:#e7e7ec;--p:#0a70eb;--pt:#fff;--f:#f1f1f4;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Pretendard",system-ui,sans-serif;font-size:16.5px;line-height:1.34}
html[data-theme-mode="dark"] .sms.tx{--b:#000;--h:rgba(22,22,24,.98);--t:#f7f7f9;--m:#98989f;--l:#2b2b2f;--o:#28282c;--p:#0a70eb;--f:#1c1c1f}
.tx .sms-win{position:relative}
.tx-top{flex:none;position:relative;display:grid;grid-template-columns:52px minmax(0,1fr) 52px;align-items:start;padding:8px 6px 9px;background:var(--h);border-bottom:1px solid var(--l)}
.tx-top .sms-ib{color:var(--p)}
.tx-top .sms-ib:last-child{justify-self:end}
.tx-top .sms-ib svg{width:25px;height:25px}
.tx-who{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;min-height:44px;padding:0 4px;border:0;background:transparent;cursor:pointer}
.tx-who span:last-child{display:flex;align-items:center;gap:1px;max-width:100%;font-size:13px;line-height:1.3}
.tx-who svg{width:12px;height:12px;fill:none;stroke:var(--m);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.tx .sms-log{gap:2px;padding:12px 16px 8px}
.tx .sms-b{position:relative;max-width:76%;padding:7px 13px 8px;border-radius:19px;font-size:16.5px;line-height:1.32;z-index:0}
.tx .sms-b.me{background:var(--p);color:#fff}
.tx .sms-b.end{margin-bottom:9px}
.tx .sms-b.end::before,.tx .sms-b.end::after{content:"";position:absolute;bottom:0;height:17px;z-index:-1}
.tx .sms-b.end::before{left:-6px;width:19px;background:var(--o);border-bottom-right-radius:15px}
.tx .sms-b.end::after{left:-9px;width:9px;background:var(--b);border-bottom-right-radius:9px}
.tx .sms-b.me.end::before{left:auto;right:-6px;background:var(--p);border-radius:0 0 0 15px}
.tx .sms-b.me.end::after{left:auto;right:-9px;border-radius:0 0 0 9px}
.tx .sms-b em{display:none}
.tx-ko{align-self:flex-start;max-width:80%;margin:1px 0 6px 13px;font-size:14px;line-height:1.45;color:var(--m)}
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
.tx .sms-in textarea{height:40px;padding:8px 46px 8px 15px;border-radius:21px;background:transparent;font-size:16.5px;line-height:22px}
.tx .sms-in textarea::placeholder{color:var(--m)}
.tx .sms-in textarea:focus{border-color:var(--l);box-shadow:none}
.tx .sms-in .go{position:absolute;right:14px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:40px;height:40px;background:transparent}
.tx .sms-in .go::before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--p)}
.tx .sms-in .go svg{position:relative;width:18px;height:18px;stroke-width:2.7}
.tx .sms-in .go:disabled{display:none}
.tx-h{flex:none;display:flex;align-items:center;justify-content:flex-end;padding:8px 6px 0}
.tx-h .sms-ib{color:var(--p)}
.tx h2.big{flex:none;margin:0;padding:0 18px 8px;font-size:32px;line-height:1.2;font-weight:700;letter-spacing:-.01em}
.tx .sms-row{position:relative;gap:12px;padding:9px 18px 10px}
.tx .sms-row::after{content:"";position:absolute;left:82px;right:0;bottom:0;height:1px;background:var(--l)}
.tx .sms-row b{font-size:16.5px}
.tx .sms-row small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;font-size:14.5px;line-height:1.35}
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
.tx-card>*{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:9px 16px;border:0;border-bottom:1px solid var(--l);background:transparent;text-align:left;font-size:16px;cursor:pointer}
.tx-card>:last-child{border-bottom:0}
.tx-card span{flex:1}
.tx-card small{display:block;margin-top:1px;font-size:13px;color:var(--m)}
.tx-card .bad{color:#d3283c}
html[data-theme-mode="dark"] .tx-card .bad{color:#ff7a88}
.tx-card input{appearance:none;flex:none;position:relative;width:50px;height:30px;margin:0;border-radius:99px;background:#b4b4bb;cursor:pointer}
.tx-card input::after{content:"";position:absolute;left:2px;top:2px;width:26px;height:26px;border-radius:50%;background:#fff}
.tx-card input:checked{background:#1d9a45}
.tx-card input:checked::after{left:22px}
@media (max-width:600px){.sms.tx .tx-top,.sms.tx .tx-h{padding-top:calc(8px + env(safe-area-inset-top,0px))}}
.pk-go{margin-right:auto;min-height:44px;padding:0 12px;border:0;background:transparent;color:var(--p);font-size:16px;cursor:pointer}
html[data-theme-mode="dark"] .tx .pk-go{color:#4b9bff}
.pk{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 16px calc(22px + env(safe-area-inset-bottom,0px));background:color-mix(in srgb,var(--ac) 20%,var(--base))}
.pk-apps{display:flex;flex-direction:column;border-radius:16px;background:var(--b);overflow:hidden}
html[data-theme-mode="dark"] .pk-apps{background:#1c1c1f}
.pk-apps button{display:flex;align-items:center;gap:14px;min-height:72px;padding:12px 16px;border:0;border-bottom:1px solid var(--l);background:transparent;text-align:left;cursor:pointer}
.pk-apps button:last-child{border-bottom:0}
.pk-apps button>span:nth-child(2){flex:1;min-width:0;font-size:17px;font-weight:600}
.pk-apps small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:400;color:var(--m)}
.pk-ic{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--c);color:#fff}
.pk-ic svg,.pk-apps button>svg{flex:none;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pk-apps button>svg{width:15px;height:15px;color:var(--m)}
.pk-sheet{padding:16px 14px 18px;border-radius:22px;background:var(--gb)}
.pk-sheet.raw{padding:0;overflow:hidden}
.pk-sheet.raw .fx{padding-top:10px}
.pk-ic{background:linear-gradient(150deg,color-mix(in srgb,var(--c) 78%,#fff),var(--c))!important}
.tx .pk-top{background:var(--gh);border-bottom:0;color:var(--gt)}
.tx .pk-top .sms-ib,.tx .pk-top .tx-who svg{color:var(--gt)}
.tx .pk-top .sms-ib:hover{background:var(--go)}
.sms.tx .pk .sms-note{color:var(--gm)}
.pk-wait{padding:48px 20px;text-align:center;color:var(--m)}
.pk-wait .sms-dots{width:max-content;margin:0 auto 14px}
.pk>.sms-btn{display:block;margin:18px auto 0;background:var(--gp);color:var(--gt)}
[data-spindle-tag-display-key^="gc-"],.pk,.pk-top{--ac:var(--lumiverse-primary,#d92f62);--base:#fff;--gb:color-mix(in srgb,var(--ac) 8%,#fff);--gh:color-mix(in srgb,var(--ac) 24%,#fff);--gl:color-mix(in srgb,var(--ac) 30%,#fff);--go:color-mix(in srgb,var(--ac) 21%,#fff);--gp:color-mix(in srgb,var(--ac) 40%,#fff);--gt:#1d1519;--gm:#5c5257;--mix:17%;--tint:27%;--h0:#ff8a4c;--h1:#35c98a;--h2:#9a7bff;--h3:#ff6fa8;--h4:#45b5ee;--h5:#f3c12f;--g0:#a83a12;--g1:#17703a;--g2:#6a3fc4;--g3:#b0206a;--g4:#1b6385;--g5:#7a5a00}
html[data-theme-mode="dark"] [data-spindle-tag-display-key^="gc-"],html[data-theme-mode="dark"] .pk,html[data-theme-mode="dark"] .pk-top{--base:#17141a;--gb:color-mix(in srgb,var(--ac) 14%,#121014);--gh:color-mix(in srgb,var(--ac) 38%,#241f28);--gl:color-mix(in srgb,var(--ac) 36%,#3a343f);--go:color-mix(in srgb,var(--ac) 24%,#1a171c);--gp:color-mix(in srgb,var(--ac) 48%,#17141a);--gt:#fdf8fa;--gm:#d2c7cd;--mix:26%;--tint:40%;--g0:#ffab85;--g1:#7fdca2;--g2:#c5b0ff;--g3:#ff9dc8;--g4:#8bd2f3;--g5:#ecca5c}
.sms.note textarea,.sms.note input{width:100%;border:1px solid var(--l);border-radius:14px;background:var(--f);font-size:16px;line-height:1.65;outline:none}
.sms.note textarea:focus,.sms.note input:focus{border-color:var(--p)}
.sms.note textarea{flex:1;min-height:120px;padding:14px 16px;resize:none;overscroll-behavior:contain}
.sms.note input{min-height:46px;padding:8px 16px}
.nt-tabs{flex:none;display:flex;gap:4px;padding:10px 16px 0}
.nt-tabs button{min-height:44px;padding:6px 14px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--m);font-weight:600;cursor:pointer}
.nt-tabs button[aria-selected=true]{color:var(--t);border-color:var(--p)}
.nt-body{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));overflow-y:auto}
.nt-body p{margin:0;font-size:14px;color:var(--m)}
.nt-chips{flex:none;display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
.nt-chips button{flex:none;max-width:220px;min-height:40px;padding:6px 15px;border:1px solid var(--l);border-radius:99px;background:transparent;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.nt-line{flex:none;display:flex;align-items:center;gap:8px;font-size:13px;color:var(--m)}
.nt-line output{flex:1;text-align:right}
.nt-acts{flex:none;display:flex;gap:8px}
.nt-acts .sms-btn{min-height:50px}
.nt-acts .main{flex:1;font-size:16.5px}
.sms .nt-acts .main,.sms .nt-ask .main{color:var(--pt)}
.sms-btn:disabled{opacity:.45;cursor:default}
.nt-ask{flex:none;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;background:var(--o)}
.nt-ask p{color:var(--t)}
.sms .nt-more{flex-direction:column;align-items:stretch;padding:12px;border-radius:14px;background:var(--o)}.sms .nt-more .sms-btn{flex:none;width:100%;background:var(--b)}
.nt-names{margin:0;padding:0 0 0 18px;max-height:min(34dvh,260px);overflow:auto;color:var(--t);font-size:14px;line-height:1.6;list-style:disc}
.nt-ask div{display:flex;flex-wrap:wrap;gap:8px}
.nt-chips button[aria-pressed=true]{background:var(--p);border-color:var(--p);color:var(--pt);font-weight:600}
.nt-fam{display:flex;flex-direction:column;gap:10px;color:var(--t);font-size:15.5px;line-height:1.6;user-select:text;-webkit-user-select:text}
.nt-fam h3{margin:4px 2px 0;font-size:20px;line-height:1.35;font-weight:700}
.nt-fam h3 small{margin-left:8px;font-size:13px;font-weight:600;color:var(--p)}
.nt-body .nt-fam .nt-sub{margin:-7px 2px 2px;color:var(--m);font-size:14px}
.nt-body>.sms-btn{flex:none;min-height:46px}
.nt-fam section{padding:13px 16px 14px;border-radius:14px;background:var(--o)}
.nt-fam h4{margin:0 0 5px;font-size:13.5px;font-weight:700;color:var(--p)}
.nt-fam h5{margin:11px 0 1px;font-size:16px;font-weight:700}
.nt-fam h4+h5{margin-top:0}
.nt-body .nt-fam p{margin:0;color:inherit;font-size:inherit}
.nt-fam ul{margin:0;padding:0 0 0 17px;list-style:disc}
.nt-fam li{margin:2px 0}
.nt-fam li::marker{color:var(--m)}
.nt-ask .sms-btn:not(.main){background:var(--b)}
.nt-body .sms-row{padding:10px 4px;border-bottom:1px solid var(--l)}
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
export function findQuery(text, caret) {
  const m = /(^|\s)[/／]([^\s/／]*)$/.exec(text.slice(0, caret));
  return m ? { start: m.index + m[1].length, end: caret, q: m[2] } : null;
}
export function filterItems(items, q) {
  const k = q.toLowerCase();
  const hit = (x) => (x.name.toLowerCase().startsWith(k) ? 0 : x.name.toLowerCase().includes(k) ? 1 : x.desc.toLowerCase().includes(k) ? 2 : 9);
  return items.map((x, i) => ({ x, i, h: k ? hit(x) : 0 })).filter((r) => r.h < 9)
    .sort((a, b) => a.h - b.h || Number(b.x.pinned) - Number(a.x.pinned) || a.i - b.i).map((r) => r.x);
}

// ===== 폰 화면 그리기: 채팅 속 화면과 폰 훔쳐보기가 같이 쓴다 =====
const VIEW_CSS = `
.vw{color:var(--gt);font-size:16px;line-height:1.45;word-break:keep-all;overflow-wrap:anywhere;text-align:left}
.vw *{box-sizing:border-box;margin:0}
.vw .k{display:block;margin-top:2px;font-size:14px;line-height:1.5;font-weight:400;color:var(--gm)}
.vw svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.vw .hd{margin:22px 2px 10px;font-size:19px;line-height:1.35;font-weight:700}
.vw .hd:first-child{margin-top:0}
.tr{display:none;margin-top:3px;font-size:14px;line-height:1.45;opacity:.72;white-space:pre-line}
.ko .tr,.on>.tr{display:block}
.fx{--ink:#0d0d0f;--sub:#6b6b73;--bg:#fff;--soft:#f1f1f4;--line:#e6e6ea;--hot:var(--lumiverse-primary,#4b6bff);--onhot:#fff;display:flow-root;color:var(--ink);background:var(--bg);font-size:16px;line-height:1.42}
@supports (color:oklch(from red l c h)){.fx{--onhot:oklch(from var(--lumiverse-primary,#4b6bff) clamp(0,(.7 - l)*1000,1) 0 0)}}
.dark .fx,.fx.night{--ink:#f6f6f8;--sub:#a0a0a9;--bg:#000;--soft:#232327;--line:#2a2a2f}
.fx button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;text-align:inherit}
.fx button:focus-visible{outline:2px solid var(--hot);outline-offset:2px}
.f-st{display:flex;align-items:center;justify-content:space-between;height:46px;padding:4px 24px 0 28px;font-size:15px;font-weight:600}
.f-st>span{flex:1;display:flex;align-items:center;gap:5px}
.f-st>span:last-child{justify-content:flex-end}
.f-st i{flex:none;width:84px;height:24px;border-radius:99px;background:#000}
.dark .f-st i,.night .f-st i{background:#17171a}
.vw .f-st svg{width:18px;height:18px}
.f-bt{position:relative;width:25px;height:12px;margin-right:3px;border:1.5px solid currentColor;border-radius:4px}
.f-bt::before{content:"";position:absolute;left:1.5px;top:1.5px;bottom:1.5px;width:calc((100% - 3px)*var(--p));border-radius:1.5px;background:currentColor}
.f-bt::after{content:"";position:absolute;right:-4px;top:3px;width:2px;height:4px;border-radius:0 2px 2px 0;background:currentColor}
.f-tr{display:block;margin:4px auto 0;min-height:32px;padding:3px 13px!important;border-radius:99px;background:var(--soft)!important;color:var(--sub)!important;font-size:13px!important}
/* 단톡방 */
.f-top{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;padding:6px 16px 11px 10px;border-bottom:1px solid var(--line)}
.f-top>div:nth-child(2){display:flex;align-items:center;gap:10px;min-width:0}
.f-top b{display:block;font-size:16.5px;line-height:1.3;font-weight:700;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.f-top small{font-size:12.5px;color:var(--sub)}
.f-top>span{display:flex;gap:17px}
.vw .f-top>span svg{width:23px;height:23px}
.f-pile{position:relative;flex:none;width:42px;height:42px}
.f-pile .av{position:absolute;width:29px;height:29px;border:2px solid var(--bg);box-sizing:content-box;font-size:12px}
.f-pile .av:nth-child(1){right:-2px;top:-2px}.f-pile .av:nth-child(2){left:-2px;bottom:-2px}
.av{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;overflow:hidden;background:var(--h,#8a8a95);color:#111;font-size:13px;font-weight:700}
.av img{width:100%;height:100%;object-fit:cover;display:block}
.f-log{display:flex;flex-direction:column;padding:14px 12px 18px}
.f-day{align-self:center;margin:0 0 8px;font-size:12.5px;color:var(--sub)}
.f-m{display:grid;grid-template-columns:32px minmax(0,1fr);gap:0 8px;margin-top:2px;padding-right:44px;align-items:end}
.f-m.st{margin-top:13px}
.f-m .who{grid-column:2;margin:0 0 3px 13px;font-size:12.5px;font-weight:600;color:var(--c)}
.f-m .av{grid-column:1}
.f-m .bx{grid-column:2;position:relative;justify-self:start;max-width:100%}
.f-m .bb{display:block;padding:8px 13px 9px!important;border-radius:20px;background:var(--soft)!important}
.f-m:not(.st) .bb{border-top-left-radius:7px}.f-m:not(.en) .bb{border-bottom-left-radius:7px}
.f-m.me{display:flex;justify-content:flex-end;padding:0 0 0 56px}
.f-m.me .bb{border-radius:20px;background:var(--hot)!important;color:var(--onhot)}
.f-m.me:not(.st) .bb{border-top-right-radius:7px}.f-m.me:not(.en) .bb{border-bottom-right-radius:7px}
.f-m .re{position:absolute;right:-9px;bottom:-13px;padding:2px 7px;border:2px solid var(--bg);border-radius:99px;background:var(--soft);font-size:13px;line-height:1.3;white-space:nowrap}
.f-m.me .re{right:auto;left:-9px}
.f-m.rx{margin-bottom:15px}
.f-nt{align-self:center;max-width:88%;margin:14px 0 4px;text-align:center;font-size:13px;color:var(--sub)}
.f-ty{display:flex;align-items:center;gap:5px;padding:13px 15px;border-radius:20px;background:var(--soft);width:max-content}
.f-ty i{width:7px;height:7px;border-radius:50%;background:var(--sub);animation:fty 1.2s infinite}
.f-ty i:nth-child(2){animation-delay:.2s}.f-ty i:nth-child(3){animation-delay:.4s}
@keyframes fty{0%,60%,100%{opacity:.3}30%{opacity:1}}
@media (prefers-reduced-motion:reduce){.f-ty i{animation:none}}
.f-sn{display:flex!important;align-items:center;gap:12px;min-width:200px;padding:13px 18px 13px 15px!important;border:1.5px solid var(--line)!important;border-radius:20px}
.f-sn>i{flex:none;width:22px;height:22px;border-radius:7px;background:var(--h,var(--hot))}
.f-sn b{display:block;font-size:15.5px;font-weight:700}
.f-sn small{font-size:13px;color:var(--sub)}
.f-op{position:relative;display:block;width:232px;max-width:100%;border-radius:20px;overflow:hidden}
.f-op .sc{aspect-ratio:4/5}
.f-op p{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;background:linear-gradient(transparent,rgba(0,0,0,.78));color:#fff;font-size:14.5px;line-height:1.4}
.f-op .tr{opacity:.9}
.sc{position:relative;display:block;width:100%;overflow:hidden;background:var(--pic)}
.sc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 18%}
.f-in{display:flex;align-items:center;gap:11px;padding:9px 14px 12px;border-top:1px solid var(--line)}
.f-in>span:nth-child(2){flex:1;display:flex;align-items:center;justify-content:space-between;min-height:40px;padding:0 13px 0 16px;border-radius:99px;background:var(--soft);color:var(--sub)}
.f-in>span:first-child{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--soft)}
.vw .f-in svg{width:22px;height:22px}
.f-hm{width:128px;height:5px;margin:4px auto 9px;border-radius:9px;background:var(--ink)}
/* AI 앱 */
.a-top{display:grid;grid-template-columns:40px minmax(0,1fr) 40px;align-items:center;padding:4px 14px 10px}
.a-top>div{text-align:center}
.a-top b{display:inline-flex;align-items:center;gap:4px;font-size:17px;font-weight:650}
.vw .a-top b svg{width:14px;height:14px;opacity:.55}
.a-top small{display:block;font-size:12.5px;color:var(--sub)}
.a-top .av{justify-self:end;background:var(--mk);color:var(--mt)}
.a-log{display:flex;flex-direction:column;gap:20px;padding:14px 18px 22px}
.a-tt{align-self:center;text-align:center;font-size:13px;color:var(--sub)}
.a-q{align-self:flex-end;max-width:84%;padding:10px 16px 11px!important;border-radius:22px;background:var(--uq)!important;color:var(--ut)!important}
.a-a{display:block;width:100%}
.a-a p{margin:0}
.a-a p+p{margin-top:9px}
.a-a .li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:4px}
.a-a .li b{font-weight:600}
.a-bar{display:flex;gap:18px;margin-top:12px;color:var(--sub)}
.vw .a-bar svg{width:17px;height:17px;stroke-width:1.8}
.a-in{margin:0 12px 6px;padding:13px 14px 11px 17px;border:1px solid var(--line);border-radius:26px;background:var(--box)}
.a-in p{color:var(--sub)}
.a-in div{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
.vw .a-in svg{width:22px;height:22px}
.a-in span{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--mk);color:var(--mt)}
.vw .a-in span svg{width:18px;height:18px;stroke-width:2.4}
.a-no{padding:0 18px 8px;text-align:center;font-size:12px;color:var(--sub)}
.fx.gpt{--uq:#f0f0f2;--ut:#0d0d0f;--mk:#0d0d0f;--mt:#fff;--box:#fff}
.dark .fx.gpt{--soft:#323236;--bg:#1c1c1e;--uq:#323236;--ut:#fff;--mk:#fff;--mt:#0d0d0f;--box:#2b2b2f}
.fx.cla{--soft:#efe9e0;--bg:#fbf9f6;--line:#e6e0d8;--uq:#efe9e0;--ut:#1c1815;--mk:#b85c38;--mt:#fff;--box:#fff}
.dark .fx.cla{--soft:#393531;--bg:#252321;--line:#3b3733;--uq:#393531;--ut:#fff;--box:#312e2b}
.fx.gem{--uq:#dfe9ff;--ut:#0f1b33;--mk:#2f66e8;--mt:#fff;--box:#f3f6fc}
.dark .fx.gem{--bg:#121317;--uq:#28395e;--ut:#fff;--box:#1e2027}
.fx.etc{--uq:var(--soft);--ut:var(--ink);--mk:var(--ink);--mt:var(--bg);--box:var(--bg)}
/* 사진첩 */
.g-hd{display:flex;align-items:baseline;justify-content:space-between;padding:10px 18px 2px}
.g-hd b{font-size:30px;line-height:1.2;font-weight:750;letter-spacing:-.01em}
.g-hd span{font-size:14px;color:var(--sub)}
.g-h{padding:22px 18px 10px;font-size:20px;font-weight:700}
.g-al{display:flex;gap:12px;padding:0 18px 4px;overflow-x:auto;scrollbar-width:none}
.g-al>div{flex:none;width:148px}
.g-al .sc{aspect-ratio:1;border-radius:14px}
.g-al b{display:block;margin-top:8px;font-size:15px;line-height:1.3;font-weight:600}
.g-al small{display:block;font-size:13px;color:var(--sub)}
.g-al p{margin-top:3px;font-size:13.5px;line-height:1.45;color:var(--sub)}
.sc.lk{display:grid;place-items:center;background:var(--soft);color:var(--sub)}
.vw .sc.lk svg{width:34px;height:34px}
.g-re{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 3px}
.g-re .sc{aspect-ratio:1}
.g-re p{padding:7px 12px 0;font-size:14px;line-height:1.45}
.g-re>div:nth-child(odd) p{padding-left:18px}
.g-fa{margin:0 18px 20px}
.g-fa .sc{aspect-ratio:5/4;border-radius:18px}
.g-fa p{margin-top:10px;font-size:14px;line-height:1.5;color:var(--sub)}
.g-fa div.cp{margin-top:9px;font-size:17px;line-height:1.45;font-weight:500}
.vw .g-hs{display:inline-flex;vertical-align:-4px;margin-right:6px}
.vw .g-hs svg{fill:#ff3b57;stroke:#ff3b57}
/* 비공개 창 */
.fx.night{--bg:#141416;--soft:#2a2a2f;--line:#35353b}
.p-ad{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 14px 8px;min-height:44px;border-radius:14px;background:var(--soft);font-size:15px}
.vw .p-ad svg{width:16px;height:16px;color:var(--sub)}
.p-hd{padding:6px 18px 12px;text-align:center;font-size:13.5px;color:var(--sub)}
.p-ls{display:flex;flex-direction:column;gap:12px;padding:0 14px 20px}
.p-tb{border-radius:16px;overflow:hidden;background:#fff;color:#0d0d0f}
.p-tb header{display:flex;align-items:center;gap:8px;min-height:36px;padding:4px 14px;background:#e7e7ec;font-size:13.5px;font-weight:600}
.p-tb header i{flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:6px;background:var(--t);color:#fff;font-style:normal;font-size:12px;font-weight:700}
.p-tb header span{flex:1}
.vw .p-tb header svg{width:14px;height:14px;color:#5e5e66}
.p-tb>div{padding:13px 16px 14px}
.p-tb b{display:block;font-size:17px;line-height:1.38;font-weight:650}
.p-tb .k{color:#5e5e66}
.p-tb>p{padding:10px 16px 12px;border-top:1px solid #e7e7ec;font-size:14px;line-height:1.5;color:#3a3a40}
.v-no{padding:15px 17px 17px;border-radius:5px 18px 18px 18px;background:color-mix(in srgb,var(--s) 34%,var(--base))}
.v-no:nth-child(4n+1){--s:#ffc531}.v-no:nth-child(4n+2){--s:#ff7fae}.v-no:nth-child(4n+3){--s:#4cc79a}.v-no:nth-child(4n){--s:#6aa8ff}
.v-no+.v-no{margin-top:12px}
.v-no>b{display:block;font-size:18px;line-height:1.35;font-weight:700}
.v-no p{margin-top:9px}
.v-no .k{color:var(--gt)}
.v-mi p{position:relative;width:fit-content;max-width:94%;padding:14px 18px 16px;border-radius:26px;background:var(--go);font-size:17px}
.v-mi p:nth-child(even){margin-left:auto;background:var(--gp)}
.v-mi p+p{margin-top:24px}
.v-mi p::before,.v-mi p::after{content:"";position:absolute;border-radius:50%;background:var(--go)}
.v-mi p::before{left:26px;bottom:-11px;width:15px;height:15px}
.v-mi p::after{left:16px;bottom:-19px;width:8px;height:8px}
.v-mi p:nth-child(even)::before,.v-mi p:nth-child(even)::after{left:auto;background:var(--gp)}
.v-mi p:nth-child(even)::before{right:26px}.v-mi p:nth-child(even)::after{right:16px}
.v-mi p:last-child{margin-bottom:12px}
.v-mi .k{color:var(--gt)}
.v-dr p+p{margin-top:17px}
.v-dr p{font-size:17px;line-height:1.75;white-space:pre-line}
.k-dream{--gt:#fff;--gm:#efe3ff;--gl:#8a63b5;--gb:radial-gradient(circle at 3% 46%,#fff 0 1.2px,transparent 1.9px),radial-gradient(circle at 94% 5%,#fff 0 1.6px,transparent 2.3px),radial-gradient(circle at 91% 21%,#ffe9b8 0 1.3px,transparent 2px),radial-gradient(circle at 86% 13%,#fff 0 1px,transparent 1.7px),radial-gradient(circle at 95% 52%,#fff 0 1.1px,transparent 1.8px),linear-gradient(170deg,#262158 0%,#5c3a8f 55%,#9c4574 100%);--gh:transparent;--go:rgba(255,255,255,.16)}
`;
const EMOJI = /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)\s*/u;
const KIND = { ai: ["AI chats", "ai"], photos: ["Photos", "photos"], private: ["Private tabs", "mask"], notes: ["Notes", "notes"], mind: ["Inner thoughts", "mind"], dream: ["Daydream", "dream"] };
const HAN = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
const REF = /\s*@\s*([가-힣A-Za-z]{1,12})\s*[:：]\s*([가-힣A-Za-z0-9]{1,12})\s*/;
const takeRef = (o, k) => { const m = REF.exec(o[k] || ""); if (m) { o.pic ||= `${m[1]}:${m[2]}`; o[k] = o[k].replace(REF, " ").trim(); } return o; };
const bits = (line) => line.split(/\s*\|\|\s*/).map((v) => v.trim().replace(/^["“”]([^"“”]*)["“”]$/, "$1").trim());
export function parseView(kind, raw) {
  const lines = String(raw || "").replace(/<\/?[a-z][^>\n]{0,200}>/gi, "").split(/\r?\n/).map((x) => x.trim().replace(/\*\*/g, "")).filter((x) => !/^`{3}|^[-=_*]{2,}$/.test(x));
  const out = [], head = (x) => /^#{1,5}\s*(.+)$/.exec(x)?.[1], bare = (x) => x.replace(/^(?:[-•▪*]|\d+[.)])\s+/, "");
  if (kind === "dream") {
    let gap = true;
    for (const x of lines) { if (!x) { gap = true; continue; } const t = head(x) || bare(x); if (gap || !out.length) out.push(t); else out[out.length - 1] += `\n${t}`; gap = false; }
    return out;
  }
  let now = null, zone = "";
  for (const full of lines) {
    if (!full) continue;
    const h = head(full), x = bare(full);
    if (kind === "mind") {
      const t = h || x, only = /^[(（]([\s\S]*)[)）]$/.exec(t), last = out[out.length - 1];
      if (only && HAN.test(only[1]) && last && !last.ko) { last.ko = only[1].trim(); continue; }
      const v = twoLang(t.replace(/^>\s*/, "")); if (v.text) out.push(v);
    } else if (kind === "ai") {
      if (h) {
        const [left, ko = ""] = h.split(/\s*\|\|\s*/), f = left.split(/\s*[|｜]\s*/).map((v) => v.trim());
        now = { app: f[0], user: f.length > 2 ? f[1] : "", title: f.length > 2 ? f.slice(2).join(" ") : f[1] || "", ko, rows: [] }; out.push(now); continue;
      }
      const m = /^(Q|A|질문|대답|답)\s*[:：]\s*([\s\S]+)$/i.exec(x);
      if (!now) { if (!m) continue; now = { app: "AI", user: "", title: "", ko: "", rows: [] }; out.push(now); }
      const v = twoLang(m ? m[2] : full), last = now.rows[now.rows.length - 1];
      if (m) now.rows.push({ me: /^(?:Q|질문)$/i.test(m[1]), ...v });
      else if (last) { if (v.text) last.text += `\n${v.text}`; if (v.ko) last.ko += `${last.ko ? "\n" : ""}${v.ko}`; }
    } else if (kind === "notes") {
      if (h) { const v = twoLang(h); now = { ...v, rows: [] }; out.push(now); continue; }
      if (!now) { now = { text: "", ko: "", rows: [] }; out.push(now); }
      now.rows.push(twoLang(x));
    } else if (kind === "private") {
      const last = out[out.length - 1], note = /^(?:[↳└➥]\s*|[(（])/.test(x);
      if (note && last && !last.note) { last.note = x.replace(/^[↳└➥]\s*/, "").replace(/^[(（]|[)）]$/g, ""); continue; }
      const m = /^(?:tab\s*\d+\s*[|｜:.]?\s*)?\[([^\]]{1,40})\]\s*([\s\S]+)$/i.exec(h || x);
      if (!m && !/\|\|/.test(x)) continue;
      const [text, ko = "", ...rest] = bits(m ? m[2] : x), one = ko ? { text, ko } : twoLang(text);
      if (one.text) out.push({ site: m ? m[1].trim() : "Search", ...one, note: rest.join(" ").replace(/^[(（]([\s\S]*)[)）]$/, "$1") });
    } else if (kind === "photos") {
      if (h) { zone = /recent|최근/i.test(h) ? "recent" : /favou?r|즐겨|아끼|최애/i.test(h) ? "favorite" : "albums"; continue; }
      const t = x.replace(/^\[([^\]]*)\]$/, "$1");
      if (zone === "recent") { const e = EMOJI.exec(t); out.push({ zone, icon: e?.[1] || "", text: t.slice(e?.[0].length || 0).replace(/\s*\|\|\s*/g, " / ") }); }
      else if (zone === "favorite") {
        const c = /^(?:caption|캡션)\s*[:：]\s*([\s\S]+)$/i.exec(t), fav = out.find((y) => y.zone === "favorite");
        if (c || (fav && !fav.cap && /\|\|/.test(t))) { const v = twoLang(c ? c[1] : t), f = fav || { zone, text: "" }; f.cap = v.text; f.ko = v.ko; if (!fav) out.push(f); }
        else if (fav) fav.text += ` ${t}`; else { const e = EMOJI.exec(t); out.push({ zone, icon: e?.[1] || "", text: t.slice(e?.[0].length || 0) }); }
      } else {
        const f = t.split(/\s*[|｜]+\s*/), e = EMOJI.exec(f[0]), locked = /lock|잠/i.test(f[1] || "") || e?.[1].startsWith("🔒");
        out.push({ zone: "albums", icon: locked ? "" : e?.[1] || "", name: f[0].slice(e?.[0].length || 0).replace(/^\[|\]$/g, ""), count: locked ? "Locked" : f[1] || "", text: f.slice(2).join(" "), locked });
      }
    }
  }
  if (kind === "photos") for (const x of out) { takeRef(x, "text"); takeRef(x, "name"); takeRef(x, "cap"); takeRef(x, "ko"); }
  return kind === "ai" || kind === "notes" ? out.filter((x) => x.rows.length) : out;
}
// 그림이 없는 사진은 초점이 나간 진짜 사진처럼 빛 번짐으로 채운다
const LIGHT = [
  [/party|파티|bar\b|바에서|맥주|beer|술|club|클럽|night|밤|불빛|거실/i, "#1a1210", ["#ffb45c", "#ff7a3c", "#ffd98a", "#d9482b", "#ffcf6b"]],
  [/pool|수영|sea|바다|ocean|물/i, "#0b4a66", ["#5fd6ea", "#1c8fb8", "#c9f6ff", "#2aa6c9", "#e8fbff"]],
  [/field|잔디|운동장|game|경기|stadium|훈련|gasser/i, "#16391f", ["#5cae4a", "#e9f5d0", "#2f7a35", "#b9dc7c", "#ffffff"]],
  [/screenshot|캡처|메시지|문자|기사|영수증|document|page/i, "#e9e9ee", ["#ffffff", "#d5d5de", "#f6f6fa", "#c4c4d0", "#ffffff"]],
  [/coffee|커피|food|음식|와인|wine|breakfast|식탁/i, "#3a2417", ["#c98a52", "#f1cfa0", "#7d4a2b", "#e6a765", "#5a3320"]],
];
const REST = [["#2b2233", ["#e08aa8", "#7f5fb8", "#f2c1b0", "#4b3a78", "#ffd9c2"]], ["#1d2a3a", ["#8fb4d9", "#e9c9a0", "#46688c", "#f5e3c6", "#2e4a68"]], ["#33241f", ["#e9a37d", "#8c4a3a", "#f7d3b2", "#b76a4f", "#5c3329"]]];
function scene(text, i) {
  const h = parseInt(hash(`${text}${i}`), 36), hit = LIGHT.find((x) => x[0].test(text)), [base, cs] = hit ? [hit[1], hit[2]] : REST[h % REST.length];
  const n = (k, m) => (Math.floor(h / (k * 7 + 3)) % m);
  return [...cs.map((c, k) => `radial-gradient(circle at ${8 + n(k + 1, 84)}% ${8 + n(k + 5, 84)}%,${c} 0,color-mix(in srgb,${c} 45%,transparent) ${8 + n(k + 9, 9)}%,transparent ${20 + n(k + 13, 22)}%)`), base].join(",");
}
const TINT = ["#ff9a62", "#4fd39a", "#a78bff", "#ff83b4", "#5cc3f5", "#f5ca3f"];
function drawView(kind, raw, el, opt = {}) {
  const list = parseView(kind, raw), box = el("div", "vw"), pic = opt.pic || (() => "");
  if (!list.length) return null;
  const put = (n, text, ko) => { n.append(document.createTextNode(text)); if (ko) n.append(el("span", "k", ko)); return n; };
  const ic = (name) => { const s = el("span"); s.innerHTML = ICON[name]; return s.firstElementChild; };
  if (kind === "ai") for (const c of list) box.append(aiScreen(c, el, ic, opt));
  if (kind === "photos") box.append(photoScreen(list, el, ic, opt));
  if (kind === "private") box.append(privateScreen(list, el, ic, opt));
  if (kind === "notes") for (const n of list) { const c = el("article", "v-no"); if (n.text) c.append(put(el("b"), n.text, n.ko)); for (const r of n.rows) c.append(put(el("p"), r.text, r.ko)); box.append(c); }
  if (kind === "mind") { box.classList.add("v-mi"); for (const m of list) box.append(put(el("p"), m.text, m.ko)); }
  if (kind === "dream") { box.classList.add("v-dr"); for (const d of list) box.append(el("p", "", d)); }
  return box;
}
function picture(cls, ref, text, i, el, opt) {
  const f = el("span", `sc ${cls || ""}`.trim()), src = ref && opt.pic ? opt.pic(ref) : "";
  f.style.setProperty("--pic", scene(text, i));
  if (src) { const img = el("img"); img.alt = text; img.loading = "lazy"; img.addEventListener("error", () => { if (/^https/.test(src) && !img.dataset.r) { img.dataset.r = "1"; img.src = `/api/v1/images/remote?url=${encodeURIComponent(src)}`; } else img.remove(); }); img.src = src; f.append(img); }
  return f;
}
function face(who, el, opt) { const a = el("span", "av"), src = opt.face ? opt.face(who) : ""; a.setAttribute("aria-hidden", "true"); if (src) { const i = el("img"); i.alt = ""; i.src = src; a.append(i); } else a.textContent = (who || "?")[0].toUpperCase(); return a; }
function statusBar(el, opt) {
  if (opt.plain) return null;
  const s = el("div", "f-st"), l = el("span", "", opt.time || ""), r = el("span"), b = el("span", "f-bt"), n = Math.max(5, Math.min(100, parseInt(opt.battery, 10) || 64)) / 100;
  s.setAttribute("aria-hidden", "true"); r.innerHTML = ICON.bars + ICON.wifi; b.style.setProperty("--p", n); r.append(b); s.append(l, el("i"), r); return s;
}
function koButton(el, opt) { const b = el("button", "f-tr", opt.ko ? "한국어 숨기기" : "한국어 보기"); b.type = "button"; b.addEventListener("click", () => opt.onKo?.()); return b; }
const flip = (b) => { b.type = "button"; b.addEventListener("click", () => b.classList.toggle("on")); return b; };
function aiScreen(c, el, ic, opt) {
  const app = /gpt/i.test(c.app) ? "gpt" : /claude|클로드/i.test(c.app) ? "cla" : /gemini|제미/i.test(c.app) ? "gem" : "etc", s = el("section", `fx ${app}`), top = el("div", "a-top"), mid = el("div"), log = el("div", "a-log");
  const m = /^(.*?)\s*[(（]([^)）]*)[)）]\s*$/.exec(c.app), name = m ? m[1] : c.app, plan = m ? m[2] : "", b = el("b", "", name); b.append(ic("down"));
  mid.append(b, el("small", "", [plan, c.user].filter(Boolean).join(", "))); const av = el("span", "av", (c.user || opt.owner || "?")[0].toUpperCase()); av.setAttribute("aria-hidden", "true"); top.append(ic("menu"), mid, av);
  const st = statusBar(el, opt); if (st) s.append(st); s.append(top);
  if (c.title) { const t = el("div", "a-tt", c.title); if (c.ko) t.append(el("div", "tr", c.ko)); log.append(t); }
  if (list2(c)) log.append(koButton(el, opt));
  for (const r of c.rows) {
    if (r.me) { const q = flip(el("button", "a-q", r.text)); if (r.ko) q.append(el("span", "tr", r.ko)); log.append(q); continue; }
    const wrap = el("div"), a = flip(el("button", "a-a"));
    for (const x of r.text.split("\n")) { const li = /^(\d+)[.)]\s*(.+)$/.exec(x), p = el("p", li ? "li" : "", li ? undefined : x); if (li) p.append(el("b", "", `${li[1]}.`), el("span", "", li[2])); a.append(p); }
    if (r.ko) a.append(el("span", "tr", r.ko));
    const bar = el("div", "a-bar"); bar.setAttribute("aria-hidden", "true"); bar.append(ic("copy"), ic("good"), ic("bad"), ic("redo")); wrap.append(a, bar); log.append(wrap);
  }
  s.append(log);
  if (!opt.plain) { const box = el("div", "a-in"), row = el("div"), go = el("span"); box.setAttribute("aria-hidden", "true"); go.append(ic("up")); row.append(ic("plus"), go); box.append(el("p", "", "Ask anything"), row); s.append(box, el("div", "a-no", "AI can make mistakes."), el("div", "f-hm")); }
  return s;
}
const list2 = (c) => c.rows.some((r) => r.ko);
function photoScreen(list, el, ic, opt) {
  const s = el("section", "fx"), of = (z) => list.filter((x) => x.zone === z), st = statusBar(el, opt), hd = el("div", "g-hd"), sum = of("albums").reduce((n, x) => n + (parseInt(String(x.count).replace(/\D/g, ""), 10) || 0), 0);
  if (st) s.append(st); hd.append(el("b", "", "Photos")); if (sum) hd.append(el("span", "", `${sum.toLocaleString("en-US")} items`)); s.append(hd);
  const sec = (t) => s.append(el("div", "g-h", t));
  if (of("recent").length) { sec("Recents"); const g = el("div", "g-re"); of("recent").forEach((r, i) => { const c = el("div"); c.append(picture("", r.pic, r.text, i, el, opt), el("p", "", r.text)); g.append(c); }); s.append(g); }
  if (of("albums").length) { sec("Albums"); const g = el("div", "g-al"); of("albums").forEach((a, i) => { const c = el("div"); let v; if (a.locked) { v = el("span", "sc lk"); v.append(ic("lock")); } else v = picture("", a.pic, `${a.name} ${a.text}`, i + 7, el, opt); c.append(v, el("b", "", a.name)); if (a.count) c.append(el("small", "", a.count)); if (a.text) c.append(el("p", "", a.text)); g.append(c); }); s.append(g); }
  for (const f of of("favorite")) { const h = el("div", "g-h", "Favorite"), hs = el("span", "g-hs"); hs.append(ic("heart")); h.prepend(hs); s.append(h); const c = el("div", "g-fa"); c.append(picture("", f.pic, f.text, 3, el, opt)); if (f.cap) { const d = el("div", "cp", f.cap); if (f.ko) d.append(el("span", "k", f.ko)); c.append(d); } if (f.text) c.append(el("p", "", f.text)); s.append(c); }
  if (st) s.append(el("div", "f-hm")); return s;
}
const FAV = ["#e2492f", "#2f6fe0", "#1f9d63", "#b0338f", "#d17a00", "#5a49d6"];
function privateScreen(list, el, ic, opt) {
  const s = el("section", "fx night"), st = statusBar(el, opt), ad = el("div", "p-ad"), ls = el("div", "p-ls");
  if (st) s.append(st); ad.append(ic("mask"), el("span", "", "Private")); s.append(ad, el("div", "p-hd", `${list.length} private tabs`));
  for (const t of list) {
    const c = el("article", "p-tb"), h = el("header"), i = el("i", "", t.site.replace(/^r\//, "")[0].toUpperCase()), d = el("div"), b = el("b", "", t.text); i.setAttribute("aria-hidden", "true");
    c.style.setProperty("--t", FAV[parseInt(hash(t.site.toLowerCase()).slice(-3), 36) % FAV.length]); h.append(i, el("span", "", t.site), ic(/video|tube|영상/i.test(t.site) ? "play" : "x")); d.append(b); if (t.ko) d.append(el("span", "k", t.ko)); c.append(h, d); if (t.note) c.append(el("p", "", t.note)); ls.append(c);
  }
  s.append(ls); if (st) s.append(el("div", "f-hm")); return s;
}
function groupScreen(room, el, opt) {
  const ic = (name) => { const s = el("span"); s.innerHTML = ICON[name]; return s.firstElementChild; };
  const s = el("section", "fx"), st = statusBar(el, opt), top = el("div", "f-top"), mid = el("div"), pile = el("span", "f-pile"), t = el("div"), log = el("div", "f-log"), first = (n) => n.trim().split(/\s+/)[0].toLowerCase();
  const people = [...new Set(room.items.filter((x) => x.who).map((x) => x.who))], owner = first(room.owner || ""), others = people.filter((n) => first(n) !== owner), color = (n) => people.indexOf(n) % 6;
  const av = (n) => { const a = face(n, el, opt); a.style.setProperty("--h", TINT[Math.max(0, color(n))]); return a; };
  if (st) s.append(st); pile.append(...(others.length ? others : people).slice(0, 2).map(av)); t.append(el("b", "", room.name || "Group chat"), el("small", "", [people.length ? `${people.length} people` : "", room.owner ? `${room.owner}’s phone` : ""].filter(Boolean).join(", ")));
  const act = el("span"); act.setAttribute("aria-hidden", "true"); act.append(ic("call"), ic("cam")); mid.append(pile, t); top.append(ic("back"), mid, act); s.append(top);
  log.append(el("div", "f-day", opt.time ? `Today ${opt.time}` : "Today")); if (room.items.some((x) => x.ko || x.photoKo)) { const k = koButton(el, opt); k.style.marginBottom = "6px"; log.append(k); }
  room.items.forEach((x, i) => {
    const typing = x.note && /^(.+?)\s+is typing/i.exec(x.text), who = typing ? people.find((n) => first(n) === first(typing[1])) || typing[1] : x.who, side = (y) => (y && !y.note ? y.who : "");
    if (x.note && !typing) { const n = el("div", "f-nt", x.text); if (x.ko) n.append(el("div", "tr", x.ko)); log.append(n); return; }
    const me = !!owner && first(who) === owner, starts = typing || side(room.items[i - 1]) !== who, ends = typing || side(room.items[i + 1]) !== who, row = el("div", `f-m${me ? " me" : ""}${starts ? " st" : ""}${ends ? " en" : ""}${x.re ? " rx" : ""}`), bx = el("div", "bx");
    row.style.setProperty("--c", `var(--g${Math.max(0, color(who))})`); bx.style.setProperty("--h", TINT[Math.max(0, color(who))]);
    if (typing) { const d = el("div", "f-ty"); d.setAttribute("aria-label", x.text); d.append(el("i"), el("i"), el("i")); bx.append(d); }
    if (x.photo) {
      const id = `${opt.id || ""}:${i}`, open = () => { const o = el("button", "f-op"); o.type = "button"; const p = el("p", "", x.photo); if (x.photoKo) p.append(el("span", "tr", x.photoKo)); o.append(picture("", x.pic, x.photo, i, el, opt), p); o.addEventListener("click", () => { opt.seen?.delete(id); o.replaceWith(shut()); }); return o; };
      const shut = () => { const o = el("button", "f-sn"), w = el("span"); o.type = "button"; w.append(el("b", "", "New photo"), el("small", "", "Tap to view")); o.append(el("i"), w); o.addEventListener("click", () => { opt.seen?.add(id); o.replaceWith(open()); }); return o; };
      bx.append(opt.seen?.has(id) ? open() : shut());
    }
    if (x.text && !typing) { const b = flip(el("button", "bb", x.text)); if (x.ko) b.append(el("span", "tr", x.ko)); if (x.photo) b.style.marginTop = "3px"; bx.append(b); }
    if (x.re) bx.append(el("span", "re", x.re));
    if (!me) { if (starts) row.append(el("div", "who", who)); if (ends) row.append(av(who)); }
    row.append(bx); log.append(row);
  });
  s.append(log);
  if (!opt.plain) { const bar = el("div", "f-in"), a = el("span"), f = el("span", "", "Message"); bar.setAttribute("aria-hidden", "true"); a.append(ic("camera")); f.append(ic("mic")); bar.append(a, f, ic("plus")); s.append(bar, el("div", "f-hm")); }
  return s;
}

// 답장 속 <group-chat> 표시를 단톡방 화면으로 그린다. 저장된 글은 그대로 두고 보이는 모양만 바꾼다.
export function twoLang(line) {
  const strip = (v) => v.trim().replace(/^["“”]([^"“”]*)["“”]$/, "$1").trim();
  const at = line.indexOf("||");
  if (at >= 0) return { text: strip(line.slice(0, at)), ko: strip(line.slice(at + 2).replace(/^\|+/, "")) };
  const m = /^([\s\S]*?\S)\s*[(（]([^()（）]*[가-힣ㄱ-ㅎㅏ-ㅣ][^()（）]*)[)）]$/.exec(line.trim());
  return m ? { text: strip(m[1]), ko: strip(m[2]) } : { text: strip(line), ko: "" };
}
export function parseGroup(raw) {
  const out = [], bare = (v) => v.replace(/^[(（\[*_]+|[)）\]*_]+$/g, "").trim();
  for (let line of String(raw || "").replace(/<\/?[a-z][^>\n]{0,200}>/gi, "").split(/\r?\n/)) {
    line = line.trim().replace(/^(?:&lt;|[<>\-•])\s*/, "").replace(/^\*\*([^*\n]{1,24}?)(:?)\*\*/, "$1$2");
    if (!line || /^`{3}|^[-=_*\s]+$/.test(line)) continue;
    const last = out[out.length - 1], only = /^[(（]([^()（）]*[가-힣ㄱ-ㅎㅏ-ㅣ][^()（）]*)[)）]$/.exec(line);
    if (only && last && !last.ko && !/입력 중|캡처|저장|읽음/.test(only[1])) { last.ko = only[1].trim(); continue; }
    const m = /^([^\s:：()（）\[\]"“\d][^:：()（）\[\]"“]{0,23}?)\s*[:：]\s*([\s\S]+)$/.exec(line);
    if (!m) { const v = twoLang(line); out.push({ note: true, text: bare(v.text), ko: bare(v.ko) }); continue; }
    const seg = m[2].split("||"), tail = seg.length > 2 ? seg.pop().trim() : "", v = twoLang(seg.join("||")), re = /^[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\s]{1,16}$/u.test(tail) ? tail.replace(/\s+/g, "") : "";
    const one = takeRef(takeRef(v, "text"), "ko"), pic = /^\[\s*(?:📷|📸)?\s*(?:photo|snap|video|pic(?:ture)?|사진)\s*[:：\-–]?\s*([^\]]*)\]\s*([\s\S]*)$/i.exec(one.text), pko = /^\[\s*(?:사진|영상|스냅)\s*[:：\-–]?\s*([^\]]*)\]\s*([\s\S]*)$/.exec(one.ko);
    out.push({ who: m[1].trim(), ...(re ? { re } : {}), ...(pic ? { photo: pic[1].trim() || "Photo", photoKo: pko ? pko[1].trim() : one.ko, ...(one.pic ? { pic: one.pic } : {}), text: pic[2].trim(), ko: pko ? pko[2].trim() : "" } : { text: one.text, ko: one.ko }) });
  }
  return out.filter((x) => x.text || x.photo).slice(0, 80);
}
const hash = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0; return h.toString(36); };
const GROUP_CSS = `:host{display:block!important;aspect-ratio:auto!important;margin:20px 0!important}
*{box-sizing:border-box;margin:0}
.p{max-width:430px;margin:0 auto;overflow:hidden;border:1px solid var(--gl);border-radius:28px;background:var(--gb);color:var(--gt);font:16px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text",Pretendard,system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere;text-align:left;text-indent:0;letter-spacing:0;white-space:normal}
.p.dev{max-width:402px;border:6px solid #0a0a0b;border-radius:48px;background:none;outline:1px solid #7c7c86;outline-offset:-1px}
.p.dev+.p.dev{margin-top:20px}
.h{display:flex;align-items:center;gap:12px;padding:14px 18px 13px;background:var(--gh)}
.h b{display:block;font-size:18px;font-weight:700;line-height:1.35;color:var(--gt)}
.h span{font-size:13px;color:var(--gt)}
.ic{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;overflow:hidden;background:var(--gb);color:var(--gt)}
.ic img{width:100%;height:100%;object-fit:cover}
.k-dream .ic{background:var(--go)}
.ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.t{min-width:0}
.in{padding:16px 14px 18px}
.k-dream .in{padding:12px 22px 28px}`;
// 정규식에 있는 캐릭터 그림을 필요한 것만 받아 온다
function setupArt(ctx) {
  const store = new Map(), asked = new Set(), subs = new Set();
  return {
    get(chatId, ref) { return store.get(`${chatId}|${ref}`) || ""; },
    want(chatId, refs) {
      const keys = [...new Set(refs)].filter((r) => r && !asked.has(`${chatId}|${r}`)); if (!chatId || !keys.length) return;
      for (const k of keys) asked.add(`${chatId}|${k}`);
      let characterId = ""; try { const c = ctx.getActiveChat(); if (c.chatId === chatId) characterId = c.characterId || ""; } catch { /* 없어도 된다 */ }
      ctx.sendToBackend({ type: "sms_art", chatId, characterId, keys });
    },
    on(fn) { subs.add(fn); return () => subs.delete(fn); },
    message(m) { if (m?.type !== "sms_art") return false; for (const [k, v] of Object.entries(m.map || {})) store.set(`${m.chatId}|${k}`, v); if (Object.keys(m.map || {}).length) for (const f of subs) f(m.chatId); return true; },
  };
}
function setupGroup(ctx, el, art) {
  if (!((ctx.host?.capabilities?.["message-tag-display-slot-v1"] ?? 0) >= 1) || !ctx.messages?.registerTagInterceptor) return { message: () => false, dispose() {} };
  const rooms = new Map(), faces = {}, asked = new Set(), seen = new Set(); let ko = false;
  const learn = (p) => {
    if (p.isUser) return null;
    const key = `gc-${hash(p.fullMatch)}`;
    if (!rooms.has(key)) {
      const kind = p.tagName === "peek-view" ? String(p.attrs.kind || "").toLowerCase() : "", at = (k) => (p.attrs[k] || "").trim(), known = !kind || Object.hasOwn(KIND, kind);
      rooms.set(key, { kind, raw: p.content, owner: at("owner"), name: at("name") || at("title"), time: at("time").slice(0, 12), battery: at("battery"), items: p.tagName === "peek-view" ? (kind && known ? parseView(kind, p.content) : []) : parseGroup(p.content) });
      if (rooms.size > 300) rooms.delete(rooms.keys().next().value);
    }
    return rooms.get(key).items.length ? { key, aspectRatio: 10 } : null;
  };
  const first = (n) => n.trim().split(/\s+/)[0].toLowerCase(), koOf = (chatId, who) => { const en = faces[chatId]?.en || {}; return Object.keys(en).find((k) => first(en[k]) === first(who)) || Object.keys(en).find((k) => en[k].toLowerCase().startsWith(first(who)) && first(who).length > 2) || who; };
  function paint(slot) {
    const key = slot.getAttribute("data-spindle-tag-display-key"), room = rooms.get(key), chatId = slot.getAttribute("data-spindle-tag-chat");
    if (!room) return;
    const root = slot.shadowRoot || slot.attachShadow({ mode: "open" }), dark = document.documentElement.getAttribute("data-theme-mode") === "dark";
    const opt = { id: key, seen, ko, owner: room.owner, time: room.time, battery: room.battery, pic: (r) => art.get(chatId, r), face: (w) => art.get(chatId, `${koOf(chatId, w)}:프로필`) || faces[chatId]?.avatars[koOf(chatId, w)] || "", onKo: () => { ko = !ko; ctx.sendToBackend({ type: "sms_prefs", chatId, scr: ko }); repaint(); } };
    const out = [el("style", "", GROUP_CSS + VIEW_CSS)], dev = (node) => { const p = el("div", `p dev${dark ? " dark" : ""}${ko ? " ko" : ""}`), w = node.classList.contains("vw") ? node : el("div", "vw"); if (w !== node) w.append(node); p.append(w); return p; };
    if (!room.kind) out.push(dev(groupScreen(room, el, opt)));
    else if (/^(?:ai|photos|private)$/.test(room.kind)) { const v = drawView(room.kind, room.raw, el, opt); for (const n of [...(v?.children || [])]) out.push(dev(n)); }
    else {
      const [label, icon] = KIND[room.kind], p = el("div", `p k-${room.kind}`), h = el("div", "h"), t = el("span", "t"), pc = el("span", "ic"), src = opt.face(room.owner), body = el("div", "in"), v = drawView(room.kind, room.raw, el, opt);
      if (src) { const i = el("img"); i.alt = ""; i.src = src; pc.append(i); } else pc.innerHTML = ICON[icon];
      pc.setAttribute("aria-hidden", "true"); t.append(el("b", "", room.name || label), el("span", "", [room.name ? label : "", room.owner].filter(Boolean).join(", "))); h.append(pc, t); if (v) body.append(v); p.append(h, body); out.push(p);
    }
    for (const p of out.slice(1)) { p.setAttribute("role", "group"); p.setAttribute("aria-label", room.name || `${KIND[room.kind]?.[0] || "Group chat"} ${room.owner}`.trim()); }
    root.replaceChildren(...out);
    if (chatId && !asked.has(chatId)) { asked.add(chatId); ctx.sendToBackend({ type: "sms_faces", chatId }); }
    art.want(chatId, [...room.items.map((x) => x.pic), ...(faces[chatId] ? [...new Set([room.owner, ...room.items.map((x) => x.who)])].filter(Boolean).map((w) => `${koOf(chatId, w)}:프로필`) : [])]);
  }
  const slots = () => { const q = '[data-spindle-tag-display-key^="gc-"]', out = [...document.querySelectorAll(q)]; for (const i of document.querySelectorAll("[data-lumiverse-html-island]")) if (i.shadowRoot) out.push(...i.shadowRoot.querySelectorAll(q)); return out; };
  const repaint = (chatId) => { for (const s of slots()) if (!chatId || s.getAttribute("data-spindle-tag-chat") === chatId) paint(s); };
  let frame = 0;
  const look = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (rooms.size) for (const s of slots()) if (!s.shadowRoot?.firstChild) paint(s); }); };
  const mo = new MutationObserver(look), mode = new MutationObserver(() => repaint()), offArt = art.on(repaint);
  const offs = ["group-chat", "peek-view"].map((tagName) => ctx.messages.registerTagInterceptor({ tagName, displaySlot: learn }, (p) => { learn(p); look(); }));
  mo.observe(document.body, { childList: true, subtree: true });
  mode.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-mode"] });
  return {
    message(m) {
      if (m?.type !== "sms_faces") return false;
      faces[m.chatId] = { avatars: m.avatars || {}, en: m.en || {} }; ko = m.prefs?.scr === true;
      repaint(m.chatId); return true;
    },
    dispose() { for (const off of offs) off(); offArt(); mo.disconnect(); mode.disconnect(); cancelAnimationFrame(frame); rooms.clear(); },
  };
}

const ICON = {
  ai: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M7 10h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM12 6v4M9.500 14.500v.01M14.500 14.500v.01" /></svg>',
  notes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/></svg>',
  photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 16l5-5 4 4 3-2 4 4"/><circle cx="15.500" cy="9" r="1.200"/></svg>',
  bars: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18v-3M9.500 18v-6M15 18V9M20.500 18V5" stroke-width="3.400"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.500a13 13 0 0 1 18 0M6.500 13.200a8 8 0 0 1 11 0M12 17.500v.01" stroke-width="2.800"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke-width="2.600"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h10"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>',
  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l1.500 5L8 10.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.600 1.500A16 16 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4z"/></svg>',
  cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h12v10H3zM15 11l6-3v8l-6-3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg>',
  good: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9zM7 11l4-8a2.200 2.200 0 0 1 2.200 2.600L12.500 9H19a1.800 1.800 0 0 1 1.700 2.200l-1.600 7A2 2 0 0 1 17 20H7"/></svg>',
  bad: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 13V4h3v9zM17 13l-4 8a2.200 2.200 0 0 1-2.200-2.600l.7-3.400H5a1.800 1.800 0 0 1-1.700-2.200l1.600-7A2 2 0 0 1 7 4h10"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300L20 9.500M20 4v5.500h-5.500"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z"/></svg>',
  mask: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18M6 11l1.500-6h9L18 11M10 16h4"/><circle cx="7" cy="16" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  tab: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 10h16M10 5v5"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM10 9l5 3-5 3z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  mind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 17a5 5 0 0 1-1-9.900A6 6 0 0 1 18.500 9 4 4 0 0 1 17 17zM7 21h.01"/></svg>',
  dream: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500zM16 4h4l-4 4h4"/></svg>',
  eye: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10v18H7zM11 18h2"/></svg>',
  fam: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6zM9 11.500l2 2 4-4"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/></svg>',
  note: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h14v12l-6 6H5zM13 21v-6h6M9 8h6M9 12h3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
};
// 받침에 맞는 조사
const josa = (n, a, b) => { const c = n.charCodeAt(n.length - 1) - 0xac00; return n + (c >= 0 && c < 11172 ? (c % 28 ? a : b) : b); };
// 휴대폰 문자 화면
function setupSms(ctx, el, art) {
  const composer = ctx.composer;
  let chat = null, names = [], threads = {}, avatars = {}, open = false, who = null, error = "", needPermission = false, needPhotos = false, menu = false, sure = "", picked = null, adding = "", loading = false, en = {}, call = {}, prefs = { en: true, ko: false }, peek = false, app = "", phones = {};
  const drafts = new Map();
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
  function openApp(name, look) {
    const id = composer.getState().chatId;
    if (!id) return;
    if (chat !== id) { threads = {}; names = []; avatars = {}; en = {}; call = {}; phones = {}; }
    peek = look === true; app = ""; chat = id; open = true; who = keyOf(name) || null; error = ""; menu = false; picked = null; sure = ""; loading = true;
    root.hidden = false;
    needPhotos = false;
    ask();
    render(true);
  }
  function ask() {
    let characterId = "";
    try { const c = ctx.getActiveChat(); if (c.chatId === chat) characterId = c.characterId || ""; } catch { /* 없어도 된다 */ }
    send({ type: "sms_open", characterId });
  }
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
      img.src = src.startsWith("data:") ? src : `/api/v1/images/remote?url=${encodeURIComponent(src)}`;
    }
  }
  function closeApp() { open = false; root.hidden = true; root.replaceChildren(); }
  const contacts = () => [...new Set([...Object.keys(threads).sort((a, b) => stamp(b) - stamp(a)), ...names.filter((n) => !Object.keys(threads).some((t) => same(t, n)))])];
  const stamp = (n) => { const i = threads[n]?.items; return i?.length ? parseInt(i[i.length - 1].id.slice(0, 8), 36) || 0 : 0; };
  const show = (x) => (x.seen ? "Read" : x.text);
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
  // 폰 훔쳐보기: 사람을 고르고, 앱을 고르면 그때 화면을 만든다
  const APPS = [["ai", "AI chats", "ChatGPT, Claude, Gemini와 나눈 대화", "#4a5be0"], ["photos", "Photos", "사진첩", "#d0387f"], ["private", "Private tabs", "몰래 찾아본 것", "#6a45c9"], ["notes", "Notes", "혼자만 보는 메모", "#c07a00"]];
  function openPhone(n) { who = n; peek = true; app = ""; menu = false; error = ""; send({ type: "sms_peek", name: n }); render(true); }
  function look(a) { error = ""; (phones[who] ||= { apps: {}, busy: [] }).busy = [...phones[who].busy, a]; { let characterId = ""; try { const c = ctx.getActiveChat(); if (c.chatId === chat) characterId = c.characterId || ""; } catch { /* 없어도 된다 */ } send({ type: "sms_peek_get", name: who, app: a, characterId }); } render(true); }
  function peekView() {
    const p = phones[who] || { apps: {}, busy: [] }, h = el("div", "tx-top pk-top"), page = el("div", "pk"), info = APPS.find((a) => a[0] === app);
    const mid = el("div", "tx-who"); mid.style.cursor = "default"; mid.append(avatar(who, true), el("span", "", app ? `${label(who)}, ${info[1]}` : `${label(who)}’s phone`));
    h.append(icon("back", app ? "Back to apps" : "Back to phones", () => { error = ""; if (app) app = ""; else who = null; render(true); }), mid, icon("x", "Close phone", closeApp));
    if (!app) {
      const box = el("div", "pk-apps");
      for (const [id, name, hint, color] of APPS) {
        const b = button("", "", () => { app = id; error = ""; if (!phones[who]?.apps[id] && !phones[who]?.busy.includes(id)) look(id); else render(true); });
        const ic = el("span", "pk-ic"), t = el("span", "", name), got = p.apps[id] && parseView(id, p.apps[id])[0]; ic.style.setProperty("--c", color); ic.innerHTML = ICON[KIND[id][1]];
        t.append(el("small", "", p.busy.includes(id) ? "Opening…" : got ? (id === "ai" ? `${got.app}${got.title ? `: ${got.title}` : ""}` : got.name || got.text || got.rows?.[0]?.text || hint) : hint)); b.append(ic, t, svg("next")); box.append(b);
      }
      page.append(box, el("p", "sms-note", "여기서 본 내용은 이야기에 들어가지 않아요. 등장인물도 몰라요."));
      page.lastChild.style.margin = "14px 8px";
      return [h, ...(error ? [errorBar()] : []), page];
    }
    const got = p.apps[app], wait = p.busy.includes(app);
    if (wait) { const w = el("div", "pk-wait"), d = el("div", "sms-dots"); d.append(el("i"), el("i"), el("i")); w.append(d, el("div", "", "몰래 여는 중이에요…")); w.setAttribute("role", "status"); page.append(w); return [h, page]; }
    const opt = { plain: true, ko: prefs.scr === true, owner: label(who), pic: (r) => art.get(chat, r), onKo: () => { prefs = { ...prefs, scr: !prefs.scr }; send({ type: "sms_prefs", scr: prefs.scr }); render(); } };
    if (got && app === "photos") art.want(chat, parseView("photos", got).map((x) => x.pic));
    const view = got && drawView(app, got, el, opt);
    if (view) { const sheet = el("div", `pk-sheet k-${app}${app === "notes" ? "" : " raw"}${prefs.scr ? " ko" : ""}${document.documentElement.getAttribute("data-theme-mode") === "dark" ? " dark" : ""}`); sheet.append(view); page.append(sheet); }
    page.append(button("sms-btn", "", () => look(app), got ? "Look again" : "Open"));
    return [h, ...(error ? [errorBar()] : []), page];
  }
  function phonesView() {
    const list = el("div", "sms-list"), h = el("div", "tx-h"); h.append(icon("x", "Close phone", closeApp));
    for (const n of contacts()) { const row = button("sms-row", "", () => openPhone(n)), box = el("div"); box.append(el("b", "", label(n)), el("small", "", "Peek at this phone")); row.append(avatar(n), box, svg("next")); list.append(row); }
    if (!contacts().length) list.append(el("p", "sms-note", loading ? "Loading…" : "No one here yet."));
    return [h, el("h2", "big", "Whose phone?"), ...(error ? [errorBar()] : []), list];
  }
  function listView() {
    const list = el("div", "sms-list");
    for (const n of contacts()) {
      const row = button("sms-row", "", () => { who = n; error = ""; picked = null; menu = false; if (!threads[n]) send({ type: "sms_add", name: n }); render(true); });
      const t = threads[n]?.items, last = t?.[t.length - 1], box = el("div");
      box.append(el("b", "", label(n)), el("small", "", last ? show(last) : "No messages yet"));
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
    const go = () => { const n = keyOf(adding.trim()); if (!n) return; adding = ""; menu = false; send({ type: "sms_add", name: n }); who = n; render(true); };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) go(); });
    add.append(input, button("sms-btn", "", go, "Add"));
    const h = el("div", "tx-h"); h.append(button("pk-go", "", () => { peek = true; app = ""; error = ""; render(true); }, "Peek at a phone"), icon("x", "Close messages", closeApp));
    return [h, el("h2", "big", "Messages"), ...(error ? [errorBar()] : []), list, add];
  }
  function toggle(text, hint, on, fn) {
    const l = el("label"), s = el("span", "", text), i = el("input"); s.append(el("small", "", hint));
    i.type = "checkbox"; i.checked = on; i.setAttribute("role", "switch"); i.addEventListener("change", () => fn(i.checked)); l.append(s, i); return l;
  }
  function infoView(t) {
    const page = el("div", "tx-info"), a = el("div", "tx-card"), b = el("div", "tx-card"), c = el("div", "tx-card");
    a.append(toggle("Remember in the story", t.linked ? `${label(who)} knows about these texts in the main story.` : "These texts stay out of the main story.", t.linked, (v) => { t.linked = v; send({ type: "sms_link", name: who, on: v }); render(); }));
    b.append(toggle("Show Korean", "한국어 뜻을 말풍선 아래에 늘 보여 줘요. 꺼져 있어도 말풍선을 누르면 보여요.", prefs.ko, (v) => { prefs = { ...prefs, ko: v }; send({ type: "sms_prefs", ko: v }); render(); }),
      toggle("Phone in English", "답장 끝에 나오는 휴대폰 화면을 영어로 써요. 다음 답장부터 바뀌어요.", prefs.en, (v) => { prefs = { ...prefs, en: v }; send({ type: "sms_prefs", en: v }); render(); }));
    c.append(button("", "", () => { menu = false; send({ type: "sms_more", name: who }); if (threads[who]) threads[who].busy = true; render(true); }, `Let ${label(who)} text first`));
    c.append(button("", "", () => openPhone(who), `Peek at ${label(who)}’s phone`));
    if (sure === "clear") c.append(button("bad", "", () => { send({ type: "sms_clear", name: who }); menu = false; sure = ""; render(); }, "Delete everything? Tap again to confirm"));
    else if (t.items.length) c.append(button("bad", "", () => { sure = "clear"; render(); }, "Delete conversation"));
    page.append(a, b, c); return page;
  }
  function threadView() {
    const t = threads[who] || { items: [], linked: false, busy: false };
    if (menu) return [top(), ...(error ? [errorBar()] : []), infoView(t)];
    const parts = [top()];
    const log = el("div", "sms-log"); log.setAttribute("aria-live", "polite");
    if (!t.items.length && !t.busy) log.append(el("p", "sms-note", `Say hi to ${label(who)}`));
    t.items.forEach((x, i) => {
      if (x.seen) { log.append(el("span", "sms-seen", "Read")); return; }
      const next = t.items[i + 1], end = !next || next.seen || !!next.me !== !!x.me, on = picked === x.id;
      const b = button(`sms-b${x.me ? " me" : ""}${end ? " end" : ""}`, "", () => { picked = on ? null : x.id; render(); });
      b.append(document.createTextNode(x.text)); log.append(b);
      if (x.ko && (prefs.ko || on)) log.append(el("div", `tx-ko${x.me ? " r" : ""}`, x.ko));
      if (on) { const a = el("div", `sms-acts${x.me ? " r" : ""}`); a.append(button("bad", "", () => { picked = null; send({ type: "sms_del", name: who, id: x.id }); render(); }, "Delete")); log.append(a); }
    });
    const last = t.items[t.items.length - 1];
    if (last?.me) log.append(el("span", "sms-seen", "Delivered"));
    if (t.busy) { const d = el("div", "sms-dots"); d.setAttribute("aria-label", `${label(who)} is typing`); d.append(el("i"), el("i"), el("i")); log.append(d); }
    else if (last && !last.main) { const a = el("div", `sms-acts${last.me ? " r" : ""}`); a.append(button("", "", () => { error = ""; send({ type: "sms_again", name: who }); if (threads[who]) threads[who].busy = true; render(true); }, last.me ? "Get a reply" : "Try another reply")); log.append(a); }
    parts.push(log);
    if (error) parts.push(errorBar());
    const bar = el("div", "sms-in"), ta = el("textarea");
    ta.rows = 1; ta.placeholder = "Text Message"; ta.value = drafts.get(who) || ""; ta.setAttribute("aria-label", `Message to ${label(who)}`);
    const go = icon("up", "Send", () => submit(ta), "go"); go.disabled = t.busy || !ta.value.trim();
    const fit = () => { ta.style.height = "40px"; ta.style.height = Math.min(ta.scrollHeight + 2, 130) + "px"; };
    ta.addEventListener("input", () => { drafts.set(who, ta.value); go.disabled = !!threads[who]?.busy || !ta.value.trim(); fit(); });
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); submit(ta); } });
    bar.append(ta, go); parts.push(bar);
    requestAnimationFrame(fit);
    return parts;
  }
  function submit(ta) {
    const text = ta.value.trim(), n = who;
    if (!text || threads[n]?.busy) return;
    drafts.delete(n); error = ""; picked = null;
    threads[n] = threads[n] || { items: [], linked: Object.values(threads).some((t) => t.linked) };
    threads[n].items = [...threads[n].items, { id: "tmp", me: true, text }]; threads[n].busy = true;
    send({ type: "sms_send", name: n, text });
    render(true);
    root.querySelector(".sms-in textarea")?.focus({ preventScroll: true });
  }
  function render(bottom) {
    if (!open) return;
    const oldPage = root.querySelector(".pk")?.scrollTop || 0, oldLog = root.querySelector(".sms-log"), oldTa = root.querySelector(".sms-in textarea,.sms-add input");
    const stick = bottom || !oldLog || oldLog.scrollHeight - oldLog.scrollTop - oldLog.clientHeight < 60;
    const keep = oldLog?.scrollTop || 0, focus = oldTa && document.activeElement === oldTa ? [oldTa.tagName, oldTa.selectionStart, oldTa.selectionEnd] : null;
    const win = el("div", "sms-win"); win.append(...(peek ? (who ? peekView() : phonesView()) : who ? threadView() : listView()));
    root.replaceChildren(win);
    const log = root.querySelector(".sms-log"); if (log) log.scrollTop = stick ? log.scrollHeight : keep;
    const page = root.querySelector(".pk"); if (page && !bottom) page.scrollTop = oldPage;
    const f = focus && root.querySelector(".sms-in textarea,.sms-add input");
    if (f && f.tagName === focus[0]) { f.focus({ preventScroll: true }); try { f.setSelectionRange(focus[1], focus[2]); } catch { /* 길이가 바뀐 경우 */ } }
  }
  // 휴대폰 키보드가 올라오면 그만큼 줄인다
  const vv = window.visualViewport;
  const fitView = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1; const cut = window.innerHeight - vv.height > 120; root.style.height = cut ? `${vv.height / scale}px` : ""; root.style.bottom = cut ? "auto" : ""; root.style.top = cut ? `${vv.offsetTop / scale}px` : ""; const log = root.querySelector(".sms-log"); if (cut && log) log.scrollTop = log.scrollHeight; };
  vv?.addEventListener("resize", fitView);
  const onPhone = (e) => {
    const hit = e.composedPath().find((n) => n instanceof Element && n.getAttribute("data-ph") === "sms");
    if (!hit) return;
    e.preventDefault(); openApp((hit.getAttribute("data-n") || "").trim());
  };
  document.addEventListener("click", onPhone, true);
  const offArt = art.on((id) => { if (open && peek && id === chat) render(); });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") closeApp(); e.stopPropagation(); });
  root.addEventListener("pointerdown", (e) => { if (e.target === root) closeApp(); });
  return {
    openApp,
    message(m) {
      if (m?.type === "sms" && m.chatId === chat) {
        threads = m.threads || {}; avatars = { ...avatars, ...(m.avatars || {}) }; en = m.en || en; call = m.call || call; prefs = m.prefs || prefs; if (who) who = keyOf(who);
        if (m.names) {
          names = m.names; loading = false;
          if (m.need) { error = "주요 인물을 불러오고 답장을 받으려면 허용이 한 번 필요해요."; needPermission = true; }
          const map = {};
          for (const n of contacts()) if (!avatars[n]) { const src = findPhoto(n); if (src) avatars[n] = map[n] = src; }
          if (Object.keys(map).length) send({ type: "sms_avatars", map });
        }
        render(); return true;
      }
      if (m?.type === "peek") {
        if (m.chatId === chat) { phones[m.name] = { apps: m.apps || {}, busy: m.busy || [] }; if (peek) render(); }
        return true;
      }
      if (m?.type === "sms_photos") {
        if (m.chatId === chat && m.need) { needPhotos = true; render(); }
        if (m.map) takePhotos(m.map, m.chatId);
        return true;
      }
      if (m?.type === "sms_error" && m.chatId === chat) { error = m.message || "답장을 받지 못했어요."; needPermission = m.permission === true; loading = false; render(); return true; }
      return false;
    },
    chatChanged(id) { if (open && id !== chat) closeApp(); },
    dispose() { offArt(); document.removeEventListener("click", onPhone, true); vv?.removeEventListener("resize", fitView); root.remove(); },
  };
}

// 유저노트 화면: 이 채팅의 노트와, 꺼내 쓰는 보관함
function setupNote(ctx, el) {
  const composer = ctx.composer;
  const MAX = 20000;
  let famSeen = null, famLink = false, famWho = "";
  let chat = null, open = false, loaded = false, tab = "chat", text = "", saved = "", list = [], error = "", status = "", ask = null, edit = null, timer = 0, tries = 0, req = 0, waiting = null, canUndo = false, canReturn = false, manage = false, filling = [], fams = null, famId = "", famNeed = false, famAll = false, famBusy = false, famSaid = "", famTimer = 0;
  const root = el("div", "sms note");
  root.hidden = true;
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
    t.addEventListener("input", () => onInput(t.value));
    return t;
  }
  const count = (n) => `${n.toLocaleString("ko-KR")}자`;
  function askBox(message, ...buttons) {
    const box = el("div", "nt-ask"), row = el("div");
    row.append(...buttons); box.append(el("p", "", message), row); box.setAttribute("role", "alertdialog");
    return box;
  }
  const cancel = () => button("sms-btn", "취소", () => { ask = null; render(); });

  function chatView() {
    const body = el("div", "nt-body");
    if (!loaded) { body.append(el("p", "", error || "노트를 불러오는 중이에요…")); return body; }
    if (list.length) {
      const chips = el("div", "nt-chips");
      for (const n of list) chips.append(button("", n.title, () => pick(n), `‘${n.title}’ 꺼내 쓰기`));
      body.append(el("p", "", "보관함에서 꺼내 쓰기"), chips);
    } else {
      const chips = el("div", "nt-chips"); chips.append(button("", "애드온 가져오기", bring));
      body.append(el("p", "", "이 채팅에 적용될 나만의 노트를 적어 보세요."));
      if (!canReturn) body.append(chips); // 노트를 치운 뒤에는 다시 권하지 않는다
    }
    const line = el("div", "nt-line"), num = el("span", "", count(text.length)), out = el("output", "", status);
    const keep = button("sms-btn", "보관함에 저장", () => { ask = { kind: "keep", title: list.find((n) => n.text === saved)?.title || "" }; render(); root.querySelector(".nt-ask input")?.focus(); });
    const go = button("sms-btn main", "저장", save);
    const fresh = () => { num.textContent = count(text.length); go.disabled = text === saved; keep.disabled = !text.trim(); };
    const ta = area(text, "이 채팅의 유저노트", "예) 줄리안과는 소꿉친구 사이다.\n예) 답장은 500단어 정도로 쓴다.", (v) => { text = v; status = ""; out.textContent = ""; fresh(); });
    fresh();
    line.append(num, out); body.append(ta, line);
    if (error) { const e = el("p", "", error); e.style.color = "#d3283c"; e.setAttribute("role", "alert"); body.append(e); }
    if (ask?.kind === "use") {
      const n = ask.n;
      body.append(askBox(`이미 적은 내용이 있어요. ‘${n.title}’ 노트를 어떻게 넣을까요?`, button("sms-btn main", "바꾸기", () => use(n)), button("sms-btn", "밑에 이어 붙이기", () => use(n, "add")), cancel()));
    } else if (ask?.kind === "keep") {
      const input = el("input"); input.type = "text"; input.maxLength = 40; input.value = ask.title; input.placeholder = "예) 알렉스 설정"; input.setAttribute("aria-label", "보관할 노트 제목");
      const same = () => list.find((n) => n.title === ask.title.trim());
      const ok = button("sms-btn main", same() ? "덮어쓰기" : "보관하기", () => { if (!ask.title.trim()) { input.focus(); return; } status = "보관하는 중이에요…"; send({ type: "note_keep", id: same()?.id, title: ask.title, text }); });
      input.addEventListener("input", () => { ask.title = input.value; ok.textContent = same() ? "덮어쓰기" : "보관하기"; });
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) ok.click(); });
      const box = askBox("다른 채팅에서도 꺼내 쓸 수 있게 제목을 붙여 주세요.", ok, cancel());
      box.insertBefore(input, box.lastChild); body.append(box);
    } else if (ask?.kind !== "leave") { const acts = el("div", "nt-acts"); acts.append(keep, go); body.append(acts); }
    return body;
  }
  function editView() {
    const body = el("div", "nt-body"), input = el("input");
    input.type = "text"; input.maxLength = 40; input.value = edit.title; input.placeholder = "노트 제목"; input.setAttribute("aria-label", "노트 제목");
    input.addEventListener("input", () => { edit.title = input.value; fresh(); });
    const line = el("div", "nt-line"), num = el("span");
    const go = button("sms-btn main", "저장", () => { status = "저장하는 중이에요…"; send({ type: "note_keep", id: edit.id, title: edit.title, text: edit.text }); });
    const fresh = () => { num.textContent = count(edit.text.length); go.disabled = !edit.title.trim() || !edit.text.trim() || (edit.title === edit.was.title && edit.text === edit.was.text); };
    const ta = area(edit.text, "노트 내용 고치기", "노트 내용", (v) => { edit.text = v; fresh(); });
    fresh(); line.append(num); body.append(input, ta, line);
    if (error) { const e = el("p", "", error); e.style.color = "#d3283c"; e.setAttribute("role", "alert"); body.append(e); }
    if (ask?.kind === "drop") body.append(askBox("보관함에서 지울까요? 이미 채팅에 넣은 노트는 그대로 있어요.", button("sms-btn bad", "지우기", () => { send({ type: "note_drop", id: edit.id }); edit = ask = null; render(); }), cancel()));
    else if (ask?.kind !== "leave") {
      const acts = el("div", "nt-acts");
      if (edit.id) acts.append(button("sms-btn bad", "지우기", () => { ask = { kind: "drop" }; render(); }));
      acts.append(go); body.append(acts);
    }
    return body;
  }
  function boxView() {
    const body = el("div", "nt-body");
    if (!list.length) body.append(el("p", "", "자주 쓰는 노트를 보관해 두면 어느 채팅에서든 꺼내 쓸 수 있어요."));
    const addRows = () => {
      for (const n of list) {
        const row = button("sms-row", undefined, () => startEdit(n)), box = el("div");
        box.append(el("b", "", n.title), el("small", "", n.text.trim().split("\n")[0])); row.append(box); body.append(row);
      }
    };
    if (status || error) { const p = el("p", "", error || status); p.setAttribute("role", "status"); if (error) p.style.color = "#d3283c"; body.append(p); }
    const acts = el("div", "nt-acts"), tool = button("sms-btn", manage ? "애드온 관리 닫기" : "애드온 관리", () => { manage = !manage; status = error = ""; render(); });
    tool.setAttribute("aria-expanded", String(manage));
    acts.append(tool, button("sms-btn main", "+ 새 노트", () => startEdit({ id: "", title: "", text: "" })));
    if (ask?.kind === "fill") {
      const a = ask.look.length, b = ask.notes.length, n = a + b, box = askBox(n ? `${[a && `애드온 ${a}개`, b && `보관함 노트 ${b}개`].filter(Boolean).join("와 ")}를 파일에 있는 자세한 글로 바꿀까요? 지금 글은 따로 보관해서 되돌릴 수 있어요.` : ask.same ? "이미 파일과 똑같아요. 바꿀 것이 없어요." : "이 파일에 맞는 애드온을 찾지 못했어요.", ...(n ? [button("sms-btn main", "모두 바꾸기", () => { const items = ask.items; ask = null; status = "바꾸는 중이에요…"; send({ type: "note_fill", items }); render(); })] : []), n ? cancel() : button("sms-btn", "닫기", () => { ask = null; render(); }));
      const names = el("ul", "nt-names"); for (const x of new Set([...ask.look, ...ask.notes])) names.append(el("li", "", x)); if (n) box.insertBefore(names, box.lastChild);
      if (ask.miss.length) box.insertBefore(el("p", "", `못 찾아서 그대로 두는 것: ${ask.miss.join(", ")}`), box.lastChild);
      body.append(box); addRows(); return body;
    }
    if (ask?.kind === "undo") { body.append(askBox("파일로 채우기 전 글로 되돌릴까요? 그 뒤에 직접 고친 글은 그대로 둬요.", button("sms-btn main", "되돌리기", () => { ask = null; status = "되돌리는 중이에요…"; send({ type: "note_fill_undo" }); render(); }), cancel())); addRows(); return body; }
    if (ask?.kind === "tidy") {
      const n = ask.tidy.length, box = askBox(n ? `애드온에도 있는 노트 ${n}개를 보관함에서 치울까요? 애드온은 그대로 있어요.` : "치울 노트가 없어요. 애드온과 제목이 같은 노트만 찾아요.", ...(n ? [button("sms-btn main", "치우기", () => { ask = null; status = "치우는 중이에요…"; send({ type: "note_tidy" }); render(); }), cancel()] : [button("sms-btn", "닫기", () => { ask = null; render(); })]));
      const names = el("ul", "nt-names"); for (const x of ask.tidy) names.append(el("li", "", x)); if (n) box.insertBefore(names, box.lastChild);
      body.append(box); addRows(); return body;
    }
    body.append(acts);
    if (manage) {
      const more = el("div", "nt-acts nt-more");
      more.append(button("sms-btn", "파일로 애드온 채우기", fillFrom), button("sms-btn", "애드온 가져오기", bring));
      if (list.length) more.append(button("sms-btn", "애드온에 있는 노트 치우기", tidy));
      if (canUndo) more.append(button("sms-btn", "채우기 되돌리기", () => { ask = { kind: "undo" }; status = error = ""; render(); }));
      if (canReturn) more.append(button("sms-btn", "치운 노트 되살리기", () => { status = "되살리는 중이에요…"; send({ type: "note_tidy_undo" }); render(); }));
      body.append(more);
    }
    addRows();
    return body;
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
    if (error) { const e = el("p", "", error); e.style.color = "#d3283c"; e.setAttribute("role", "alert"); body.append(e); }
    if (famNeed) { const acts = el("div", "nt-acts"); acts.append(button("sms-btn main", "가문 불러오기", () => openFam(true))); body.append(el("p", "", "애드온에 적어 둔 가문을 여기서 바로 볼 수 있어요."), acts); return body; }
    if (!fams) { if (!error) body.append(el("p", "", "가문을 불러오는 중이에요…")); return body; }
    if (!fams.length) { body.append(el("p", "", "애드온에서 가문 글을 찾지 못했어요. 애드온 이름에 ‘가문’을 넣으면 여기에 나와요.")); return body; }
    if (famLink) { const acts = el("div", "nt-acts"); acts.append(button("sms-btn main", "켜 둔 애드온이랑 연결하기", linkFam)); body.append(el("p", "", "한 번만 허용하면, 페르소나에서 켜 둔 가문이 바로 나와요."), acts); }
    // 켜 둔 가문만 바로 보여 준다. 나머지는 맨 아래 버튼을 눌러야 나온다.
    const on = fams.filter((f) => f.on), now = famAll ? null : fams.find((f) => f.id === famId) || on[0] || (famLink ? null : fams.find((f) => f.def));
    const go = (id, all) => { famId = id; famAll = !!all; famSaid = ""; render(); };
    if (famSaid) { const p = el("p", "", famSaid); p.setAttribute("role", "status"); body.append(p); }
    if (!now) {
      if (on.length) body.append(button("sms-btn", "켜 둔 가문으로 돌아가기", () => go(on[0].id)));
      else body.append(el("p", "", famLink ? "아직 연결 전이라 어떤 가문이 켜져 있는지 몰라요." : `${famWho ? `‘${famWho}’ 페르소나에` : "이 채팅에"} 켜 둔 가문이 없어요. 아래에서 가문을 고르고 ‘이 방에 켜기’를 눌러 주세요.`));
      for (const f of fams.filter((x) => !x.on)) { const row = button("sms-row", undefined, () => go(f.id)), d = el("div"); d.append(el("b", "", f.title), el("small", "", f.sub || "")); row.append(d); body.append(row); }
      return body;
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
    return body;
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
    const old = root.querySelector("textarea"), pos = old && document.activeElement === old ? [old.selectionStart, old.selectionEnd, old.scrollTop, old.getAttribute("aria-label")] : null;
    const win = el("div", "sms-win"), top = el("div", "sms-top");
    if (edit) top.append(icon("back", "보관함으로", () => { if (edit.title !== edit.was.title || edit.text !== edit.was.text) { ask = { kind: "leave", back: true }; render(); } else { edit = ask = null; error = ""; render(); } }));
    top.append(el("h2", "", edit ? (edit.id ? "노트 고치기" : "새 노트") : "유저노트"), icon("x", "유저노트 닫기", close));
    win.append(top);
    if (!edit) {
      const tabs = el("div", "nt-tabs"); tabs.setAttribute("role", "tablist");
      for (const [k, label] of [["chat", "이 채팅"], ["box", list.length ? `보관함 ${list.length}` : "보관함"], ["fam", "가문"]]) {
        const b = button("", label, () => { tab = k; ask = null; error = status = ""; render(); if (k === "fam") openFam(); }); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(tab === k)); tabs.append(b);
      }
      win.append(tabs);
    }
    const body = edit ? editView() : tab === "box" ? boxView() : tab === "fam" ? famView() : chatView();
    if (ask?.kind === "leave") {
      const back = ask.back;
      body.append(askBox("저장하지 않은 내용이 있어요.", button("sms-btn main", "계속 쓰기", () => { ask = null; render(); }), button("sms-btn bad", "저장 안 하고 나가기", () => { ask = null; edit = null; error = ""; if (back) render(); else shut(); })));
    }
    win.append(body); root.replaceChildren(win);
    const now = root.querySelector("textarea");
    if (pos && now && now.getAttribute("aria-label") === pos[3]) { now.focus({ preventScroll: true }); now.setSelectionRange(pos[0], pos[1]); now.scrollTop = pos[2]; }
  }
  const vv = window.visualViewport;
  const fit = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1, cut = window.innerHeight - vv.height > 120; root.style.height = cut ? `${vv.height / scale}px` : ""; root.style.bottom = cut ? "auto" : ""; root.style.top = cut ? `${vv.offsetTop / scale}px` : ""; };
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
        else if (m.fill && "done" in m.fill) status = `${[m.fill.done && `애드온 ${m.fill.done}개`, m.fill.notes && `보관함 노트 ${m.fill.notes}개`].filter(Boolean).join("와 ")}를 자세한 글로 바꿨어요`;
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
  ctx.dom.addStyle(CSS + VIEW_CSS);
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
  const art = setupArt(ctx), sms = setupSms(ctx, el, art), group = setupGroup(ctx, el, art);
  const note = setupNote(ctx, el);
  // 입력창 ⋯(부가 기능) 메뉴에도 넣는다
  const menus = [];
  for (const [mid, label, icon, run] of [["user-note", "유저노트", ICON.note, () => note.openNote()], ["family", "가문 보기", ICON.fam, () => note.openNote("fam")], ["texts", "문자", ICON.chat, () => sms.openApp()], ["peek", "폰 훔쳐보기", ICON.eye, () => sms.openApp(null, true)]]) {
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
  const shown = () => filterItems(items, browse || !token ? "" : token.q);

  function close() {
    view = "closed"; browse = false; menuId = confirmId = null; form = null; error = ""; pending = null;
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
    if (!rows.length) list.append(el("div", "msc-empty", !loaded ? (tries > 8 ? "단축어를 아직 못 불러왔어요. 저장한 단축어는 지워지지 않았어요. 새로고침해 보세요." : "단축어를 불러오는 중이에요…") : items.length ? "맞는 단축어가 없어요." : "아직 단축어가 없어요."));
    const foot = el("div", "msc-foot");
    foot.append(
      btn("유저노트", "", () => { close(); note.openNote(); }),
      btn("문자", "", () => { close(); sms.openApp(); }),
      btn("백업", "", () => { form = { text: "" }; view = "bulk"; error = ""; render(); }),
      el("span", "msc-sp"),
      btn("+ 추가", "main", () => { form = { name: browse || !token ? "" : token.q, desc: "", content: "" }; view = "form"; error = ""; render(); }),
    );
    if (error) foot.prepend(el("p", "msc-err", error));
    return [list, foot];
  }
  function input(label, key, opts = {}) {
    const wrap = el("label", "", label);
    const n = document.createElement(opts.area ? "textarea" : "input");
    if (!opts.area) n.type = "text";
    n.value = form[key] ?? "";
    n.placeholder = opts.placeholder || "";
    n.addEventListener("input", () => { form[key] = n.value; });
    if (opts.focus) n.setAttribute("data-first", "");
    wrap.append(n);
    return wrap;
  }
  function renderForm() {
    const box = el("div", "msc-form");
    box.append(
      input("단축어 이름", "name", { placeholder: "예: 질투", focus: !form.id }),
      input("설명 (목록에 보이는 글)", "desc", { placeholder: "예: 질투하는 장면이 보고 싶을 때" }),
      input("내용 (AI에게 시킬 말)", "content", { area: true, placeholder: "여기에 지시문을 붙여넣으세요. {user}와 {char}도 쓸 수 있어요. {단톡화면}처럼 적어 둔 말은 지우지 마세요. 화면 모양으로 바꿔 주는 스위치예요.", focus: !!form.id }),
    );
    if (error) box.append(el("p", "msc-err", error));
    const foot = el("div", "msc-foot");
    const ok = btn(pending ? "저장 중…" : "저장", "main", () => {
      if (!String(form.name || "").trim() || !String(form.content || "").trim()) { error = "이름과 내용을 모두 적어 주세요."; render(); return; }
      send({ type: "save", item: form }); render();
    });
    ok.disabled = !!pending;
    foot.append(btn("취소", "", back), el("span", "msc-sp"), ok);
    return [box, foot];
  }
  function renderBulk() {
    const box = el("div", "msc-form");
    box.append(
      el("p", "msc-note", "한 번에 여러 개를 넣을 수 있어요. 첫 줄은 /이름 | 설명, 다음 줄부터 내용, 단축어 사이에는 === 한 줄을 넣으세요. 이름이 같으면 새 내용으로 바뀌어요."),
      input("단축어 목록", "text", { area: true, placeholder: "/질투 | 질투 장면\n인물 한 명이 질투를 숨기려다 티가 난다.\n===\n/데이트 | 둘이 외출\n두 사람이 외출하는 장면으로 넘어간다.", focus: true }),
    );
    if (error) box.append(el("p", "msc-err", error));
    const foot = el("div", "msc-foot");
    const ok = btn(pending ? "넣는 중…" : "넣기", "main", () => {
      const parsed = parseBulk(form.text || "");
      const bad = parsed.find((x) => !x.name || !x.content);
      if (!parsed.length || bad) { error = bad ? `내용이 비어 있어요: /${bad.name || "이름 없음"}` : "넣을 단축어를 적어 주세요."; render(); return; }
      send({ type: "bulk", items: parsed }); render();
    });
    ok.disabled = !!pending;
    foot.append(btn("취소", "", back), btn("지금 목록 불러오기", "", () => { form.text = toBulk(items); render(); }), el("span", "msc-sp"), ok);
    return [box, foot];
  }
  function back() { view = "list"; browse = true; form = null; error = ""; pending = null; menuId = null; render(); }

  function render() {
    panel.hidden = view === "closed";
    slash.toggleAttribute("data-on", view !== "closed");
    if (view === "closed") { panel.replaceChildren(); return; }
    const scroll = panel.querySelector(".msc-list")?.scrollTop ?? 0;
    const parts = view === "list" ? renderList() : view === "form" ? renderForm() : renderBulk();
    if (!granted) {
      const warn = el("div", "msc-warn");
      warn.append(el("span", "", "단축어가 AI에게 전달되려면 허용이 한 번 필요해요."), btn("허용하기", "main", ask));
      parts.unshift(warn);
    }
    panel.replaceChildren(...parts);
    const list = panel.querySelector(".msc-list");
    if (list) list.scrollTop = scroll;
  }
  function openForm() { panel.querySelector("[data-first]")?.focus(); }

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
    const f = field();
    const caret = f && document.activeElement === f && f.value === st.text ? f.selectionStart : st.text.length;
    const next = findQuery(st.text, caret);
    if (!next) { token = null; dismissed = -1; if (view === "list" && !browse) close(); return; }
    if (next.start === dismissed) { token = next; return; }
    if (!token || token.q !== next.q) active = 0;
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
    if (view !== "list" || e.target !== field()) return;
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
  panel.addEventListener("click", () => { if (view === "form" || view === "bulk") { if (!panel.contains(document.activeElement)) openForm(); } });
  panel.addEventListener("keydown", (e) => { if (e.key !== "Escape") e.stopPropagation(); });
  slash.addEventListener("mousedown", (e) => e.preventDefault());
  slash.addEventListener("click", () => { if (view !== "closed") { dismissed = token ? token.start : -1; close(); return; } browse = true; active = 0; view = "list"; render(); });
  window.addEventListener("keydown", onKey, true);
  document.addEventListener("pointerdown", onOutside, true);

  const offs = [
    composer.onChange(sync),
    ctx.onBackendMessage((m) => {
      if (art.message(m) || group.message(m) || sms.message(m) || note.message(m)) return;
      if (m?.type === "list") { loaded = true; clearTimeout(askTimer); items = Array.isArray(m.items) ? m.items : []; if (view === "list") render(); }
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
    for (const h of menus) { try { h.destroy(); } catch { /* 이미 정리됨 */ } }
    sms.dispose(); group.dispose(); note.dispose(); panel.remove(); slash.remove();
  };
}

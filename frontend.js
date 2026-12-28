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
    if (!rows.length) list.append(el("div", "msc-empty", items.length ? "맞는 단축어가 없어요." : "아직 단축어가 없어요."));
    const foot = el("div", "msc-foot");
    foot.append(
      btn("여러 개 넣기 · 백업", "", () => { form = { text: "" }; view = "bulk"; error = ""; render(); }),
      el("span", "msc-sp"),
      btn("+ 단축어 추가", "main", () => { form = { name: browse || !token ? "" : token.q, desc: "", content: "" }; view = "form"; error = ""; render(); }),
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
      input("내용 (AI에게 시킬 말)", "content", { area: true, placeholder: "여기에 지시문을 붙여넣으세요. {user}와 {char}도 쓸 수 있어요.", focus: !!form.id }),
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
      if (m?.type === "list") { items = Array.isArray(m.items) ? m.items : []; if (view === "list") render(); }
      else if (m?.type === "done" && m.req === pending) { pending = null; if (view === "form" || view === "bulk") back(); }
      else if (m?.type === "error" && (m.req === pending || !m.req)) { pending = null; error = m.message || "저장하지 못했어요."; if (view !== "closed") render(); }
    }),
  ];
  ctx.sendToBackend({ type: "get" });
  checkPermission();

  return () => {
    window.removeEventListener("keydown", onKey, true);
    document.removeEventListener("pointerdown", onOutside, true);
    for (const off of offs) off();
    panel.remove(); slash.remove();
  };
}

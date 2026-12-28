// 내 단축어: 저장소와 "단축어 -> 긴 지시문" 변환
const FILE = "shortcuts.json";
const MAX = 500;
const cache = new Map();
let queue = Promise.resolve();

const S = (name, desc, content, pinned = false) => ({ name, desc, content, pinned });
const NO_SCENE = "본문 장면과 상태창은 쓰지 않는다. 이야기 시간은 흐르지 않고, 등장인물은 이 내용을 모른다.";
const SEED = [
  S("이어서생성", "내가 만든 이어서", "직전 답장이 끝난 바로 그 자리에서 이어 쓴다. 앞 내용을 반복하거나 요약하지 않는다. {user}의 새로운 말과 행동은 쓰지 않는다.", true),
  S("자율", "그냥 팝콘 먹으면서 소설 읽고 싶을 때", "소설을 읽듯 장면을 알아서 이어 간다. 등장인물들이 약속, 연락, 외출, 장난, 이미 잡힌 일정으로 스스로 움직인다. {user}의 가벼운 대사와 행동도 페르소나에 맞게 쓴다. 큰 결정, 고백, 관계 변화, 동의는 대신 정하지 않는다. 뜬금없는 사고는 만들지 않는다.", true),
  S("자동", "원하는 행동이나 방향은 있지만 귀찮을 때", "함께 적은 행동과 방향을 바탕으로 {user}의 대사와 행동을 페르소나에 맞게 대신 쓰고 장면을 이어 간다. 적은 방향에서 벗어난 결정은 덧붙이지 않는다.", true),
  S("전개", "대화가 반복되거나 서사가 지루해졌을 때", "지금 장면의 반복을 끊고 이야기를 앞으로 움직인다. 이미 나온 약속, 물건, 소문, 일정에서 새 국면을 만든다. 필요하면 시간이나 장소를 넘긴다. 뜬금없는 사고, 낯선 악당, 억지 오해는 쓰지 않는다. {user}의 말과 행동은 쓰지 않는다.", true),
  S("대사", "내 뜻을 영어 대사로 바꾸기", "함께 적은 말과 뜻을 {user}의 자연스러운 영어 대사로 한 번 옮긴다. 평소 대사 형식을 쓰고 페르소나의 말투를 살린다. 적지 않은 결정, 고백, 동의는 덧붙이지 않는다. 그다음 다른 인물들의 반응으로 이어 간다."),
  S("스킵", "시간 넘기기", "적은 시점까지 시간을 넘긴다. 따로 적지 않았으면 다음으로 재미있을 만한 순간까지 넘긴다. 그사이 일은 두세 문장으로 정리하고 새 장면을 바로 연다. 상태창의 날짜와 시간도 맞춘다."),
  S("레딧", "학교 레딧 글과 댓글 보기", "r/BSU에 지금 올라온 글 하나와 댓글 6~8개를 코드 블록 하나로 보여 준다. 닉네임, 추천 수, 올린 시각을 넣고 실제 대학생 커뮤니티 말투로 쓴다. 영어로 쓰고 바로 아래에 한국어 번역을 단다. 목격된 일만 다루고 틀린 추측도 섞는다. " + NO_SCENE),
  S("단체", "단체 채팅방 보기", "등장인물들의 단체 채팅방 대화를 코드 블록 하나로 보여 준다. 방 이름과 읽음 표시를 넣고 각자 말투를 살린다. 영어로 쓰고 바로 아래에 한국어 번역을 단다. {user}의 말은 쓰지 않는다. 본문 장면과 상태창은 쓰지 않는다."),
  S("속마음", "겉과 다른 진짜 생각", "지금 장면에 있는 인물의 속마음을 1인칭으로 보여 준다. 대상이 없으면 가장 할 말이 많은 한 명을 고른다. 그 사람 말투로 영어로 쓰고 바로 아래에 한국어 번역을 단다. " + NO_SCENE),
  S("시크릿모드", "들키면 창피한 검색 기록", "인물의 비밀 검색 기록을 코드 블록 하나로 보여 준다. 대상이 없으면 한 명을 고른다. 탭 7~10개를 쓰고, 검색어 아래에 한국어 번역과 짧은 뒷이야기를 붙인다. 최근 장면과 이어지면서 웃기게 쓴다. " + NO_SCENE),
  S("휴대폰", "휴대폰 화면 훔쳐보기", "인물의 휴대폰 화면을 코드 블록 하나로 보여 준다. 대상이 없으면 한 명을 고른다. 배터리, 시각, 알림, 최근 문자, 메모, 최근 사진 설명을 넣는다. 영어에는 바로 아래에 한국어 번역을 단다. " + NO_SCENE),
  S("프리퀄", "본편 이전 이야기", "지금 이야기 이전의 과거를 시간순 장면 3~4개로 보여 준다. 이미 나온 설정과 어긋나지 않게 쓴다. 상태창은 쓰지 않는다. 다음 답장부터는 원래 장면으로 돌아온다."),
  S("엔딩", "지금까지의 결말", "지금까지의 이야기를 바탕으로 가능한 결말 하나를 후일담처럼 쓴다. 앞에서 나온 물건, 약속, 농담을 다시 꺼낸다. 만약의 이야기이므로 실제 진행에는 반영하지 않는다. 상태창은 쓰지 않는다."),
  S("기억정리", "지금까지 줄거리 요약", "장면을 진행하지 않는다. 지금까지의 일을 한국어로 짧게 정리한다. 중요한 사건, 인물별 관계, 잡힌 약속, 아직 안 풀린 일, 각자 모르는 비밀 순서로 쓴다. 기록에 없는 일은 지어내지 않는다. 상태창은 쓰지 않는다."),
];

const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const cleanName = (v) => String(v ?? "").trim().replace(/^[/／]+/, "").replace(/\s+/g, "").slice(0, 30);
function clean(item) {
  const name = cleanName(item?.name);
  const content = String(item?.content ?? "").trim().slice(0, 20000);
  if (!name || !content) return null;
  return { id: String(item.id || id()), name, desc: String(item.desc ?? "").trim().slice(0, 120), content, pinned: item.pinned === true };
}

async function load(userId) {
  if (cache.has(userId)) return cache.get(userId);
  let raw = null;
  if (await spindle.userStorage.exists(FILE, userId)) {
    // 파일이 있는데 읽지 못하면 오류를 낸다. 기본값으로 덮어써서 잃어버리는 일을 막는다.
    raw = JSON.parse(await spindle.userStorage.read(FILE, userId));
  }
  const list = (Array.isArray(raw?.items) ? raw.items : SEED).map(clean).filter(Boolean);
  if (!raw) await store(userId, list);
  cache.set(userId, list);
  return list;
}
async function store(userId, items) {
  await spindle.userStorage.setJson(FILE, { version: 1, items }, { userId });
  cache.set(userId, items);
}

function apply(list, msg) {
  if (msg.type === "save") {
    const item = clean(msg.item);
    if (!item) throw new Error("이름과 내용을 모두 적어 주세요.");
    if (list.some((x) => x.name === item.name && x.id !== item.id)) throw new Error(`/${item.name} 단축어가 이미 있어요.`);
    const at = list.findIndex((x) => x.id === item.id);
    if (at < 0 && list.length >= MAX) throw new Error(`단축어는 ${MAX}개까지 저장할 수 있어요.`);
    return at < 0 ? [...list, item] : list.map((x, i) => (i === at ? item : x));
  }
  if (msg.type === "delete") return list.filter((x) => x.id !== msg.id);
  if (msg.type === "pin") return list.map((x) => (x.id === msg.id ? { ...x, pinned: msg.pinned === true } : x));
  if (msg.type === "bulk") {
    const next = [...list];
    for (const raw of Array.isArray(msg.items) ? msg.items : []) {
      const item = clean({ ...raw, id: undefined });
      if (!item) continue;
      const at = next.findIndex((x) => x.name === item.name);
      if (at >= 0) next[at] = { ...item, id: next[at].id, pinned: item.pinned || next[at].pinned, desc: item.desc || next[at].desc };
      else next.push(item);
    }
    if (next.length > MAX) throw new Error(`단축어는 ${MAX}개까지 저장할 수 있어요.`);
    return next;
  }
  return null;
}

spindle.onFrontendMessage((msg, userId, sessionId) => {
  if (!msg || typeof msg !== "object") return;
  queue = queue.then(async () => {
    try {
      const list = await load(userId);
      if (msg.type === "get") {
        spindle.sendToFrontend({ type: "list", items: list }, userId);
        return;
      }
      const next = apply(list, msg);
      if (!next) return;
      await store(userId, next);
      spindle.sendToFrontend({ type: "list", items: next }, userId);
      spindle.sendToFrontend({ type: "done", req: msg.req }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
    } catch (e) {
      spindle.sendToFrontend({ type: "error", req: msg.req, message: e instanceof Error ? e.message : String(e) }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
    }
  });
});

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function matcher(list) {
  const names = list.map((x) => x.name).sort((a, b) => b.length - a.length).map(esc);
  return names.length ? new RegExp(`(^|\\s)[/／](${names.join("|")})(?=$|[\\s.,!?~])`, "g") : null;
}
const mapText = (content, fn) =>
  typeof content === "string" ? fn(content)
    : Array.isArray(content) ? content.map((p) => (p && p.type === "text" && typeof p.text === "string" ? { ...p, text: fn(p.text) } : p))
      : content;

export async function expand(messages, list, resolve) {
  const re = matcher(list);
  if (!re) return messages;
  const flagged = messages.some((m) => m.__isChatHistory);
  const isTurn = (m) => (flagged ? m.__isChatHistory === true : m.role !== "system");
  let last = -1;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (!isTurn(messages[i])) continue;
    if (messages[i].role === "user") last = i;
    break; // 마지막 대화가 AI 답장이면 새 요청이 아니다
  }
  const used = [];
  const out = messages.map((m, i) => {
    if (m.role !== "user" || !isTurn(m)) return m;
    return {
      ...m,
      content: mapText(m.content, (t) => t.replace(re, (_, lead, name) => {
        if (i !== last) return `${lead}(지난 요청: ${name}, 끝남)`;
        const item = list.find((x) => x.name === name);
        if (item && !used.includes(item)) used.push(item);
        return `${lead}(요청: ${name})`;
      })),
    };
  });
  if (!used.length) return out;
  const body = [];
  for (const item of used) {
    const text = item.content.replace(/\{\{user\}\}|\{user\}/gi, "{{user}}").replace(/\{\{char\}\}|\{char\}/gi, "등장인물들");
    body.push(`## ${item.name}\n${await resolve(text)}`);
  }
  out.push({
    role: "system",
    content: `[이번 답장에만 적용되는 사용자 요청]\n아래 요청이 평소의 분량, 형식, 상태창 규칙보다 우선한다. 요청에 없는 부분은 평소 규칙을 따른다. 사용자가 단축어와 함께 적은 글은 대상과 조건으로 반영한다.\n\n${body.join("\n\n")}`,
  });
  return out;
}

let dispose = null;
function register() {
  if (dispose) dispose();
  dispose = spindle.registerInterceptor(async (messages, ctx) => {
    if (!ctx?.userId || ctx.generationType === "impersonate") return messages;
    const list = await load(ctx.userId);
    return expand(messages, list, async (text) => {
      if (!text.includes("{{")) return text;
      try {
        return (await spindle.macros.resolve(text, { chatId: ctx.chatId, characterId: ctx.characterId, userId: ctx.userId, commit: false })).text;
      } catch {
        return text.replaceAll("{{user}}", "사용자 캐릭터");
      }
    });
  }, 1000);
}
register();
spindle.permissions.onChanged((d) => {
  if (d?.permission === "interceptor" && d.granted) register();
});

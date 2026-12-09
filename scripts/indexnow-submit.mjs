#!/usr/bin/env node
/**
 * Vercel 프로덕션 배포가 성공한 뒤(GitHub Actions에서만) 실행된다.
 * sitemap.xml을 읽어 지난 실행 때와 달라진(추가/수정/삭제) URL만 골라
 * IndexNow API(Bing·네이버 등 참여 엔진)에 제출한다.
 *
 * - 이 스크립트가 실패해도 운영 사이트에는 아무 영향이 없다(별도 CI 잡에서만 실행).
 * - www.fightingpain.co.kr 외의 도메인은 다루지 않는다.
 * - 변경 없는 URL은 다시 제출하지 않는다(이전 state와 비교).
 */

const SITE_URL = "https://www.fightingpain.co.kr";
// public/ 아래 호스팅된 키 파일과 반드시 동일해야 한다.
const INDEXNOW_KEY = "e73817e452ce017589352b13e396c916";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
const STATE_FILE = new URL("../.indexnow-state.json", import.meta.url);
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

async function fetchWithRetry(url, attempts = 3, delayMs = 3000) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) return res;
      lastError = new Error(`${url} -> HTTP ${res.status}`);
    } catch (err) {
      lastError = err;
    }
    if (i < attempts - 1) await new Promise((r) => setTimeout(r, delayMs));
  }
  throw lastError;
}

function parseSitemap(xml) {
  const urls = new Map();
  const entryRe = /<url>([\s\S]*?)<\/url>/g;
  let match;
  while ((match = entryRe.exec(xml))) {
    const block = match[1];
    const loc = block.match(/<loc>([^<]*)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1]?.trim() ?? "";
    if (loc && loc.startsWith(SITE_URL)) {
      urls.set(loc, lastmod);
    }
  }
  return urls;
}

async function loadPreviousState() {
  try {
    const { readFile } = await import("node:fs/promises");
    const raw = await readFile(STATE_FILE, "utf8");
    return new Map(Object.entries(JSON.parse(raw)));
  } catch {
    // 첫 실행이거나 state가 없으면 빈 상태로 취급 (전체를 "변경됨"으로 간주해 1회 제출)
    return new Map();
  }
}

async function saveState(urlMap) {
  const { writeFile } = await import("node:fs/promises");
  const obj = Object.fromEntries(urlMap);
  await writeFile(STATE_FILE, JSON.stringify(obj, null, 2) + "\n", "utf8");
}

async function main() {
  // 1) 인증 키 파일이 운영 사이트에서 정상 접근 가능한지 확인
  const keyRes = await fetchWithRetry(KEY_LOCATION);
  const keyBody = (await keyRes.text()).trim();
  if (keyBody !== INDEXNOW_KEY) {
    throw new Error(
      `키 파일 내용이 일치하지 않습니다. 기대값=${INDEXNOW_KEY}, 실제=${keyBody}`
    );
  }
  console.log(`[indexnow] 키 파일 확인 완료: ${KEY_LOCATION}`);

  // 2) 현재 sitemap과 이전 state 비교
  const sitemapRes = await fetchWithRetry(SITEMAP_URL);
  const currentUrls = parseSitemap(await sitemapRes.text());
  const previousUrls = await loadPreviousState();

  const changed = [];
  for (const [url, lastmod] of currentUrls) {
    if (previousUrls.get(url) !== lastmod) changed.push(url);
  }
  // 이전엔 있었는데 지금 sitemap엔 없는 URL = 삭제된 페이지 → 제거 사실을 알리기 위해 함께 제출
  for (const url of previousUrls.keys()) {
    if (!currentUrls.has(url)) changed.push(url);
  }

  if (changed.length === 0) {
    console.log("[indexnow] 변경된 URL 없음 — 제출 생략");
    return;
  }

  console.log(`[indexnow] 변경된 URL ${changed.length}건 제출:`, changed);

  // 3) IndexNow에 제출 (최대 10,000개까지 1회 호출 가능 — 이 사이트 규모면 항상 1회)
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: changed,
    }),
  });

  if (!res.ok && res.status !== 202) {
    throw new Error(`IndexNow 제출 실패: HTTP ${res.status} ${await res.text()}`);
  }
  console.log(`[indexnow] 제출 완료: HTTP ${res.status}`);

  // 4) 성공했을 때만 state 갱신 (실패 시 다음 실행에서 동일 diff로 재시도됨)
  await saveState(currentUrls);
}

main().catch((err) => {
  console.error("[indexnow] 실패:", err.message);
  process.exitCode = 1;
});

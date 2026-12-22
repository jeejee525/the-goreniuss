// 플레이 기록을 계산하고 정리하는 함수들

// 오늘 날짜를 "2026-12-20" 모양으로. 한국 아침에 어제 날짜가 나오지 않게 이 기기의 시간을 쓴다.
export function today() {
  const d = new Date();
  const two = (v) => String(v).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

// "민지, 현우" → ['민지', '현우']. 빈칸과 같은 이름은 뺀다.
export function splitNames(text) {
  const names = text.split(',').map((x) => x.trim()).filter(Boolean);
  return [...new Set(names)];
}

// 지금까지 같이 한 사람을, 자주 같이 한 순서로
export function frequentPeople(plays) {
  const count = new Map();
  for (const p of plays) for (const name of p.people) count.set(name, (count.get(name) || 0) + 1);
  return [...count.keys()].sort((a, b) => count.get(b) - count.get(a));
}

// 인원별 판 수와 평균 재미 점수. 인원이 적은 순.
export function statsByPlayers(plays) {
  const groups = new Map();
  for (const p of plays) groups.set(p.n, [...(groups.get(p.n) || []), p.score]);
  return [...groups]
    .map(([n, scores]) => ({ n, count: scores.length, avg: scores.reduce((a, b) => a + b, 0) / scores.length }))
    .sort((a, b) => a.n - b.n);
}

// 최근 날짜가 위로. 같은 날이면 나중에 남긴 기록이 위로.
export function sortRecent(plays) {
  return [...plays].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

// 데이터 저장소.
// 2주차에는 브라우저 안(localStorage)에 저장한다. 이 컴퓨터, 이 브라우저에서만 보인다.
// 3주차에 클라우드 DB(Supabase)로 바꿀 때는 이 파일만 고치면 되도록 여기에 모아둔다.

const KEY = 'goreniuss-data-v1';

const EMPTY = { games: [], plays: [] };

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const data = JSON.parse(raw);
    return { games: data.games || [], plays: data.plays || [] };
  } catch {
    return EMPTY;
  }
}

export function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// 이름 중복 검사: 앞뒤 공백을 빼고, 대소문자를 구분하지 않는다.
export function normalizeName(name) {
  return name.trim().toLowerCase();
}

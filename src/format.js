// "2~4명 · 30분 · 가벼움" 같은 한 줄 요약
export function infoLine(game) {
  const parts = [];
  if (game.min && game.max) parts.push(game.min === game.max ? `${game.min}명` : `${game.min}~${game.max}명`);
  if (game.time) parts.push(`${game.time}분`);
  if (game.diff) parts.push(game.diff);
  return parts.join(' · ') || '정보 없음';
}

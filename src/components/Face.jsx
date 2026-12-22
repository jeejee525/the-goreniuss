// 재미 점수(1~5)를 보여주는 표정. 평균처럼 소수점이 있으면 반올림한 표정을 쓴다.
const MOUTHS = {
  1: 'M13 29 Q20 22 27 29',
  2: 'M14 28 Q20 25.5 26 28',
  3: 'M14 26.5 L26 26.5',
  4: 'M13 24 Q20 30.5 27 24',
  5: 'M12 23 Q20 34 28 23 Z',
};

export default function Face({ score, size = 30 }) {
  const n = Math.min(5, Math.max(1, Math.round(score)));
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="20" cy="20" r="18" fill={`var(--f${n})`} />
      <circle cx="14" cy="17" r="2" fill="var(--ink)" />
      <circle cx="26" cy="17" r="2" fill="var(--ink)" />
      <path d={MOUTHS[n]} fill={n === 5 ? 'var(--ink)' : 'none'} stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

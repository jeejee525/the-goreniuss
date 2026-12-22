// 플레이 기록 남기기·수정 (PRD 3-5)
import { useState } from 'react';
import { SCORE_WORDS } from '../constants.js';
import { MultiChipGroup } from '../components/Bits.jsx';
import Face from '../components/Face.jsx';
import { frequentPeople, splitNames, today } from '../plays.js';

export default function PlayForm({ initial, gameId, games, plays, onSave }) {
  const [p, setP] = useState(() => {
    const base = { gameId: gameId || '', date: today(), n: 4, score: null, memo: '', ...initial };
    // 이름은 입력 중에 "민지, 현우" 글자로 다루고, 저장할 때 목록으로 바꾼다
    return { ...base, people: (base.people || []).join(', ') };
  });
  const [errors, setErrors] = useState({});
  const set = (patch) => {
    setP({ ...p, ...patch });
    setErrors({});
  };

  const friends = frequentPeople(plays);
  const names = splitNames(p.people);
  // 칩을 누르면 직접 입력한 새 이름은 그대로 두고, 누른 이름만 넣거나 뺀다
  const pickFriends = (picked) => set({ people: picked.join(', ') });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!p.gameId) next.game = '게임을 골라주세요.';
    if (!p.date) next.date = '날짜를 골라주세요.';
    if (!p.score) next.score = '재미 점수를 골라주세요.';
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    onSave({ ...p, people: names, memo: p.memo.trim() });
  };

  const sortedGames = [...games].sort((a, b) => a.name.localeCompare(b.name, 'ko'));

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <label className="field">
        <span className="lbl">게임</span>
        <select value={p.gameId} onChange={(e) => set({ gameId: e.target.value })}>
          <option value="">게임을 골라주세요</option>
          {sortedGames.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
        {errors.game && <span className="error">{errors.game}</span>}
      </label>

      <label className="field">
        <span className="lbl">날짜</span>
        <input type="date" value={p.date} onChange={(e) => set({ date: e.target.value })} />
        {errors.date && <span className="error">{errors.date}</span>}
      </label>

      <div className="field">
        <span className="lbl">플레이 인원 (나 포함)</span>
        <div className="stepper">
          <button type="button" aria-label="인원 줄이기" disabled={p.n <= 1} onClick={() => set({ n: p.n - 1 })}>−</button>
          <span className="jua" aria-live="polite">{p.n}명</span>
          <button type="button" aria-label="인원 늘리기" onClick={() => set({ n: p.n + 1 })}>+</button>
        </div>
      </div>

      <div className="field">
        <span className="lbl">얼마나 재밌었어요?</span>
        <div className="card faces">
          {[1, 2, 3, 4, 5].map((score) => (
            <button
              key={score}
              type="button"
              className={'facebtn' + (p.score === score ? ' on' : '')}
              aria-pressed={p.score === score}
              onClick={() => set({ score })}
            >
              <Face score={score} size={44} />
              {SCORE_WORDS[score]}
            </button>
          ))}
        </div>
        {errors.score && <span className="error">{errors.score}</span>}
      </div>

      <div className="field">
        <label className="field">
          <span className="lbl">같이 한 사람 (선택)</span>
          <input value={p.people} onChange={(e) => set({ people: e.target.value })} placeholder="새 이름은 쉼표로 구분해 입력" />
        </label>
        {friends.length > 0 && (
          <>
            <span className="hint">자주 같이 한 사람</span>
            <MultiChipGroup options={friends} values={names} onChange={pickFriends} />
          </>
        )}
      </div>

      <label className="field">
        <span className="lbl">한 줄 메모 (선택)</span>
        <input value={p.memo} onChange={(e) => set({ memo: e.target.value })} placeholder="4명이면 대기 시간이 길다" />
      </label>

      <button type="submit" className="btn jua">{p.id ? '수정 저장' : '기록 저장'}</button>
    </form>
  );
}

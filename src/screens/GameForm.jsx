// 게임 등록·수정 (PRD 3-4). BGG에서 사진 불러오기는 3주차에 붙인다.
import { useState } from 'react';
import { TYPES, DIFFS, DIFF_HELP, RULE_TIMES } from '../constants.js';
import { ChipGroup, MultiChipGroup } from '../components/Bits.jsx';
import { normalizeName } from '../storage.js';

const toNum = (v) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : null;
};

export default function GameForm({ initial, games, onSave }) {
  // 숫자 칸은 입력 중에 글자로 다루고, 저장할 때 숫자로 바꾼다
  const [g, setG] = useState(() => {
    const base = { status: 'played', name: '', types: [], diff: null, rule: null, memo: '', ...initial };
    return { ...base, min: base.min ?? '', max: base.max ?? '', time: base.time ?? '' };
  });
  const [errors, setErrors] = useState({});
  const set = (patch) => {
    setG({ ...g, ...patch });
    setErrors({});
  };

  const submit = (e) => {
    e.preventDefault();
    const name = g.name.trim();
    const min = toNum(g.min);
    const max = toNum(g.max);
    const next = {};
    if (!name) next.name = '게임 이름을 입력해주세요.';
    else if (games.some((x) => x.id !== g.id && normalizeName(x.name) === normalizeName(name)))
      next.name = '이미 등록된 이름이에요. 목록에서 찾아보세요.';
    if ((g.min !== '' && !min) || (g.max !== '' && !max)) next.players = '인원은 1 이상의 숫자로 적어주세요.';
    else if (min && max && min > max) next.players = '최소 인원이 최대 인원보다 많아요.';
    if (g.time !== '' && !toNum(g.time)) next.time = '플레이 시간은 분 단위 숫자로 적어주세요.';
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    onSave({
      ...g,
      name,
      // 최소나 최대 중 하나만 적으면 같은 값으로 채운다 (예: 4명 전용 게임)
      min: min ?? max ?? null,
      max: max ?? min ?? null,
      time: toNum(g.time),
      memo: g.memo.trim(),
    });
  };

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="seg-wrap">
        <button type="button" className={'seg' + (g.status === 'played' ? ' on' : '')} onClick={() => set({ status: 'played' })}>해본 게임</button>
        <button type="button" className={'seg' + (g.status === 'wish' ? ' on' : '')} onClick={() => set({ status: 'wish' })}>하고 싶은 게임</button>
      </div>
      {g.status === 'wish' && <span className="hint">하고 싶은 게임은 이름만 적어도 저장돼요.</span>}

      <label className="field">
        <span className="lbl">게임 이름</span>
        <input value={g.name} onChange={(e) => set({ name: e.target.value })} placeholder="스플렌더" autoFocus={!g.id} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>

      <div className="field">
        <span className="lbl">유형 (여러 개 고를 수 있어요)</span>
        <MultiChipGroup options={TYPES} values={g.types} onChange={(types) => set({ types })} />
      </div>

      <div className="field">
        <span className="lbl">인원</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input inputMode="numeric" value={g.min} onChange={(e) => set({ min: e.target.value })} placeholder="최소" />
          <span style={{ color: 'var(--sub)' }}>~</span>
          <input inputMode="numeric" value={g.max} onChange={(e) => set({ max: e.target.value })} placeholder="최대" />
          <span style={{ color: 'var(--sub)', flexShrink: 0 }}>명</span>
        </div>
        {errors.players && <span className="error">{errors.players}</span>}
      </div>

      <div className="field">
        <span className="lbl">난이도</span>
        <ChipGroup options={DIFFS} value={g.diff} onChange={(diff) => set({ diff })} />
        {g.diff && <span className="hint">{DIFF_HELP[g.diff]}</span>}
      </div>

      <label className="field">
        <span className="lbl">플레이 시간</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input inputMode="numeric" value={g.time} onChange={(e) => set({ time: e.target.value })} placeholder="30" />
          <span style={{ color: 'var(--sub)', flexShrink: 0 }}>분</span>
        </div>
        {errors.time && <span className="error">{errors.time}</span>}
      </label>

      <div className="field">
        <span className="lbl">룰 설명 시간</span>
        <ChipGroup options={RULE_TIMES} value={g.rule} onChange={(rule) => set({ rule })} />
      </div>

      <label className="field">
        <span className="lbl">메모</span>
        <textarea value={g.memo} onChange={(e) => set({ memo: e.target.value })} placeholder="4명이면 대기 시간이 길다" />
      </label>

      <button type="submit" className="btn jua">{g.id ? '수정 저장' : '게임 저장'}</button>
    </form>
  );
}

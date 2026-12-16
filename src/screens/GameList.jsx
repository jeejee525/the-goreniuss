// 게임 목록 (PRD 3-2)
import { useState } from 'react';
import { TYPES, DIFFS, PLAYER_FILTERS, TIME_FILTERS, RULE_FILTERS } from '../constants.js';
import { ChipGroup, GameTile } from '../components/Bits.jsx';
import { infoLine } from '../format.js';

export default function GameList({ games, filters, setFilters, onOpen, onNew }) {
  const [q, setQ] = useState('');
  const f = filters;
  const set = (patch) => setFilters({ ...f, ...patch });

  const count = (status) => games.filter((g) => g.status === status).length;
  const query = q.trim().toLowerCase();

  const shown = games
    .filter((g) => g.status === f.tab)
    .filter((g) => !query || g.name.toLowerCase().includes(query))
    .filter((g) => !f.players || (g.min && g.max && f.players >= g.min && f.players <= g.max))
    .filter((g) => !f.type || (g.types || []).includes(f.type))
    .filter((g) => !f.diff || g.diff === f.diff)
    .filter((g) => !f.time || (g.time && TIME_FILTERS[f.time](g.time)))
    .filter((g) => !f.rule || (g.rule && RULE_FILTERS[f.rule](g.rule)))
    .sort((a, b) => a.name.localeCompare(b.name, 'ko'));

  const anyFilter = query || f.players || f.type || f.diff || f.time || f.rule;

  return (
    <div className="stack">
      <div className="seg-wrap">
        <button type="button" className={'seg' + (f.tab === 'played' ? ' on' : '')} onClick={() => set({ tab: 'played' })}>
          해본 게임 {count('played')}
        </button>
        <button type="button" className={'seg' + (f.tab === 'wish' ? ' on' : '')} onClick={() => set({ tab: 'wish' })}>
          하고 싶은 게임 {count('wish')}
        </button>
      </div>

      <label className="field">
        <span className="lbl">이름 검색</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="게임 이름" />
      </label>

      <div className="field">
        <span className="lbl">인원</span>
        <ChipGroup options={PLAYER_FILTERS} value={f.players} onChange={(v) => set({ players: v })} label={(v) => `${v}명`} />
      </div>
      <div className="field">
        <span className="lbl">유형</span>
        <ChipGroup options={TYPES} value={f.type} onChange={(v) => set({ type: v })} />
      </div>
      <div className="field">
        <span className="lbl">난이도</span>
        <ChipGroup options={DIFFS} value={f.diff} onChange={(v) => set({ diff: v })} />
      </div>
      <div className="field">
        <span className="lbl">플레이 시간</span>
        <ChipGroup options={Object.keys(TIME_FILTERS)} value={f.time} onChange={(v) => set({ time: v })} />
      </div>
      <div className="field">
        <span className="lbl">룰 설명 시간</span>
        <ChipGroup options={Object.keys(RULE_FILTERS)} value={f.rule} onChange={(v) => set({ rule: v })} />
      </div>

      <button type="button" className="btn soft jua" onClick={onNew}>+ 게임 등록</button>

      <div className="stack" style={{ gap: 10 }}>
        {shown.map((g) => (
          <button type="button" key={g.id} className="card row" onClick={() => onOpen(g.id)} style={{ border: 0 }}>
            <GameTile game={g} />
            <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span className="jua" style={{ fontSize: 17 }}>{g.name}</span>
              <span style={{ fontSize: 13, color: 'var(--sub)' }}>{infoLine(g)}</span>
            </span>
          </button>
        ))}
        {shown.length === 0 && (
          <div className="empty">
            {count(f.tab) === 0 ? (
              <>
                <span className="jua" style={{ fontSize: 18, color: 'var(--ink)' }}>
                  {f.tab === 'played' ? '첫 게임을 등록해보세요' : '하고 싶은 게임을 모아보세요'}
                </span>
                <span style={{ fontSize: 14 }}>
                  {f.tab === 'played' ? '해본 게임을 등록하면 여기에 쌓여요.' : '이름만 적어둬도 돼요.'}
                </span>
              </>
            ) : (
              <span style={{ fontSize: 14 }}>
                {anyFilter ? '조건에 맞는 게임이 없어요. 조건을 풀어보세요.' : '게임이 없어요.'}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

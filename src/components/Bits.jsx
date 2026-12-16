// 여러 화면에서 같이 쓰는 작은 조각들
import { TILE_COLORS } from '../constants.js';

// 한 개만 고르는 칩 묶음. 고른 칩을 다시 누르면 선택이 풀린다.
export function ChipGroup({ options, value, onChange, label = (v) => v, wrap = false }) {
  return (
    <div className={'chips' + (wrap ? ' wrap' : '')}>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={'chip' + (opt === value ? ' on' : '')}
          onClick={() => onChange(opt === value ? null : opt)}
        >
          {label(opt)}
        </button>
      ))}
    </div>
  );
}

// 여러 개를 고르는 칩 묶음
export function MultiChipGroup({ options, values, onChange }) {
  const toggle = (opt) =>
    onChange(values.includes(opt) ? values.filter((v) => v !== opt) : [...values, opt]);
  return (
    <div className="chips wrap">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={'chip' + (values.includes(opt) ? ' on' : '')}
          onClick={() => toggle(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

// 게임 타일: 사진이 있으면 사진, 없으면 첫 글자와 색
export function GameTile({ game, size = 48 }) {
  const style = { width: size, height: size, fontSize: Math.round(size * 0.42) };
  if (game.photo) {
    return (
      <span className="tile" style={style}>
        <img src={game.photo} alt="" />
      </span>
    );
  }
  let sum = 0;
  for (const ch of game.name) sum += ch.charCodeAt(0);
  return (
    <span className="tile" style={{ ...style, background: TILE_COLORS[sum % TILE_COLORS.length] }}>
      {game.name.trim().charAt(0) || '?'}
    </span>
  );
}

export function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

// 삭제처럼 되돌릴 수 없는 일 앞에서 한 번 더 묻는 창
export function ConfirmSheet({ title, message, confirmLabel, onConfirm, onCancel }) {
  return (
    <div className="dim" onClick={onCancel}>
      <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h2 className="jua">{title}</h2>
        <p>{message}</p>
        <div className="sheet-actions">
          <button type="button" onClick={onCancel} style={{ background: 'var(--soft)', color: 'var(--ink)' }}>취소</button>
          <button type="button" onClick={onConfirm} style={{ background: 'var(--danger)', color: '#fff' }}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

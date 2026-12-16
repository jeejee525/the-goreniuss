// 게임 상세 (PRD 3-3). 플레이 기록 부분은 3주차에 붙인다.
import { useState } from 'react';
import { STATUS } from '../constants.js';
import { GameTile, ConfirmSheet } from '../components/Bits.jsx';

function Info({ label, value }) {
  return (
    <div className="card" style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span style={{ fontSize: 12, color: 'var(--sub)' }}>{label}</span>
      <span className="jua" style={{ fontSize: 17 }}>{value || '-'}</span>
    </div>
  );
}

export default function GameDetail({ game, playCount, onEdit, onDelete }) {
  const [asking, setAsking] = useState(false);
  const players = game.min && game.max ? (game.min === game.max ? `${game.min}명` : `${game.min}~${game.max}명`) : '';

  return (
    <div className="stack">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <GameTile game={game} size={72} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
          <span className="jua" style={{ fontSize: 24 }}>{game.name}</span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {game.status === 'wish' && <span className="pill">{STATUS.wish}</span>}
            {(game.types || []).map((t) => (
              <span key={t} className="pill" style={{ background: 'var(--soft)', color: 'var(--accent)' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <Info label="인원" value={players} />
        <Info label="난이도" value={game.diff} />
        <Info label="플레이 시간" value={game.time ? `${game.time}분` : ''} />
        <Info label="룰 설명 시간" value={game.rule} />
      </div>

      {game.memo && (
        <div className="card" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: 12, color: 'var(--sub)' }}>메모</span>
          <span style={{ fontSize: 15, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{game.memo}</span>
        </div>
      )}

      <div className="card" style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span className="jua" style={{ fontSize: 17 }}>플레이 기록</span>
        <span style={{ fontSize: 14, color: 'var(--sub)' }}>플레이 기록과 인원별 재미 점수는 곧 여기에 보여요.</span>
      </div>

      <button type="button" className="btn soft jua" onClick={onEdit}>정보 수정</button>
      <button type="button" className="btn danger" onClick={() => setAsking(true)}>게임 삭제</button>

      {asking && (
        <ConfirmSheet
          title={`${game.name}을(를) 삭제할까요?`}
          message={
            playCount > 0
              ? `이 게임의 플레이 기록 ${playCount}개도 같이 삭제돼요. 되돌릴 수 없어요.`
              : '삭제하면 되돌릴 수 없어요.'
          }
          confirmLabel="삭제"
          onCancel={() => setAsking(false)}
          onConfirm={onDelete}
        />
      )}
    </div>
  );
}

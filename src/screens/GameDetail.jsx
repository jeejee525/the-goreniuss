// 게임 상세 (PRD 3-3)
import { useState } from 'react';
import { SCORE_WORDS, STATUS } from '../constants.js';
import { GameTile, ConfirmSheet } from '../components/Bits.jsx';
import Face from '../components/Face.jsx';
import { sortRecent, statsByPlayers } from '../plays.js';

function Info({ label, value }) {
  return (
    <div className="card" style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span style={{ fontSize: 12, color: 'var(--sub)' }}>{label}</span>
      <span className="jua" style={{ fontSize: 17 }}>{value || '-'}</span>
    </div>
  );
}

// 플레이 기록 한 개
function PlayCard({ play, onEdit, onDelete }) {
  return (
    <div className="card" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Face score={play.score} />
        <span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <span className="jua" style={{ fontSize: 15 }}>{play.date.replaceAll('-', '.')}</span>
          <span style={{ fontSize: 13, color: 'var(--sub)' }}>{play.n}명 · {SCORE_WORDS[play.score]}</span>
        </span>
        <button type="button" className="text-btn" onClick={onEdit}>수정</button>
        <button type="button" className="text-btn danger" onClick={onDelete}>삭제</button>
      </div>
      {play.people.length > 0 && <span style={{ fontSize: 13, color: 'var(--sub)' }}>{play.people.join(', ')}</span>}
      {play.memo && <span style={{ fontSize: 14 }}>{play.memo}</span>}
    </div>
  );
}

export default function GameDetail({ game, plays, onEdit, onDelete, onAddPlay, onEditPlay, onDeletePlay }) {
  const [asking, setAsking] = useState(false);
  const [playToDelete, setPlayToDelete] = useState(null);
  const playCount = plays.length;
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

      <button type="button" className="btn jua" onClick={onAddPlay}>플레이 기록 추가</button>

      {playCount > 0 && (
        <section className="section">
          <h2 className="jua">인원별 재미 점수</h2>
          <div className="card" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {statsByPlayers(plays).map((s) => (
              <div key={s.n} className="score-row">
                <span className="jua" style={{ minWidth: 34, fontSize: 16 }}>{s.n}명</span>
                <Face score={s.avg} size={26} />
                <span className="score-bar"><span style={{ width: `${(s.avg / 5) * 100}%` }} /></span>
                <span style={{ minWidth: 70, textAlign: 'right', color: 'var(--sub)' }}>{s.avg.toFixed(1)} · {s.count}판</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <h2 className="jua">플레이 기록</h2>
        {sortRecent(plays).map((p) => (
          <PlayCard key={p.id} play={p} onEdit={() => onEditPlay(p.id)} onDelete={() => setPlayToDelete(p)} />
        ))}
        {playCount === 0 && (
          <div className="card" style={{ padding: 14, fontSize: 14, color: 'var(--sub)' }}>아직 플레이 기록이 없어요.</div>
        )}
      </section>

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

      {playToDelete && (
        <ConfirmSheet
          title="이 기록을 삭제할까요?"
          message={`${playToDelete.date.replaceAll('-', '.')} ${playToDelete.n}명 기록이에요. 삭제하면 되돌릴 수 없어요.`}
          confirmLabel="삭제"
          onCancel={() => setPlayToDelete(null)}
          onConfirm={() => {
            onDeletePlay(playToDelete.id);
            setPlayToDelete(null);
          }}
        />
      )}
    </div>
  );
}

// 앱 전체 흐름: 인트로 → 하단 탭(추천 / 게임 목록 / 기록하기) → 게임 상세, 게임 등록·수정
import { useEffect, useState } from 'react';
import { load, save, newId } from './storage.js';
import { BackIcon } from './components/Bits.jsx';
import GameList from './screens/GameList.jsx';
import GameDetail from './screens/GameDetail.jsx';
import GameForm from './screens/GameForm.jsx';
import PlayForm from './screens/PlayForm.jsx';

// 사이트가 /the-goreniuss/ 폴더 아래에 있어서, 파일 경로 앞에 그 폴더를 붙인다
const ICON = import.meta.env.BASE_URL + 'icon.svg';

const EMPTY_FILTERS = { tab: 'played', players: null, type: null, diff: null, time: null, rule: null };

export default function App() {
  const [data, setData] = useState(load);
  // 화면 이동 기록. 맨 끝이 지금 화면이고, 뒤로 가기는 하나를 뺀다.
  const [stack, setStack] = useState([{ name: 'intro' }]);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  // 데이터가 바뀔 때마다 브라우저에 저장
  useEffect(() => save(data), [data]);

  const screen = stack[stack.length - 1];
  const go = (next) => setStack([...stack, next]);
  const back = () => setStack(stack.slice(0, -1));
  const switchTab = (name) => setStack([{ name }]);

  const findGame = (id) => data.games.find((g) => g.id === id);

  const saveGame = (game) => {
    if (game.id) {
      setData({ ...data, games: data.games.map((g) => (g.id === game.id ? game : g)) });
      back();
    } else {
      const created = { ...game, id: newId(), createdAt: new Date().toISOString() };
      setData({ ...data, games: [...data.games, created] });
      // 등록 화면을 상세 화면으로 바꿔서, 뒤로 가면 목록으로 간다
      setStack([...stack.slice(0, -1), { name: 'detail', id: created.id }]);
      setFilters({ ...filters, tab: created.status });
    }
  };

  const deleteGame = (id) => {
    setData({ games: data.games.filter((g) => g.id !== id), plays: data.plays.filter((p) => p.gameId !== id) });
    switchTab('list');
  };

  const savePlay = (play) => {
    const plays = play.id
      ? data.plays.map((p) => (p.id === play.id ? play : p))
      : [...data.plays, { ...play, id: newId(), createdAt: new Date().toISOString() }];
    // 하고 싶은 게임에 기록이 생기면 해본 게임으로 바뀐다 (PRD 3-4)
    const wasWish = findGame(play.gameId).status === 'wish';
    const games = data.games.map((g) => (g.id === play.gameId ? { ...g, status: 'played' } : g));
    setData({ games, plays });
    if (wasWish) setFilters({ ...filters, tab: 'played' });
    // 저장하면 그 게임 상세로 가고, 뒤로 가면 목록이 나온다
    setStack([{ name: 'list' }, { name: 'detail', id: play.gameId }]);
  };

  const deletePlay = (id) => setData({ ...data, plays: data.plays.filter((p) => p.id !== id) });

  if (screen.name === 'intro') {
    return (
      <div className="app">
        {/* 개발 중에는 누르면 넘어간다. 실제 앱에서는 1~2초 뒤 자동으로 넘어가게 바꿀 예정 (PRD 5. 화면 흐름) */}
        <div className="intro" onClick={() => switchTab('home')}>
          <img src={ICON} alt="" />
          <h1 className="jua">더 고르니어스</h1>
          <p>곧 메인 매치가 공개됩니다</p>
        </div>
      </div>
    );
  }

  let title = '';
  let body = null;
  const game = screen.id ? findGame(screen.id) : null;

  if (screen.name === 'home') {
    title = '더 고르니어스';
    body = (
      <div className="stack">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 8 }}>
          <span className="jua" style={{ fontSize: 26 }}>오늘의 플레이어</span>
          <span style={{ fontSize: 14, color: 'var(--sub)' }}>인원을 고르면 메인 매치가 공개됩니다</span>
        </div>
        <div className="empty card">
          <span style={{ fontSize: 14 }}>인원별 추천은 곧 열려요. 그 전에 플레이 기록을 쌓아두세요.</span>
          <button type="button" className="btn soft jua" style={{ marginTop: 8 }} onClick={() => switchTab('list')}>
            게임 목록 보기
          </button>
        </div>
      </div>
    );
  } else if (screen.name === 'list') {
    title = '게임 목록';
    body = (
      <GameList
        games={data.games}
        filters={filters}
        setFilters={setFilters}
        onOpen={(id) => go({ name: 'detail', id })}
        onNew={() => go({ name: 'form' })}
      />
    );
  } else if (screen.name === 'record') {
    title = '기록하기';
    body = data.games.length ? (
      <PlayForm key="new" games={data.games} plays={data.plays} onSave={savePlay} />
    ) : (
      <div className="empty card">
        <span className="jua" style={{ fontSize: 18, color: 'var(--ink)' }}>등록된 게임이 없어요</span>
        <span style={{ fontSize: 14 }}>게임을 먼저 등록하면 플레이 기록을 남길 수 있어요.</span>
        <button type="button" className="btn soft jua" style={{ marginTop: 8 }} onClick={() => go({ name: 'form' })}>
          게임 등록
        </button>
      </div>
    );
  } else if (screen.name === 'play') {
    const play = data.plays.find((p) => p.id === screen.playId);
    title = play ? '플레이 기록 수정' : '플레이 기록';
    body = (
      <PlayForm
        key={screen.playId || 'add'}
        initial={play}
        gameId={screen.gameId}
        games={data.games}
        plays={data.plays}
        onSave={savePlay}
      />
    );
  } else if (screen.name === 'detail' && game) {
    title = '게임 상세';
    body = (
      <GameDetail
        game={game}
        plays={data.plays.filter((p) => p.gameId === game.id)}
        onEdit={() => go({ name: 'form', id: game.id })}
        onDelete={() => deleteGame(game.id)}
        onAddPlay={() => go({ name: 'play', gameId: game.id })}
        onEditPlay={(playId) => go({ name: 'play', playId })}
        onDeletePlay={deletePlay}
      />
    );
  } else if (screen.name === 'form') {
    title = game ? '게임 수정' : '게임 등록';
    body = <GameForm key={screen.id || 'new'} initial={game} games={data.games} onSave={saveGame} />;
  } else {
    // 지워진 게임 상세 같은 잘못된 화면이면 목록으로
    title = '게임 목록';
    body = <span className="hint">게임을 찾을 수 없어요.</span>;
  }

  const isTabScreen = ['home', 'list', 'record'].includes(screen.name);

  return (
    <div className="app">
      <header className="header">
        {isTabScreen ? (
          screen.name === 'home' && <img src={ICON} alt="" width="32" height="32" style={{ marginLeft: 4 }} />
        ) : (
          <button type="button" className="icon-btn" onClick={back} aria-label="뒤로">
            <BackIcon />
          </button>
        )}
        <h1 className="jua">{title}</h1>
      </header>

      <main className="main">{body}</main>

      <nav className="tabbar">
        <button type="button" className={'tab' + (screen.name === 'home' ? ' on' : '')} onClick={() => switchTab('home')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
          </svg>
          추천
        </button>
        <button type="button" className={'tab' + (screen.name === 'record' ? ' on' : '')} onClick={() => switchTab('record')}>
          <span className="tab-plus" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </span>
          기록하기
        </button>
        <button type="button" className={'tab' + (['list', 'detail', 'form', 'play'].includes(screen.name) ? ' on' : '')} onClick={() => switchTab('list')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" />
          </svg>
          게임 목록
        </button>
      </nav>
    </div>
  );
}

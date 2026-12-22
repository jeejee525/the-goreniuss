// 앱 전체에서 쓰는 고정 값들. PRD의 "게임" 데이터 정의를 따른다.

export const TYPES = ['전략', '롤플레잉', '파티', '협력', '추리', '덱빌딩', '마피아류', '기타'];

export const DIFFS = ['가벼움', '보통', '무거움'];
export const DIFF_HELP = {
  가벼움: '바로 시작, 머리를 많이 안 씀',
  보통: '조금 생각해야 함',
  무거움: '전략, 집중이 필요함',
};

export const RULE_TIMES = ['5분', '15분', '30분 이상'];

// 재미 점수 1~5를 부르는 말
export const SCORE_WORDS = { 1: '별로', 2: '그저 그래', 3: '괜찮아', 4: '재밌어', 5: '최고!' };

export const STATUS = { played: '해본 게임', wish: '하고 싶은 게임' };

// 목록 필터 선택지
export const PLAYER_FILTERS = [2, 3, 4, 5, 6, 7, 8];
export const TIME_FILTERS = {
  '30분 이하': (m) => m <= 30,
  '1시간 이하': (m) => m <= 60,
  '1시간 넘게': (m) => m > 60,
};
export const RULE_FILTERS = {
  '5분': (r) => r === '5분',
  '15분 이하': (r) => r === '5분' || r === '15분',
};

// 사진이 없는 게임 타일에 쓰는 색 (이름에 따라 항상 같은 색)
export const TILE_COLORS = ['#B9B7E2', '#A8C4E3', '#F3D07A', '#C9C7EA', '#C4D3EA', '#D6D4EE'];

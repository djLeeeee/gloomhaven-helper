export default function Home() {
  return (
    <div className="home">
      <h1>글룸헤이븐 시나리오 헬퍼</h1>
      <p className="subtitle">당신의 글룸헤이븐 모험을 더 쉽게 관리하세요</p>

      <div className="feature-cards">
        <div className="feature-card">
          <h2>📜 이벤트</h2>
          <p>도시 이벤트와 여로 이벤트를 경험하고 선택에 따른 결과를 확인하세요</p>
        </div>

        <div className="feature-card">
          <h2>📚 시나리오 정보</h2>
          <p>시나리오 목표, 특수 규칙, 보상 정보를 한눈에 확인하세요</p>
        </div>

        <div className="feature-card">
          <h2>⚔️ 몬스터 추적</h2>
          <p>몬스터 체력과 상태 효과를 실시간으로 관리하세요</p>
        </div>

        <div className="feature-card">
          <h2>👥 파티 관리</h2>
          <p>캐릭터 프로필과 상태를 효과적으로 관리하세요</p>
        </div>
      </div>

      <div className="getting-started">
        <h3>시작하기</h3>
        <p>위 메뉴에서 원하는 기능을 선택하세요</p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { scenarios } from '../data/scenarios';
import './Scenarios.css';

export default function Scenarios() {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [completionStatus, setCompletionStatus] = useState(null); // 'success' or 'failed'
  const [scenarioNumber, setScenarioNumber] = useState('');
  const [currentIntroStep, setCurrentIntroStep] = useState(0);

  const handleComplete = (status) => {
    setCompletionStatus(status);
    setShowConfirmation(true);

    // 자동으로 히스토리에 저장
    const historyEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      type: 'scenario',
      scenarioId: selectedScenario.id,
      scenarioName: selectedScenario.name,
      scenarioLevel: selectedScenario.level,
      location: selectedScenario.location,
      status: status,
      rewards: status === 'success' ? selectedScenario.rewards : null
    };

    const existingHistory = JSON.parse(localStorage.getItem('gloomhavenHistory') || '[]');
    existingHistory.unshift(historyEntry);
    localStorage.setItem('gloomhavenHistory', JSON.stringify(existingHistory));
  };

  const handleBackToList = () => {
    setShowConfirmation(false);
    setCompletionStatus(null);
    setSelectedScenario(null);
    setScenarioNumber('');
    setCurrentIntroStep(0);
  };

  const handleScenarioNumberSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(scenarioNumber);
    const scenario = scenarios.find(s => s.id === num);
    if (scenario) {
      setSelectedScenario(scenario);
      setCurrentIntroStep(0);
    } else {
      alert('유효하지 않은 시나리오 번호입니다.');
    }
  };

  const splitIntroductionByRooms = (introduction) => {
    // [Room X] 형태의 마커로 분리
    const roomPattern = /(\[Room \d+\])/g;
    const parts = introduction.split(roomPattern);

    const sections = [];
    let currentSection = '';

    for (let i = 0; i < parts.length; i++) {
      if (parts[i].match(roomPattern)) {
        // Room 마커를 만나면 이전 섹션을 저장하고 새 섹션 시작
        if (currentSection.trim()) {
          sections.push(currentSection.trim());
        }
        currentSection = parts[i];
      } else {
        currentSection += parts[i];
      }
    }

    // 마지막 섹션 추가
    if (currentSection.trim()) {
      sections.push(currentSection.trim());
    }

    return sections.length > 0 ? sections : [introduction];
  };

  const handleNextIntroStep = () => {
    setCurrentIntroStep(prev => prev + 1);
  };

  const renderRewards = (rewards) => {
    const rewardList = [];

    if (rewards.gold) {
      rewardList.push(<li key="gold">💰 골드 {rewards.gold}개</li>);
    }

    if (rewards.experience) {
      rewardList.push(<li key="exp">⭐ 경험치 {rewards.experience}</li>);
    }

    if (rewards.reputation) {
      rewardList.push(
        <li key="rep">
          🏅 평판 {rewards.reputation > 0 ? '+' : ''}{rewards.reputation}
        </li>
      );
    }

    if (rewards.items && rewards.items.length > 0) {
      rewards.items.forEach((item, index) => {
        rewardList.push(<li key={`item-${index}`}>🎁 {item}</li>);
      });
    }

    if (rewards.unlockedScenarios && rewards.unlockedScenarios.length > 0) {
      rewardList.push(
        <li key="unlock">
          🔓 새로운 시나리오 해금: {rewards.unlockedScenarios.join(', ')}
        </li>
      );
    }

    return rewardList;
  };

  return (
    <div className="scenarios-page">
      <div className="scenarios-header">
        <h1>시나리오</h1>
        <p className="scenarios-subtitle">
          글룸헤이븐의 모험을 떠나보세요
        </p>
      </div>

      {!selectedScenario ? (
        <div className="scenario-selection-screen">
          <div className="scenario-list">
            <h2>시나리오 선택</h2>

            <form onSubmit={handleScenarioNumberSubmit} className="scenario-number-form">
              <input
                type="number"
                value={scenarioNumber}
                onChange={(e) => setScenarioNumber(e.target.value)}
                placeholder="시나리오 번호 (1-8)"
                className="scenario-number-input"
                min="1"
                max="8"
              />
              <button type="submit" className="submit-scenario-button">
                선택
              </button>
            </form>

            <div className="scenario-items">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.id}
                  className="scenario-item"
                  onClick={() => {
                    setSelectedScenario(scenario);
                    setShowConfirmation(false);
                    setCompletionStatus(null);
                    setScenarioNumber(scenario.id.toString());
                    setCurrentIntroStep(0);
                  }}
                >
                  <div className="scenario-item-header">
                    <span className="scenario-number">#{scenario.id}</span>
                    <span className="scenario-level">Lv.{scenario.level}</span>
                  </div>
                  <h3>{scenario.name}</h3>
                  <p className="scenario-location">📍 {scenario.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : showConfirmation ? (
        <div className="scenario-fullscreen">
          <button className="back-to-list-button" onClick={handleBackToList}>
            ← 시나리오 목록으로
          </button>
          <div className="scenario-details">
            <div className="completion-confirmation">
              <div className={`completion-icon ${completionStatus}`}>
                {completionStatus === 'success' ? '✓' : '✗'}
              </div>
              <h2>
                {completionStatus === 'success' ? '시나리오 클리어!' : '시나리오 실패'}
              </h2>
              <h3>{selectedScenario.name}</h3>

              <p className="auto-saved-message">✓ 모험 히스토리에 자동 저장되었습니다</p>

              {completionStatus === 'success' && selectedScenario.conclusion && (
                <div className="conclusion-section">
                  <h4>📖 결말</h4>
                  <p className="conclusion-text">{selectedScenario.conclusion}</p>
                </div>
              )}

              {completionStatus === 'success' && (
                <div className="rewards-section">
                  <h4>획득한 보상:</h4>
                  <ul className="rewards-list">
                    {renderRewards(selectedScenario.rewards)}
                  </ul>
                </div>
              )}

              {completionStatus === 'failed' && (
                <div className="failed-message">
                  <p>다시 도전할 수 있습니다. 포기하지 마세요!</p>
                </div>
              )}

              <div className="confirmation-buttons">
                <button className="save-history-button" onClick={handleBackToList}>
                  다른 시나리오 선택
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="scenario-fullscreen">
          <button className="back-to-list-button" onClick={handleBackToList}>
            ← 시나리오 목록으로
          </button>

          <div className="scenario-detail-header">
            <h2>{selectedScenario.name}</h2>
            <div className="scenario-meta">
              <span className="meta-badge">#{selectedScenario.id}</span>
              <span className="meta-badge">레벨 {selectedScenario.level}</span>
              <span className="meta-badge">📍 {selectedScenario.location}</span>
            </div>
          </div>

          <div className="scenario-two-column">
            <div className="scenario-map-column">
              <section className="scenario-section map-section">
                <h3>🗺️ 맵</h3>
                <div className="scenario-map">
                  <img
                    src={selectedScenario.mapImage}
                    alt={`${selectedScenario.name} 맵`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="map-placeholder">
                    <div className="map-placeholder-icon">🗺️</div>
                    <p>시나리오 #{selectedScenario.id} 맵</p>
                    <small>맵 이미지를 public/maps/ 폴더에 추가하세요</small>
                  </div>
                </div>
              </section>
            </div>

            <div className="scenario-info-column">
              <section className="scenario-section">
                <h3>📜 설명</h3>
                <p>{selectedScenario.description}</p>
              </section>

              <section className="scenario-section introduction">
                <h3>🎬 시작</h3>
                {(() => {
                  const introSections = splitIntroductionByRooms(selectedScenario.introduction);
                  const displayedSections = introSections.slice(0, currentIntroStep + 1);

                  return (
                    <>
                      {displayedSections.map((section, index) => (
                        <p key={index} className="intro-text" style={{ marginBottom: '16px' }}>
                          {section}
                        </p>
                      ))}

                      {currentIntroStep < introSections.length - 1 && (
                        <button
                          className="next-room-button"
                          onClick={handleNextIntroStep}
                        >
                          🚪 문을 열었다
                        </button>
                      )}
                    </>
                  );
                })()}
              </section>

              <section className="scenario-section">
                <h3>🎯 목표</h3>
                <p>{selectedScenario.goal}</p>
              </section>

              <section className="scenario-section">
                <h3>⚠️ 특수 규칙</h3>
                <ul>
                  {selectedScenario.specialRules.map((rule, index) => (
                    <li key={index}>{rule}</li>
                  ))}
                </ul>
              </section>

              <section className="scenario-section">
                <h3>👹 등장 적</h3>
                <div className="enemies-grid">
                  {selectedScenario.enemies.map((enemy, index) => (
                    <div key={index} className="enemy-card">
                      <div className="enemy-name">{enemy.name}</div>
                      <div className="enemy-details">
                        <span className="enemy-count">x{enemy.count}</span>
                        <span className={`enemy-level ${enemy.level.toLowerCase()}`}>
                          {enemy.level}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="scenario-section">
                <h3>🎁 보상</h3>
                <ul className="rewards-list">
                  {renderRewards(selectedScenario.rewards)}
                </ul>
              </section>

              <div className="scenario-actions">
                <button
                  className="complete-button success"
                  onClick={() => handleComplete('success')}
                >
                  ✓ 클리어
                </button>
                <button
                  className="complete-button failed"
                  onClick={() => handleComplete('failed')}
                >
                  ✗ 실패
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

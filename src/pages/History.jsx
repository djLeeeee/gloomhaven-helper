import { useState, useEffect } from 'react';
import './History.css';

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const savedHistory = JSON.parse(localStorage.getItem('gloomhavenHistory') || '[]');
    setHistory(savedHistory);
  };

  const deleteHistoryItem = (id) => {
    if (window.confirm('이 히스토리 항목을 삭제하시겠습니까?')) {
      const updatedHistory = history.filter(item => item.id !== id);
      localStorage.setItem('gloomhavenHistory', JSON.stringify(updatedHistory));
      setHistory(updatedHistory);
    }
  };

  const clearAllHistory = () => {
    if (window.confirm('모든 히스토리를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      localStorage.removeItem('gloomhavenHistory');
      setHistory([]);
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderEffects = (effects) => {
    const effectList = [];

    if (effects.gold) {
      effectList.push(
        <div key="gold" className={`effect-badge ${effects.gold > 0 ? 'positive' : 'negative'}`}>
          💰 {effects.gold > 0 ? '+' : ''}{effects.gold}G
        </div>
      );
    }

    if (effects.reputation) {
      effectList.push(
        <div key="reputation" className={`effect-badge ${effects.reputation > 0 ? 'positive' : 'negative'}`}>
          ⭐ {effects.reputation > 0 ? '+' : ''}{effects.reputation}
        </div>
      );
    }

    if (effects.checkmarks) {
      effectList.push(
        <div key="checkmarks" className="effect-badge positive">
          ✓ +{effects.checkmarks}
        </div>
      );
    }

    if (effects.damage) {
      effectList.push(
        <div key="damage" className="effect-badge negative">
          ❤️ -{effects.damage}
        </div>
      );
    }

    if (effects.items) {
      effects.items.forEach((item, index) => {
        effectList.push(
          <div key={`item-${index}`} className="effect-badge positive">
            🎁 {item}
          </div>
        );
      });
    }

    return effectList;
  };

  const renderScenarioRewards = (rewards) => {
    if (!rewards) return null;

    const rewardList = [];

    if (rewards.gold) {
      rewardList.push(
        <div key="gold" className="effect-badge positive">
          💰 +{rewards.gold}G
        </div>
      );
    }

    if (rewards.experience) {
      rewardList.push(
        <div key="exp" className="effect-badge positive">
          ⭐ +{rewards.experience}XP
        </div>
      );
    }

    if (rewards.reputation) {
      rewardList.push(
        <div key="rep" className={`effect-badge ${rewards.reputation > 0 ? 'positive' : 'negative'}`}>
          🏅 {rewards.reputation > 0 ? '+' : ''}{rewards.reputation}
        </div>
      );
    }

    if (rewards.items && rewards.items.length > 0) {
      rewards.items.forEach((item, index) => {
        rewardList.push(
          <div key={`item-${index}`} className="effect-badge positive">
            🎁 {item}
          </div>
        );
      });
    }

    return rewardList;
  };

  return (
    <div className="history-page">
      <div className="history-header">
        <h1>모험 히스토리</h1>
        <p className="history-subtitle">
          당신의 글룸헤이븐 여정을 되돌아보세요
        </p>
      </div>

      {history.length > 0 && (
        <div className="history-controls">
          <button className="clear-all-button" onClick={clearAllHistory}>
            🗑️ 모든 히스토리 삭제
          </button>
        </div>
      )}

      {history.length === 0 ? (
        <div className="empty-history">
          <div className="empty-icon">📖</div>
          <h2>아직 기록된 모험이 없습니다</h2>
          <p>이벤트를 경험하거나 시나리오를 완료한 후 히스토리에 저장하세요.</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item) => {
            // Scenario history
            if (item.type === 'scenario') {
              return (
                <div key={item.id} className="history-item scenario">
                  <div className="history-item-header">
                    <div className="history-meta">
                      <span className="event-type-badge scenario">🗺️ 시나리오</span>
                      <span className="event-id-badge">#{item.scenarioId}</span>
                      <span className={`status-badge ${item.status}`}>
                        {item.status === 'success' ? '✓ 클리어' : '✗ 실패'}
                      </span>
                      <span className="history-date">{formatDate(item.date)}</span>
                    </div>
                    <button
                      className="delete-button"
                      onClick={() => deleteHistoryItem(item.id)}
                      title="삭제"
                    >
                      ✕
                    </button>
                  </div>

                  <h3 className="history-event-title">{item.scenarioName}</h3>

                  <div className="history-scenario-info">
                    <span className="info-badge">레벨 {item.scenarioLevel}</span>
                    <span className="info-badge">📍 {item.location}</span>
                  </div>

                  {item.status === 'success' && item.rewards && (
                    <div className="history-rewards">
                      <strong>획득 보상:</strong>
                      <div className="history-effects">
                        {renderScenarioRewards(item.rewards)}
                      </div>
                    </div>
                  )}

                  {item.status === 'failed' && (
                    <div className="history-failed-note">
                      시나리오를 완료하지 못했습니다.
                    </div>
                  )}
                </div>
              );
            }

            // Event history
            return (
              <div key={item.id} className="history-item event">
                <div className="history-item-header">
                  <div className="history-meta">
                    <span className="event-type-badge">{item.eventType} 이벤트</span>
                    <span className="event-id-badge">#{item.eventId}</span>
                    <span className="history-date">{formatDate(item.date)}</span>
                  </div>
                  <button
                    className="delete-button"
                    onClick={() => deleteHistoryItem(item.id)}
                    title="삭제"
                  >
                    ✕
                  </button>
                </div>

                <h3 className="history-event-title">{item.eventTitle}</h3>

                <div className="history-event-description">
                  {item.eventDescription.split('\n').slice(0, 2).map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>

                <div className="history-choice">
                  <strong>선택:</strong> {item.selectedChoice}
                </div>

                <div className="history-result">
                  <strong>결과:</strong>
                  <p>{item.result}</p>
                </div>

                {Object.keys(item.effects).length > 0 && (
                  <div className="history-effects">
                    {renderEffects(item.effects)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import './EventCard.css';

export default function EventCard({ event, eventType }) {
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleChoice = (choice) => {
    setSelectedChoice(choice);
    setShowResult(true);
    setIsSaved(false);
  };

  const handleReset = () => {
    setSelectedChoice(null);
    setShowResult(false);
    setIsSaved(false);
  };

  const handleSaveToHistory = () => {
    const historyEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      eventType: eventType === 'city' ? '도시' : '여로',
      eventId: event.id,
      eventTitle: event.title,
      eventDescription: event.description,
      selectedChoice: selectedChoice.text,
      result: selectedChoice.result,
      effects: selectedChoice.effects
    };

    const existingHistory = JSON.parse(localStorage.getItem('gloomhavenHistory') || '[]');
    existingHistory.unshift(historyEntry); // 최신이 위로
    localStorage.setItem('gloomhavenHistory', JSON.stringify(existingHistory));

    setIsSaved(true);
  };

  const renderEffects = (effects) => {
    const effectList = [];

    if (effects.gold) {
      effectList.push(
        <div key="gold" className={`effect ${effects.gold > 0 ? 'positive' : 'negative'}`}>
          <span className="effect-icon">💰</span>
          <span>{effects.gold > 0 ? '+' : ''}{effects.gold} 골드</span>
        </div>
      );
    }

    if (effects.reputation) {
      effectList.push(
        <div key="reputation" className={`effect ${effects.reputation > 0 ? 'positive' : 'negative'}`}>
          <span className="effect-icon">⭐</span>
          <span>{effects.reputation > 0 ? '+' : ''}{effects.reputation} 평판</span>
        </div>
      );
    }

    if (effects.checkmarks) {
      effectList.push(
        <div key="checkmarks" className="effect positive">
          <span className="effect-icon">✓</span>
          <span>+{effects.checkmarks} 체크마크</span>
        </div>
      );
    }

    if (effects.damage) {
      effectList.push(
        <div key="damage" className="effect negative">
          <span className="effect-icon">❤️</span>
          <span>-{effects.damage} 체력</span>
        </div>
      );
    }

    if (effects.items) {
      effects.items.forEach((item, index) => {
        effectList.push(
          <div key={`item-${index}`} className="effect positive">
            <span className="effect-icon">🎁</span>
            <span>{item}</span>
          </div>
        );
      });
    }

    return effectList.length > 0 ? (
      <div className="effects-container">
        <h4>효과:</h4>
        <div className="effects-list">{effectList}</div>
      </div>
    ) : null;
  };

  return (
    <div className="event-card">
      <div className="event-header">
        <h2 className="event-title">이벤트 #{event.id}: {event.title}</h2>
      </div>

      <div className="event-body">
        <div className="event-description">
          {event.description.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        {!showResult ? (
          <div className="choices-container">
            <h3>선택지:</h3>
            {event.choices.map((choice, index) => (
              <button
                key={index}
                className="choice-button"
                onClick={() => handleChoice(choice)}
              >
                <div className="choice-text">{choice.text}</div>
                {choice.requirement && (
                  <div className="choice-requirement">
                    필요: {choice.requirement}
                  </div>
                )}
              </button>
            ))}
          </div>
        ) : (
          <div className="result-container">
            <div className="result-header">
              <h3>결과</h3>
              <div className="selected-choice-label">
                선택: {selectedChoice.text}
              </div>
            </div>

            <div className="result-description">
              {selectedChoice.result.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>

            {renderEffects(selectedChoice.effects)}

            <div className="action-buttons">
              <button
                className="save-button"
                onClick={handleSaveToHistory}
                disabled={isSaved}
              >
                {isSaved ? '✓ 저장됨' : '📖 모험 히스토리에 저장'}
              </button>
              <button className="reset-button" onClick={handleReset}>
                다른 선택지 보기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

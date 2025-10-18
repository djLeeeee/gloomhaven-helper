import { useState } from 'react';
import EventCard from '../components/EventCard';
import { cityEvents } from '../data/cityEvents';
import { roadEvents } from '../data/roadEvents';
import './Events.css';

export default function Events() {
  const [activeTab, setActiveTab] = useState('city');
  const [eventNumber, setEventNumber] = useState('');
  const [selectedEventId, setSelectedEventId] = useState(null);

  const currentEvents = activeTab === 'city' ? cityEvents : roadEvents;
  const currentEvent = currentEvents.find(e => e.id === selectedEventId);

  const handleEventNumberSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(eventNumber);
    if (num && currentEvents.find(event => event.id === num)) {
      setSelectedEventId(num);
    } else {
      alert('유효하지 않은 이벤트 번호입니다.');
    }
  };

  return (
    <div className="events-page">
      <div className="events-header">
        <h1>글룸헤이븐 이벤트</h1>
        <p className="events-subtitle">
          도시와 여로에서 펼쳐지는 이야기를 경험하세요
        </p>
      </div>

      <div className="tabs-container">
        <button
          className={`tab ${activeTab === 'city' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('city');
            setSelectedEventId(null);
            setEventNumber('');
          }}
        >
          🏛️ 도시 이벤트
        </button>
        <button
          className={`tab ${activeTab === 'road' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('road');
            setSelectedEventId(null);
            setEventNumber('');
          }}
        >
          🛤️ 여로 이벤트
        </button>
      </div>

      {!currentEvent ? (
        <div className="event-selection">
          <h2>이벤트 번호를 입력하세요</h2>
          <form onSubmit={handleEventNumberSubmit} className="event-number-form">
            <input
              type="number"
              value={eventNumber}
              onChange={(e) => setEventNumber(e.target.value)}
              placeholder="이벤트 번호 (예: 1)"
              className="event-number-input"
              min="1"
            />
            <button type="submit" className="submit-button">
              이벤트 보기
            </button>
          </form>

          <div className="event-list">
            <h3>사용 가능한 이벤트</h3>
            <div className="event-grid">
              {currentEvents.map((event) => (
                <button
                  key={event.id}
                  className="event-list-item"
                  onClick={() => {
                    setEventNumber(event.id.toString());
                    setSelectedEventId(event.id);
                  }}
                >
                  <span className="event-number">#{event.id}</span>
                  <span className="event-list-title">{event.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="event-display">
          <button
            className="back-button"
            onClick={() => {
              setSelectedEventId(null);
              setEventNumber('');
            }}
          >
            ← 다른 이벤트 선택
          </button>
          <EventCard
            event={currentEvent}
            eventType={activeTab}
          />
        </div>
      )}
    </div>
  );
}

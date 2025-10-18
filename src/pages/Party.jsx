import { useState } from 'react';

export default function Party() {
  const [characters, setCharacters] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    level: 1,
    maxHealth: '',
    currentHealth: '',
  });

  const addClass = (e) => {
    e.preventDefault();
    const newChar = {
      id: Date.now(),
      ...formData,
      currentHealth: formData.currentHealth || formData.maxHealth,
      conditions: [],
    };

    setCharacters([...characters, newChar]);
    setFormData({ name: '', class: '', level: 1, maxHealth: '', currentHealth: '' });
    setShowForm(false);
  };

  const updateCharHealth = (id, delta) => {
    setCharacters(characters.map(char => {
      if (char.id === id) {
        const newHealth = Math.max(0, Math.min(char.maxHealth, parseInt(char.currentHealth) + delta));
        return { ...char, currentHealth: newHealth };
      }
      return char;
    }));
  };

  const removeCharacter = (id) => {
    setCharacters(characters.filter(char => char.id !== id));
  };

  return (
    <div className="party">
      <h1>파티 관리</h1>

      <div className="party-controls">
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? '취소' : '캐릭터 추가'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={addClass} className="character-form">
          <h2>새 캐릭터</h2>
          <input
            type="text"
            placeholder="이름"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="클래스 (예: 브루트, 스컬지)"
            value={formData.class}
            onChange={(e) => setFormData({ ...formData, class: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="레벨"
            value={formData.level}
            onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
            min="1"
            max="9"
            required
          />
          <input
            type="number"
            placeholder="최대 체력"
            value={formData.maxHealth}
            onChange={(e) => setFormData({ ...formData, maxHealth: parseInt(e.target.value) })}
            required
          />
          <button type="submit">추가</button>
        </form>
      )}

      <div className="character-list">
        <h2>파티 멤버</h2>
        {characters.length === 0 ? (
          <p className="placeholder">파티 멤버가 없습니다</p>
        ) : (
          <div className="characters">
            {characters.map((char) => (
              <div key={char.id} className="character-card">
                <div className="character-header">
                  <div>
                    <h3>{char.name}</h3>
                    <p className="character-class">{char.class} - Lv.{char.level}</p>
                  </div>
                  <button onClick={() => removeCharacter(char.id)} className="remove-btn">
                    ×
                  </button>
                </div>

                <div className="health-bar">
                  <div
                    className="health-fill character-health"
                    style={{ width: `${(char.currentHealth / char.maxHealth) * 100}%` }}
                  />
                </div>

                <div className="health-display">
                  {char.currentHealth} / {char.maxHealth}
                </div>

                <div className="health-controls">
                  <button onClick={() => updateCharHealth(char.id, -1)}>-1</button>
                  <button onClick={() => updateCharHealth(char.id, -5)}>-5</button>
                  <button onClick={() => updateCharHealth(char.id, 5)}>+5</button>
                  <button onClick={() => updateCharHealth(char.id, 1)}>+1</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

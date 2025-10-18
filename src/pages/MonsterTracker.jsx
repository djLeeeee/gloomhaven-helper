import { useState } from 'react';

export default function MonsterTracker() {
  const [monsters, setMonsters] = useState([]);
  const [monsterType, setMonsterType] = useState('');
  const [maxHealth, setMaxHealth] = useState('');

  const addMonster = () => {
    if (!monsterType || !maxHealth) return;

    const newMonster = {
      id: Date.now(),
      type: monsterType,
      maxHealth: parseInt(maxHealth),
      currentHealth: parseInt(maxHealth),
      conditions: [],
    };

    setMonsters([...monsters, newMonster]);
    setMonsterType('');
    setMaxHealth('');
  };

  const updateHealth = (id, delta) => {
    setMonsters(monsters.map(monster => {
      if (monster.id === id) {
        const newHealth = Math.max(0, Math.min(monster.maxHealth, monster.currentHealth + delta));
        return { ...monster, currentHealth: newHealth };
      }
      return monster;
    }));
  };

  const removeMonster = (id) => {
    setMonsters(monsters.filter(monster => monster.id !== id));
  };

  return (
    <div className="monster-tracker">
      <h1>몬스터 추적</h1>

      <div className="add-monster">
        <h2>몬스터 추가</h2>
        <div className="input-group">
          <input
            type="text"
            placeholder="몬스터 종류 (예: 밴딧 가드)"
            value={monsterType}
            onChange={(e) => setMonsterType(e.target.value)}
          />
          <input
            type="number"
            placeholder="최대 체력"
            value={maxHealth}
            onChange={(e) => setMaxHealth(e.target.value)}
          />
          <button onClick={addMonster}>추가</button>
        </div>
      </div>

      <div className="monster-list">
        <h2>활성 몬스터</h2>
        {monsters.length === 0 ? (
          <p className="placeholder">추가된 몬스터가 없습니다</p>
        ) : (
          <div className="monsters">
            {monsters.map((monster) => (
              <div key={monster.id} className="monster-card">
                <div className="monster-header">
                  <h3>{monster.type}</h3>
                  <button onClick={() => removeMonster(monster.id)} className="remove-btn">
                    ×
                  </button>
                </div>

                <div className="health-bar">
                  <div
                    className="health-fill"
                    style={{ width: `${(monster.currentHealth / monster.maxHealth) * 100}%` }}
                  />
                </div>

                <div className="health-display">
                  {monster.currentHealth} / {monster.maxHealth}
                </div>

                <div className="health-controls">
                  <button onClick={() => updateHealth(monster.id, -1)}>-1</button>
                  <button onClick={() => updateHealth(monster.id, -5)}>-5</button>
                  <button onClick={() => updateHealth(monster.id, 5)}>+5</button>
                  <button onClick={() => updateHealth(monster.id, 1)}>+1</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

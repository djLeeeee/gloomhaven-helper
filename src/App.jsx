import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Events from './pages/Events';
import History from './pages/History';
import Scenarios from './pages/Scenarios';
import MonsterTracker from './pages/MonsterTracker';
import Party from './pages/Party';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-brand">
            <Link to="/">글룸헤이븐 헬퍼</Link>
          </div>
          <ul className="nav-links">
            <li><Link to="/">홈</Link></li>
            <li><Link to="/events">이벤트</Link></li>
            <li><Link to="/history">히스토리</Link></li>
            <li><Link to="/scenarios">시나리오</Link></li>
            <li><Link to="/monsters">몬스터 추적</Link></li>
            <li><Link to="/party">파티</Link></li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/history" element={<History />} />
            <Route path="/scenarios" element={<Scenarios />} />
            <Route path="/monsters" element={<MonsterTracker />} />
            <Route path="/party" element={<Party />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Biblioteca from './pages/Biblioteca';
import Busca from './pages/Busca';
import TierList from './pages/TierList';

function App() {
  const navStyle = {
      padding: '15px 20px',
      background: '#1a1a1a',
      display: 'flex',
      gap: '20px',
      marginBottom: '20px',
      borderBottom: '1px solid #333'
    };

  const linkStyle = {
    color: '#ffc107',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '16px'
  };

  return (
    <Router>
      <nav style={{ padding: '20px', background: '#222', color: '#fff' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>🔍 Buscar Novos</Link>
        <Link to="/biblioteca" style={{ color: '#fff', marginRight: '20px', textDecoration: 'none' }}>🏠 Minha Biblioteca</Link>
        <Link to="/tierlist" style={linkStyle}>🏆 Tier List</Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Busca />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/tierlist" element={<TierList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
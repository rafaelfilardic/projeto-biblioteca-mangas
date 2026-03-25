import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Biblioteca from './pages/Biblioteca';
import Busca from './pages/Busca';

function App() {
  return (
    <Router>
      <nav style={{ padding: '20px', background: '#222', color: '#fff' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>🔍 Buscar Novos</Link>
        <Link to="/biblioteca" style={{ color: '#fff', marginRight: '20px', textDecoration: 'none' }}>🏠 Minha Biblioteca</Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Busca />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
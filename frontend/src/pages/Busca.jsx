import { useState } from 'react';
import axios from 'axios';

function Busca() {
  const [termo, setTermo] = useState('');
  const [resultados, setResultados] = useState([]);

  const pesquisar = async (e) => {
    e.preventDefault();
    if (!termo) return;
    const res = await axios.get(`https://api.jikan.moe/v4/manga?q=${termo}&limit=6`);
    setResultados(res.data.data);
  };

  const salvarNoBanco = async (m) => {
    const novoManga = {
      titulo: m.title,
      autor: m.authors[0]?.name || 'Desconhecido',
      imageUrl: m.images.jpg.image_url,
      sinopse: m.synopsis,
      status: 'Quero Ler',
      nota: 0
    };

    try {
      await axios.post('http://localhost:8080/mangas', novoManga);
      alert(`${m.title} foi adicionado à sua biblioteca!`);
    } catch (err) {
      alert("Erro ao salvar. Verifique se o Backend está rodando!");
    }
  };

  return (
    <div>
      <h2>🔍 Buscar novos títulos</h2>
      <form onSubmit={pesquisar} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Digite o nome do mangá..."
          style={{ padding: '8px', width: '250px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', marginLeft: '10px' }}>Pesquisar</button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '20px' }}>
        {resultados.map(m => (
          <div key={m.mal_id} style={{ border: '1px solid #eee', padding: '10px' }}>
            <img src={m.images.jpg.image_url} alt={m.title} style={{ width: '100%' }} />
            <p style={{ fontWeight: 'bold', fontSize: '14px' }}>{m.title}</p>
            <button onClick={() => salvarNoBanco(m)} style={{ width: '100%', cursor: 'pointer' }}>+ Adicionar</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Busca;
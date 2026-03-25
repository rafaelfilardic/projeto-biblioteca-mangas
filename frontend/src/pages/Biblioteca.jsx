import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

function EstrelasNota({ manga, aoAtualizar }) {
  const [hover, setHover] = useState(null);
  const notaAtual = manga.nota || 0;

  // Calcula a nota (inteira ou metade) baseada na posição do mouse
  const calcularNota = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // Posição do mouse dentro da estrela
    const larguraEstrela = rect.width;

    // Se o mouse estiver antes da metade da largura da estrela, é 0.5
    const valorEstrela = x < larguraEstrela / 2 ? 0.5 : 1.0;

    return index + valorEstrela;
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1px', marginBottom: '10px' }}>
      {[...Array(10)].map((_, i) => {
        const indexEstrela = i;
        const notaMostrada = hover !== null ? hover : notaAtual;

        return (
          <span
            key={i}
            style={{ cursor: 'pointer', fontSize: '15px'}}
            onMouseMove={(e) => setHover(calcularNota(e, indexEstrela))}
            onMouseLeave={() => setHover(null)}
            onClick={(e) => aoAtualizar(manga, 'nota', calcularNota(e, indexEstrela))}
          >
            {notaMostrada >= indexEstrela + 1 ? (
              <FaStar color="#ffc107" />
            ) : notaMostrada >= indexEstrela + 0.5 ? (
              <FaStarHalfAlt color="#ffc107" />
            ) : (
              <FaRegStar color="#ccc" />
            )}
          </span>
        );
      })}

      <span style={{ marginLeft: '5px', fontSize: '11px', fontWeight: 'bold', color: '#aaa', width: '20px' }}>
        {(hover !== null ? hover : notaAtual).toFixed(1)}
      </span>
    </div>
  );
}

function Biblioteca() {
  const [meusMangas, setMeusMangas] = useState([]);

  const carregarMinhaLista = async () => {
    try {
      const res = await axios.get('http://localhost:8080/mangas');
      setMeusMangas(res.data);
    } catch (error) {
      console.error("Erro ao carregar biblioteca:", error);
    }
  };

  const atualizarManga = async (manga, campo, valor) => {
    //Cria o objeto atualizado dinamicamente
    const mangaAtualizado = { ...manga, [campo]: valor };
    try {
      await axios.put(`http://localhost:8080/mangas/${manga.id}`, mangaAtualizado);
      carregarMinhaLista(); // Recarrega para garantir que os dados estão sincronizados
    } catch (error) {
      console.error("Erro ao atualizar:", error);
    }
  };

  const deletarManga = async (id) => {
    // Alerta para evitar cliques acidentais
    if (!window.confirm("Tem certeza que deseja remover este mangá da sua biblioteca?")) {
      return;
    }
    try {
      // Chama o @DeleteMapping enviando o id na url
      await axios.delete(`http://localhost:8080/mangas/${id}`);
      alert("Mangá removido!");

      // Atualiza a lista na tela para o mangá sumir imediatamente
      carregarMinhaLista();
    } catch (error) {
      console.error("Erro ao deletar:", error);
      alert("Não foi possível deletar o mangá.");
    }
  };

  useEffect(() => {carregarMinhaLista();}, []);

  return (
    <div>
      <h2>📚 Minha Coleção Pessoal</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
        {meusMangas.length === 0 ? <p>Sua biblioteca está vazia.</p> :
          meusMangas.map(m => (
            <div key={m.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
              <img src={m.imageUrl} alt={m.titulo} style={{ width: '100%', borderRadius: '4px', height: '250px', objectFit: 'cover' }} />
              <h4 style={{ margin: '10px 0 5px', minHeight: '40px' }}>{m.titulo}</h4>

              <label style={{ fontSize: '11px', display: 'block', color: '#888', marginBottom: '4px' }}>SUA NOTA</label>
              <EstrelasNota
                manga={m}
                aoAtualizar={atualizarManga}
              />

              <div style={{ marginBottom: '15px' }}>
                <select
                  value={m.status}
                  onChange={(e) => atualizarManga(m, 'status', e.target.value)}
                  style={{ width: '100%', padding: '5px', borderRadius: '4px' }}
                >
                  <option value="Quero Ler">Quero Ler</option>
                  <option value="Lendo">Lendo</option>
                  <option value="Lido">Lido</option>
                </select>
              </div>

              <button
                onClick={() => deletarManga(m.id)}
                style={{
                  backgroundColor: '#ff4d4d',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                🗑️ Remover
              </button>
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default Biblioteca;
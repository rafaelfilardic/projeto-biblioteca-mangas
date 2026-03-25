import { useEffect, useState } from 'react';
import axios from 'axios';

function TierList() {
  const [mangas, setMangas] = useState([]);

  const carregarMangas = async () => {
    try {
      const res = await axios.get('http://localhost:8080/mangas');
      setMangas(res.data);
    } catch (error) {
      console.error("Erro ao carregar mangás:", error);
    }
  };

  useEffect(() => {carregarMangas();}, []);

  const categorias = [
    { id: 'S', nome: 'S', cor: '#ff7f7f', filtro: (nota) => nota >= 9.5 && nota <= 10 },
    { id: 'A', nome: 'A', cor: '#ffbf7f', filtro: (nota) => nota >= 8.0 && nota < 9.5 },
    { id: 'B', nome: 'B', cor: '#ffff7f', filtro: (nota) => nota >= 6.0 && nota < 8.0 },
    { id: 'C', nome: 'C', cor: '#7fff7f', filtro: (nota) => nota >= 4.0 && nota < 6.0 },
    { id: 'D', nome: 'D', cor: '#7fbfff', filtro: (nota) => nota > 0 && nota < 4.0 },
    { id: '?', nome: 'Sem Nota', cor: '#aaaaaa', filtro: (nota) => nota === 0 || !nota }
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>🏆 Minha Tier List</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#1a1a1a', padding: '15px', borderRadius: '8px' }}>

        {categorias.map((tier) => {
          // Filtra os mangás que se encaixam na regra desta categoria
          const mangasDesteTier = mangas.filter(m => tier.filtro(m.nota || 0));

          return (
            <div key={tier.id} style={{ display: 'flex', backgroundColor: '#333', minHeight: '120px', borderRadius: '5px', overflow: 'hidden' }}>

              <div style={{
                backgroundColor: tier.cor,
                width: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000',
                fontSize: '28px',
                fontWeight: 'bold',
                textAlign: 'center',
                flexShrink: 0 // Impede que o quadrado diminua de tamanho
              }}>
                {tier.nome}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', padding: '10px', width: '100%' }}>
                {mangasDesteTier.map(m => (
                  <div key={m.id} style={{ width: '80px', position: 'relative' }}>
                    <img
                      src={m.imageUrl}
                      alt={m.titulo}
                      style={{ width: '100%', height: '115px', objectFit: 'cover', borderRadius: '4px', border: '2px solid #222' }}
                      title={`${m.titulo} - Nota: ${m.nota}`} // Mostra o nome e a nota ao passar o mouse!
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}

export default TierList;
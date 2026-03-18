import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  // Estado para guardar a lista de mangás que virá do banco
  const [meusMangas, setMeusMangas] = useState([])
  const [busca, setBusca] = useState('') // O texto que é escrito
  const [resultadosExternos, setResultadosExternos] = useState([]) // Resultados da API

  // Busca os dados no banco de dados
  const carregarMinhaLista = async () => {
      const res = await axios.get('http://localhost:8080/mangas')
      setMeusMangas(res.data)
    }

  // Busca dados na API externa (Jikan)
  const pesquisarNaJikan = async (e) => {
      e.preventDefault()
      if (!busca) return
      const res = await axios.get(`https://api.jikan.moe/v4/manga?q=${busca}&limit=5`)
      setResultadosExternos(res.data.data)
    }

  // Salva um mangá no banco de dados
  const salvarManga = async (mangaExterno) => {
      const novoManga = {
        titulo: mangaExterno.title,
        autor: mangaExterno.authors[0]?.name || 'Autor desconhecido',
        imageUrl: mangaExterno.images.jpg.image_url,
        sinopse: mangaExterno.synopsis,
        status: 'Quero Ler',
        nota: 0
      }

      try {
        await axios.post('http://localhost:8080/mangas', novoManga)
        alert("Adicionado à sua biblioteca.")
        carregarMinhaLista()
      } catch (error) {
        console.error("Erro ao salvar", error)
      }
    }

  useEffect(() => {carregarMinhaLista()}, [])

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>📚 Minha Biblioteca de Mangás</h1>

      {/* SEÇÃO DE BUSCA */}
      <section style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px' }}>
        <h3>Pesquisar Novos Mangás (Jikan API)</h3>
        <form onSubmit={pesquisarNaJikan}>
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex: One Piece, Berserk..."
          />
          <button type="submit">Buscar</button>
        </form>

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          {resultadosExternos.map(m => (
            <div key={m.mal_id} style={{ width: '150px', fontSize: '12px' }}>
              <img src={m.images.jpg.image_url} width="100%" alt={m.title} />
              <p><strong>{m.title}</strong></p>
              <button onClick={() => salvarManga(m)}>+ Adicionar</button>
            </div>
          ))}
        </div>
      </section>

      <hr />

      {/* SUA LISTA SALVA */}
      <h2>Minha Coleção</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {meusMangas.map(m => (
          <div key={m.id} style={{ border: '1px solid #ddd', padding: '10px' }}>
            <img src={m.imageUrl} width="100%" alt={m.titulo} />
            <h4>{m.titulo}</h4>
            <p>Status: {m.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
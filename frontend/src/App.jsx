import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  // Estado para guardar a lista de mangás que virá do banco
  const [mangas, setMangas] = useState([])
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
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Minha Biblioteca de Mangás</h1>
      <hr />

      {mangas.length === 0 ? (
        <p>Nenhum mangá encontrado ou carregando...</p>
      ) : (
        <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th>Título</th>
              <th>Autor</th>
              <th>Nota</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mangas.map((manga) => (
              <tr key={manga.id}>
                <td>{manga.titulo}</td>
                <td>{manga.autor}</td>
                <td>{manga.nota}/10</td>
                <td>{manga.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
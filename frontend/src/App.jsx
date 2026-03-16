import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  // Estado para guardar a lista de mangás que virá do banco
  const [mangas, setMangas] = useState([])

  // Busca os dados no Backend
  const buscarMangas = async () => {
    try {
      const resposta = await axios.get('http://localhost:8080/mangas')
      setMangas(resposta.data)
    } catch (error) {
      console.error("Erro ao buscar os mangás:", error)
      alert("Erro ao conectar com o Backend! Verifique se o Spring Boot está rodando.")
    }
  }

  // Faz a função rodar assim que a tela abre
  useEffect(() => {
    buscarMangas()
  }, [])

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
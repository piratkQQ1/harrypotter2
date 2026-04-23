import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const houseOptions = ['Гриффиндор', 'Слизерин', 'Когтевран', 'Пуффендуй']

function App() {
  const [search, setSearch] = useState('')
  const [house, setHouse] = useState('')
  const [cards, setCards] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const params = new URLSearchParams()

    if (search.trim()) {
      params.set('search', search.trim())
    }

    if (house) {
      params.set('house', house)
    }

    const requestUrl = `${API_URL}/api/characters${params.toString() ? `?${params.toString()}` : ''}`

    async function loadCharacters() {
      try {
        setIsLoading(true)
        setError('')

        const response = await fetch(requestUrl, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Request failed')
        }

        const data = await response.json()
        setCards(data)
      } catch (requestError) {
        if (requestError.name === 'AbortError') {
          return
        }

        setCards([])
        setError('Не удалось загрузить персонажей')
      } finally {
        setIsLoading(false)
      }
    }

    loadCharacters()

    return () => controller.abort()
  }, [house, search])

  return (
    <main className="page-shell">
      <section className="hero">
        <h1>Harry Potter</h1>
        <p>View all characters from the Harry Potter universe</p>

        <form className="filters" onSubmit={(event) => event.preventDefault()}>
          <div className="field field-name">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Гарри"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="field field-school">
            <label htmlFor="school">School</label>
            <select
              id="school"
              value={house}
              onChange={(event) => setHouse(event.target.value)}
            >
              <option value="">Choose one</option>
              {houseOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </form>
      </section>

      <div className="divider" />

      <section className="cards">
        {cards.map((card) => (
          <article className="card" key={card.name}>
            <img src={card.img} alt={card.name} />
            <div className="card-body">
              <h2>{card.name}</h2>
              <p>Actor: {card.actor}</p>
              <p>Gender: {card.gender}</p>
              <p>House: {card.house}</p>
              <p>Wand core: {card.wand || '-'}</p>
              <p>Alive: {card.alive ? 'yes' : 'no'}</p>
            </div>
          </article>
        ))}
      </section>

      {!isLoading && !error && cards.length === 0 ? (
        <p className="status-message">No characters found</p>
      ) : null}
      {isLoading ? <p className="status-message">Loading...</p> : null}
      {error ? <p className="status-message">{error}</p> : null}
    </main>
  )
}

export default App

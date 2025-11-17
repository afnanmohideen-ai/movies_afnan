import './App.css'
import { useEffect, useState } from 'react'

export default function App() {
  const [movies, setMovies] = useState([])
  const [prefs, setPrefs] = useState({})

  useEffect(() => {
    fetch('http://localhost:5000/api/movies')
      .then(res => res.json())
      .then(setMovies)

    fetch('http://localhost:5000/api/preferences')
      .then(res => res.json())
      .then(setPrefs)
  }, [])

  return (
    <div className='retro-container'>

      <header className='retro-header'>
        <h1 className='retro-title'>🎞 My Retro Movie Vault</h1>
        <p className='retro-sub'>Vintage • Neon • Vaporwave</p>
      </header>

      <section className='movie-grid'>
        {movies.map(m => (
          <div key={m.title} className='movie-card'>
            <img src={m.poster} className='poster' alt={m.title} />
            <div className='movie-info'>
              <h3>{m.title}</h3>
              <p><strong>Genre:</strong> {m.genre}</p>
              <p className='why'>{m.why}</p>
            </div>
          </div>
        ))}
      </section>

      <section className='preferences retro-box'>
        <h2>My Preferences</h2>
        <p><strong>Genres:</strong> {prefs.genres}</p>
        <p><strong>Actor:</strong> {prefs.actor}</p>
        <p><strong>Habit:</strong> {prefs.habit}</p>
      </section>

    </div>
  )
}

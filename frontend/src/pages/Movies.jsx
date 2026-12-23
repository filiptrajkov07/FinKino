// UC0003, step 1: the visitor opens the home page and sees the movies.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'
import { genresText } from '../format.js'
import Poster from '../components/Poster.jsx'
import { ErrorBox } from '../components/Message.jsx'

export default function Movies() {
  const [movies, setMovies] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.movies().then(setMovies).catch(setError)
  }, [])

  if (error) return <ErrorBox error={error} />
  if (!movies) return <p className="muted">Loading…</p>
  if (!movies.length) return <h1>No movies.</h1>

  const featured = movies[0]
  return (
    <>
      <section className="hero">
        <Poster movie={featured} big />
        <div>
          <small className="eyebrow">Featured movie</small>
          <h1>{featured.title}</h1>
          <p className="meta">{genresText(featured)} · {featured.ageRating} · {featured.duration} min</p>
          <p>{featured.description}</p>
          <Link className="btn" to={`/movie/${featured.id}`}>Choose a showtime →</Link>
        </div>
      </section>

      <h2>Now showing</h2>
      <div className="grid">
        {movies.map(m => (
          <Link key={m.id} className="card" to={`/movie/${m.id}`}>
            <Poster movie={m} />
            <h3>{m.title}</h3>
            <p className="muted">{genresText(m)}</p>
            <p className="meta">{m.ageRating} · {m.duration} min</p>
          </Link>
        ))}
      </div>
    </>
  )
}

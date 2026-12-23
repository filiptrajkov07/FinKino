// UC0003, step 2: the visitor chooses a movie and sees its projections.
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api.js'
import { den, genresText, startOf, when } from '../format.js'
import Poster from '../components/Poster.jsx'
import { ErrorBox } from '../components/Message.jsx'

export default function MovieDetail() {
  const movieId = Number(useParams().id)
  const [movie, setMovie] = useState(null)
  const [projections, setProjections] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([api.movies(), api.projectionsOf(movieId)])
      .then(([movies, list]) => {
        const found = movies.find(m => m.id === movieId)
        if (!found) throw new Error('Movie not found.')
        setMovie(found)
        // Only projections that have not started yet, earliest first.
        setProjections(list.filter(p => startOf(p) > new Date()).sort((a, b) => startOf(a) - startOf(b)))
      })
      .catch(setError)
  }, [movieId])

  if (error) return <ErrorBox error={error} />
  if (!movie) return <p className="muted">Loading…</p>

  return (
    <>
      <Link className="back" to="/">← Now showing</Link>
      <section className="split">
        <Poster movie={movie} big />
        <div>
          <h1>{movie.title}</h1>
          <p className="meta">{genresText(movie)} · {movie.ageRating} · {movie.duration} min</p>
          <p>{movie.description}</p>
          <h2>Projections</h2>
          {projections.length === 0 && <p className="muted">No upcoming projections for this movie.</p>}
          {projections.map(p => (
            <Link key={p.id} className="show" to={`/book/${p.id}`}>
              <span>{when(p)}</span>
              <span>Hall {p.hallId} · {p.projectionType.name}</span>
              <b>from {den(p.basePrice + p.projectionType.extraCharge)} →</b>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

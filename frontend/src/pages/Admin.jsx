// UC0012: the admin adds a movie and schedules a projection for it.
import { useCallback, useEffect, useState } from 'react'
import { api } from '../api.js'
import { den, startOf, when } from '../format.js'
import { ErrorBox, OkBox } from '../components/Message.jsx'
import TimePicker from '../components/TimePicker.jsx'

const AGE_RATINGS = ['G', 'PG', 'PG-13', 'R']

export default function Admin() {
  const [adminId, setAdminId] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [note, setNote] = useState('')
  const [newId, setNewId] = useState(null)

  // Steps 1 and 4: the lists for the forms, plus the schedule.
  const load = useCallback(() => {
    Promise.all([api.genres(), api.halls(), api.projectionTypes(), api.movies(), api.allProjections()])
      .then(([genres, halls, types, movies, schedule]) => setData({ genres, halls, types, movies, schedule }))
      .catch(setError)
  }, [])

  useEffect(load, [load])

  if (error) return <ErrorBox error={error} />
  if (!data) return <p className="muted">Loading…</p>

  // Only projections that have not started yet.
  const now = new Date()
  const upcoming = data.schedule.filter(p => startOf(p) > now)

  return (
    <>
      <h1>Administration</h1>
      <OkBox text={note} />
      <label className="who">Admin ID
        <input type="number" min="1" value={adminId} onChange={e => setAdminId(Number(e.target.value))} />
      </label>
      <div className="layout even">
        <MovieForm genres={data.genres} adminId={adminId}
          onSaved={m => { setNote(`Movie "${m.title}" was saved (#${m.id}). Now schedule a projection.`); setNewId(null); load() }} />
        <ProjectionForm data={data} adminId={adminId}
          onSaved={p => { setNote(`Projection #${p.id} was saved and added to the schedule.`); setNewId(p.id); load() }} />
      </div>

      <h2>Schedule</h2>
      <p className="muted">Upcoming projections only.</p>
      <table>
        <thead>
          <tr><th>#</th><th>Movie</th><th>Showtime</th><th>Hall</th><th>Type</th><th>Price</th></tr>
        </thead>
        <tbody>
          {upcoming.length === 0 && (
            <tr><td colSpan="6">No upcoming projections.</td></tr>
          )}
          {upcoming.map(p => (
            <tr key={p.id} className={p.id === newId ? 'new' : ''}>
              <td>{p.id}</td><td>{p.movie.title}</td><td>{when(p)}</td>
              <td>{p.hallId}</td><td>{p.projectionType.name}</td><td>{den(p.basePrice)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

// Steps 1-3: the movie form.
function MovieForm({ genres, adminId, onSaved }) {
  const empty = { title: '', ageRating: 'PG', duration: '', description: '', genreIds: [] }
  const [form, setForm] = useState(empty)
  const [error, setError] = useState(null)
  const set = (field, value) => setForm({ ...form, [field]: value })

  function toggleGenre(id) {
    set('genreIds', form.genreIds.includes(id) ? form.genreIds.filter(g => g !== id) : [...form.genreIds, id])
  }

  async function submit(e) {
    e.preventDefault()
    setError(null)
    try {
      const movie = await api.addMovie({
        title: form.title.trim(),
        ageRating: form.ageRating,
        description: form.description.trim(),
        duration: Number(form.duration),
        adminId,
        genreIds: form.genreIds
      })
      setForm(empty)
      onSaved(movie)
    } catch (err) {
      setError(err)
    }
  }

  return (
    <form className="panel form" onSubmit={submit}>
      <h2>Add movie</h2>
      <label>Title<input required value={form.title} onChange={e => set('title', e.target.value)} /></label>
      <div className="two">
        <label>Age rating
          <select value={form.ageRating} onChange={e => set('ageRating', e.target.value)}>
            {AGE_RATINGS.map(r => <option key={r}>{r}</option>)}
          </select>
        </label>
        <label>Duration (min)
          <input type="number" min="1" required value={form.duration} onChange={e => set('duration', e.target.value)} />
        </label>
      </div>
      <label>Description<textarea rows="3" value={form.description} onChange={e => set('description', e.target.value)} /></label>
      <fieldset>
        <legend>Genres</legend>
        {genres.map(g => (
          <label className="check" key={g.id}>
            <input type="checkbox" checked={form.genreIds.includes(g.id)} onChange={() => toggleGenre(g.id)} /> {g.name}
          </label>
        ))}
      </fieldset>
      <ErrorBox error={error} />
      <button className="btn">Save movie</button>
    </form>
  )
}

// Steps 4-6: the projection form.
function ProjectionForm({ data, adminId, onSaved }) {
  const empty = {
    movieId: data.movies[0]?.id ?? '', hallId: data.halls[0]?.id ?? '',
    projectionTypeId: data.types[0]?.id ?? '', date: '', startTime: '', basePrice: ''
  }
  const [form, setForm] = useState(empty)
  const [error, setError] = useState(null)
  const set = (field, value) => setForm({ ...form, [field]: value })

  async function submit(e) {
    e.preventDefault()
    setError(null)
    if (!form.startTime) { setError(new Error('Choose a start time.')); return }
    try {
      const projection = await api.addProjection({
        movieId: Number(form.movieId),
        hallId: Number(form.hallId),
        projectionTypeId: Number(form.projectionTypeId),
        date: form.date,
        startTime: form.startTime,
        basePrice: Number(form.basePrice),
        adminId
      })
      onSaved(projection)
    } catch (err) {
      setError(err.status === 409 ? new Error('The hall is already booked at that time.') : err)
    }
  }

  return (
    <form className="panel form" onSubmit={submit}>
      <h2>Add projection</h2>
      <label>Movie
        <select value={form.movieId} onChange={e => set('movieId', e.target.value)}>
          {data.movies.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}
        </select>
      </label>
      <div className="two">
        <label>Hall
          <select value={form.hallId} onChange={e => set('hallId', e.target.value)}>
            {data.halls.map(h => <option key={h.id} value={h.id}>Hall {h.id} ({h.capacity} seats)</option>)}
          </select>
        </label>
        <label>Type
          <select value={form.projectionTypeId} onChange={e => set('projectionTypeId', e.target.value)}>
            {data.types.map(t => <option key={t.id} value={t.id}>{t.name} (+{t.extraCharge})</option>)}
          </select>
        </label>
      </div>
      <div className="two">
        <label>Date<input type="date" required value={form.date} onChange={e => set('date', e.target.value)} /></label>
        <label>Start time
          <TimePicker value={form.startTime} onChange={t => set('startTime', t)} />
        </label>
      </div>
      <label>Base price (MKD)
        <input type="number" min="0" required value={form.basePrice} onChange={e => set('basePrice', e.target.value)} />
      </label>
      <ErrorBox error={error} />
      <button className="btn">Save projection</button>
    </form>
  )
}

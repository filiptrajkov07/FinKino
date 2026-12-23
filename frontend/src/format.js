// Small helpers for showing dates, prices and genres.
export function startOf(p) {
  return new Date(`${p.date}T${p.startTime}`)
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function when(p) {
  const d = startOf(p)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `${DAYS[d.getDay()]}, ${dd}.${mm}.${d.getFullYear()} · ${p.startTime.slice(0, 5)}`
}

export function den(n) {
  return `${Number(n).toLocaleString('en-US')} MKD`
}

export function genresText(movie) {
  return (movie.genres || []).map(g => g.name).join(' · ') || 'No genre'
}

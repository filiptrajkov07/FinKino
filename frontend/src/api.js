// All calls to the Spring Boot backend.
const ERRORS = {
  400: 'Please check the entered data.',
  404: 'Record not found.',
  409: 'Not possible: something changed (seat taken, ticket already paid or deadline passed).'
}

async function call(method, path, body) {
  const options = { method, headers: {} }
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json'
    options.body = JSON.stringify(body)
  }
  let res
  try {
    res = await fetch('/api/' + path, options)
  } catch {
    throw new Error('The server is not responding. Is Spring Boot running?')
  }
  if (!res.ok) {
    let message = ERRORS[res.status] || 'Server error.'
    try {
      const data = await res.json()
      if (data.message) message = data.message
    } catch { /* no JSON body */ }
    const err = new Error(message)
    err.status = res.status
    throw err
  }
  return res.json()
}

export const api = {
  // UC0003
  movies: () => call('GET', 'movies'),
  projectionsOf: movieId => call('GET', `movies/${movieId}/projections`),
  allProjections: () => call('GET', 'projections'),
  seats: projectionId => call('GET', `projections/${projectionId}/seats`),
  reserve: (visitorId, projectionId, seats) =>
    call('POST', 'tickets/many', { visitorId, projectionId, seats }),
  pay: (ticketIds, method) => call('POST', 'tickets/pay', { ticketIds, method }),
  // UC0005
  myTickets: visitorId => call('GET', `tickets?visitorId=${visitorId}`),
  cancel: ticketId => call('POST', `tickets/${ticketId}/cancel`),
  // UC0012
  genres: () => call('GET', 'genres'),
  halls: () => call('GET', 'halls'),
  projectionTypes: () => call('GET', 'projection-types'),
  addMovie: movie => call('POST', 'admin/movies', movie),
  addProjection: projection => call('POST', 'admin/projections', projection)
}

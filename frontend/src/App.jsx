import { useState } from 'react'
import { NavLink, Link, Route, Routes } from 'react-router-dom'
import Movies from './pages/Movies.jsx'
import MovieDetail from './pages/MovieDetail.jsx'
import Booking from './pages/Booking.jsx'
import MyTickets from './pages/MyTickets.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  // No login: the visitor id is chosen here and remembered in the browser.
  const [visitorId, setVisitorId] = useState(() => Number(localStorage.getItem('finkino-visitor')) || 6)

  function changeVisitor(e) {
    const id = Number(e.target.value)
    setVisitorId(id)
    localStorage.setItem('finkino-visitor', id)
  }

  return (
    <>
      <header>
        <nav>
          <Link className="brand" to="/">Fin<span>Kino</span></Link>
          <NavLink to="/" end>Movies</NavLink>
          <NavLink to="/tickets">My tickets</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <label className="who">Visitor ID
            <input type="number" min="1" value={visitorId} onChange={changeVisitor} />
          </label>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/book/:id" element={<Booking visitorId={visitorId} />} />
          <Route path="/tickets" element={<MyTickets visitorId={visitorId} />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </>
  )
}

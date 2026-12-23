// UC0005: the visitor's tickets for upcoming projections, and cancelling one.
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'
import { den, startOf, when } from '../format.js'
import { ErrorBox, OkBox } from '../components/Message.jsx'

const CANCEL_HOURS = 2
const canCancel = t => Date.now() <= startOf(t.projection).getTime() - CANCEL_HOURS * 3600 * 1000

export default function MyTickets({ visitorId }) {
  const [tickets, setTickets] = useState(null)
  const [error, setError] = useState(null)
  const [note, setNote] = useState('')
  const [toCancel, setToCancel] = useState(null)

  // Step 1: tickets for upcoming projections.
  const load = useCallback(() => {
    setError(null)
    api.myTickets(visitorId).then(setTickets).catch(setError)
  }, [visitorId])

  useEffect(load, [load])

  return (
    <>
      <h1>My tickets</h1>
      <p className="muted">Tickets for upcoming projections for visitor {visitorId}.</p>
      <OkBox text={note} />
      <ErrorBox error={error} />
      {tickets === null && !error && <p className="muted">Loading…</p>}
      {tickets && tickets.length === 0 && (
        <>
          <p>You have no tickets for upcoming projections.</p>
          <Link className="btn" to="/">Browse movies</Link>
        </>
      )}
      {tickets && tickets.map(t => (
        <section className="ticket" key={t.id}>
          <div>
            <small className="eyebrow">#{t.id} · {t.status === 'paid' ? 'Paid' : 'Reserved'}</small>
            <h3>{t.projection.movie.title}</h3>
            <p>{when(t.projection)} · Hall {t.hallId} · {t.projection.projectionType.name}</p>
            <p className="muted">Row {t.row}, seat {t.number} · {den(t.price)}</p>
          </div>
          {canCancel(t)
            ? <button className="btn ghost" onClick={() => setToCancel(t)}>Cancel</button>
            : <span className="muted">Cancellation deadline has passed</span>}
        </section>
      ))}
      {toCancel && (
        <CancelDialog ticket={toCancel} onClose={() => setToCancel(null)}
          onDone={text => { setToCancel(null); setNote(text); load() }} />
      )}
    </>
  )
}

// Step 3: confirmation with the amount that will be refunded.
function CancelDialog({ ticket, onClose, onDone }) {
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const refund = ticket.status === 'paid' ? ticket.price : 0

  async function confirm() {
    setBusy(true)
    try {
      // Steps 4-6: cancelled, refunded if paid, the seat becomes free.
      await api.cancel(ticket.id)
      onDone(`Ticket #${ticket.id} was cancelled${refund ? ` and ${den(refund)} was refunded.` : '.'} The seat is free again.`)
    } catch (err) {
      setError(err)
      setBusy(false)
    }
  }

  return (
    <div className="overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="cancel-title">
        <button className="close" aria-label="Close" onClick={onClose}>×</button>
        <h2 id="cancel-title">Cancel this ticket?</h2>
        <p><b>{ticket.projection.movie.title}</b><br />
          {when(ticket.projection)} · Row {ticket.row}, seat {ticket.number}</p>
        <p className="refund"><b>{refund}</b> MKD will be refunded.</p>
        <ErrorBox error={error} />
        <div className="actions">
          <button className="btn" disabled={busy} onClick={confirm}>Yes, cancel</button>
          <button className="btn ghost" onClick={onClose}>Back</button>
        </div>
      </div>
    </div>
  )
}

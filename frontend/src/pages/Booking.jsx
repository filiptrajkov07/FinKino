// UC0003, steps 3-10: pick seats on the map, reservation, payment, confirmation.
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api.js'
import { den, when } from '../format.js'
import Steps from '../components/Steps.jsx'
import { ErrorBox } from '../components/Message.jsx'

const seatKey = s => `${s.row}-${s.number}`

export default function Booking({ visitorId }) {
  const projectionId = Number(useParams().id)
  const [projection, setProjection] = useState(null)
  const [seats, setSeats] = useState([])
  const [step, setStep] = useState(0)        // 0 seats, 1 payment, 2 done
  const [chosen, setChosen] = useState([])
  const [tickets, setTickets] = useState([])
  const [error, setError] = useState(null)

  async function loadSeats() {
    const list = await api.seats(projectionId)
    setSeats(list.sort((a, b) => a.row - b.row || a.number - b.number))
  }

  useEffect(() => {
    api.allProjections()
      .then(all => {
        const p = all.find(x => x.id === projectionId)
        if (!p) throw new Error('Projection not found.')
        setProjection(p)
        return loadSeats()
      })
      .catch(setError)
  }, [projectionId])

  if (!projection) return error ? <ErrorBox error={error} /> : <p className="muted">Loading…</p>

  return (
    <>
      <Link className="back" to={`/movie/${projection.movie.id}`}>← Projections</Link>
      <h1>{projection.movie.title}</h1>
      <p className="meta">{when(projection)} · Hall {projection.hallId} · {projection.projectionType.name}</p>
      <Steps current={step} />

      {step === 0 && (
        <ChooseSeats seats={seats} chosen={chosen} setChosen={setChosen}
          error={error}
          onReserve={async () => {
            // Step 6: one request saves all chosen seats as "reserved" tickets.
            setError(null)
            try {
              const saved = await api.reserve(visitorId, projectionId,
                chosen.map(s => ({ row: s.row, number: s.number })))
              setTickets(saved)
              setStep(1)
            } catch (err) {
              setError(err)
              if (err.status === 409) { setChosen([]); await loadSeats() }
            }
          }} />
      )}
      {step === 1 && (
        <Payment tickets={tickets} error={error}
          onPay={async method => {
            // Step 9: one payment for all tickets. Card details are not sent.
            setError(null)
            try {
              const paid = await api.pay(tickets.map(t => t.id), method)
              setTickets(paid)
              setStep(2)
            } catch (err) {
              setError(err)
            }
          }} />
      )}
      {step === 2 && <Done tickets={tickets} />}
    </>
  )
}

// Steps 3-5: the hall with free and taken seats. As many seats as you click, that many tickets.
function ChooseSeats({ seats, chosen, setChosen, error, onReserve }) {
  const [busy, setBusy] = useState(false)
  const rows = [...new Set(seats.map(s => s.row))]
  const picked = new Set(chosen.map(seatKey))
  const total = chosen.reduce((sum, s) => sum + s.price, 0)

  function toggle(seat) {
    if (picked.has(seatKey(seat))) setChosen(chosen.filter(s => seatKey(s) !== seatKey(seat)))
    else setChosen([...chosen, seat])
  }

  if (seats.length && seats.every(s => s.taken)) return <p className="error">All seats are taken.</p>

  return (
    <div className="layout">
      <section className="panel">
        <div className="screen">SCREEN</div>
        {rows.map(r => (
          <div className="row" key={r}>
            <span>Row {r}</span>
            {seats.filter(s => s.row === r).map(s => (
              <button key={seatKey(s)} disabled={s.taken}
                className={`seat ${s.seatType.toLowerCase()}${picked.has(seatKey(s)) ? ' picked' : ''}`}
                title={`${s.seatType} · ${den(s.price)}`} onClick={() => toggle(s)}>
                {s.taken ? '×' : s.number}
              </button>
            ))}
          </div>
        ))}
        <p className="legend">
          <span className="seat"></span> Free <span className="seat picked"></span> Selected
          <span className="seat taken">×</span> Taken
        </p>
      </section>
      <aside className="panel">
        <h2>Your selection</h2>
        <p className="muted">{chosen.length ? `Selected seats: ${chosen.length}` : 'Click the seats you want.'}</p>
        {chosen.map(s => (
          <div className="line" key={seatKey(s)}>
            <span>Row {s.row}, seat {s.number} · {s.seatType}</span><b>{den(s.price)}</b>
          </div>
        ))}
        <div className="line total"><span>Total</span><b>{den(total)}</b></div>
        <ErrorBox error={error} />
        <button className="btn" disabled={chosen.length === 0 || busy}
          onClick={async () => { setBusy(true); await onReserve(); setBusy(false) }}>
          Reserve
        </button>
      </aside>
    </div>
  )
}

// Steps 7-8: choose how to pay, enter the details, confirm.
function Payment({ tickets, error, onPay }) {
  const [method, setMethod] = useState('card')
  const [busy, setBusy] = useState(false)
  const total = tickets.reduce((sum, t) => sum + t.price, 0)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    await onPay(method)
    setBusy(false)
  }

  return (
    <form className="layout" onSubmit={submit}>
      <section className="panel form">
        <h2>Payment</h2>
        <p className="muted">
          Your tickets are reserved ({tickets.map(t => `#${t.id}`).join(', ')}). Payment is simulated.
        </p>
        <div className="count">
          <button type="button" className={method === 'card' ? 'pill on' : 'pill'} onClick={() => setMethod('card')}>Card</button>
          <button type="button" className={method === 'cash' ? 'pill on' : 'pill'} onClick={() => setMethod('cash')}>Cash</button>
        </div>
        {method === 'card' ? (
          <>
            <label>Name on card<input required autoComplete="off" placeholder="Full name" /></label>
            <label>Card number<input required inputMode="numeric" autoComplete="off" pattern="[0-9 ]{12,19}" placeholder="4111 1111 1111 1111" /></label>
            <div className="two">
              <label>Expiry date<input required autoComplete="off" pattern="[0-9]{2}/[0-9]{2}" placeholder="MM/YY" /></label>
              <label>CVC<input required autoComplete="off" inputMode="numeric" pattern="[0-9]{3,4}" placeholder="123" /></label>
            </div>
          </>
        ) : (
          <p className="muted">You pay at the counter before the projection.</p>
        )}
      </section>
      <aside className="panel">
        <h2>Order</h2>
        {tickets.map(t => (
          <div className="line" key={t.id}><span>Row {t.row}, seat {t.number}</span><b>{den(t.price)}</b></div>
        ))}
        <div className="line total"><span>Total</span><b>{den(total)}</b></div>
        <ErrorBox error={error} />
        <button className="btn" disabled={busy}>Confirm payment</button>
      </aside>
    </form>
  )
}

// Step 10: confirmation.
function Done({ tickets }) {
  const total = tickets.reduce((sum, t) => sum + t.price, 0)
  return (
    <section className="panel narrow done">
      <div className="check">✓</div>
      <h2>Purchase successful</h2>
      <p className="muted">Payment #{tickets[0].paymentId}</p>
      {tickets.map(t => (
        <div className="line" key={t.id}>
          <span>Ticket #{t.id} · Row {t.row}, seat {t.number}</span><b>{den(t.price)}</b>
        </div>
      ))}
      <div className="line total"><span>Total paid</span><b>{den(total)}</b></div>
      <Link className="btn" to="/tickets">My tickets →</Link>
    </section>
  )
}

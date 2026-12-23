// Shows which step of buying a ticket the visitor is on.
const NAMES = ['Seats', 'Payment', 'Confirmation']

export default function Steps({ current }) {
  return (
    <ol className="steps">
      {NAMES.map((name, i) => (
        <li key={name} className={i < current ? 'done' : i === current ? 'now' : ''}>{name}</li>
      ))}
    </ol>
  )
}

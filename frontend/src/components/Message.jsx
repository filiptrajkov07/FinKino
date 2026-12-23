export function ErrorBox({ error }) {
  if (!error) return null
  return <p className="error" role="alert">{error.message || error}</p>
}

export function OkBox({ text }) {
  if (!text) return null
  return <p className="ok" role="status">{text}</p>
}

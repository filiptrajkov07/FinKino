// A 24h time picker: click the field, pick the hour and the minutes.
import { useEffect, useRef, useState } from 'react'

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))

export default function TimePicker({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const [h, m] = value ? value.split(':') : ['', '']

  // Close when clicking outside.
  useEffect(() => {
    const close = e => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  // Scroll the chosen hour and minute into view when it opens.
  useEffect(() => {
    if (open) box.current.querySelectorAll('.tp-col .on').forEach(el => el.scrollIntoView({ block: 'center' }))
  }, [open])

  return (
    <div className="tp" ref={box}>
      <button type="button" className={`tp-field${value ? '' : ' empty'}`} onClick={() => setOpen(!open)}>
        {value || '--:--'}
      </button>
      {open && (
        <div className="tp-pop">
          <div className="tp-col">
            <small>Hour</small>
            {HOURS.map(x => (
              <button type="button" key={x} className={x === h ? 'on' : ''}
                onClick={() => onChange(`${x}:${m || '00'}`)}>{x}</button>
            ))}
          </div>
          <div className="tp-col">
            <small>Min</small>
            {MINUTES.map(x => (
              <button type="button" key={x} className={x === m ? 'on' : ''}
                onClick={() => { onChange(`${h || '20'}:${x}`); setOpen(false) }}>{x}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

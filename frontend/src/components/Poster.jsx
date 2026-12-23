// A poster made from the title, so we need no images.
export default function Poster({ movie, big = false }) {
  const hue = (Number(movie.id) * 47) % 360
  return (
    <div className={big ? 'poster big' : 'poster'} style={{ '--h': hue }}>
      <span>{movie.title}</span>
    </div>
  )
}

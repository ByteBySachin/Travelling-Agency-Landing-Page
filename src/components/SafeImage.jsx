const DEFAULT_FALLBACK =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23f97316'/><stop offset='50%' stop-color='%230ea5e9'/><stop offset='100%' stop-color='%231e293b'/></linearGradient></defs><rect width='1200' height='800' fill='url(%23g)'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='56' font-family='Arial, sans-serif'>Incredible India</text></svg>"

function SafeImage({ src, fallbackSrc = DEFAULT_FALLBACK, alt, className, loading }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = fallbackSrc
      }}
    />
  )
}

export default SafeImage

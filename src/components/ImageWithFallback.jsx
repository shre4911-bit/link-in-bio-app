import { useEffect, useState } from 'react'
import { Image } from 'lucide-react'

export default function ImageWithFallback({ src, alt, className = '', ...props }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  if (!src || failed) {
    return (
      <span className={`image-fallback ${className}`} aria-label={alt || 'Image unavailable'} {...props}>
        <Image size={24} strokeWidth={1.5} />
      </span>
    )
  }

  return <img src={src} alt={alt || ''} className={className} loading="lazy" onError={() => setFailed(true)} {...props} />
}

import { useState } from 'react'
import type { Photo } from '../data/birthdayContent'
import { asset } from '../lib/asset'

interface Props {
  photo: Photo
  className?: string
  imgClassName?: string
  /** Load immediately (for photos at the top of the page). */
  eager?: boolean
}

/** One photograph. Never shows a broken image: falls back to a soft gradient. */
export default function PhotoFrame({ photo, className = '', imgClassName = '', eager }: Props) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-champagne ${className}`}>
      {failed ? (
        <div
          role="img"
          aria-label={photo.alt}
          className="absolute inset-0 grid place-items-center bg-gradient-to-br from-blush to-champagne text-sm text-muted"
        >
          Photo coming soon
        </div>
      ) : (
        <img
          src={asset(photo.src)}
          alt={photo.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}

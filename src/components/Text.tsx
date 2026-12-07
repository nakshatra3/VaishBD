import { Fragment } from 'react'

/**
 * Renders text from birthdayContent.ts. Anything written [in square brackets]
 * is a placeholder and gets a soft dashed style so it is easy to spot.
 */
export default function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <span key={i} className="placeholder-text" title="Placeholder — edit in src/data/birthdayContent.ts">
            {part.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

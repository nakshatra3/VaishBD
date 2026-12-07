import Text from './Text'

interface Props {
  greeting: string
  paragraphs: string[]
  signOff: string
  signature: string
  className?: string
}

/** A handwritten-style letter on soft paper. */
export default function Letter({ greeting, paragraphs, signOff, signature, className = '' }: Props) {
  return (
    <article className={`paper relative rounded-sm border border-gold/25 px-7 py-9 shadow-[0_25px_50px_-30px_rgb(90_31_42/0.45)] md:px-10 md:py-11 ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 37px, rgb(179 143 85 / 0.25) 37px 38px)', backgroundPosition: '0 30px' }}
      />
      <div className="relative font-hand text-[1.55rem] leading-[38px] text-ink md:text-[1.7rem]">
        <p className="text-burgundy">{greeting}</p>
        {paragraphs.map((p, i) => (
          <p key={i} className="mt-[38px]">
            <Text>{p}</Text>
          </p>
        ))}
        <p className="mt-[38px]">{signOff}</p>
        <p className="text-[2rem] text-burgundy">{signature}</p>
      </div>
    </article>
  )
}

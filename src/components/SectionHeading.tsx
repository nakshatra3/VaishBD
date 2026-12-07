import FadeIn from './FadeIn'
import Text from './Text'

interface Props {
  kicker?: string
  title: string
  intro?: string
  light?: boolean
}

export default function SectionHeading({ kicker, title, intro, light }: Props) {
  return (
    <FadeIn className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      {kicker && <p className={`font-hand text-2xl md:text-[1.7rem] ${light ? 'text-gold-soft' : 'text-gold'}`}>{kicker}</p>}
      <h2 className={`mt-1 text-[2.4rem] font-medium md:text-[3.4rem] ${light ? 'text-ivory' : 'text-wine'}`}>{title}</h2>
      <div className={`ornament mx-auto mt-5 w-40 ${light ? 'text-gold-soft' : ''}`} aria-hidden="true">
        <span className="text-xs">✦</span>
      </div>
      {intro && (
        <p className={`mx-auto mt-5 max-w-xl ${light ? 'text-ivory/80' : 'text-muted'}`}>
          <Text>{intro}</Text>
        </p>
      )}
    </FadeIn>
  )
}

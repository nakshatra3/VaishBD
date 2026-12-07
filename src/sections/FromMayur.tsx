import { mayur } from '../data/birthdayContent'
import FadeIn from '../components/FadeIn'
import Letter from '../components/Letter'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

/** Section 7 — a small, proportionate tribute from Mayur. */
export default function FromMayur() {
  return (
    <section id="mayur" className="relative overflow-hidden bg-blush/45 py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading kicker={mayur.kicker} title={mayur.title} />

        <div className="grid items-start gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <FadeIn>
            <div className="relative mx-auto max-w-xs md:max-w-none">
              <PhotoFrame photo={mayur.photo} className="aspect-[4/5] rounded-t-full shadow-[0_30px_60px_-30px_rgb(90_31_42/0.55)]" />
            </div>
            <ol className="mt-8 space-y-4">
              {mayur.moments.map((m, i) => (
                <li key={i} className="flex items-baseline gap-4 border-b border-burgundy/15 pb-3">
                  <span className="w-20 shrink-0 font-serif text-gold italic">
                    <Text>{m.when}</Text>
                  </span>
                  <span className="text-ink/85">
                    <Text>{m.text}</Text>
                  </span>
                </li>
              ))}
            </ol>
          </FadeIn>

          <FadeIn delay={0.15}>
            <Letter {...mayur.letter} />
            <p className="mt-10 text-center font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-snug text-wine italic">
              <Text>{mayur.shortMessage}</Text>
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

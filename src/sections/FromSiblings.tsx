import { Smile, Sprout } from 'lucide-react'
import { siblings } from '../data/birthdayContent'
import FadeIn from '../components/FadeIn'
import Letter from '../components/Letter'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

/** Section 8 — one combined tribute from Nakshatra and Prerna. */
export default function FromSiblings() {
  const [big, ...small] = siblings.photos
  return (
    <section id="siblings" className="relative bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading kicker={siblings.kicker} title={siblings.title} />

        {/* photo collage */}
        <FadeIn>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-[1.6fr_1fr] md:grid-rows-2 md:gap-4">
            {big && (
              <figure className="col-span-2 md:col-span-1 md:row-span-2">
                <PhotoFrame photo={big} className="aspect-[3/2] h-full rounded-2xl md:aspect-auto" />
              </figure>
            )}
            {small.map((p, i) => (
              <figure key={i}>
                <PhotoFrame photo={p} className="aspect-square rounded-2xl md:aspect-[4/3]" />
              </figure>
            ))}
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-14">
          <FadeIn>
            <h3 className="flex items-center gap-3 text-[1.9rem] text-wine">
              <Sprout size={22} className="text-gold" aria-hidden="true" /> {siblings.labels.childhood}
            </h3>
            <ul className="mt-4 space-y-3">
              {siblings.childhoodMemories.map((m, i) => (
                <li key={i} className="border-l-2 border-gold/40 pl-4 text-ink/85">
                  <Text>{m}</Text>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 flex items-center gap-3 text-[1.9rem] text-wine">
              <Smile size={22} className="text-gold" aria-hidden="true" /> {siblings.labels.funny}
            </h3>
            <ul className="mt-4 space-y-3">
              {siblings.funnyMoments.map((m, i) => (
                <li key={i} className="border-l-2 border-rose/60 pl-4 text-ink/85">
                  <Text>{m}</Text>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.15}>
            <Letter {...siblings.letter} />
          </FadeIn>
        </div>

        <FadeIn className="mt-14 text-center">
          <p className="mx-auto max-w-2xl font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-snug text-wine italic">
            <Text>{siblings.wish}</Text>
          </p>
          <p className="mt-3 font-hand text-2xl text-gold">{siblings.names}</p>
        </FadeIn>
      </div>
    </section>
  )
}

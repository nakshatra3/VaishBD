import { wishes } from '../data/birthdayContent'
import FadeIn from '../components/FadeIn'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

/** Section 9 — wishes from family and friends. */
export default function Wishes() {
  return (
    <section id="wishes" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading kicker={wishes.kicker} title={wishes.title} intro={wishes.intro} />

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {wishes.messages.map((w, i) => (
            <FadeIn key={i} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <figure className="paper rounded-2xl border border-gold/20 p-7 shadow-[0_18px_36px_-28px_rgb(90_31_42/0.5)]">
                <span aria-hidden="true" className="font-serif text-5xl leading-none text-rose">&ldquo;</span>
                <blockquote className="-mt-3 font-serif text-[1.3rem] leading-snug text-ink">
                  <Text>{w.message}</Text>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {w.photo && <PhotoFrame photo={w.photo} className="h-12 w-12 shrink-0 rounded-full" />}
                  <span>
                    <span className="block font-medium text-wine">
                      <Text>{w.name}</Text>
                    </span>
                    <span className="block text-sm text-muted">
                      <Text>{w.relation}</Text>
                    </span>
                  </span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

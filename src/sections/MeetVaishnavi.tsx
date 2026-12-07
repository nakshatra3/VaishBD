import { motion } from 'framer-motion'
import { Feather, Flower2, Quote, Sparkles, Star, Sun } from 'lucide-react'
import { meet } from '../data/birthdayContent'
import FadeIn from '../components/FadeIn'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

const qualityIcons = [Sparkles, Sun, Star, Flower2]

/** Section 3 — the heart of the website. */
export default function MeetVaishnavi() {
  return (
    <section id="meet" className="relative bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading kicker={meet.kicker} title={meet.title} />

        {/* Portrait + introduction */}
        <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <FadeIn className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <PhotoFrame photo={meet.portrait} className="aspect-[4/5] rounded-[2px] shadow-[0_30px_60px_-30px_rgb(90_31_42/0.5)]" />
            <motion.div
              initial={{ opacity: 0, rotate: 0, y: 20 }}
              whileInView={{ opacity: 1, rotate: 4, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-3 -bottom-10 w-[46%] border-[7px] border-ivory bg-ivory shadow-xl md:-right-10"
            >
              <PhotoFrame photo={meet.candid} className="aspect-square" />
            </motion.div>
          </FadeIn>

          <div className="pt-6 lg:pt-0">
            <FadeIn>
              <p className="font-serif text-[clamp(1.45rem,2.6vw,2rem)] leading-snug text-ink">
                <Text>{meet.intro}</Text>
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <figure className="mt-10 flex gap-4 border-l border-gold/50 pl-6">
                <Quote size={28} className="shrink-0 text-gold" aria-hidden="true" />
                <blockquote className="font-hand text-[2rem] leading-tight text-burgundy">
                  <Text>{meet.quote}</Text>
                </blockquote>
              </figure>
            </FadeIn>
          </div>
        </div>

        {/* Qualities */}
        <div className="mt-28 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {meet.qualities.map((q, i) => {
            const Icon = qualityIcons[i % qualityIcons.length]
            return (
              <FadeIn key={i} delay={i * 0.1} className="h-full">
                <article className="paper h-full rounded-2xl border border-gold/20 p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgb(90_31_42/0.4)]">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-blush/70 text-burgundy">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[1.6rem] font-medium text-wine">{q.title}</h3>
                  <p className="mt-2 text-ink/75">
                    <Text>{q.text}</Text>
                  </p>
                </article>
              </FadeIn>
            )
          })}
        </div>

        {/* Interests, favourites, achievements */}
        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <FadeIn>
              <h3 className="text-[2rem] text-wine">{meet.labels.interests}</h3>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {meet.interests.map((item, i) => (
                  <li key={i} className="rounded-full border border-burgundy/20 bg-ivory px-4 py-2 text-[0.95rem]">
                    <Text>{item}</Text>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h3 className="mt-14 text-[2rem] text-wine">{meet.labels.favourites}</h3>
              <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {meet.favourites.map((f, i) => (
                  <div key={i} className="flex items-baseline gap-3 border-b border-gold/25 py-3">
                    <dt className="shrink-0 text-sm text-muted">{f.label}</dt>
                    <dd className="ml-auto text-right font-serif text-lg">
                      <Text>{f.value}</Text>
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <h3 className="text-[2rem] text-wine">{meet.labels.achievements}</h3>
            <ol className="mt-6 space-y-0">
              {meet.achievements.map((a, i) => (
                <li key={i} className="grid grid-cols-[5.5rem_1fr] gap-5 border-b border-gold/25 py-6 first:pt-2">
                  <span className="font-serif text-2xl text-gold">
                    <Text>{a.year}</Text>
                  </span>
                  <div>
                    <p className="font-serif text-xl text-ink">
                      <Text>{a.title}</Text>
                    </p>
                    <p className="mt-1 text-ink/70">
                      <Text>{a.text}</Text>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </FadeIn>
        </div>

        {/* Little things */}
        <FadeIn className="mt-24">
          <div className="relative overflow-hidden rounded-3xl bg-burgundy px-7 py-12 text-ivory md:px-14 md:py-16">
            <div aria-hidden="true" className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-rose/25 blur-2xl" />
            <h3 className="relative text-[2.2rem] text-gold-soft md:text-[2.6rem]">{meet.labels.littleThings}</h3>
            <ul className="relative mt-8 grid gap-x-12 gap-y-5 md:grid-cols-2">
              {meet.littleThings.map((t, i) => (
                <li key={i} className="flex gap-3">
                  <Feather size={18} className="mt-1.5 shrink-0 text-gold-soft" aria-hidden="true" />
                  <span className="font-hand text-[1.6rem] leading-snug text-ivory [&_.placeholder-text]:text-ivory/70">
                    <Text>{t}</Text>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

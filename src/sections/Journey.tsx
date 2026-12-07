import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { journey } from '../data/birthdayContent'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

/** Section 4 — an expandable timeline of her life. */
export default function Journey() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="journey" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading kicker={journey.kicker} title={journey.title} intro={journey.intro} />

        <ol className="relative">
          {/* the line */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0 md:left-1/2"
          />
          {journey.milestones.map((m, i) => {
            const isOpen = open === i
            const right = i % 2 === 1
            const storyId = `journey-story-${i}`
            return (
              <li key={i} className="relative mb-14 pl-10 last:mb-0 md:mb-20 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                {/* dot */}
                <motion.span
                  aria-hidden="true"
                  className="absolute top-3 left-[5px] h-[13px] w-[13px] rounded-full border-2 border-gold bg-ivory md:left-1/2 md:-ml-[6.5px]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />

                <motion.div
                  className={right ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}
                  initial={{ opacity: 0, x: right ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-lg text-gold italic">
                    <Text>{m.period}</Text>
                  </p>
                  <h3 className="mt-1 text-[2rem] text-wine md:text-[2.3rem]">{m.title}</h3>
                  <p className="mt-2 text-ink/75">
                    <Text>{m.summary}</Text>
                  </p>

                  <PhotoFrame photo={m.photo} className="mt-5 aspect-[3/2] rounded-xl shadow-[0_20px_40px_-25px_rgb(90_31_42/0.45)]" />

                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={storyId}
                    className={`mt-4 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-burgundy ${right ? '' : 'md:flex-row-reverse'}`}
                  >
                    {isOpen ? 'Show less' : 'Read the story'}
                    <ChevronDown size={16} className={`transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <div
                    id={storyId}
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="paper mt-2 rounded-xl border border-gold/20 p-5 text-left font-serif text-lg leading-relaxed">
                        <Text>{m.story}</Text>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

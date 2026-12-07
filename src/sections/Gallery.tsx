import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2, Play } from 'lucide-react'
import { gallery } from '../data/birthdayContent'
import Lightbox, { type LightboxItem } from '../components/Lightbox'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'

const ALL = 'All'

/** Section 5 — filterable photo gallery with lightbox and slideshow. */
export default function Gallery() {
  const [filter, setFilter] = useState(ALL)
  const [viewer, setViewer] = useState<{ index: number; autoplay: boolean } | null>(null)

  const all = useMemo<LightboxItem[]>(
    () => gallery.categories.flatMap((c) => c.photos.map((p) => ({ ...p, category: c.name }))),
    [],
  )
  const items = filter === ALL ? all : all.filter((p) => p.category === filter)
  const tabs = [ALL, ...gallery.categories.map((c) => c.name)]

  return (
    <section id="gallery" className="relative bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading kicker={gallery.kicker} title={gallery.title} intro={gallery.intro} />

        <div className="mb-10 flex flex-col items-center gap-5">
          <div className="scroll-row -mx-5 flex w-[calc(100%+2.5rem)] gap-2 px-5 md:mx-0 md:w-auto md:flex-wrap md:justify-center md:px-0" role="tablist" aria-label="Photo categories">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={filter === t}
                onClick={() => setFilter(t)}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-[0.92rem] transition ${
                  filter === t
                    ? 'border-burgundy bg-burgundy text-ivory'
                    : 'border-burgundy/20 bg-ivory text-ink/80 hover:border-burgundy/50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => items.length && setViewer({ index: 0, autoplay: true })}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-medium text-burgundy underline decoration-gold/50 underline-offset-4 transition hover:decoration-burgundy"
          >
            <Play size={16} /> Play as a slideshow
          </button>
        </div>

        <motion.div
          key={filter}
          className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((p, i) => (
            <figure key={p.src} className="mb-3 break-inside-avoid md:mb-5">
              <button
                type="button"
                onClick={() => setViewer({ index: i, autoplay: false })}
                className="group relative block w-full overflow-hidden rounded-xl text-left"
                aria-label={`Open photo: ${p.alt}`}
              >
                <PhotoFrame
                  photo={p}
                  className={i % 3 === 0 ? 'aspect-[4/5]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[3/2]'}
                  imgClassName="transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-wine/70 via-wine/0 to-transparent p-3 text-ivory opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-serif text-lg italic">{p.category}</span>
                  <Maximize2 size={16} aria-hidden="true" />
                </span>
              </button>
              {p.caption && (
                <figcaption className="mt-2 px-1 text-sm text-muted">
                  <Text>{p.caption}</Text>
                </figcaption>
              )}
            </figure>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {viewer && (
          <Lightbox
            key="lightbox"
            items={items}
            index={viewer.index}
            autoplay={viewer.autoplay}
            seconds={gallery.slideshowSeconds}
            onIndex={(index) => setViewer((v) => (v ? { ...v, index } : v))}
            onClose={() => setViewer(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

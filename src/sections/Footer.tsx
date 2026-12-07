import { site } from '../data/birthdayContent'

export default function Footer() {
  const [a, b, c] = site.from
  return (
    <footer className="bg-wine pb-24 text-center text-sm text-ivory/55">
      <div className="ornament mx-auto mb-6 w-24 text-gold-soft/60" aria-hidden="true">
        <span className="text-[10px]">✦</span>
      </div>
      Made with love for {site.name} by {a}, {b} &amp; {c}
    </footer>
  )
}

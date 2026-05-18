import { SOCIAL_LINKS } from '../data/constants'

export default function CtaSection() {
  const filteredLinks = SOCIAL_LINKS.filter((link) =>
    ['Instagram', 'WhatsApp', 'E-mail'].includes(link.label)
  )

  return (
    <section className="py-24 px-6 text-center  ">
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
          Descubra o prazer de criar com as próprias mãos
        </h2>
        <p className="text-xl text-on-surface-variant">
          Junte-se à nossa comunidade e comece sua jornada artística hoje mesmo.
        </p>
        <div className="pt-4 flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {filteredLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-12 h-12 flex items-center justify-center text-primary bg-primary/5 hover:bg-primary/10 rounded-full transition-colors shadow-sm"
              >
                <span className="scale-125">{icon}</span>
              </a>
            ))}
          </div>
          <button className="bg-primary text-white px-12 py-6 rounded-full font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all">
            Entrar para as aulas
          </button>
        </div>
      </div>
    </section>
  )
}

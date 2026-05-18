export default function BenefitsSection() {
  return (
    <section id="beneficios" className="py-xl">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary">
            Por que escolher o Ateliê?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-md md:grid-rows-2">
          {/* Card Principal */}
          <div className="md:col-span-2 md:row-span-2 bg-primary-fixed/30 p-lg watercolor-shadow flex flex-col justify-center border border-outline-variant/30">
            <span className="material-symbols-outlined text-primary text-5xl mb-md">spa</span>
            <h4 className="font-headline-md text-headline-md text-primary mb-md">
              Pausa e Bem-estar
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant">
              No Ateliê, o tempo corre devagar. Cada processo é uma meditação ativa, 
              permitindo que você se reconecte com sua calma interior através do trabalho manual.
            </p>
          </div>

          {/* Card Expressão Livre */}
          <div className="md:col-span-2 bg-primary-fixed/30 rounded-2xl p-md flex items-center gap-md">
            <span className="material-symbols-outlined text-primary text-4xl">auto_fix_high</span>
            <div>
              <h4 className="font-label-md text-label-md text-on-primary-fixed-variant">
                Expressão Livre
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Sem julgamentos, apenas a liberdade de criar.
              </p>
            </div>
          </div>

          {/* Card Conexão Real */}
          <div className="md:col-span-2 bg-primary-fixed/30 rounded-2xl p-md flex items-center gap-md">
            <span className="material-symbols-outlined text-primary text-4xl">groups</span>
            <div>
              <h4 className="font-label-md text-label-md text-on-primary-fixed-variant">
                Conexão Real
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Crie laços profundos com sua família e comunidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import HERO_IMAGE from '../images/hero-img.jpeg';
import icon from '../images/icon.png';

export default function HeroSection() {
  return (
    <section className="relative px-6 py-16 md:py-24 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-32">
  
        <div className="flex-1 space-y-6 text-center">
          <img src={icon} className="w-44 m-auto" />
          
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight text-balance">
            Transforme criatividade em{' '}
            <span className="text-primary italic">momentos inesquecíveis</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Aulas de artesanato para crianças, adultos e famílias criarem
            juntos, cultivando memórias e arte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="bg-primary text-white px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              Quero começar agora
            </button>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-[#E7C8BC] organic-shape transform rotate-6 z-0 scale-110 translate-x-4" />
          <div className="relative overflow-hidden organic-shape soft-shadow">
            <img
              src={HERO_IMAGE}
              alt="Mãe e filha fazendo artesanato"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

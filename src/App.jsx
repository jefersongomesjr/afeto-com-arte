import Header from './components/Header'
import HeroSection from './components/HeroSection'
import BenefitsSection from './components/BenefitsSection'
import CoursesSection from './components/CoursesSection'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-background text-on-background font-body antialiased">
      <Header />
      <main className="pt-20">
        <HeroSection />
        <CoursesSection />
         <BenefitsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}

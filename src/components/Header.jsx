import { NAV_LINKS, SOCIAL_LINKS } from '../data/constants'
import icon from '../images/icon.png'

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="flex items-center h-20 w-full justify-around px-8">
        <div className="flex-shrink-0">
          {/* <span className="font-display text-xl md:text-2xl font-bold text-[#e5916c]">
            Afeto <span className="text-[#7d8170]">com Arte</span>
          </span> */}
          <img src={icon} className="w-24 " />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              className={`transition-colors hover:text-primary text-on-surface-variant`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 ml-4">
          {SOCIAL_LINKS.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/10 rounded-full transition-colors"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}

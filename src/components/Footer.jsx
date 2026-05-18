import icon from '../images/icon.png'

export default function Footer() {
  return (
    <footer
      id="contato"
      className="bg-surface-container py-16 px-6 border-t border-outline-variant/30"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center space-y-12">
        {/* Logo placeholder — replace src with your actual logo */}

        <div className="text-center space-y-2">
          <p className="text-on-surface-variant text-sm">
            © {new Date().getFullYear()} Tharsila Costa — Afeto com Arte.
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

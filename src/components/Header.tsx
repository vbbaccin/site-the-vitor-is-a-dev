import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { label: 'Sobre', id: 'about' },
  { label: 'Expertise', id: 'skills' },
  { label: 'Projetos', id: 'projects' },
  { label: 'Contato', id: 'contact' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/6 bg-dark-950/72 backdrop-blur-xl">
      <nav className="section-shell py-4">
        <div className="flex items-center justify-between gap-6">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-left"
            aria-label="Ir para o inicio"
          >
            <span className="block text-xs uppercase tracking-[0.35em] text-neon-green">VB</span>
            <span className="block text-sm font-medium text-slate-300">Full-Stack & Systems</span>
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-slate-400 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://github.com/vbbaccin"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-neon-green/40 hover:bg-neon-green/10"
            >
              GitHub
            </a>
          </div>

          <button
            className="rounded-full border border-white/10 p-2 text-slate-300 transition-colors hover:border-neon-green/40 hover:text-white md:hidden"
            onClick={() => setIsMenuOpen((value) => !value)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="panel mt-4 space-y-2 p-3 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://github.com/vbbaccin"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-neon-green/25 bg-neon-green/10 px-4 py-3 text-center text-sm font-medium text-neon-green"
            >
              Ver GitHub
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}

import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { AnimatedElement } from './AnimatedElement'
import { Button } from './ui/button'

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/vbbaccin',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/vitor-bidinotto-baccin',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:vitor.baccin@gmail.com',
    icon: Mail,
  },
]

export function FooterSection() {
  const currentYear = new Date().getFullYear()

  return (
    <section
      id="contact"
      className="relative border-t border-white/6 py-20 sm:py-24"
    >
      <div className="section-shell">
        <AnimatedElement className="panel p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="section-eyebrow">Contato</div>
              <h2 className="section-title">Aberto a oportunidades, consultorias e colaboracoes bem construidas.</h2>
              <p className="section-copy mt-5 max-w-2xl">
                Se voce precisa de alguem para estruturar um produto, melhorar a presenca de um sistema
                existente ou tirar uma automacao do papel com mais criterio, estou disponivel para conversar.
              </p>
            </div>

            <a href="mailto:vitor.baccin@gmail.com?subject=Conversa sobre uma oportunidade">
              <Button
                size="lg"
                className="rounded-full border border-neon-green/30 bg-neon-green px-8 text-dark-950 hover:bg-[#7be0cf]"
              >
                Iniciar conversa
                <ArrowRight size={18} />
              </Button>
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-4 text-slate-300 transition-all hover:border-neon-green/30 hover:bg-white/[0.05] hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-white/10 p-2">
                      <Icon size={18} />
                    </div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                </a>
              )
            })}
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>{currentYear} Vitor Bidinotto Baccin. Portfolio em React, TypeScript e Tailwind CSS.</p>
            <p>Construido para comunicar maturidade tecnica com mais clareza.</p>
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}

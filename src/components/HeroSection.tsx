import { ArrowRight, ChevronDown, Mail, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { GradientBG } from './GradientBG'
import { MagneticButton } from './ui/magnetic-button'

const highlights = [
  'Arquitetura de software e APIs REST',
  'Plataformas SaaS em produção',
  'Integrações e automação de processos',
]

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 sm:pt-32"
    >
      <GradientBG />

      <div className="section-shell relative z-10 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
        >
          <div>
            <div className="section-eyebrow">
              <Sparkles size={14} />
              Desenvolvedor .NET Sênior
            </div>
            <h1 className="max-w-4xl text-5xl font-bold leading-[0.96] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Desenvolvimento full-stack orientado a sistemas que funcionam em produção.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              São 20 anos evoluindo sistemas corporativos, de aplicações legadas a plataformas SaaS.
              Meu trabalho combina C#, .NET, React e TypeScript com arquitetura, integrações e automação.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                size="lg"
                className="rounded-full border border-neon-green/30 bg-neon-green px-8 text-dark-950 shadow-glow hover:bg-[#7be0cf]"
              >
                Ver projetos
                <ArrowRight size={18} />
              </MagneticButton>
              <MagneticButton
                onClick={() =>
                  window.location.assign(
                    'mailto:vitor.baccin@gmail.com?subject=Conversa sobre oportunidade ou projeto',
                  )
                }
                size="lg"
                variant="outline"
                className="rounded-full border border-white/15 bg-white/5 px-8 text-white hover:bg-white/10"
              >
                Falar comigo
                <Mail size={18} />
              </MagneticButton>
            </div>

            <div className="mt-10 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="panel-strong relative overflow-hidden p-6 sm:p-8">
            <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-neon-lime/12 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-neon-green/12 blur-3xl" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-neon-green">
                Porto Alegre, Rio Grande do Sul
              </p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm text-slate-400">Especialidade</p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    C#, ASP.NET Core, EF Core e React
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Entrega</p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    SaaS, APIs, integrações e automações
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Abordagem</p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    Engenharia sólida, evolução contínua e foco no negócio
                  </p>
                </div>
              </div>
              <div className="accent-line mt-8 h-px w-full" />
              <div className="mt-8 flex items-center justify-between text-sm text-slate-400">
                <span>Disponível para conversas</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={() => scrollToSection('about')}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mt-16 flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          Continue explorando
          <ChevronDown size={18} />
        </motion.button>
      </div>
    </section>
  )
}

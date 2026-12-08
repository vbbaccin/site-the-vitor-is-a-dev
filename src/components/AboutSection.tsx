import { Code2, Target, Zap } from 'lucide-react'
import { AnimatedElement } from './AnimatedElement'

const highlights = [
  {
    icon: Code2,
    title: 'Full-stack de ponta a ponta',
    description:
      'Experiência com interfaces, APIs, integrações e fluxos completos, do legado a plataformas SaaS.',
  },
  {
    icon: Zap,
    title: 'Arquitetura com objetivo claro',
    description:
      'Decisões técnicas guiadas por modelagem de dados, previsibilidade operacional e evolução do produto.',
  },
  {
    icon: Target,
    title: 'Automação integrada',
    description:
      'Uso de n8n e integrações entre sistemas para automatizar processos e reduzir trabalho operacional.',
  },
]

const stats = [
  { value: '20', label: 'anos de experiência' },
  { value: '2006', label: 'desde o início da carreira' },
  { value: 'SaaS', label: 'produtos em produção' },
  { value: '.NET', label: 'especialidade principal' },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="section-shell">
        <AnimatedElement className="max-w-3xl">
          <div className="section-eyebrow">Sobre</div>
          <h2 className="section-title">Tecnologia boa precisa parecer confiavel antes mesmo do deploy.</h2>
          <p className="section-copy mt-6">
            Minha atuação une engenharia de software, arquitetura e visão de produto.
            Isso significa pensar na estrutura do sistema, na integração entre áreas e na operação real dos usuários.
          </p>
        </AnimatedElement>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedElement animation="slide-in-left" className="panel p-8 sm:p-10">
            <div className="grid gap-6">
              <p className="text-lg leading-8 text-slate-200">
                Minha base está em C#, .NET, ASP.NET Core, Entity Framework Core e SQL.
                Também atuo em front-end com React e TypeScript, além de APIs, autenticação,
                integrações e comunicação em tempo real.
              </p>
              <p className="text-lg leading-8 text-slate-300">
                Atuo desde a manutenção de sistemas legados até decisões de arquitetura de plataformas SaaS.
                Sou formado em Análise e Desenvolvimento de Sistemas pela Faculdade de Tecnologia Senac-RS.
              </p>
            </div>
          </AnimatedElement>

          <AnimatedElement animation="slide-in-right" className="grid gap-4">
            {highlights.map((highlight) => {
              const Icon = highlight.icon
              return (
                <article key={highlight.title} className="panel p-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl border border-neon-green/20 bg-neon-green/10 p-3 text-neon-green">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{highlight.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{highlight.description}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </AnimatedElement>
        </div>

        <AnimatedElement animation="fade-in-up" className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="panel px-6 py-7">
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
            </div>
          ))}
        </AnimatedElement>
      </div>
    </section>
  )
}

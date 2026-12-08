import { AnimatedElement } from './AnimatedElement'

const skills = [
  {
    category: 'Back-end e APIs',
    items: ['C#', '.NET 8', 'ASP.NET Core', 'Entity Framework Core', 'APIs REST'],
  },
  {
    category: 'Front-end',
    items: ['React', 'TypeScript', 'JavaScript', 'jQuery', 'Knockout.js'],
  },
  {
    category: 'Arquitetura e dados',
    items: ['Modelagem de dados', 'SQL', 'SaaS', 'OAuth 2.0', 'SignalR'],
  },
  {
    category: 'Integrações',
    items: ['n8n', 'Microsoft Graph', 'Gmail', 'Telegram', 'Azure DevOps'],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="section-shell">
        <AnimatedElement className="max-w-3xl">
          <div className="section-eyebrow">Expertise</div>
          <h2 className="section-title">Stack selecionada para entregar resultado, nao para impressionar no papel.</h2>
          <p className="section-copy mt-6">
            Eu priorizo ferramentas que mantenham velocidade de entrega sem abrir mao de organizacao,
            qualidade e manutencao a longo prazo.
          </p>
        </AnimatedElement>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, index) => (
            <AnimatedElement key={skill.category} delay={index * 0.08} animation="scale-in">
              <article className="panel h-full p-6">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-neon-green">
                  {skill.category}
                </p>
                <ul className="mt-6 space-y-3">
                  {skill.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-neon-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

interface TimelineItem {
  period: string
  title: string
  description: string
  technologies: string[]
}

const timelineData: TimelineItem[] = [
  {
    period: '2006 - outubro de 2026',
    title: 'Desenvolvimento de soluções corporativas',
    description:
      'Desenvolvimento e evolução de soluções comerciais com análise de requisitos, implementação, modernização tecnológica e decisões de arquitetura.',
    technologies: ['C#', '.NET', 'SQL', 'arquitetura de software'],
  },
  {
    period: 'SaaS em produção',
    title: 'Plataforma SaaS multicanal',
    description:
      'Participação na arquitetura e no desenvolvimento Full Stack de uma plataforma SaaS multicanal com APIs e integrações.',
    technologies: ['ASP.NET Core', 'EF Core', 'React', 'TypeScript', 'n8n'],
  },
  {
    period: 'Plataformas corporativas',
    title: 'Aplicações web e móveis',
    description:
      'API para aplicativos móveis e modernização de plataforma web, incluindo projetos, tarefas, anexos e timesheet.',
    technologies: ['.NET Framework', 'JavaScript', 'jQuery', 'Knockout.js'],
  },
  {
    period: 'Desktop e legado',
    title: 'Sistemas fiscais e gestão empresarial',
    description:
      'Emissão de NFS-e, assinatura digital e integração com prefeituras, além da manutenção de módulos em sistemas legados.',
    technologies: ['Windows Forms', 'XML', 'Web Services', 'Clipper/Harbour'],
  },
]

export function ExperienceTimeline() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="section-eyebrow">Trajetória</div>
          <h2 className="section-title">Evolução técnica guiada por profundidade.</h2>
          <p className="section-copy mt-6">
            Minha jornada começou em sistemas corporativos e avançou para SaaS, full stack e automação,
            sempre preservando critério técnico e visão de negócio.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-3 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-8">
            {timelineData.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`relative grid gap-4 md:grid-cols-2 ${index % 2 === 0 ? '' : ''}`}
              >
                <div className={`${index % 2 === 0 ? 'md:pr-10' : 'md:col-start-2 md:pl-10'}`}>
                  <div className="panel p-6">
                    <p className="font-mono text-xs uppercase tracking-[0.28em] text-neon-green">
                      {item.period}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute left-3 top-8 h-3 w-3 -translate-x-1/2 rounded-full border border-neon-green/40 bg-neon-green shadow-glow md:left-1/2" />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

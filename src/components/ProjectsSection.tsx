import { ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { AnimatedElement } from './AnimatedElement'

interface Project {
  title: string
  category: string
  description: string
  technologies: string[]
  highlights: string[]
  link?: string
  github?: string
}

const projects: Project[] = [
  {
    title: 'Plataforma SaaS multicanal',
    category: 'SaaS / Atendimento multicanal',
    description:
      'Plataforma comercial em produção para atendimento multicanal, construída com participação em arquitetura, modelagem de dados e desenvolvimento Full Stack.',
    technologies: ['C#', 'ASP.NET Core', 'EF Core', 'React', 'TypeScript'],
    highlights: [
      'Gmail e Microsoft Graph',
      'Telegram e telefonia',
      'Autenticação e autorização',
      'Comunicação em tempo real com SignalR',
    ],
  },
  {
    title: 'API para aplicativos móveis',
    category: 'API / Aplicativos móveis',
    description:
      'API em C# e .NET Framework para projetos, tarefas, timesheet e anexos em aplicativos Android e iOS.',
    technologies: ['C#', '.NET Framework', 'API REST', 'QR Code'],
    highlights: [
      'Projetos e tarefas',
      'Controle de timesheet',
      'Anexos',
      'Integração com a plataforma web',
    ],
  },
  {
    title: 'Modernização de sistema web',
    category: 'Modernização / Plataforma web',
    description:
      'Modernização de sistema legado com desenvolvimento Full Stack para uma plataforma web corporativa.',
    technologies: ['C#', '.NET Framework', 'JavaScript', 'jQuery', 'Knockout.js'],
    highlights: [
      'Evolução de sistema legado',
      'Funcionalidades web',
      'Integração com sistemas corporativos',
      'Interface corporativa',
    ],
  },
  {
    title: 'Aplicação fiscal para NFS-e',
    category: 'Desktop / Fiscal',
    description:
      'Aplicação inicial em C# e Windows Forms para emissão e cancelamento de NFS-e e integração com prefeituras.',
    technologies: ['C#', 'Windows Forms', 'XML', 'Web Services'],
    highlights: [
      'Emissão e cancelamento',
      'Assinatura digital de XML',
      'Integração com prefeituras',
      'Processos fiscais',
    ],
  },
  {
    title: 'Sistema de gestão empresarial',
    category: 'ERP / Sistema legado',
    description:
      'Desenvolvimento e manutenção de módulos, relatórios, funcionalidades e correções em uma aplicação empresarial.',
    technologies: ['Clipper', 'Harbour', 'SQL', 'relatórios'],
    highlights: [
      'Gestão empresarial',
      'Módulos e relatórios',
      'Correções e manutenção',
      'Evolução de sistema legado',
    ],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="section-shell">
        <AnimatedElement className="max-w-3xl">
          <div className="section-eyebrow">Experiência aplicada</div>
          <h2 className="section-title">Competências demonstradas em diferentes tipos de produto e sistema.</h2>
          <p className="section-copy mt-6">
            Selecionei casos que mostram minha forma de pensar: arquitetura organizada, automacao util e
            interfaces que ajudam a comunicar valor com mais precisao.
          </p>
        </AnimatedElement>

        <motion.div
          className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={{
                hidden: { opacity: 0, y: 26 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="panel group flex h-full flex-col p-7"
            >
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-neon-green">
                {project.category}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Destaques
                </p>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-neon-lime" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4 border-t border-white/8 pt-5 text-sm text-slate-400">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Github size={16} />
                    Codigo
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <ExternalLink size={16} />
                    Ver projeto
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

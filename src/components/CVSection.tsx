import { Mail, MessageSquare } from 'lucide-react'
import { AnimatedElement } from './AnimatedElement'
import { Button } from './ui/button'

export function CVSection() {
  return (
    <section className="relative py-12 sm:py-20">
      <div className="section-shell">
        <AnimatedElement animation="fade-in-up">
          <div className="panel-strong overflow-hidden p-8 text-center sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green">
              Próximo passo
            </p>
            <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Se o projeto pede critério técnico e uma boa camada visual, vamos conversar.
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
              Formado em Análise e Desenvolvimento de Sistemas pelo Senac-RS, com português nativo
              e inglês básico a intermediário. Solicite o currículo completo por email.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="mailto:vitor.baccin@gmail.com?subject=Solicitação do currículo de Vitor Baccin">
                <Button
                  size="lg"
                  className="rounded-full border border-neon-green/30 bg-neon-green px-8 text-dark-950 hover:bg-[#7be0cf]"
                >
                  <Mail size={18} />
                  Solicitar CV por email
                </Button>
              </a>
              <Button
                onClick={() => {
                  const element = document.getElementById('contact')
                  element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                size="lg"
                variant="outline"
                className="rounded-full border border-white/15 bg-white/5 px-8 text-white hover:bg-white/10"
              >
                <MessageSquare size={18} />
                Ir para contato
              </Button>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Image
        src="/assets/Fundo_topo.png"
        alt="Fundo module GitHub Workflow"
        fill
        className="object-cover -z-20"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#030711]/90 via-[#09142a]/85 to-[#030b19]/90 -z-10" />
      <div className="absolute -right-48 -top-48 h-96 w-96 rounded-full bg-[#2f4b8d]/30 blur-[180px]" />
      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#0f9dc7]/20 blur-[200px]" />

      <div className="relative min-h-screen flex items-center">
        <div className="container mx-auto px-6 py-12 max-w-6xl space-y-12">
          <header className="flex items-center justify-between gap-4 text-white/70 text-sm">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-[#f4c15d]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.5em] text-[#f5d08a]">Module Interna</p>
                <p className="text-white font-medium">Mecwide Academy</p>
              </div>
            </div>
            <div className="flex gap-6 text-xs uppercase tracking-[0.3em] text-white/40">
              <span>Conventional Commits</span>
              <span>GitHub Workflow</span>
              <span>SemVer</span>
            </div>
          </header>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-10">
              <div className="space-y-6 text-center lg:text-left">
                <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                  Bem-vindo à plataforma de treinamentos
                </h1>
                <p className="text-lg text-white/70 max-w-2xl mx-auto lg:mx-0">
                  Escolhe a trilha certa para o teu momento e segue um caminho guiado com lessions,
                  exercícios interativos e feedback instantâneo.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto px-8 py-4 text-lg gap-2">
                    Criar minha conta
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto text-lg text-white border-white/30 hover:bg-white/10">
                    Já tenho conta
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/80">
                {[
                  { label: 'Equipa preparada em', value: '35-50 min', helper: 'Sessão live + prática' },
                  { label: 'Satisfação interna', value: '98%', helper: 'Feedback das turmas' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/50">{stat.label}</p>
                    <p className="text-3xl font-semibold text-white mt-1">{stat.value}</p>
                    <p className="text-sm text-white/60">{stat.helper}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#0b1a30]/80 to-[#070f1e]/90 rounded-[32px] border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-8 space-y-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-[#f4c15d]/80">Próxima turma</p>
                  <h2 className="text-3xl font-semibold text-white mt-2">GitHub Workflow & Versionamento</h2>
                </div>
                <Sparkles className="h-6 w-6 text-[#f4c15d]" />
              </div>
              <p className="text-white/70">
                Fluxo completo com Conventional Commits, Pull Requests, GitHub Actions e SemVer aplicado ao dia a dia das squads.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Lessions', value: '4', helper: 'Conteúdo guiado' },
                  { label: 'Exercícios', value: '8', helper: 'Prática interativa' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/50">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-xs text-white/60">{stat.helper}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#060e1b]/60 p-4 space-y-3 text-white/80">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.3em] text-white/40">Sessão ao vivo</span>
                  <span className="text-white font-semibold">Acesso imediato</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#f4c15d] to-[#f08a24] w-full" />
                </div>
                <p className="text-xs text-white/50">
                  Inclui anotação automática de progresso, gamificação e ferramentas de apoio ao apresentador.
                </p>
              </div>

              <Link href="/trails">
                <Button variant="secondary" className="w-full text-base">
                  Escolher trilha
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { EXERCICIOS, LESSIONS } from '@/types'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [lastModuleLabel, setLastModuleLabel] = useState<string | null>(null)
  const stats = [
    { label: 'Acesso às trilhas', value: `${LESSIONS.length} lições`, helper: 'Conteúdo guiado' },
    { label: 'Exercícios', value: `${EXERCICIOS.length} práticas`, helper: 'Cenários reais' },
  ]

  useEffect(() => {
    try {
      const stored = localStorage.getItem('lastModuleInfo')
      if (stored) {
        const parsed = JSON.parse(stored) as { slug?: string; label?: string }
        setLastModuleLabel(parsed.label || parsed.slug || null)
        return
      }

      const slugFallback = localStorage.getItem('lastModuleSlug')
      if (slugFallback) {
        setLastModuleLabel(slugFallback.replace(/-/g, ' '))
      }
    } catch (error) {
      console.error('Erro ao ler último módulo', error)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('Email ou palavra-passe incorretos')
      } else {
        router.push('/trails')
        router.refresh()
      }
    } catch {
      setError('Ocorreu um erro. Tenta novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden text-white">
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
        <div className="container mx-auto px-6 py-16 max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          {/* Copy lateral */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-white/70 text-sm">
              <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-[#f4c15d]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.5em] text-[#f5d08a]">Acesso seguro</p>
                <p className="text-white font-medium">Mecwide Academy</p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold leading-tight">Bem-vindo de volta</h1>
              <p className="text-lg text-white/70 max-w-2xl">
                {lastModuleLabel
                  ? `Retoma a trilha ${lastModuleLabel} exatamente de onde paraste, com feedback imediato.`
                  : 'Retoma tua jornada nas trilhas de GitHub Workflow, Conventional Commits e SemVer com feedback imediato.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/80">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/50">{stat.label}</p>
                  <p className="text-2xl font-semibold text-white mt-1">{stat.value}</p>
                  <p className="text-sm text-white/60">{stat.helper}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Card de Login */}
          <div className="bg-gradient-to-b from-[#0b1a30]/85 to-[#070f1e]/90 rounded-[28px] border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-8 sm:p-10 backdrop-blur-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#f4c15d]/80">Entrar</p>

              </div>
              <Sparkles className="h-6 w-6 text-[#f4c15d]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teu@email.com"
                required
              />

              <Input
                label="Palavra-passe"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />

              {error && (
                <div className="bg-[#e53e3e]/10 border border-[#e53e3e] rounded-lg p-3 text-[#e53e3e] text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
              >
                Entrar
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="text-center text-white/70 text-sm">
              <p>
                Não tens conta?{' '}
                <Link
                  href="/register"
                  className="text-[#f4c15d] hover:text-white font-medium"
                >
                  Regista-te
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

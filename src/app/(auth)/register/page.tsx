'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import Image from 'next/image'
import { signIn } from 'next-auth/react'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validações
    if (password !== confirmPassword) {
      setError('As palavras-passe não coincidem')
      return
    }

    if (password.length < 6) {
      setError('A palavra-passe deve ter pelo menos 6 caracteres')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Ocorreu um erro ao criar a conta')
        return
      }

      // Inicia sessão automaticamente e envia para a trilha
      const signInResult = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (signInResult?.error) {
        router.push('/login?registered=true')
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
                <p className="text-xs uppercase tracking-[0.5em] text-[#f5d08a]">Começa agora</p>
                <p className="text-white font-medium">Mecwide Academy</p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold leading-tight">Cria tua conta</h1>
              <p className="text-lg text-white/70 max-w-2xl">
                Acede às trilhas completas de GitHub Workflow com exercícios práticos, checkpoints e ferramentas para apresentador.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/80">
              {[
                { label: 'Tempo total', value: '35-50 min', helper: 'Sessão live + prática' },
                { label: 'Nível', value: 'Intermédio', helper: 'Para squads em produção' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/50">{stat.label}</p>
                  <p className="text-2xl font-semibold text-white mt-1">{stat.value}</p>
                  <p className="text-sm text-white/60">{stat.helper}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Card de Registo */}
          <div className="bg-gradient-to-b from-[#0b1a30]/85 to-[#070f1e]/90 rounded-[28px] border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-8 sm:p-10 backdrop-blur-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#f4c15d]/80">Registar</p>
                <h2 className="text-2xl font-semibold text-white mt-1">GitHub Workflow Explain</h2>
              </div>
              <Sparkles className="h-6 w-6 text-[#f4c15d]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Nome"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="O teu nome"
                required
              />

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

              <Input
                label="Confirmar palavra-passe"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
                Criar Conta
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="text-center text-white/70 text-sm">
              <p>
                Já tens conta?{' '}
                <Link
                  href="/login"
                  className="text-[#f4c15d] hover:text-white font-medium"
                >
                  Entra aqui
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

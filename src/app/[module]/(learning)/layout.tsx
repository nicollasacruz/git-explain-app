'use client'

import { NavegacaoLessions } from '@/components/shared/NavegacaoLessions'
import { NavegacaoApresentador } from '@/components/shared/NavegacaoApresentador'
import { useSession } from 'next-auth/react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { LogOut, Presentation } from 'lucide-react'
import { signOut } from 'next-auth/react'

const MODULE_LABELS: Record<string, string> = {
  'git-explain': 'GitHub Workflow & Versionamento',
}

interface Progress {
  lessionAtual: number
  exerciciosCompletos: number[]
  pontuacaoTotal: number
}

interface ModuleLayoutProps {
  children: React.ReactNode
}

export default function ModuleLayout({ children }: ModuleLayoutProps) {
  const { data: session, status } = useSession()
  const routeParams = useParams<{ module?: string | string[] }>()
  const router = useRouter()
  const [progress, setProgress] = useState<Progress>({
    lessionAtual: 1,
    exerciciosCompletos: [],
    pontuacaoTotal: 0,
  })
  const [loading, setLoading] = useState(true)

  const moduleSlug = useMemo(() => {
    const moduleParam = routeParams?.module
    if (Array.isArray(moduleParam)) {
      return moduleParam[0]
    }
    return moduleParam
  }, [routeParams])

  const resolvedModuleSlug = moduleSlug ?? 'git-explain'
  const moduleLabel = MODULE_LABELS[resolvedModuleSlug] ?? resolvedModuleSlug?.replace(/-/g, ' ')

  const fetchProgress = async () => {
    if (status === 'authenticated') {
      try {
        const response = await fetch('/api/progresso')
        if (response.ok) {
          const data = await response.json()
          setProgress(data)
        }
      } catch (error) {
        console.error('Erro ao carregar progresso:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  useEffect(() => {
    fetchProgress()
  }, [status])

  // Guardar último módulo visitado para personalizar mensagens de entrada
  useEffect(() => {
    if (!resolvedModuleSlug) return
    try {
      const payload = {
        slug: resolvedModuleSlug,
        label: moduleLabel ?? resolvedModuleSlug,
      }
      localStorage.setItem('lastModuleInfo', JSON.stringify(payload))
    } catch (error) {
      console.error('Erro ao guardar último módulo', error)
    }
  }, [resolvedModuleSlug, moduleLabel])

  // Adicionar listener para recarregar progresso quando necessário
  useEffect(() => {
    const handleProgressUpdate = () => {
      fetchProgress()
    }

    window.addEventListener('progressUpdated', handleProgressUpdate)
    return () => {
      window.removeEventListener('progressUpdated', handleProgressUpdate)
    }
  }, [status])

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a365d]">
        <div className="animate-pulse text-[#d69e2e] text-lg">A carregar...</div>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return null
  }

  const isPresenter = session?.user?.role === 'PRESENTER'

  return (
    <div className="flex min-h-screen bg-[#1a365d]">
      {/* Sidebar com Navegação - modo apresentador ou modo aluno */}
      {isPresenter ? (
        <NavegacaoApresentador moduleSlug={resolvedModuleSlug} />
      ) : (
        <NavegacaoLessions
          lessionAtual={progress.lessionAtual}
          exerciciosCompletos={progress.exerciciosCompletos}
          moduleSlug={resolvedModuleSlug}
          moduleNome={moduleLabel}
        />
      )}

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-[#2a4365] border-b border-[#2c5282] px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isPresenter && (
                <div className="p-2 bg-[#d69e2e] rounded-lg">
                  <Presentation className="w-5 h-5 text-white" />
                </div>
              )}
              <div>
                <p className="text-sm text-[#cbd5e0]">
                  {isPresenter ? 'Instrutor' : 'Bem-vindo'},
                </p>
                <p className="text-lg font-semibold text-white">{session?.user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {!isPresenter && (
                <div className="text-right">
                  <p className="text-xs text-[#718096]">Pontuação Total</p>
                  <p className="text-xl font-bold text-[#d69e2e]">{progress.pontuacaoTotal}</p>
                </div>
              )}
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="p-2 text-[#cbd5e0] hover:text-white hover:bg-[#2c5282] rounded-lg transition-colors"
                title="Terminar sessão"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Área de Conteúdo */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

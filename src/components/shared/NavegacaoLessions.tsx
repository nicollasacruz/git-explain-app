'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LESSIONS } from '@/types'
import { CheckCircle, Circle } from 'lucide-react'

interface NavegacaoLessionsProps {
  lessionAtual: number
  exerciciosCompletos: number[]
  moduleSlug: string
  moduleNome: string
}

export function NavegacaoLessions({ lessionAtual, exerciciosCompletos, moduleSlug, moduleNome }: NavegacaoLessionsProps) {
  const pathname = usePathname()
  const basePath = `/${moduleSlug}`

  const isLessionDisponivel = (lessionNumero: number) => {
    return lessionNumero <= lessionAtual
  }

  const isLessionConcluido = (lessionNumero: number) => {
    // Uma lession é considerada concluída apenas se o utilizador já avançou para uma lession posterior
    return lessionNumero < lessionAtual
  }

  return (
    <nav className="w-64 bg-[#2a4365] border-r border-[#2c5282] min-h-screen p-6">
      {/* Logo/Título */}
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white mb-1">{moduleNome}</h1>
        <p className="text-sm text-[#cbd5e0]">Module Interativo</p>
      </div>

      {/* Navegação das Lessions */}
      <div className="space-y-2">
        <p className="text-xs uppercase text-[#718096] font-semibold mb-3">As 4 Lessions</p>
        {LESSIONS.map((lession) => {
          const targetPath = `${basePath}/lession-${lession.numero}`
          const isAtivo = pathname === targetPath
          const isDisponivel = isLessionDisponivel(lession.numero)
          const isConcluido = isLessionConcluido(lession.numero)

          return (
            <Link
              key={lession.numero}
              href={targetPath}
              className={`
                flex items-center gap-3 p-3 rounded-lg transition-all
                ${isAtivo ? 'bg-[#2c5282] text-white' : ''}
                ${!isAtivo && isDisponivel ? 'text-[#cbd5e0] hover:bg-[#2c5282]/50' : ''}
                ${!isDisponivel ? 'text-[#718096] opacity-50 cursor-not-allowed' : ''}
              `}
              onClick={(e) => {
                if (!isDisponivel) e.preventDefault()
              }}
            >
              <div className="flex-shrink-0">
                {isConcluido ? (
                  <CheckCircle className="w-5 h-5 text-[#38a169]" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{lession.emoji}</span>
                  <span className="font-medium text-sm">{lession.titulo}</span>
                </div>
                <p className="text-xs opacity-75 mt-0.5">{lession.subtitulo}</p>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Progresso dos Exercícios */}
      <div className="mt-8 pt-8 border-t border-[#2c5282]">
        <p className="text-xs uppercase text-[#718096] font-semibold mb-3">Progresso</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#cbd5e0]">Exercícios</span>
            <span className="font-semibold text-[#d69e2e]">
              {exerciciosCompletos.length}/8
            </span>
          </div>
          <div className="w-full bg-[#1a365d] rounded-full h-2">
            <div
              className="bg-[#d69e2e] h-2 rounded-full transition-all duration-500"
              style={{ width: `${(exerciciosCompletos.length / 8) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Lession Atual Badge */}
      <div className="mt-6 p-3 bg-[#1a365d] rounded-lg border border-[#2c5282]">
        <p className="text-xs text-[#718096] mb-1">Lession Atual</p>
        <p className="text-sm font-semibold text-[#d69e2e]">
          Lession {lessionAtual} - {LESSIONS.find(m => m.numero === lessionAtual)?.titulo}
        </p>
      </div>
    </nav>
  )
}

'use client'

import { useEffect } from 'react'
import { useProgresso } from '@/hooks/useProgresso'

interface LessionWrapperProps {
  lessionNumero: number
  children: React.ReactNode
}

export function LessionWrapper({ lessionNumero, children }: LessionWrapperProps) {
  const { progress } = useProgresso()

  useEffect(() => {
    // Marcar lession como visitada se for maior que o atual
    if (progress && lessionNumero > progress.lessionAtual) {
      // Atualizar lessionAtual na base de dados
      fetch('/api/progresso', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessionAtual: lessionNumero }),
      }).then(() => {
        // Disparar evento para atualizar o sidebar
        window.dispatchEvent(new Event('progressUpdated'))
      })
    }
  }, [lessionNumero, progress])

  return <>{children}</>
}

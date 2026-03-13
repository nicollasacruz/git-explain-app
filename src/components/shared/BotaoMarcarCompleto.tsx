'use client'

import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'
import { useProgresso } from '@/hooks/useProgresso'
import { useState } from 'react'

interface BotaoMarcarCompletoProps {
  lessionNumero: number
}

export function BotaoMarcarCompleto({ lessionNumero }: BotaoMarcarCompletoProps) {
  const { progress, refresh } = useProgresso()
  const [loading, setLoading] = useState(false)

  const isCompleto = Boolean(progress?.lessionAtual && progress.lessionAtual >= lessionNumero)

  const marcarCompleto = async () => {
    setLoading(true)
    try {
      await fetch('/api/progresso', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessionAtual: lessionNumero }),
      })
      await refresh()

      // Disparar evento para atualizar o sidebar
      window.dispatchEvent(new Event('progressUpdated'))
    } catch (error) {
      console.error('Erro ao marcar lession como completa:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      onClick={marcarCompleto}
      disabled={loading || isCompleto}
      variant={isCompleto ? 'secondary' : 'primary'}
      size="lg"
      className="gap-2"
    >
      <CheckCircle2 className="w-5 h-5" />
      {loading ? 'A guardar...' : isCompleto ? 'Completo ✓' : 'Marcar como Completo'}
    </Button>
  )
}

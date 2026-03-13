'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BranchBadge } from '@/components/ui/badge'
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, GitBranch } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useProgresso } from '@/hooks/useProgresso'

interface Tarefa {
  id: number
  dev: string
  descricao: string
  branchEsperada: 'feature' | 'hotfix' | 'release'
  acaoEsperada: string
}

const TAREFAS: Tarefa[] = [
  {
    id: 1,
    dev: 'João',
    descricao: 'Implementar login com OAuth',
    branchEsperada: 'feature',
    acaoEsperada: 'Abrir PR para master',
  },
  {
    id: 2,
    dev: 'Maria',
    descricao: 'Bug crítico: utilizadores não conseguem fazer checkout',
    branchEsperada: 'hotfix',
    acaoEsperada: 'Abrir PR urgente para master',
  },
  {
    id: 3,
    dev: 'Pedro',
    descricao: 'Adicionar dark mode',
    branchEsperada: 'feature',
    acaoEsperada: 'Abrir PR para master',
  },
  {
    id: 4,
    dev: 'João',
    descricao: 'Preparar versão 2.0.0 para produção',
    branchEsperada: 'release',
    acaoEsperada: 'Congelar release, validar e publicar tag',
  },
]

interface Resposta {
  branchTipo: string
  acaoGitHub: string
}

const OPCOES_ACAO = [
  'Abrir PR para master',
  'Abrir PR urgente para master',
  'Congelar release, validar e publicar tag',
]

export default function Exercicio3Page() {
  const { salvarPontuacao } = useProgresso()
  const params = useParams<{ module: string }>()
  const moduleSlug = Array.isArray(params.module) ? params.module[0] : params.module
  const basePath = `/${moduleSlug ?? 'git-explain'}`
  const [respostas, setRespostas] = useState<Resposta[]>(
    TAREFAS.map(() => ({ branchTipo: '', acaoGitHub: '' }))
  )
  const [mostrarResultado, setMostrarResultado] = useState(false)
  const [pontuacao, setPontuacao] = useState(0)

  const handleResposta = (index: number, campo: 'branchTipo' | 'acaoGitHub', valor: string) => {
    const novasRespostas = [...respostas]
    novasRespostas[index] = { ...novasRespostas[index], [campo]: valor }
    setRespostas(novasRespostas)
  }

  const validarRespostas = async () => {
    let acertos = 0
    TAREFAS.forEach((tarefa, index) => {
      const resposta = respostas[index]
      const branchCorreta = resposta.branchTipo === tarefa.branchEsperada
      const acaoCorreta = resposta.acaoGitHub === tarefa.acaoEsperada
      if (branchCorreta && acaoCorreta) {
        acertos++
      }
    })
    const pontos = Math.round((acertos / TAREFAS.length) * 100)
    setPontuacao(pontos)
    setMostrarResultado(true)

    // Salvar pontuação no progresso
    await salvarPontuacao(3, pontos)
  }

  const reiniciar = () => {
    setRespostas(TAREFAS.map(() => ({ branchTipo: '', acaoGitHub: '' })))
    setMostrarResultado(false)
    setPontuacao(0)
  }

  if (mostrarResultado) {
    let acertos = 0
    TAREFAS.forEach((tarefa, index) => {
      const resposta = respostas[index]
      if (
        resposta.branchTipo === tarefa.branchEsperada &&
        resposta.acaoGitHub === tarefa.acaoEsperada
      ) {
        acertos++
      }
    })

    return (
      <div className="min-h-screen bg-[#1a365d] py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="bg-gradient-to-br from-[#2a4365] to-[#1a365d] border-[#2c5282]">
            <CardHeader>
              <CardTitle className="text-center text-3xl text-white">
                Exercício Concluído! 🎉
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-[#d69e2e] mb-4">
                  {pontuacao}%
                </div>
                <p className="text-xl text-[#cbd5e0] mb-2">
                  {acertos} de {TAREFAS.length} tarefas corretas
                </p>
                <p className="text-[#718096]">
                  {pontuacao >= 75
                    ? '🏆 Excelente! Dominas GitHub Workflow!'
                    : pontuacao >= 50
                    ? '👍 Bom trabalho! Continua a praticar.'
                    : '💪 Revê o Ato 2 sobre GitHub Workflow!'}
                </p>
              </div>

              <div className="space-y-4">
                {TAREFAS.map((tarefa, index) => {
                  const resposta = respostas[index]
                  const branchCorreta = resposta.branchTipo === tarefa.branchEsperada
                  const acaoCorreta = resposta.acaoGitHub === tarefa.acaoEsperada
                  const correto = branchCorreta && acaoCorreta

                  return (
                    <div
                      key={tarefa.id}
                      className={`p-4 rounded-lg border-2 ${
                        correto
                          ? 'bg-[#38a169]/20 border-[#38a169]'
                          : 'bg-[#e53e3e]/20 border-[#e53e3e]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {correto ? (
                          <CheckCircle className="w-6 h-6 text-[#38a169] flex-shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-6 h-6 text-[#e53e3e] flex-shrink-0 mt-1" />
                        )}
                        <div className="flex-1">
                          <p className="text-white font-medium mb-2">
                            {tarefa.dev}: {tarefa.descricao}
                          </p>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-3">
                              <span className="text-[#cbd5e0] w-24">Branch:</span>
                              <BranchBadge tipo={tarefa.branchEsperada} />
                              {!branchCorreta && (
                                <span className="text-[#e53e3e] text-xs">
                                  (escolheste: {resposta.branchTipo || 'nenhuma'})
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[#cbd5e0] w-24">Ação:</span>
                              <span className="text-white">{tarefa.acaoEsperada}</span>
                              {!acaoCorreta && (
                                <span className="text-[#e53e3e] text-xs">
                                  (escolheste: {resposta.acaoGitHub || 'nenhuma'})
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="flex gap-4 justify-center pt-6">
                <Button onClick={reiniciar} variant="secondary" size="lg">
                  Tentar Novamente
                </Button>
                <Link href={`${basePath}/exercicio-4`}>
                  <Button variant="primary" size="lg">
                    Próximo Exercício
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#1a365d] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link
            href={`${basePath}/exercicio-2`}
            className="inline-flex items-center gap-2 text-[#cbd5e0] hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Exercício Anterior
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">
            Exercício 3: Simulação GitHub Workflow
          </h1>
          <p className="text-[#cbd5e0]">
            Identifica o tipo de branch e a ação correta no GitHub para cada tarefa
          </p>
        </div>

        {/* Diagrama GitHub Workflow */}
        <Card className="mb-8 bg-[#2a4365]/50 border-[#2c5282]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <GitBranch className="w-5 h-5" />
              Fluxo GitHub Workflow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-[#1a365d] rounded border-l-4 border-[#e53e3e]">
                <BranchBadge tipo="master" className="mb-2" />
                <p className="text-[#cbd5e0]">
                  <strong>Regra:</strong> protegida<br />
                  <strong>Entrada:</strong> só via PR
                </p>
              </div>
              <div className="p-3 bg-[#1a365d] rounded border-l-4 border-[#9f7aea]">
                <BranchBadge tipo="feature" className="mb-2" />
                <p className="text-[#cbd5e0]">
                  <strong>Origem:</strong> master<br />
                  <strong>Destino:</strong> PR para master
                </p>
              </div>
              <div className="p-3 bg-[#1a365d] rounded border-l-4 border-[#ed8936]">
                <BranchBadge tipo="release" className="mb-2" />
                <p className="text-[#cbd5e0]">
                  <strong>Origem:</strong> master<br />
                  <strong>Destino:</strong> QA + tag + release
                </p>
              </div>
              <div className="p-3 bg-[#1a365d] rounded border-l-4 border-[#e53e3e]">
                <BranchBadge tipo="hotfix" className="mb-2" />
                <p className="text-[#cbd5e0]">
                  <strong>Origem:</strong> master<br />
                  <strong>Destino:</strong> PR urgente para master
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tarefas */}
        <div className="space-y-6 mb-8">
          {TAREFAS.map((tarefa, index) => {
            const resposta = respostas[index]
            const tipoColors = {
              feature: 'border-[#9f7aea]',
              hotfix: 'border-[#e53e3e]',
              release: 'border-[#ed8936]',
            }

            return (
              <Card key={tarefa.id} className={`border-2 ${tipoColors[tarefa.branchEsperada]}`}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="text-2xl">
                      {tarefa.branchEsperada === 'feature' ? '✨' : tarefa.branchEsperada === 'hotfix' ? '🔥' : '📦'}
                    </span>
                    {tarefa.dev}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-[#cbd5e0]">{tarefa.descricao}</p>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-[#718096] mb-2 block">
                        Que tipo de branch deve criar?
                      </label>
                      <div className="flex gap-2">
                        {(['feature', 'release', 'hotfix'] as const).map((branch) => (
                          <button
                            key={branch}
                            onClick={() => handleResposta(index, 'branchTipo', branch)}
                            className={`px-4 py-2 rounded-lg border-2 transition-all ${
                              resposta.branchTipo === branch
                                ? 'border-[#d69e2e] bg-[#2c5282]'
                                : 'border-[#2c5282] bg-[#2a4365] hover:border-[#2b6cb0]'
                            }`}
                          >
                            <BranchBadge tipo={branch} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-[#718096] mb-2 block">
                        Qual ação fecha o fluxo no GitHub?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {OPCOES_ACAO.map((opcao) => (
                          <button
                            key={opcao}
                            onClick={() => handleResposta(index, 'acaoGitHub', opcao)}
                            className={`px-4 py-2 rounded-lg border-2 transition-all text-sm ${
                              resposta.acaoGitHub === opcao
                                ? 'border-[#d69e2e] bg-[#2c5282] text-white'
                                : 'border-[#2c5282] bg-[#2a4365] hover:border-[#2b6cb0] text-[#cbd5e0]'
                            }`}
                          >
                            {opcao}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Validar */}
        <div className="flex justify-center mb-8">
          <Button
            onClick={validarRespostas}
            disabled={respostas.some((r) => !r.branchTipo || !r.acaoGitHub)}
            variant="primary"
            size="lg"
          >
            Validar Respostas
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Dica */}
        <Card className="bg-[#2a4365]/50 border-[#2c5282]">
          <CardContent className="p-4">
            <p className="text-xs text-[#718096] mb-3">💡 Regra de ouro:</p>
            <ul className="text-xs text-[#cbd5e0] space-y-1">
              <li>🌿 <strong>Features:</strong> nascem em `master` e terminam num PR para `master`</li>
              <li>🔥 <strong>Hotfixes:</strong> também partem de `master`, mas com prioridade máxima</li>
              <li>📦 <strong>Releases:</strong> servem para congelar versão, validar QA e publicar tag</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

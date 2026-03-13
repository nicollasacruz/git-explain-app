'use client'

import { useState } from 'react'
import { X, Check, AlertTriangle, GitBranch, Zap, Shield } from 'lucide-react'

export function GuiaGitHubWorkflowModal() {
  const [isOpen, setIsOpen] = useState(false)

  if (!isOpen) {
    return (
      <div
        onClick={() => setIsOpen(true)}
        className="flex items-start gap-4 cursor-pointer hover:bg-[#2a4365] p-4 rounded-lg transition-colors"
      >
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#38a169] flex items-center justify-center font-bold text-white">
          2
        </div>
        <div className="flex-1">
          <h5 className="font-semibold text-white mb-1">Guia de GitHub Workflow</h5>
          <code className="text-xs bg-[#1a365d] px-3 py-1 rounded text-[#cbd5e0] block w-fit">
            master + PR + Actions
          </code>
          <p className="text-xs text-[#718096] mt-2">👉 Clica para ver o guia completo do fluxo no GitHub</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/80 z-50 animate-fade-in"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-[#1a365d] rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] pointer-events-auto animate-scale-in border-2 border-[#2c5282] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-[#2a4365] to-[#1a365d] px-6 py-4 border-b border-[#2c5282] flex items-center justify-between flex-shrink-0">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <GitBranch className="w-7 h-7 text-[#38a169]" />
                Configuração de GitHub Workflow na Equipa
              </h2>
              <p className="text-sm text-[#cbd5e0] mt-1">Fluxo com `master`, Pull Requests, tags e GitHub Actions</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#cbd5e0] hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#e53e3e]" />
                O Problema (Sem Fluxo)
              </h3>
              <div className="bg-[#2a4365] p-4 rounded-lg border-l-4 border-[#e53e3e]">
                <ul className="list-disc list-inside space-y-1 text-sm text-[#cbd5e0]">
                  <li>Branches com nomes aleatórios e sem padrão visível</li>
                  <li>Merge direto em `master` sem review</li>
                  <li>Releases feitas manualmente e sem rastreio claro</li>
                  <li>Hotfix urgente sem checks nem histórico confiável</li>
                </ul>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#38a169]" />
                O Conceito: GitHub Workflow
              </h3>
              <p className="text-[#cbd5e0]">O processo deixa de viver num plugin e passa a viver no próprio repositório.</p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-[#2a4365] p-4 rounded-lg border-l-4 border-[#e53e3e]">
                  <h4 className="font-bold text-white mb-2">master</h4>
                  <p className="text-xs text-[#cbd5e0]">Branch protegida, sempre pronta para produção</p>
                </div>
                <div className="bg-[#2a4365] p-4 rounded-lg border-l-4 border-[#38a169]">
                  <h4 className="font-bold text-white mb-2">feature/*</h4>
                  <p className="text-xs text-[#cbd5e0]">Entrega normal do dia a dia</p>
                </div>
                <div className="bg-[#2a4365] p-4 rounded-lg border-l-4 border-[#d69e2e]">
                  <h4 className="font-bold text-white mb-2">release/*</h4>
                  <p className="text-xs text-[#cbd5e0]">Congelamento opcional para validação final</p>
                </div>
                <div className="bg-[#2a4365] p-4 rounded-lg border-l-4 border-[#e53e3e]">
                  <h4 className="font-bold text-white mb-2">hotfix/*</h4>
                  <p className="text-xs text-[#cbd5e0]">Correção urgente que volta por PR para `master`</p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white">Passo 1: Configurar o repositório</h3>
              <div className="bg-[#0d1117] p-4 rounded-lg border border-[#2c5282] space-y-2">
                <code className="text-[#79c0ff] text-sm block">Default branch: master</code>
                <code className="text-[#79c0ff] text-sm block">Protection: PR + review + CI checks</code>
                <code className="text-[#79c0ff] text-sm block">Actions: testar, taguear e publicar release</code>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white">Passo 2: Trabalhar com Git normal</h3>
              <div className="space-y-3 text-sm text-[#cbd5e0]">
                <div className="bg-[#0d1117] p-4 rounded-lg border border-[#2c5282]">
                  <code className="text-[#79c0ff]">git checkout master && git checkout -b feature/nome-da-feature</code>
                </div>
                <div className="bg-[#0d1117] p-4 rounded-lg border border-[#2c5282]">
                  <code className="text-[#79c0ff]">git checkout master && git checkout -b hotfix/corrigir-bug</code>
                </div>
                <div className="bg-[#0d1117] p-4 rounded-lg border border-[#2c5282]">
                  <code className="text-[#79c0ff]">git checkout -b release/v1.2.0</code>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#d69e2e]" />
                Regras de Ouro do Fluxo
              </h3>
              <div className="grid md:grid-cols-2 gap-2">
                {[
                  'Nunca commitar diretamente em master',
                  'Toda mudança entra por Pull Request',
                  'Features → sempre em feature/*',
                  'Releases → sempre em release/* quando houver janela de QA',
                  'Hotfixes → sempre em hotfix/*',
                  'Cada merge aprovado em master pode gerar tag e release'
                ].map((rule, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-[#cbd5e0] bg-[#2a4365] p-3 rounded-lg">
                    <Check className="w-4 h-4 text-[#38a169] flex-shrink-0 mt-0.5" />
                    {rule}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

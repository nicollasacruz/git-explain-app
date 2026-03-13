"use client"

import { useState } from 'react'
import { X, GitBranch, Settings2, Rocket, AlertTriangle, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function GitHubWorkflowModal() {
  const [isOpen, setIsOpen] = useState(false)

  if (!isOpen) {
    return (
      <div
        onClick={() => setIsOpen(true)}
        className="flex items-start gap-4 cursor-pointer hover:bg-[#2a4365] p-4 rounded-lg transition-colors"
      >
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d69e2e] flex items-center justify-center font-bold text-[#1a365d]">
          3
        </div>
        <div className="flex-1">
          <h5 className="font-semibold text-white mb-1">Configurar GitHub Workflow</h5>
          <code className="text-xs bg-[#1a365d] px-3 py-1 rounded text-[#cbd5e0] block w-fit">
            master + PR + Actions
          </code>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/80 z-50 animate-fade-in" onClick={() => setIsOpen(false)} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-[#0f172a] rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] pointer-events-auto animate-scale-in border-2 border-[#2c5282] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-[#2a4365] to-[#1a365d] px-6 py-4 border-b border-[#2c5282] flex items-center justify-between flex-shrink-0">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <GitBranch className="w-7 h-7 text-[#d69e2e]" />
                Configurar GitHub Workflow na Equipa
              </h2>
              <p className="text-sm text-[#cbd5e0] mt-1">Workflow com `master` protegida, Pull Requests e automação no GitHub.</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-[#cbd5e0] hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#e53e3e]" />
                O problema sem convenção
              </h3>
              <div className="bg-[#2a4365] p-4 rounded-lg border-l-4 border-[#e53e3e] text-sm text-[#cbd5e0] space-y-2">
                <p>Sem branch protegida e sem Pull Request obrigatório, qualquer pessoa pode alterar produção sem revisão.</p>
                <p>Hotfix urgente vira um atalho manual e ninguém sabe exatamente o que entrou.</p>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-[#d69e2e]" />
                Passo a passo no GitHub
              </h3>
              <div className="bg-[#0d1117] p-4 rounded-lg border border-[#2c5282] text-sm text-[#e6edf3] font-mono space-y-2">
                <div>1. Definir `master` como branch padrão</div>
                <div>2. Ativar Branch Protection Rules</div>
                <div>3. Exigir Pull Request + review + checks</div>
                <div>4. Configurar GitHub Actions para testes, tags e releases</div>
              </div>
              <div className="bg-[#2a4365] p-4 rounded-lg border border-[#2c5282] text-sm text-[#cbd5e0]">
                <p className="font-semibold text-white mb-2">Checklist mínimo:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>`master` protegida</li>
                  <li>Naming para `feature/*`, `release/*` e `hotfix/*`</li>
                  <li>Template de PR com contexto da mudança</li>
                  <li>Checks automáticos antes do merge</li>
                </ul>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Rocket className="w-5 h-5 text-[#38a169]" />
                Ciclo recomendado
              </h3>
              <div className="grid md:grid-cols-3 gap-3 text-sm text-[#cbd5e0]">
                <div className="bg-[#2a4365] p-3 rounded-lg border border-[#2c5282] space-y-1">
                  <p className="font-semibold text-white">Feature</p>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git checkout master</code>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git checkout -b feature/nome</code>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git push -u origin feature/nome</code>
                </div>
                <div className="bg-[#2a4365] p-3 rounded-lg border border-[#2c5282] space-y-1">
                  <p className="font-semibold text-white">Release</p>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git checkout -b release/v1.2.0</code>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git push -u origin release/v1.2.0</code>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">gh release create v1.2.0</code>
                </div>
                <div className="bg-[#2a4365] p-3 rounded-lg border border-[#2c5282] space-y-1">
                  <p className="font-semibold text-white">Hotfix</p>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git checkout master</code>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git checkout -b hotfix/bug-critico</code>
                  <code className="block bg-[#0d1117] px-2 py-1 rounded text-xs">git push -u origin hotfix/bug-critico</code>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#38a169]" />
                Regras de ouro
              </h3>
              <ul className="list-disc list-inside text-sm text-[#cbd5e0] space-y-1">
                <li>Nunca commitar direto em `master`.</li>
                <li>Toda mudança precisa de Pull Request com contexto.</li>
                <li>`release/*` é opcional; usa-se quando precisa congelar a versão para QA.</li>
                <li>Tag e GitHub Release marcam exatamente o que foi publicado.</li>
              </ul>
            </section>
          </div>

          <div className="px-6 py-4 border-t border-[#2c5282] flex justify-end">
            <Button variant="secondary" onClick={() => setIsOpen(false)}>Fechar</Button>
          </div>
        </div>
      </div>
    </>
  )
}

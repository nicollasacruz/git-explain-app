import Link from 'next/link'
import { listModules } from '@/lib/modules'

export default async function TrailsPage() {
  const modules = await listModules()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a202c] via-[#2a4365] to-[#1a365d] py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.5em] text-[#d69e2e]/80 mb-3">Trilhas disponíveis</p>
          <h1 className="text-4xl font-bold text-white">Minhas Trilhas</h1>
          <p className="text-[#cbd5e0] mt-4">Escolhe um module para continuar a tua jornada.</p>
        </div>

        {modules.length === 0 ? (
          <div className="bg-[#2a4365] rounded-xl p-8 border border-[#2c5282] text-center text-[#cbd5e0]">
            Nenhum module disponível no momento.
          </div>
        ) : (
          <div className="grid gap-8">
            {modules.map((module) => {
              const totalLessions = module.lessions.length
              const totalExercicios = module.lessions.reduce((acc, lession) => acc + lession.exercicios.length, 0)
              const firstLession = module.lessions[0]
              const moduleHref = firstLession ? `/${module.slug}/${firstLession.slug}` : `/${module.slug}`
              return (
                <Link
                  key={module.slug}
                  href={moduleHref}
                  className="block bg-[#2a4365] rounded-2xl p-8 shadow-lg border border-[#2c5282] hover:border-[#d69e2e] hover:scale-[1.01] transition-all"
                >
                  <div className="flex flex-col gap-4">
                    <div>
                      <p className="text-sm text-[#d69e2e]/80 uppercase">Module</p>
                      <h2 className="text-3xl font-bold text-white">{module.nome}</h2>
                    </div>
                    <p className="text-[#cbd5e0] text-lg">{module.descricao}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-[#cbd5e0]/80">
                      <span className="px-3 py-1 rounded-full bg-[#1a365d]/80 border border-[#2c5282]">
                        {totalLessions} lessions
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#1a365d]/80 border border-[#2c5282]">
                        {totalExercicios} exercícios
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

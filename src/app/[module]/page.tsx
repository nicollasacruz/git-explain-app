import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getModuleBySlug } from '@/lib/modules'

interface ModulePageProps {
  params: {
    module: string
  }
}

export default async function ModulePage({ params }: ModulePageProps) {
  const module = await getModuleBySlug(params.module)

  if (!module) {
    return notFound()
  }

  const totalExercicios = module.lessions.reduce((acc, lession) => acc + lession.exercicios.length, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a202c] via-[#2a4365] to-[#1a365d] py-16">
      <div className="container mx-auto px-6 max-w-6xl space-y-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-[#d69e2e]/80">Module</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">{module.nome}</h1>
            {module.descricao && (
              <p className="text-lg text-[#cbd5e0]">{module.descricao}</p>
            )}

            <div className="flex flex-wrap gap-3 text-sm text-[#cbd5e0]/90">
              <span className="px-3 py-1 border border-[#2c5282] rounded-full bg-[#1a365d]/80">
                {module.lessions.length} lessions
              </span>
              <span className="px-3 py-1 border border-[#2c5282] rounded-full bg-[#1a365d]/80">
                {totalExercicios} exercícios
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              {module.lessions.map((lession) => (
                <Link
                  key={lession.slug}
                  href={`/${module.slug}/${lession.slug}`}
                  className="px-5 py-3 rounded-full bg-[#d69e2e] text-[#1a202c] font-semibold text-sm hover:bg-[#f6e05e] transition-colors"
                >
                  Lession {lession.ordem}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[#2c5282]">
            <Image
              src="/images/hero.png"
              alt={`Banner do module ${module.nome}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 500px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1a202c]/50 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <p className="text-xs uppercase tracking-[0.4em] text-white/70">Começa agora</p>
              <p className="text-2xl font-semibold">{module.nome}</p>
            </div>
          </div>
        </div>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">O que está incluído</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {module.lessions.map((lession) => (
              <div
                key={lession.slug}
                className="rounded-2xl border border-[#2c5282] bg-[#1a365d]/70 p-6 flex flex-col gap-4"
              >
                <div>
                  <p className="text-sm text-[#d69e2e]/80 uppercase">Lession {lession.ordem}</p>
                  <h3 className="text-2xl font-semibold text-white">{lession.nome}</h3>
                </div>
                {lession.descricao && (
                  <p className="text-[#cbd5e0] text-sm">{lession.descricao}</p>
                )}
                {lession.exercicios.length > 0 ? (
                  <ul className="space-y-1 text-sm text-[#cbd5e0]/90">
                    {lession.exercicios.map((exercicio) => (
                      <li key={exercicio.slug} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#d69e2e] rounded-full" />
                        {exercicio.nome}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#718096]">Sem exercícios associados.</p>
                )}
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${module.slug}/${lession.slug}`}
                    className="text-sm font-semibold text-[#d69e2e] hover:text-white transition-colors"
                  >
                    Aceder à lession →
                  </Link>
                  {lession.exercicios.map((exercicio) => (
                    <Link
                      key={exercicio.slug}
                      href={`/${module.slug}/${exercicio.slug}`}
                      className="text-sm text-[#cbd5e0]/70 hover:text-white"
                    >
                      {exercicio.nome}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

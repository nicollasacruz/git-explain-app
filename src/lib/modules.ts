import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { EXERCICIOS, LESSIONS } from '@/types'

export interface ExerciseResumo {
  id: string
  nome: string
  slug: string
  ordem: number
  descricao: string | null
}

export interface LessionResumo {
  id: string
  nome: string
  slug: string
  ordem: number
  descricao: string | null
  exercicios: ExerciseResumo[]
}

export interface ModuleResumo {
  id: string
  nome: string
  slug: string
  descricao: string | null
  lessions: LessionResumo[]
}

type PrismaModule = Prisma.ModuleGetPayload<{
  include: {
    lessions: {
      include: {
        exercicios: true
      }
    }
  }
}>

const FALLBACK_MODULES: ModuleResumo[] = [
  {
    id: 'fallback-git-explain',
    nome: 'GitHub Workflow & Versionamento',
    slug: 'git-explain',
    descricao: 'Domina GitHub Workflow, Conventional Commits e Semantic Versioning com prática guiada.',
    lessions: LESSIONS.map((lession) => ({
      id: `fallback-lession-${lession.numero}`,
      nome: lession.titulo,
      slug: `lession-${lession.numero}`,
      ordem: lession.numero,
      descricao: lession.descricao,
      exercicios: lession.exercicios.map((exercicioId) => {
        const exercicio = EXERCICIOS.find((ex) => ex.id === exercicioId)
        return {
          id: `fallback-exercicio-${exercicioId}`,
          nome: exercicio?.titulo ?? `Exercício ${exercicioId}`,
          slug: `exercicio-${exercicioId}`,
          ordem: exercicioId,
          descricao: exercicio?.descricao ?? null,
        }
      })
    })),
  },
]

const includeRelations = {
  lessions: {
    orderBy: { ordem: 'asc' as const },
    include: {
      exercicios: {
        orderBy: { ordem: 'asc' as const },
      },
    },
  },
}

const includeRelationsLegacy = {
  modulos: {
    orderBy: { ordem: 'asc' as const },
    include: {
      exercicios: {
        orderBy: { ordem: 'asc' as const },
      },
    },
  },
}

const mapModule = (module: any, isLegacy = false): ModuleResumo => ({
  id: module.id,
  nome: module.nome,
  slug: module.slug,
  descricao: module.descricao,
  lessions: (isLegacy ? module.modulos : module.lessions).map((lession: any) => ({
    id: lession.id,
    nome: lession.nome,
    slug: lession.slug,
    ordem: lession.ordem,
    descricao: lession.descricao ?? null,
    exercicios: lession.exercicios.map((exercicio: any) => ({
      id: exercicio.id,
      nome: exercicio.nome,
      slug: exercicio.slug,
      ordem: exercicio.ordem,
      descricao: exercicio.descricao ?? null,
    })),
  })),
})

export const listModules = async (): Promise<ModuleResumo[]> => {
  try {
    // Suporta clientes Prisma antigos (formacao/modulos) e o esquema atual (module/lessions)
    const moduleClient = (prisma as any).module ?? (prisma as any).formacao
    const isLegacyClient = Boolean(!('module' in prisma) && (prisma as any).formacao)

    if (!moduleClient?.findMany) {
      console.error('Prisma client sem delegate de module/formacao - a usar fallback')
      return FALLBACK_MODULES
    }

    const data = await moduleClient.findMany({
      include: isLegacyClient ? includeRelationsLegacy : includeRelations,
      orderBy: { nome: 'asc' },
    })

    if (!data.length) {
      return FALLBACK_MODULES
    }

    return data.map((module: PrismaModule) => mapModule(module, isLegacyClient))
  } catch (error) {
    console.error('Erro ao carregar modules', error)
    return FALLBACK_MODULES
  }
}

export const getModuleBySlug = async (slug: string): Promise<ModuleResumo | null> => {
  try {
    const moduleClient = (prisma as any).module ?? (prisma as any).formacao
    const isLegacyClient = Boolean(!('module' in prisma) && (prisma as any).formacao)

    if (!moduleClient?.findUnique) {
      console.error('Prisma client sem delegate de module/formacao - a usar fallback')
      return FALLBACK_MODULES.find((module) => module.slug === slug) ?? null
    }

    const data = await moduleClient.findUnique({
      where: { slug },
      include: isLegacyClient ? includeRelationsLegacy : includeRelations,
    })

    if (!data) {
      return FALLBACK_MODULES.find((module) => module.slug === slug) ?? null
    }

    return mapModule(data, isLegacyClient)
  } catch (error) {
    console.error(`Erro ao carregar module ${slug}`, error)
    return FALLBACK_MODULES.find((module) => module.slug === slug) ?? null
  }
}

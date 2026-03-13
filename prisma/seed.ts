import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const moduleSlug = 'git-explain'

const lessionsSeed = [
  {
    nome: 'O Caos',
    slug: 'lession-1',
    ordem: 1,
    descricao: 'O custo de trabalhar com histórico desorganizado.',
    exercicios: [],
  },
  {
    nome: 'A Descoberta',
    slug: 'lession-2',
    ordem: 2,
    descricao: 'Conventional Commits, Git Flow e SemVer em ação.',
    exercicios: [
      {
        nome: 'Classifica o Commit',
        slug: 'exercicio-1',
        ordem: 1,
        descricao: 'Identifica o tipo correto de Conventional Commit para cada cenário.',
      },
      {
        nome: 'Reescreve o Commit',
        slug: 'exercicio-2',
        ordem: 2,
        descricao: 'Transforma commits maus em bons seguindo Conventional Commits.',
      },
      {
        nome: 'Simulação Git Flow',
        slug: 'exercicio-3',
        ordem: 3,
        descricao: 'Pratica o workflow completo do Git Flow com cenários reais.',
      },
      {
        nome: 'Code Review de Commits',
        slug: 'exercicio-4',
        ordem: 4,
        descricao: 'Analisa históricos de commits e identifica problemas.',
      },
      {
        nome: 'Qual a Próxima Versão?',
        slug: 'exercicio-5',
        ordem: 5,
        descricao: 'Calcula a próxima versão SemVer com base nos commits.',
      },
      {
        nome: 'Cria Tag e Release',
        slug: 'exercicio-6',
        ordem: 6,
        descricao: 'Hands-on de criar tags e releases seguindo o fluxo.',
      },
    ],
  },
  {
    nome: 'A Transformação',
    slug: 'lession-3',
    ordem: 3,
    descricao: 'Comparação antes e depois das práticas adotadas.',
    exercicios: [
      {
        nome: 'Simulação de Release',
        slug: 'exercicio-7',
        ordem: 7,
        descricao: 'Vivencia o ciclo completo de uma release.',
      },
      {
        nome: 'Changelog Reverso',
        slug: 'exercicio-8',
        ordem: 8,
        descricao: 'Gera um changelog a partir de um histórico de commits.',
      },
    ],
  },
  {
    nome: 'O Novo Mundo',
    slug: 'lession-4',
    ordem: 4,
    descricao: 'Como a equipa escala o novo fluxo.',
    exercicios: [],
  },
]

async function main() {
  const existing = await prisma.module.findUnique({
    where: { slug: moduleSlug },
    include: { lessions: true },
  })

  if (existing) {
    await prisma.exercise.deleteMany({
      where: {
        lession: {
          moduleId: existing.id,
        },
      },
    })
    await prisma.lession.deleteMany({
      where: { moduleId: existing.id },
    })
  }

  await prisma.module.upsert({
    where: { slug: moduleSlug },
    update: {
      nome: 'Git Flow & Versionamento',
      descricao: 'Domina Git Flow, Conventional Commits e Semantic Versioning com prática guiada.',
      lessions: {
        create: lessionsSeed.map((lession) => ({
          nome: lession.nome,
          slug: lession.slug,
          ordem: lession.ordem,
          exercicios: {
            create: lession.exercicios.map((exercicio) => ({
              nome: exercicio.nome,
              slug: exercicio.slug,
              ordem: exercicio.ordem,
              descricao: exercicio.descricao,
            })),
          },
        })),
      },
    },
    create: {
      nome: 'Git Flow & Versionamento',
      slug: moduleSlug,
      descricao: 'Domina Git Flow, Conventional Commits e Semantic Versioning com prática guiada.',
      lessions: {
        create: lessionsSeed.map((lession) => ({
          nome: lession.nome,
          slug: lession.slug,
          ordem: lession.ordem,
          exercicios: {
            create: lession.exercicios.map((exercicio) => ({
              nome: exercicio.nome,
              slug: exercicio.slug,
              ordem: exercicio.ordem,
              descricao: exercicio.descricao,
            })),
          },
        })),
      },
    },
  })
}

main()
  .catch((error) => {
    console.error('Erro ao executar seed', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

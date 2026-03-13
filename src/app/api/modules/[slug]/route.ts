import { NextResponse } from 'next/server'
import { getModuleBySlug } from '@/lib/modules'

interface Params {
  params: {
    slug: string
  }
}

export async function GET(_: Request, { params }: Params) {
  const module = await getModuleBySlug(params.slug)

  if (!module) {
    return NextResponse.json({ error: 'Module não encontrado' }, { status: 404 })
  }

  return NextResponse.json(module)
}

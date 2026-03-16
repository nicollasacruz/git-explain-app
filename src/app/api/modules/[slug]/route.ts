import { NextRequest, NextResponse } from 'next/server'
import { getModuleBySlug } from '@/lib/modules'

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params
  const module = await getModuleBySlug(slug)

  if (!module) {
    return NextResponse.json({ error: 'Module não encontrado' }, { status: 404 })
  }

  return NextResponse.json(module)
}

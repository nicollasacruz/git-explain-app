import { NextResponse } from 'next/server'
import { listModules } from '@/lib/modules'

export async function GET() {
  const modules = await listModules()
  return NextResponse.json(modules)
}

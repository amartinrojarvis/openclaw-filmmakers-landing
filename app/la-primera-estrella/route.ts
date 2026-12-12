import { readFile } from 'node:fs/promises'
import path from 'node:path'

// A self-contained, cookie-free film page with no third-party scripts.
export const dynamic = 'force-static'

export async function GET() {
  const page = await readFile(path.join(process.cwd(), 'app/la-primera-estrella/article.html'), 'utf8')
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}

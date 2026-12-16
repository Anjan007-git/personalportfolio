/**
 * Vercel serverless function — GET /api/contributions
 *
 * Returns real GitHub contribution data for the configured user:
 *   [{ date: "YYYY-MM-DD", count: number }, ...]
 *
 * Server-side only. Optional `GITHUB_TOKEN` env var (used only for higher rate
 * limits); required on Vercel: none. `GITHUB_USERNAME` defaults to
 * `Anjan007-git`.
 */
import { getContributions } from '../lib/contributions.cjs'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'method not allowed' })
    return
  }
  try {
    const data = await getContributions()
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=21600')
    res.status(200).json(data)
  } catch (err) {
    res.status(502).json({ error: 'contributions unavailable', detail: String((err && err.message) || err) })
  }
}

/**
 * GitHub contribution data — server-side only. Never import into client code.
 *
 * Fetches the public contribution feed for a GitHub user and parses each cell's
 * real date and count. Returns `[{ date, count }]` (YYYY-MM-DD, UTC). Results
 * are cached in memory with a TTL so we don't hammer GitHub on every request.
 *
 * Optional `GITHUB_TOKEN` is only used to authenticate the request (higher rate
 * limits); none is required for the public feed. The username defaults to
 * `GITHUB_USERNAME` and falls back to `Anjan007-git`.
 */

const USER_AGENT = 'anjan-portfolio-contrib/1.0'
const CACHE_TTL_MS = 6 * 60 * 60 * 1000 // 6h

let cache = { at: 0, data: null }

function username() {
  return process.env.GITHUB_USERNAME || 'Anjan007-git'
}

function parseContributions(html) {
  // GitHub currently renders one <td data-date="YYYY-MM-DD" data-level="0-4"
  // ...> per day, with a sibling <tool-tip> whose text is either "No
  // contributions on …" or "N contributions on …". We keep the real date and
  // extract the exact count from the tooltip, so totals/streaks match GitHub.
  const cells = html.split('<td')
  const map = new Map()
  for (const block of cells.slice(1)) {
    const d = block.match(/data-date="(\d{4}-\d{2}-\d{2})"/)
    if (!d) continue
    let count = 0
    const tip = block.match(/<tool-tip[\s\S]*?<\/tool-tip>/)
    if (tip) {
      const text = tip[0].replace(/<[^>]+>/g, ' ')
      const cm = text.match(/(\d+)\s+contributions?\s+on/i)
      if (cm) count = parseInt(cm[1], 10)
    }
    map.set(d[1], count)
  }
  if (map.size === 0) throw new Error('no contribution cells parsed')
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([date, count]) => ({ date, count }))
}

async function fetchContributions() {
  const user = username()
  const url = `https://github.com/users/${encodeURIComponent(user)}/contributions`
  const headers = {
    'User-Agent': USER_AGENT,
    Accept: 'text/html',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 10000)
  let res
  try {
    res = await fetch(url, { headers, signal: controller.signal, redirect: 'follow' })
  } finally {
    clearTimeout(timer)
  }
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
  const html = await res.text()
  return parseContributions(html)
}

/**
 * Returns `[{ date, count }]` for the configured user, using the in-memory
 * cache when fresh. Throws when the feed is unreachable or unparseable so the
 * caller can surface a clear "unavailable" state.
 */
async function getContributions(force = false) {
  const now = Date.now()
  if (!force && cache.data && now - cache.at < CACHE_TTL_MS) {
    return cache.data
  }
  const data = await fetchContributions()
  cache = { at: now, data }
  return data
}

module.exports = { getContributions, parseContributions }

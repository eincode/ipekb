export interface AccessEnv {
  /** e.g. "myteam.cloudflareaccess.com" */
  ACCESS_TEAM_DOMAIN?: string
  /** Application Audience (AUD) tag of the Access application. */
  ACCESS_AUD?: string
  /** "1" only in .dev.vars to skip the check locally. */
  ALLOW_INSECURE_DEV?: string
}

interface Jwk extends JsonWebKey {
  kid: string
}

let certCache: { at: number; keys: Jwk[] } | null = null

async function getKeys(team: string): Promise<Jwk[]> {
  if (certCache && Date.now() - certCache.at < 3600_000) return certCache.keys
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`)
  if (!res.ok) throw new Error('Cannot fetch Access certs')
  const { keys } = (await res.json()) as { keys: Jwk[] }
  certCache = { at: Date.now(), keys }
  return keys
}

function b64urlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '='))
  return Uint8Array.from(b, (c) => c.charCodeAt(0))
}

/** True when the request carries a valid Cloudflare Access JWT for our application. */
export async function isAuthorised(req: Request, env: AccessEnv): Promise<boolean> {
  if (env.ALLOW_INSECURE_DEV === '1') return true
  const team = env.ACCESS_TEAM_DOMAIN
  const aud = env.ACCESS_AUD
  const token = req.headers.get('Cf-Access-Jwt-Assertion')
  if (!team || !aud || !token) return false
  try {
    const [h, p, s] = token.split('.')
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h))) as { kid: string; alg: string }
    const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(p))) as {
      aud: string[] | string
      iss: string
      exp: number
    }
    if (header.alg !== 'RS256') return false
    const auds = Array.isArray(payload.aud) ? payload.aud : [payload.aud]
    if (!auds.includes(aud) || payload.iss !== `https://${team}` || payload.exp * 1000 < Date.now()) return false
    const jwk = (await getKeys(team)).find((k) => k.kid === header.kid)
    if (!jwk) return false
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(s), new TextEncoder().encode(`${h}.${p}`))
  } catch {
    return false
  }
}

import { CONTENT_DIR } from '../src/lib/articleTypes'

export interface GithubEnv {
  GITHUB_TOKEN: string
  /** "owner/name" */
  GITHUB_REPO: string
  GITHUB_BRANCH: string
}

export interface FileChange {
  additions: { path: string; contents: Uint8Array }[]
  deletions: string[]
}

function toBase64(bytes: Uint8Array): string {
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(bin)
}

async function gql<T>(env: GithubEnv, query: string, variables: Record<string, unknown>): Promise<T> {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'ipkb-cms',
    },
    body: JSON.stringify({ query, variables }),
  })
  if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`)
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] }
  if (json.errors?.length) throw new Error(`GitHub: ${json.errors.map((e) => e.message).join('; ')}`)
  return json.data as T
}

const owner = (env: GithubEnv) => env.GITHUB_REPO.split('/')[0]
const name = (env: GithubEnv) => env.GITHUB_REPO.split('/')[1]

/** Text of a file on the branch, or null if it does not exist. */
export async function readFile(env: GithubEnv, path: string): Promise<string | null> {
  const data = await gql<{ repository: { object: { text: string | null } | null } }>(
    env,
    `query($o:String!,$n:String!,$e:String!){repository(owner:$o,name:$n){object(expression:$e){... on Blob{text}}}}`,
    { o: owner(env), n: name(env), e: `${env.GITHUB_BRANCH}:${path}` },
  )
  return data.repository.object?.text ?? null
}

export async function fileExists(env: GithubEnv, path: string): Promise<boolean> {
  const data = await gql<{ repository: { object: { oid: string } | null } }>(
    env,
    `query($o:String!,$n:String!,$e:String!){repository(owner:$o,name:$n){object(expression:$e){oid}}}`,
    { o: owner(env), n: name(env), e: `${env.GITHUB_BRANCH}:${path}` },
  )
  return data.repository.object !== null
}

/** Raw JSON texts of every article file. */
export async function readAllArticleTexts(env: GithubEnv): Promise<string[]> {
  const data = await gql<{
    repository: { object: { entries: { name: string; object: { text: string | null } | null }[] } | null }
  }>(
    env,
    `query($o:String!,$n:String!,$e:String!){repository(owner:$o,name:$n){object(expression:$e){... on Tree{entries{name object{... on Blob{text}}}}}}}`,
    { o: owner(env), n: name(env), e: `${env.GITHUB_BRANCH}:${CONTENT_DIR}` },
  )
  const entries = data.repository.object?.entries ?? []
  return entries
    .filter((e) => e.name.endsWith('.json'))
    .map((e) => e.object?.text)
    .filter((t): t is string => typeof t === 'string')
}

async function headOid(env: GithubEnv): Promise<string> {
  const data = await gql<{ repository: { ref: { target: { oid: string } } | null } }>(
    env,
    `query($o:String!,$n:String!,$r:String!){repository(owner:$o,name:$n){ref(qualifiedName:$r){target{oid}}}}`,
    { o: owner(env), n: name(env), r: `refs/heads/${env.GITHUB_BRANCH}` },
  )
  if (!data.repository.ref) throw new Error(`Branch ${env.GITHUB_BRANCH} not found`)
  return data.repository.ref.target.oid
}

/** One atomic commit with all changes. Retries if the branch moved meanwhile. */
export async function commit(env: GithubEnv, headline: string, changes: FileChange): Promise<void> {
  const mutation = `mutation($i:CreateCommitOnBranchInput!){createCommitOnBranch(input:$i){commit{oid}}}`
  for (let attempt = 0; ; attempt++) {
    const oid = await headOid(env)
    try {
      await gql(env, mutation, {
        i: {
          branch: { repositoryNameWithOwner: env.GITHUB_REPO, branchName: env.GITHUB_BRANCH },
          message: { headline },
          expectedHeadOid: oid,
          fileChanges: {
            additions: changes.additions.map((a) => ({ path: a.path, contents: toBase64(a.contents) })),
            deletions: changes.deletions.map((path) => ({ path })),
          },
        },
      })
      return
    } catch (e) {
      const msg = e instanceof Error ? e.message : ''
      if (attempt < 2 && /expected|head|stale/i.test(msg)) continue
      throw e
    }
  }
}

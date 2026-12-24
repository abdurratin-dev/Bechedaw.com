"use server"

import { SERVER_URL } from "../server"

/**
 * Fetch JSON from a public backend endpoint without attaching auth.
 *
 * The auth-aware helpers in `server.ts` call Better Auth's `getToken()`,
 * which throws when there is no session — that breaks public pages for
 * guests. Public endpoints (listings, categories) don't require a JWT,
 * so this helper skips auth entirely and works for everyone.
 */
export const getPublicData = async (endpoint: string) => {
  const res = await fetch(`${SERVER_URL}${endpoint}`)
  const result = await res.json()
  return result
}

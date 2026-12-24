"use server"

import { SERVER_URL } from "../server"

/**
 * Fetch JSON from a public backend endpoint without attaching auth.
 *
 * The auth-aware helpers in `server.ts` call Better Auth's `getToken()`,
 * which throws when there is no session — that breaks public pages for
 * guests. Public endpoints (listings, categories) don't require a JWT,
 * so this helper skips auth entirely and works for everyone.
 *
 * `options.revalidate` opts the fetch into the Next.js data cache for the
 * given number of seconds (useful for rarely-changing data such as the
 * category list). By default the request is not cached.
 */
export const getPublicData = async (
  endpoint: string,
  options?: { revalidate?: number }
) => {
  const res = await fetch(
    `${SERVER_URL}${endpoint}`,
    options?.revalidate !== undefined
      ? { next: { revalidate: options.revalidate } }
      : undefined
  );
  const result = await res.json();
  return result;
};

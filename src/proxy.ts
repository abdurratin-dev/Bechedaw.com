import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./lib/auth";
import { headers } from "next/headers";

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  if (!session?.user) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (session?.user.isBanned) {
    return NextResponse.redirect(new URL("/banuser", request.url));
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    "/order/:path*",
    "/become-seller",
    "/payments",
    "/dashboard/:path*",
  ],
};

// Clerk auth disabled for local development
// Uncomment and add real keys when ready for production
// import { authMiddleware } from "@clerk/nextjs/server";

// export default authMiddleware({
//   publicRoutes: [
//     "/",
//     "/gigs",
//     "/gigs/(.*)",
//     "/book",
//     "/book/(.*)",
//     "/skills",
//     "/api/gigs",
//     "/api/gigs/(.*)",
//     "/api/skills",
//     "/sign-in(.*)",
//     "/sign-up(.*)",
//     "/api/webhooks(.*)",
//   ],
// });

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Passthrough middleware for local development
export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};

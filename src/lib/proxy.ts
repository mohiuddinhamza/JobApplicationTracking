import { NextRequest, NextResponse } from "next/server";
import {auth} from "@/lib/(authentication)/auth";

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({headers: request.headers,});
  if (!session && request.nextUrl.pathname.startsWith("/dashboard")) {
    //redirect url to signin page if user is not authenticated and trying to access dashboard
    const loginUrl = new URL("/api/auth/sign-in", request.url);
    // attach the current path to as callback url
    loginUrl.searchParams.set("callbackURL", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

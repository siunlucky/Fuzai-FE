import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const refreshToken = request.cookies.get("refresh-token")?.value;

    if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
        if (refreshToken) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
    }

    return NextResponse.next();

}
 

export const config = {
    matcher: ["/login", "/register"],
}
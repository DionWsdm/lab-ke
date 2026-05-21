import { NextResponse, NextRequest } from 'next/server'

export const isAuthenticated = false;
 
export default function checkAdminAuthenticated(request: NextRequest) {
  const pathName = request.nextUrl.pathname;
  const isLoginPage = pathName === "/admin/login";
 
  if (isAuthenticated || isLoginPage) {
    return NextResponse.next()
  }

  return NextResponse.redirect(new URL('/admin/login', request.url))
}
 
export const config = {
  matcher: '/admin/:path*',
}
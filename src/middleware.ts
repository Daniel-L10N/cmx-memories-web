import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  // Solo aplicar si estamos en /cmx-memories y la ruta no tiene el prefijo
  if (pathname.startsWith('/memories') && !pathname.startsWith('/cmx-memories')) {
    const url = request.nextUrl.clone();
    url.pathname = '/cmx-memories' + pathname;
    return NextResponse.redirect(url);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/memories/:path*'],
};

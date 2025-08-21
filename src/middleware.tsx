// /middleware.js
import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req) {
  const token = await getToken({ req });

  const path = req.nextUrl.pathname;

  // Proteger modulo cliente logueado
  if (path.startsWith('/cliente') && !token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Proteger modulo admin
  if (path.startsWith('/admin') && (!token || token.role !== 'admin')) {
    return NextResponse.redirect(new URL('/no-autorizado', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/cliente/:path*', '/admin/:path*']
};



// Con JSONWEBTOKEN

/*

// middleware.js
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req) {
  const token = req.cookies.get('token')?.value; // JWT emitido por Spring Boot

  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/admin')) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET); // misma clave que en Spring Boot
      if (decoded.role !== 'admin') {
        return NextResponse.redirect(new URL('/no-autorizado', req.url));
      }
    } catch {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  if (pathname.startsWith('/cliente')) {
    try {
      jwt.verify(token, process.env.JWT_SECRET); // válido pero sin rol específico
    } catch {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/cliente/:path*'],
};


*/
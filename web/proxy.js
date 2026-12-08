import { NextResponse } from 'next/server';

// SESSION_COOKIE_NAME in the API's src/session.js.
const SESSION_COOKIE_NAME = 'connect.sid';

// Only checks if a session cookie exists. 
export function proxy(request) {
  if (request.cookies.has(SESSION_COOKIE_NAME)) {
    return NextResponse.next();
  }

  // No cookie: go to the login page, and come back here afterwards.
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

// Only these pages run the proxy.
export const config = {
  matcher: [
    '/watchlists/new',
    '/watchlists/[id]/edit',
    '/watchlist-entries/new',
    '/watchlist-entries/[id]/edit',
  ],
};
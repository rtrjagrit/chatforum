import { NextResponse } from 'next/server';

// Route protection previously lived here, reading the backend's session
// cookie via next/headers. That only works when frontend and backend share
// a hostname (as in local dev). Once deployed to separate domains, this
// server can't see that cookie at all, so auth gating now happens
// client-side instead — see src/helpers/useAuthGuard.js.
export function middleware(request) {
    return NextResponse.next();
}

export const config = {
    matcher: [],
};

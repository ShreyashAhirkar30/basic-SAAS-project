// Temporarily disabled for testing
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Temporary middleware that allows all requests
export default function middleware(request: NextRequest) {
    return NextResponse.next();
}

/* 
// Original Clerk middleware (commented out for testing)
const isPublicRoute = createRouteMatcher([
    "/sign-in",
    "/sign-up",
    "/home",
    "/"
])
const isPublicApiRoute = createRouteMatcher([
"/api/Video"

])
export default clerkMiddleware(async (auth, req)=>{
    const {userId} = await  auth();
    const currentUrl = new URL (req.url)
    const isHomePage =  currentUrl.pathname === "/home"
    const isApiRequest = currentUrl.pathname.startsWith("/api")

if(userId && isPublicRoute (req) && !isHomePage){
    return NextResponse.redirect (new URL ("/home", req.url))
}

//not logged in 
if(!userId){
if(!isPublicRoute(req) && !isPublicApiRoute(req) ){
    return NextResponse.redirect (new URL ("/sign-in", req.url))


}
if(isApiRequest   && !isPublicApiRoute(req)){
    return  NextResponse.redirect(new URL ("/sign-in", req.url ))


}
}

return NextResponse.next ()



})
*/

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
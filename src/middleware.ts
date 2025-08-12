import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  // ミドルウェアを適用するパス
  //TODO:middlewareを適用するパスを変更する可能性あり
  matcher: ["/account/:path*", "/articles/:path*"],
  runtime: "nodejs",
};

/**
 * AI Bot Detection and Content Optimization Middleware
 * Detects AI crawlers and serves optimized content
 */

import { NextRequest, NextResponse } from "next/server";
import {
  isAIBotOrCrawler,
  getPreferredContentType,
  buildResponseHeaders,
} from "@/lib/proxy";

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";
  const acceptHeader = request.headers.get("accept") || "";

  // Check if this is an AI bot or crawler
  const isBot = isAIBotOrCrawler(userAgent);

  // Get preferred content type based on Accept header
  const contentType = getPreferredContentType(acceptHeader);

  // For AI bots requesting portfolio data, prefer markdown or JSON
  if (isBot && request.nextUrl.pathname === "/api/portfolio") {
    const response = NextResponse.next();

    // Add custom headers to help with content negotiation
    response.headers.set("X-Is-AI-Bot", isBot ? "true" : "false");
    response.headers.set("X-Preferred-Content-Type", contentType);
    response.headers.set("X-User-Agent", userAgent.substring(0, 100));

    return response;
  }

  // For sitemap and robots requests, ensure proper caching
  if (
    request.nextUrl.pathname === "/api/sitemap.xml" ||
    request.nextUrl.pathname === "/api/robots.txt"
  ) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "public, max-age=604800");
    return response;
  }

  return NextResponse.next();
}

/**
 * Configure which routes the middleware should run on
 */
export const config = {
  matcher: [
    "/api/portfolio",
    "/api/sitemap.xml",
    "/api/robots.txt",
    "/robots.txt",
    "/sitemap.xml",
  ],
};

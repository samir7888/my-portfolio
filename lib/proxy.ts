/**
 * Proxy utility for content negotiation and routing
 * Handles different content types based on Accept headers
 */

export type ContentType = "markdown" | "json" | "html";

/**
 * Determine content type based on Accept header
 * @param acceptHeader - The Accept header value from the request
 * @returns The preferred content type
 */
export function getPreferredContentType(acceptHeader: string): ContentType {
  if (!acceptHeader) return "json";

  // Parse Accept header for markdown requests
  if (
    acceptHeader.includes("text/markdown") ||
    acceptHeader.includes("application/markdown")
  ) {
    return "markdown";
  }

  // Parse Accept header for HTML requests
  if (acceptHeader.includes("text/html")) {
    return "html";
  }

  // Parse Accept header for JSON requests
  if (
    acceptHeader.includes("application/json") ||
    acceptHeader.includes("text/plain")
  ) {
    return "json";
  }

  // Default to JSON
  return "json";
}

/**
 * Get content type MIME type string
 * @param contentType - The content type
 * @returns The MIME type string
 */
export function getContentTypeMime(contentType: ContentType): string {
  switch (contentType) {
    case "markdown":
      return "text/markdown; charset=utf-8";
    case "html":
      return "text/html; charset=utf-8";
    case "json":
    default:
      return "application/json; charset=utf-8";
  }
}

/**
 * Check if the request is from an AI bot or crawler
 * @param userAgent - The User-Agent header value
 * @returns True if request is from a bot/crawler
 */
export function isAIBotOrCrawler(userAgent: string = ""): boolean {
  const botPatterns = [
    "GPTBot",
    "ChatGPT",
    "Claude",
    "Anthropic",
    "Perplexity",
    "YouBot",
    "Bytespider",
    "CCBot",
    "facebookexternalhit",
    "Twitterbot",
    "LinkedInBot",
    "Googlebot",
    "Bingbot",
    "Slurp",
    "DuckDuckBot",
    "Slotovod",
    "baiduspider",
    "yandexbot",
    "sogou",
    "AppleBot",
    "Travers",
    "Applebot-Extended",
  ];

  const userAgentLower = userAgent.toLowerCase();
  return botPatterns.some((pattern) =>
    userAgentLower.includes(pattern.toLowerCase()),
  );
}

/**
 * Get cache control headers based on content type
 * @param contentType - The content type
 * @returns Cache control header value
 */
export function getCacheControl(contentType: ContentType): string {
  // All content types are publicly cacheable for 1 hour
  // AI bots can cache longer for better efficiency
  return "public, max-age=3600";
}

/**
 * Generate robots directives based on user agent
 * @param userAgent - The User-Agent header value
 * @returns Array of directives for this user agent
 */
export function getRobotsDirectives(userAgent: string): string[] {
  const directives: string[] = [];

  if (isAIBotOrCrawler(userAgent)) {
    directives.push("index");
    directives.push("follow");
    directives.push("all");
  } else {
    directives.push("index");
    directives.push("follow");
  }

  return directives;
}

/**
 * Build headers for API response based on content negotiation
 * @param contentType - The content type to serve
 * @param userAgent - The User-Agent header (optional)
 * @returns Headers object for response
 */
export function buildResponseHeaders(
  contentType: ContentType,
  userAgent?: string,
): Record<string, string> {
  return {
    "Content-Type": getContentTypeMime(contentType),
    "Cache-Control": getCacheControl(contentType),
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer-when-downgrade",
    "X-Frame-Options": "SAMEORIGIN",
  };
}

/**
 * Format markdown for SEO optimization
 * @param markdown - The markdown content
 * @returns SEO-optimized markdown
 */
export function optimizeMarkdownForSEO(markdown: string): string {
  // Add meta information at the top for AI crawlers
  const seoHeader = `---
title: Sameer Basnet - Full Stack Developer
description: Full Stack Developer specializing in Next.js, React, TypeScript, and modern web technologies
keywords: developer, portfolio, fullstack, nextjs, react, typescript, web development
author: Sameer Basnet
robots: index, follow
canonical: https://sameerbasnet.com
---

`;

  return seoHeader + markdown;
}

/**
 * Create a sitemap entry for a resource
 * @param url - The URL of the resource
 * @param lastmod - Last modification date (optional)
 * @param changefreq - Change frequency (optional)
 * @param priority - Priority (optional)
 * @returns XML sitemap entry
 */
export function createSitemapEntry(
  url: string,
  lastmod?: string,
  changefreq?: string,
  priority?: string,
): string {
  let entry = `  <url>\n    <loc>${url}</loc>\n`;

  if (lastmod) {
    entry += `    <lastmod>${lastmod}</lastmod>\n`;
  }

  if (changefreq) {
    entry += `    <changefreq>${changefreq}</changefreq>\n`;
  }

  if (priority) {
    entry += `    <priority>${priority}</priority>\n`;
  }

  entry += `  </url>\n`;

  return entry;
}

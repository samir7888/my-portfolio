import { NextResponse } from "next/server";

/**
 * Serve robots.txt dynamically
 * Allows all bots to crawl the website
 */
export async function GET() {
  const robotsTxt = `# Robots.txt file for SEO
# Allow all search engine bots and AI crawlers to index the website

# Default rules for all bots
User-agent: *
Allow: /
Disallow: /private/
Disallow: /admin/
Disallow: /*.pdf$
Disallow: /api/

# Specific rules for common search engines
User-agent: Googlebot
Allow: /
Crawl-delay: 0

User-agent: Bingbot
Allow: /
Crawl-delay: 0

User-agent: Slurp
Allow: /
Crawl-delay: 0

User-agent: Duckduckbot
Allow: /

# AI Crawlers and Bots - Allow all
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Perplexity
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: YouBot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: AppleBot
Allow: /

User-agent: AppleBot-Extended
Allow: /

# Sitemap locations
Sitemap: https://sameerbasnet.com/api/sitemap.xml
Sitemap: https://sameerbasnet.com/sitemap.xml

# Crawl delay to prevent server overload (in seconds)
Crawl-delay: 1

# Request rate (pages per second) - higher is faster
Request-rate: 30/60`;

  return new NextResponse(robotsTxt, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=604800", // Cache for 1 week
      "X-Content-Type-Options": "nosniff",
    },
  });
}

# SEO Setup Guide for AI Bots & Search Engines

This guide explains all the SEO setup files created for your portfolio to ensure optimal indexing by search engines and AI crawlers.

## 📁 Files Created

### 1. **portfolio.md** (Root Directory)

- **Purpose**: Markdown file containing your complete portfolio information
- **Use Case**: AI bots can request this file for markdown-formatted data
- **Access**: Available at your domain or via `/api/portfolio` with markdown Accept header
- **Content**: Full portfolio details, projects, skills, contact information

### 2. **robots.txt** (Public Directory & API Route)

- **Location**: Both `public/robots.txt` (static) and `app/api/robots.txt/route.ts` (dynamic)
- **Purpose**: Tells search engines and bots what they can crawl
- **Features**:
  - Allows ALL bots and crawlers to index your content
  - Specifically allows AI bots: GPTBot, Claude, ChatGPT, Perplexity, etc.
  - Sets crawl delays to prevent server overload
  - Links to sitemap.xml for better discovery

### 3. **API Routes for Content Negotiation**

#### `/api/portfolio` (app/api/portfolio/route.ts)

Serves your portfolio in different formats based on request headers:

- **Request with `Accept: text/markdown`** → Returns markdown file
- **Request with `Accept: application/json`** → Returns JSON format
- **Request with `Accept: text/html`** → Returns HTML format (default)
- **Support for HEAD & OPTIONS** for crawler compatibility

#### `/api/sitemap.xml` (app/api/sitemap.xml/route.ts)

Generates a dynamic sitemap for search engines:

- Lists all important pages
- Includes priority and change frequency
- Updates automatically with current date
- Cached for 24 hours

#### `/api/robots.txt` (app/api/robots.txt/route.ts)

Serves robots.txt dynamically with:

- Allow rules for all bots
- AI crawler-specific directives
- Sitemap references
- Crawl delay settings

### 4. **Utility Files**

#### `lib/proxy.ts`

Content negotiation and routing utilities:

- `getPreferredContentType()` - Determines content type from Accept header
- `isAIBotOrCrawler()` - Detects AI bots and crawlers
- `buildResponseHeaders()` - Builds proper HTTP headers for responses
- `optimizeMarkdownForSEO()` - Adds SEO metadata to markdown
- Helper functions for cache control, robots directives, and sitemaps

#### `lib/seo-config.ts`

Centralized SEO configuration:

- Site metadata and author information
- Keywords and descriptions
- Project and skills data
- Structured data generation (JSON-LD)
- Page-specific SEO metadata
- Functions to generate Next.js metadata and structured data

#### `middleware.ts`

Content negotiation middleware:

- Detects requests from AI bots
- Routes to appropriate content type
- Adds custom headers for debugging
- Optimizes caching per content type

## 🚀 How It Works

### Content Negotiation Flow

```
Request from Bot/Crawler
        ↓
Middleware detects User-Agent
        ↓
Check Accept header
        ↓
/api/portfolio route
        ↓
Serve appropriate format (markdown/JSON/HTML)
        ↓
Add proper Cache-Control headers
```

### SEO Discovery Flow

```
Search Engine/AI Bot
        ↓
Reads robots.txt (public/robots.txt or /api/robots.txt)
        ↓
Discovers sitemap.xml (/api/sitemap.xml)
        ↓
Crawls all URLs listed in sitemap
        ↓
Indexes content based on Accept headers
```

## 🔧 Integration Steps

### 1. Update Domain References

Replace all instances of `sameerbasnet.com` with your actual domain:

- `lib/seo-config.ts` - Line 10
- `app/api/sitemap.xml/route.ts` - Line 8
- `public/robots.txt` - Line 34-35
- `app/api/robots.txt/route.ts` - Line 23-24

### 2. Add Structured Data to Layout

In your `app/layout.tsx`, import and use the SEO components:

```tsx
import { StructuredData } from "@/app/layout-seo";
import { generateMetadata } from "@/lib/seo-config";

export const metadata = generateMetadata();

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <StructuredData />
        {/* Other head elements */}
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 3. Add Meta Tags to Root Page

Include og:image and twitter cards in your metadata:

```tsx
// In app/page.tsx or layout
export const metadata: Metadata = {
  ...generateMetadata(),
  openGraph: {
    images: ["https://yourdomain.com/og-image.png"],
  },
};
```

### 4. Verify Setup

Test with these curl commands:

```bash
# Test markdown format
curl -H "Accept: text/markdown" https://yourdomain.com/api/portfolio

# Test JSON format
curl -H "Accept: application/json" https://yourdomain.com/api/portfolio

# Test robots.txt
curl https://yourdomain.com/api/robots.txt

# Test sitemap
curl https://yourdomain.com/api/sitemap.xml
```

## 📊 Supported AI Bots & Crawlers

All the following bots are **explicitly allowed** to crawl your site:

- **OpenAI**: GPTBot, ChatGPT-User
- **Anthropic**: Claude-Web, anthropic-ai
- **Perplexity**: PerplexityBot, Perplexity
- **You.com**: YouBot
- **ByteDance**: Bytespider
- **Meta**: facebookexternalhit
- **Social**: Twitterbot, LinkedInBot
- **Search Engines**: Googlebot, Bingbot, Slurp, DuckDuckBot
- **Apple**: AppleBot, AppleBot-Extended
- **Other**: Slotovod, baiduspider, yandexbot, sogou

## 🎯 SEO Best Practices Implemented

1. **Content Negotiation** - Different formats for different crawlers
2. **Structured Data** - JSON-LD for rich snippets
3. **Sitemap** - Auto-generated and submitted to crawlers
4. **Robots.txt** - Clear crawling directives
5. **Caching** - Optimized cache headers for different content
6. **Metadata** - Proper meta tags and OpenGraph data
7. **Mobile Friendly** - Responsive design with proper viewport
8. **Fast Loading** - Next.js optimization and caching
9. **Canonical URLs** - Prevent duplicate content
10. **Schema Markup** - Person and WebPage schema

## 🔍 Testing Your SEO Setup

### 1. Submit to Search Engines

- **Google**: https://search.google.com/search-console
- **Bing**: https://www.bing.com/webmasters
- **DuckDuckGo**: Submit via search console

### 2. Validate Structured Data

- Google Rich Results Test: https://search.google.com/test/rich-results
- Schema.org Validator: https://validator.schema.org/

### 3. Check Robots.txt & Sitemap

- https://www.robotstxt.org/
- Use browser: https://yourdomain.com/robots.txt
- Use browser: https://yourdomain.com/sitemap.xml

### 4. Test with AI Crawlers

```bash
# Simulate GPTBot request
curl -A "Mozilla/5.0 (compatible; GPTBot/1.0)" https://yourdomain.com/api/portfolio

# Check response format
curl -H "Accept: text/markdown" -A "Mozilla/5.0 (compatible; GPTBot/1.0)" https://yourdomain.com/api/portfolio
```

## 🚨 Important Configuration

### For Vercel Deployment

1. Add `portfolio.md` to your build output
2. Ensure API routes are enabled
3. Verify middleware runs on all routes
4. Check environment variables are set

### Update next.config.ts if needed:

```typescript
const nextConfig = {
  // Enable API routes
  api: {
    responseLimit: "8mb",
  },
  // Allow markdown files
  webpack: (config) => {
    config.resolve.extensions.push(".md");
    return config;
  },
};
```

## 📱 Monitor Your SEO

### Recommended Tools

- **Google Analytics**: Track bot traffic
- **Google Search Console**: Monitor indexing
- **Ahrefs**: Track backlinks and keywords
- **SEMrush**: Comprehensive SEO audit
- **Lighthouse**: Performance and SEO scores

## 🎓 Next Steps

1. ✅ Update domain references
2. ✅ Add structured data to layout
3. ✅ Deploy to production
4. ✅ Submit sitemap to search engines
5. ✅ Monitor indexing in search console
6. ✅ Track AI bot traffic in analytics
7. ✅ Optimize content based on performance

## 📞 Support

For issues or questions about SEO setup:

- Check robots.txt syntax: https://www.robotstxt.org/
- Validate sitemap: https://www.xml-sitemaps.com/
- Test structured data: https://validator.schema.org/
- Debug Accept headers: Check browser network tab

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: ✅ Production Ready

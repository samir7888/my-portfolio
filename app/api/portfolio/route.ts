import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";

/**
 * Handles GET requests for the portfolio
 * Serves markdown file when Accept header is 'text/markdown' or 'application/markdown'
 * Serves HTML version otherwise (default Next.js behavior)
 */
export async function GET(request: NextRequest) {
  try {
    // Get Accept header from request
    const acceptHeader = request.headers.get("accept") || "";

    // Check if client is requesting markdown format
    const isMarkdownRequest =
      acceptHeader.includes("text/markdown") ||
      acceptHeader.includes("application/markdown") ||
      acceptHeader.includes("text/plain");

    // If markdown requested, serve the markdown file
    if (isMarkdownRequest) {
      const portfolioPath = path.join(process.cwd(), "portfolio.md");

      if (!fs.existsSync(portfolioPath)) {
        return NextResponse.json(
          { error: "Portfolio markdown file not found" },
          { status: 404 },
        );
      }

      const markdownContent = fs.readFileSync(portfolioPath, "utf-8");

      return new NextResponse(markdownContent, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": 'inline; filename="portfolio.md"',
          "Cache-Control": "public, max-age=3600", // Cache for 1 hour
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    // Default: return JSON format with portfolio data
    const portfolioData = {
      name: "Sameer Basnet",
      title: "Full Stack Developer",
      bio: "A passionate full-stack developer specializing in modern web technologies",
      social: {
        github: "https://github.com/samir7888",
        twitter: "https://x.com/sameerbasnet78",
      },
      projects: [
        {
          name: "DairyFlow",
          description:
            "Digital milk sales tracker and analytics dashboard for dairy farmers",
          url: "https://dairyflow.basnetsameer.com.np/",
          github: "https://github.com/samir7888/DairyFlow",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Clerk", "Chart.js"],
        },
        {
          name: "BillNotify",
          description:
            "Nepal utility bill monitor that emails you when your NEA bill is payable",
          url: "https://billnotify.basnetsameer.com.np/",
          github: "https://github.com/samir7888/BillNotify",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Clerk", "Resend", "BullMQ", "Redis", "Recharts"],
        },
        {
          name: "Nepali Samachar",
          description:
            "Bilingual Nepali and English news platform with automated publishing",
          url: "https://www.nepalisamachar.xyz/",
          github: "https://github.com/samir7888/newss",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle ORM", "PostgreSQL", "next-intl", "GitHub Actions"],
        },
      ],
      skills: {
        frontend: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Framer Motion",
        ],
        backend: ["Node.js", "PostgreSQL", "API Development"],
        tools: ["Git", "GitHub", "Vercel", "VSCode", "ImageKit"],
      },
    };

    return NextResponse.json(portfolioData, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error("Portfolio API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

/**
 * Handle HEAD requests for compatibility with crawlers
 */
export async function HEAD(request: NextRequest) {
  const acceptHeader = request.headers.get("accept") || "";
  const isMarkdownRequest =
    acceptHeader.includes("text/markdown") ||
    acceptHeader.includes("application/markdown");

  const headers: Record<string, string> = {
    "Cache-Control": "public, max-age=3600",
    "Access-Control-Allow-Origin": "*",
  };

  if (isMarkdownRequest) {
    headers["Content-Type"] = "text/markdown; charset=utf-8";
  } else {
    headers["Content-Type"] = "application/json; charset=utf-8";
  }

  return new NextResponse(null, {
    status: 200,
    headers,
  });
}

/**
 * Handle OPTIONS requests for CORS preflight
 */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    },
  });
}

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
          name: "GitRank",
          description:
            "A comprehensive GitHub analytics platform that visualizes active developers by location",
          url: "https://gitrank.vercel.app/",
          github: "https://github.com/samir7888/Git-Rank",
          technologies: [
            "nextjs",
            "tailwind",
            "typescript",
            "recharts",
            "motion",
          ],
        },
        {
          name: "MemeHub",
          description:
            "An interactive meme creation studio with advanced canvas-based editing tools",
          url: "https://meme-warehouse.vercel.app/",
          github: "https://github.com/samir7888/Meme-hub",
          technologies: [
            "nextjs",
            "react",
            "postgresql",
            "tailwind",
            "typescript",
            "imagekit",
          ],
        },
        {
          name: "MovieVerse",
          description:
            "A comprehensive movie discovery platform with intelligent search functionality",
          url: "https://moviehub-zeta.vercel.app/",
          github: "https://github.com/samir7888/moviehub",
          technologies: ["react", "vite"],
        },
        {
          name: "HospitalProject",
          description:
            "A comprehensive healthcare website with patient portal and CMS",
          url: "https://hospital-project-peach.vercel.app/",
          github: "https://github.com/samir7888/Hospital-project",
          technologies: ["nextjs", "react", "tailwind", "typescript"],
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

/**
 * SEO Configuration for Portfolio
 * Used for dynamic metadata generation and SEO optimization
 */

export const seoConfig = {
  // Site metadata
  site: {
    title: "Sameer Basnet | Full Stack Developer",
    description:
      "Full Stack Developer specializing in Next.js, React, TypeScript, and modern web technologies. Explore my portfolio of innovative web projects.",
    url: "https://basnetsameer.com.np",
    ogImage: "https://basnetsameer.com.np/og-image.png",
    twitterHandle: "@sameerbasnet78",
  },

  // Author information
  author: {
    name: "Sameer Basnet",
    bio: "Full Stack Developer | Web Enthusiast | Open Source Contributor",
    email: "sameer@example.com",
    github: "https://github.com/samir7888",
    twitter: "https://x.com/sameerbasnet78",
    linkedin: "https://linkedin.com/in/sameerbasnet",
  },

  // Keywords for SEO
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
    "Web Design",
    "UI/UX Development",
    "JavaScript",
    "CSS",
    "HTML",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "Framer Motion",
  ],

  // Projects for structured data
  projects: [
    {
      name: "GitRank",
      description:
        "GitHub analytics platform with developer location visualization",
      url: "https://gitrank.vercel.app/",
      github: "https://github.com/samir7888/Git-Rank",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Recharts",
        "Framer Motion",
      ],
      image: "https://basnetsameer.com.np/projects/gitrank.png",
    },
    {
      name: "MemeHub",
      description:
        "Interactive meme creation studio with advanced editing tools",
      url: "https://meme-warehouse.vercel.app/",
      github: "https://github.com/samir7888/Meme-hub",
      technologies: [
        "Next.js",
        "React",
        "PostgreSQL",
        "TypeScript",
        "ImageKit",
      ],
      image: "https://basnetsameer.com.np/projects/memehub.png",
    },
    {
      name: "MovieVerse",
      description: "Movie discovery platform with intelligent search",
      url: "https://moviehub-zeta.vercel.app/",
      github: "https://github.com/samir7888/moviehub",
      technologies: ["React", "Vite"],
      image: "https://basnetsameer.com.np/projects/movieverse.png",
    },
    {
      name: "HospitalProject",
      description: "Comprehensive healthcare management system",
      url: "https://hospital-project-peach.vercel.app/",
      github: "https://github.com/samir7888/Hospital-project",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "https://basnetsameer.com.np/projects/hospital.png",
    },
  ],

  // Skills for structured data
  skills: {
    frontend: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "CSS3",
      "HTML5",
      "Responsive Design",
    ],
    backend: ["Node.js", "PostgreSQL", "MongoDB", "Express", "RESTful APIs"],
    tools: [
      "Git",
      "GitHub",
      "Vercel",
      "Visual Studio Code",
      "Docker",
      "npm",
      "yarn",
      "pnpm",
    ],
    platforms: ["Vercel", "Netlify", "AWS", "DigitalOcean"],
  },

  // Structured data for rich snippets
  structuredData: {
    type: "Person",
    jobTitle: "Full Stack Developer",
    description: "Full Stack Developer specializing in modern web technologies",
    email: "sameer@example.com",
    image: "https://basnetsameer.com.np/profile-image.jpg",
    sameAs: [
      "https://github.com/samir7888",
      "https://x.com/sameerbasnet78",
      "https://linkedin.com/in/sameerbasnet",
    ],
  },

  // Page-specific SEO
  pages: {
    home: {
      title: "Sameer Basnet | Full Stack Developer",
      description:
        "Welcome to my portfolio. I build beautiful, performant web applications with modern technologies.",
      keywords: ["portfolio", "full stack developer", "web development"],
    },
    projects: {
      title: "Projects | Sameer Basnet",
      description:
        "Explore my collection of web development projects showcasing expertise in modern web technologies.",
      keywords: ["projects", "portfolio", "web applications", "case studies"],
    },
    blog: {
      title: "Blog | Sameer Basnet",
      description:
        "Read articles and insights about web development, best practices, and technology trends.",
      keywords: ["blog", "articles", "web development", "programming"],
    },
  },

  // Social media metadata
  social: {
    twitter: {
      card: "summary_large_image",
      site: "@sameerbasnet78",
      creator: "@sameerbasnet78",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
    },
  },

  // Robots and crawling directives
  robots: {
    index: true,
    follow: true,
    maxSnippet: -1,
    maxImagePreview: "large",
    maxVideoPreview: -1,
  },

  // Canonical URL
  canonical: "https://basnetsameer.com.np",

  // Language
  language: "en",
  locale: "en-US",
};

/**
 * Generate metadata object for Next.js
 * Usage: export const metadata = generateMetadata();
 */
export function generateMetadata() {
  return {
    title: seoConfig.site.title,
    description: seoConfig.site.description,
    keywords: seoConfig.keywords.join(", "),
    author: seoConfig.author.name,
    creator: seoConfig.author.name,
    publisher: seoConfig.author.name,
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
    },
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      url: seoConfig.site.url,
      title: seoConfig.site.title,
      description: seoConfig.site.description,
      images: [
        {
          url: seoConfig.site.ogImage,
          width: 1200,
          height: 630,
          alt: seoConfig.site.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoConfig.site.title,
      description: seoConfig.site.description,
      images: [seoConfig.site.ogImage],
      creator: seoConfig.social.twitter.creator,
    },
    robots: {
      index: seoConfig.robots.index,
      follow: seoConfig.robots.follow,
      "max-snippet": seoConfig.robots.maxSnippet,
      "max-image-preview": seoConfig.robots.maxImagePreview,
      "max-video-preview": seoConfig.robots.maxVideoPreview,
    },
    alternates: {
      canonical: seoConfig.canonical,
    },
  };
}

/**
 * Generate JSON-LD structured data for search engines
 * Usage: Place in a <script> tag with type="application/ld+json"
 */
export function generateStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: seoConfig.author.name,
    url: seoConfig.site.url,
    sameAs: seoConfig.structuredData.sameAs,
    image: seoConfig.author.email,
    jobTitle: seoConfig.structuredData.jobTitle,
    description: seoConfig.structuredData.description,
    email: seoConfig.structuredData.email,
  };
}

/**
 * Generate portfolio JSON-LD for rich snippets
 */
export function generatePortfolioStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seoConfig.site.title,
    description: seoConfig.site.description,
    url: seoConfig.site.url,
    image: seoConfig.site.ogImage,
    author: {
      "@type": "Person",
      name: seoConfig.author.name,
      url: seoConfig.site.url,
      sameAs: seoConfig.author.github,
    },
    creator: {
      "@type": "Person",
      name: seoConfig.author.name,
    },
  };
}

export default seoConfig;

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GuidesPage() {
  const [search, setSearch] = useState("");

  const guides = [
    { id: 1, title: "Analytics", description: "Measure and track page performance using Next.js Speed Insights", link: "/guides/analytics" },
    { id: 2, title: "Authentication", description: "Learn how to implement authentication in your Next.js application.", link: "/guides/authentication" },
    { id: 3, title: "Backend for Frontend", description: "Learn how to use Next.js as a backend framework", link: "/guides/backend-for-frontend" },
    { id: 4, title: "Caching", description: "An overview of caching mechanisms in Next.js.", link: "/guides/caching" },
    { id: 5, title: "CI Build Caching", description: "Learn how to configure CI to cache Next.js builds", link: "/guides/ci-build-caching" },
    { id: 6, title: "Content Security Policy", description: "Learn how to set a Content Security Policy (CSP) for your Next.js application.", link: "/guides/content-security-policy" },
    { id: 7, title: "CSS-in-JS", description: "Use CSS-in-JS libraries with Next.js", link: "/guides/css-in-js" },
    { id: 8, title: "Custom Server", description: "Start a Next.js app programmatically using a custom server.", link: "/guides/custom-server" },
    { id: 9, title: "Data Security", description: "Learn the built-in data security features in Next.js and best practices for protecting data.", link: "/guides/data-security" },
    { id: 10, title: "Debugging", description: "Learn how to debug your Next.js application with VS Code, Chrome DevTools, or Firefox DevTools.", link: "/guides/debugging" },
    { id: 11, title: "Draft Mode", description: "Toggle between static and dynamic pages using Draft Mode.", link: "/guides/draft-mode" },
    { id: 12, title: "Environment Variables", description: "Learn to add and access environment variables in your Next.js application.", link: "/guides/environment-variables" },
    { id: 13, title: "Forms", description: "Learn how to create forms in Next.js with React Server Actions.", link: "/guides/forms" },
    { id: 14, title: "ISR", description: "Create or update static pages at runtime with Incremental Static Regeneration.", link: "/guides/isr" },
    { id: 15, title: "Instrumentation", description: "Learn how to use instrumentation to run code at server startup.", link: "/guides/instrumentation" },
    { id: 16, title: "Internationalization", description: "Add support for multiple languages with internationalized routing and localized content.", link: "/guides/internationalization" },
    { id: 17, title: "JSON-LD", description: "Add JSON-LD to your Next.js app to describe content to search engines and AI.", link: "/guides/json-ld" },
    { id: 18, title: "Lazy Loading", description: "Lazy load imported libraries and components to improve performance.", link: "/guides/lazy-loading" },
    { id: 19, title: "Development Environment", description: "Optimize your local development environment with Next.js.", link: "/guides/development-environment" },
    { id: 20, title: "MDX", description: "Learn how to configure and use MDX in Next.js apps.", link: "/guides/mdx" },
    { id: 21, title: "Memory Usage", description: "Optimize memory usage in development and production.", link: "/guides/memory-usage" },
    { id: 22, title: "Migrating", description: "Learn how to migrate from popular frameworks to Next.js.", link: "/guides/migrating" },
    { id: 23, title: "Multi-tenant", description: "Learn how to build multi-tenant apps with the App Router.", link: "/guides/multi-tenant" },
    { id: 24, title: "Multi-zones", description: "Learn how to build micro-frontends using Next.js Multi-Zones.", link: "/guides/multi-zones" },
    { id: 25, title: "OpenTelemetry", description: "Instrument your Next.js app with OpenTelemetry.", link: "/guides/opentelemetry" },
    { id: 26, title: "Package Bundling", description: "Optimize your application's server and client bundles.", link: "/guides/package-bundling" },
    { id: 27, title: "Prefetching", description: "Learn how to configure prefetching in Next.js.", link: "/guides/prefetching" },
    { id: 28, title: "Production", description: "Best practices for performance and user experience before going live.", link: "/guides/production" },
    { id: 29, title: "PWAs", description: "Learn how to build a Progressive Web App (PWA) with Next.js.", link: "/guides/pwas" },
    { id: 30, title: "Redirecting", description: "Learn the different ways to handle redirects in Next.js.", link: "/guides/redirecting" },
    { id: 31, title: "Sass", description: "Style your Next.js application using Sass.", link: "/guides/sass" },
    { id: 32, title: "Scripts", description: "Optimize 3rd party scripts with the built-in Script component.", link: "/guides/scripts" },
    { id: 33, title: "Self-Hosting", description: "Learn how to self-host your Next.js application.", link: "/guides/self-hosting" },
    { id: 34, title: "SPAs", description: "Next.js fully supports building Single-Page Applications (SPAs).", link: "/guides/spas" },
    { id: 35, title: "Static Exports", description: "Start as a static site or SPA, then optionally upgrade.", link: "/guides/static-exports" },
    { id: 36, title: "Tailwind CSS v3", description: "Style your app with Tailwind CSS v3 for broader browser support.", link: "/guides/tailwind-css-v3" },
    { id: 37, title: "Testing", description: "Set up Next.js with Cypress, Playwright, Vitest, and Jest.", link: "/guides/testing" },
    { id: 38, title: "Third Party Libraries", description: "Optimize performance with the @next/third-parties package.", link: "/guides/third-party-libraries" },
    { id: 39, title: "Upgrading", description: "Learn how to upgrade to the latest versions of Next.js.", link: "/guides/upgrading" },
    { id: 40, title: "Videos", description: "Recommendations and best practices for videos in Next.js apps.", link: "/guides/videos" },
  ];

  const filteredGuides = guides.filter((guide) =>
    guide.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📚 Next.js Guides</h1>
      <Input
        placeholder="Search guides..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => (
          <Card key={guide.id} className="shadow-md flex flex-col justify-between">
            <CardHeader>
              <CardTitle>{guide.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm mb-4">{guide.description}</p>
              <Link
                href={guide.link}
                className="w-full flex items-center justify-end"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <p className="mt-6 text-gray-500">No guides found.</p>
      )}
    </div>
  );
}

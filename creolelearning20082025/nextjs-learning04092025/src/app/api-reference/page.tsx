"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ApiReferencesPage() {
  const [search, setSearch] = useState("");

  const apiReferences = [
    {
      id: 1,
      title: "Directives",
      description:
        "Directives are used to modify the behavior of your Next.js application.",
      link: "/api-reference/directives",
    },
    {
      id: 2,
      title: "Components",
      description:
        "API Reference for Next.js built-in components.",
      link: "/api-reference/components",
    },
    {
      id: 3,
      title: "File-system conventions",
      description:
        "API Reference for Next.js file-system conventions.",
      link: "/api-reference/file-system-conventions",
    },
    {
      id: 4,
      title: "Functions",
      description:
        "API Reference for Next.js Functions and Hooks.",
      link: "/api-reference/functions",
    },
    {
      id: 5,
      title: "Configuration",
      description:
        "Learn how to configure Next.js applications.",
      link: "/api-reference/configuration",
    },
    {
      id: 6,
      title: "CLI",
      description:
        "API Reference for the Next.js Command Line Interface (CLI) tools.",
      link: "/api-reference/cli",
    },
    {
      id: 7,
      title: "Edge Runtime",
      description:
        "API Reference for the Edge Runtime.",
      link: "/api-reference/edge-runtime",
    },
    {
      id: 8,
      title: "Turbopack",
      description:
        "Turbopack is an incremental bundler optimized for JavaScript and TypeScript, written in Rust, and built into Next.js.",
      link: "/api-reference/turbopack",
    },
  ];

  const filteredReferences = apiReferences.filter((ref) =>
    ref.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📖 Next.js API References</h1>
      <Input
        placeholder="Search API references..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReferences.map((ref) => (
          <Card key={ref.id} className="shadow-md flex flex-col justify-between">
            <CardHeader>
              <CardTitle>{ref.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm mb-4">{ref.description}</p>
              <Link
                href={ref.link}
                className="w-full flex items-center justify-end"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReferences.length === 0 && (
        <p className="mt-6 text-gray-500">No API references found.</p>
      )}
    </div>
  );
}

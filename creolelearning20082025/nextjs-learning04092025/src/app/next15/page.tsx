"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Next15Page() {
  const [search, setSearch] = useState("");

  const features = [
    {
      id: 1,
      title: "Stable Partial Prerendering",
      description:
        "Partial prerendering moves from preview to stable for production apps.",
      link: "/next15/features/stable-partial-prerendering",
    },
    {
      id: 2,
      title: "Improved Server Actions",
      description:
        "Better ergonomics and caching support for server actions.",
      link: "/next15/features/improved-server-actions",
    },
    {
      id: 3,
      title: "React 19 Support",
      description:
        "Next.js 15 introduces compatibility with React 19 features.",
      link: "/next15/features/react19-support",
    },
    {
      id: 4,
      title: "Faster Builds with Turbopack",
      description:
        "Turbopack improvements make development and build times even faster.",
      link: "/next15/features/turbopack-faster-builds",
    },
    {
      id: 5,
      title: "Enhanced Rendering Flexibility",
      description:
        "More control over static, dynamic, and streaming rendering options.",
      link: "/next15/features/enhanced-rendering",
    },
  ];

  const filteredFeatures = features.filter((feature) =>
    feature.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🔥 Next.js 15 New Features</h1>
      <Input
        placeholder="Search features..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.map((feature) => (
          <Card key={feature.id} className="shadow-md flex flex-col justify-between">
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
              <Link
                href={feature.link}
                className="w-full flex items-center justify-end"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredFeatures.length === 0 && (
        <p className="mt-6 text-gray-500">No features found.</p>
      )}
    </div>
  );
}

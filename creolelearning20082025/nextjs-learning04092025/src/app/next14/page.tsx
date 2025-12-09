"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Next14Page() {
  const [search, setSearch] = useState("");

  const features = [
    {
      id: 1,
      title: "Partial Prerendering (Preview)",
      description: "Hybrid rendering combining static and dynamic content efficiently.",
      link: "/next14/features/partial-prerendering",
    },
    {
      id: 2,
      title: "Server Actions",
      description: "Run server-side logic directly from client components.",
      link: "/next14/features/server-actions",
    },
    {
      id: 3,
      title: "Enhanced Caching",
      description: "Improved full-route caching with granular invalidation.",
      link: "/next14/features/enhanced-caching",
    },
    {
      id: 4,
      title: "Enhanced Router",
      description: "Smarter navigation and routing improvements for App Router.",
      link: "/next14/features/enhanced-router",
    },
    {
      id: 5,
      title: "Improved Turbopack",
      description: "Faster builds and hot reload with Turbopack improvements.",
      link: "/next14/features/turbopack-improvements",
    },
  ];

  const filteredFeatures = features.filter((feature) =>
    feature.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js 14 New Features</h1>
      <Input
        placeholder="Search features..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.map((feature) => (
          <Card
            key={feature.id}
            className="shadow-md flex flex-col justify-between"
          >
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm mb-4">
                {feature.description}
              </p>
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

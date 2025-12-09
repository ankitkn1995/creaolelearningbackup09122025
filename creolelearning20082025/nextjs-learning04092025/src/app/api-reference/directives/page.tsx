"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DirectivesPage() {
  const [search, setSearch] = useState("");

  const directives = [
    {
      id: 1,
      title: "use cache",
      description:
        "Learn how to use the use cache directive to cache data in your Next.js application.",
      link: "/api-reference/directives/useCache",
    },
    {
      id: 2,
      title: "use client",
      description:
        "Learn how to use the use client directive to render a component on the client.",
      link: "/api-reference/directives/useClient",
    },
    {
      id: 3,
      title: "use server",
      description:
        "Learn how to use the use server directive to execute code on the server.",
      link: "/api-reference/directives/useServer",
    },
  ];

  const filteredDirectives = directives.filter((directive) =>
    directive.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚡ Next.js Directives</h1>
      <Input
        placeholder="Search directives..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDirectives.map((directive) => (
          <Card
            key={directive.id}
            className="shadow-md flex flex-col justify-between"
          >
            <CardHeader>
              <CardTitle>{directive.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm mb-4">
                {directive.description}
              </p>
              <Link
                href={directive.link}
                className="w-full flex items-center justify-end"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDirectives.length === 0 && (
        <p className="mt-6 text-gray-500">No directives found.</p>
      )}
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const react18Features = [
  { id: "concurrent", title: "Concurrent Rendering", route: "/react18/concurrent" },
  { id: "start-transition", title: "startTransition", route: "/react18/start-transition" },
  { id: "use-deferred", title: "useDeferredValue", route: "/react18/use-deferred" },
  { id: "batching", title: "Automatic Batching", route: "/react18/batching" },
  { id: "ssr", title: "Streaming SSR", route: "/react18/ssr" },
  { id: "suspense", title: "Suspense for Data Fetching", route: "/react18/suspense" },
];

const React18Page = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Filter features based on search text
  const filteredFeatures = react18Features.filter((feature) =>
    feature.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">⚛️ React 18 - New Features</h1>

      {/* Search box */}
      <div className="mb-6 max-w-md">
        <Input
          type="text"
          placeholder="🔍 Search features..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.length > 0 ? (
          filteredFeatures.map((feature) => (
            <Card
              key={feature.id}
              className="hover:shadow-lg transition cursor-pointer"
              onClick={() => navigate(feature.route)}
            >
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" onClick={() => navigate(feature.route)}>
                  Learn →
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            ❌ No features found
          </p>
        )}
      </div>
    </div>
  );
};

export default React18Page;

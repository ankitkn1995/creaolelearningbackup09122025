import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // shadcn/ui Input

const react19Features = [
  { id: "use-hook", title: "The use Hook", route: "/react19/use" },
  { id: "actions", title: "Actions (useActionState)", route: "/react19/actions" },
  { id: "forms", title: "Form Submission Improvements", route: "/react19/forms" },
  { id: "assets", title: "Asset Loading", route: "/react19/assets" },
  { id: "server-components", title: "Better Server Components", route: "/react19/server-components" },
  { id: "suspense", title: "Improved Suspense", route: "/react19/suspense" },
];

const React19Page = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Filter features by search
  const filteredFeatures = react19Features.filter((feature) =>
    feature.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">⚛️ React 19 - New Features</h1>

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

export default React19Page;

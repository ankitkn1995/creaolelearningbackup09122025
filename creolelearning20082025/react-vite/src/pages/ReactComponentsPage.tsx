import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// ✅ Different types of React components
const reactComponents = [
  { id: "function", title: "Function Components", route: "/component/function" },
  { id: "class", title: "Class Components", route: "/component/class" },
  { id: "controlled", title: "Controlled Components", route: "/component/controlled" },
  { id: "uncontrolled", title: "Uncontrolled Components", route: "/component/uncontrolled" },
  { id: "hoc", title: "Higher-Order Components (HOC)", route: "/component/hoc" },
  { id: "pure", title: "Pure Components", route: "/component/pure" },
  { id: "memo", title: "Memoized Components (React.memo)", route: "/component/memo" },
  { id: "forwardref", title: "ForwardRef Components", route: "/component/forwardref" },
  { id: "error-boundary", title: "Error Boundary Components", route: "/component/error-boundary" },
];

const ReactComponentsPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Filter components by search input
  const filteredComponents = reactComponents.filter((comp) =>
    comp.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">⚛️ React - Types of Components</h1>

      {/* Search box */}
      <div className="mb-6 max-w-md">
        {/* <Input
          type="text"
          placeholder="🔍 Search components..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        /> */}
      </div>

      {/* Component cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComponents.length > 0 ? (
          filteredComponents.map((comp) => (
            <Card
              key={comp.id}
              className="hover:shadow-lg transition cursor-pointer"
              onClick={() => navigate(comp.route)}
            >
              <CardHeader>
                <CardTitle>{comp.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" onClick={() => navigate(comp.route)}>
                  Learn →
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            ❌ No components found
          </p>
        )}
      </div>
    </div>
  );
};

export default ReactComponentsPage;

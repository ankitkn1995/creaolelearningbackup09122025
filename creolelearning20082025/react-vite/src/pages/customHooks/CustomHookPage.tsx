import React from "react";
import { Outlet, useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const customHooks = [
  { id: "use-fetch", title: "useFetch", route: "/custom-hooks/usefetch" },
  { id: "use-local-storage", title: "useLocalStorage", route: "/custom-hooks/use-local-storage" },
  { id: "use-toggle", title: "useToggle", route: "/custom-hooks/use-toggle" },
];


const CustomHookPage = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">🛠️ Custom Hooks</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customHooks.map((hook) => (
          <Card
            key={hook.id}
            className="hover:shadow-lg transition cursor-pointer"
            onClick={() => navigate(hook.route)}
          >
            <CardHeader>
              <CardTitle>{hook.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Learn →</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <Outlet />
    </div>
  );
};

export default CustomHookPage;

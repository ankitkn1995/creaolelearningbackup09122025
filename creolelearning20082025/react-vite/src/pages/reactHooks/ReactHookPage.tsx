import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // shadcn/ui Input

const reactHooks = [
  { id: "use-state", title: "useState", route: "/hooks/use-state" },
  { id: "use-effect", title: "useEffect", route: "/hooks/use-effect" },
  { id: "use-context", title: "useContext", route: "/hooks/use-context" },
  { id: "use-reducer", title: "useReducer", route: "/hooks/use-reducer" },
  { id: "use-callback", title: "useCallback", route: "/hooks/use-callback" },
  { id: "use-memo", title: "useMemo", route: "/hooks/use-memo" },
  { id: "use-ref", title: "useRef", route: "/hooks/use-ref" },
  { id: "use-imperative-handle", title: "useImperativeHandle", route: "/hooks/use-imperative-handle" },
  { id: "use-layout-effect", title: "useLayoutEffect", route: "/hooks/use-layout-effect" },
  { id: "use-debug-value", title: "useDebugValue", route: "/hooks/use-debug-value" },
  { id: "use-id", title: "useId", route: "/hooks/use-id" },
  { id: "use-transition", title: "useTransition", route: "/hooks/use-transition" },
  { id: "use-deferred-value", title: "useDeferredValue", route: "/hooks/use-deferred-value" },
  { id: "use-sync-external-store", title: "useSyncExternalStore", route: "/hooks/use-sync-external-store" },
  { id: "use-insertion-effect", title: "useInsertionEffect", route: "/hooks/use-insertion-effect" },
];

const ReactHookPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredHooks = reactHooks.filter((hook) =>
    hook.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-3 p-6">
      <h1 className="text-2xl font-bold mb-6">⚛️ React Hooks</h1>

      {/* Search input */}
      <div className="mb-6 max-w-md">
        <Input
          type="text"
          placeholder="🔍 Search hooks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Hook cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHooks.length > 0 ? (
          filteredHooks.map((hook) => (
            <Card
              key={hook.id}
              className="hover:shadow-lg transition cursor-pointer"
              onClick={() => navigate(hook.route)}
            >
              <CardHeader>
                <CardTitle>{hook.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" onClick={() => navigate(hook.route)}>
                  Learn →
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            ❌ No hooks found
          </p>
        )}
      </div>
    </div>
  );
};

export default ReactHookPage;

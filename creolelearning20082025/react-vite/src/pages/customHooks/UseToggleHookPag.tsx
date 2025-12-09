"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import useToggle from "@/components/hooks/custom/useToggle/useToggle";

const UseToggleHookPage = () => {
  const { value, onToggle } = useToggle(false);

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-2">🪝 useToggle Hook Demo</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A simple custom hook for toggling <code>true/false</code> states.
        </p>
      </div>

      {/* Demo Card */}
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Toggle Example</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg">
            Current state:{" "}
            <span
              className={value ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}
            >
              {value ? "✅ ON" : "❌ OFF"}
            </span>
          </p>
          <Button onClick={onToggle} className="w-full">
            {value ? "Turn OFF" : "Turn ON"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default UseToggleHookPage;

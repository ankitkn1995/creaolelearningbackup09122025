import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ControlledComponent = () => {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(name);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Controlled Component
      </h1>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Controlled Input Example</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input is controlled via React state */}
            <Input
              type="text"
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Button type="submit" className="w-full">
              Submit
            </Button>
          </form>

          {name && (
            <p className="mt-4 text-green-600 font-medium">
              ✅ You entered: {name}
            </p>
          )}
          {submitted && (
            <p className="mt-4 text-green-600 font-medium">
              ✅ You submitted: {submitted}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">📘 Key Points:</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>The <b>value</b> of the input is controlled by React state.</li>
          <li>Every keystroke updates the state via <code>onChange</code>.</li>
          <li>React has full control over the form element.</li>
          <li>Useful for validation, conditional rendering, and dynamic forms.</li>
        </ul>
      </div>
    </div>
  );
};

export default ControlledComponent;

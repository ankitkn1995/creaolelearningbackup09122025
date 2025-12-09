import React, { useRef, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const UncontrolledComponent = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameRef.current) {
      setSubmitted(nameRef.current.value);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Uncontrolled Component
      </h1>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Uncontrolled Input Example</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input value is NOT controlled by React */}
            <Input type="text" placeholder="Enter your name..." ref={nameRef} />

            <Button type="submit" className="w-full">
              Submit
            </Button>
          </form>

          {submitted && (
            <p className="mt-4 text-blue-600 font-medium">
              ✅ You entered: {submitted}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">📘 Key Points:</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>The input’s value is handled by the <b>DOM</b>, not React.</li>
          <li>We use a <code>ref</code> to access the value when needed.</li>
          <li>No state updates on every keystroke (less overhead).</li>
          <li>Useful for simple forms, file inputs, or integrating with non-React libraries.</li>
        </ul>
      </div>
    </div>
  );
};

export default UncontrolledComponent

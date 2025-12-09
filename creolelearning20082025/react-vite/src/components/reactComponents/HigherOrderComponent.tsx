import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// ✅ Higher Order Component
function withLogger(WrappedComponent: React.ComponentType<any>) {
  return function EnhancedComponent(props: any) {
    console.log(`Rendering ${WrappedComponent.name} with props:`, props);
    return <WrappedComponent {...props} />;
  };
}

// ✅ Example wrapped component
const Hello = ({ name }: { name: string }) => {
  return <p className="text-lg font-semibold">Hello, {name} 👋</p>;
};

// ✅ HOC applied
const HelloWithLogger = withLogger(Hello);

const HigherOrderComponent = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React: Higher Order Component (HOC)</h1>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Example: withLogger HOC</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Wrapped component automatically logs props */}
          <HelloWithLogger name="Alice" />
          <HelloWithLogger name="Bob" />
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">📘 What is an HOC?</h2>
        <p className="text-gray-700 mb-2">
          A Higher-Order Component (HOC) is a function that takes a component and
          returns a new one with added behavior or props. It helps in reusing
          logic across multiple components.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>HOCs wrap components and enhance them with extra functionality.</li>
          <li>Example use cases: logging, authentication, theming.</li>
          <li>
            <b>Before Hooks</b>, HOCs were the main way to share logic across
            components.
          </li>
          <li>
            <b>Now</b>, with functional components and hooks,{" "}
            <code>custom hooks</code> are usually preferred.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>HOCs still exist but are less common in modern React (hooks are better).</li>
          <li>You may still see them in older codebases or libraries (like Redux’s <code>connect()</code>).</li>
          <li>They work with both class and functional components.</li>
        </ul>
      </div>
    </div>
  );
};

export default HigherOrderComponent

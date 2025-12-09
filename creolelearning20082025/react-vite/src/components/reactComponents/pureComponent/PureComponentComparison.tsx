import React, { useState, memo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/////////////////////
// ✅ Class PureComponent
/////////////////////
class CounterClass extends React.PureComponent<{ count: number }> {
  render() {
    console.log("🔵 Class Counter Rendered");
    return (
      <p className="text-lg font-semibold">Class Count: {this.props.count}</p>
    );
  }
}

/////////////////////
// ✅ Functional React.memo
/////////////////////
const CounterFunction = memo(({ count }: { count: number }) => {
  console.log("🟢 Functional Counter Rendered");
  return (
    <p className="text-lg font-semibold">Functional Count: {count}</p>
  );
});

/////////////////////
// ✅ Demo Page
/////////////////////
const PureComponentComparison = () => {
  const [classCount, setClassCount] = useState(0);
  const [functionCount, setFunctionCount] = useState(0);
  const [text, setText] = useState("");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React: PureComponent vs React.memo
      </h1>

      {/* Class Component Example */}
      <Card className="mb-6 max-w-md">
        <CardHeader>
          <CardTitle>Class Component (PureComponent)</CardTitle>
        </CardHeader>
        <CardContent>
          <CounterClass count={classCount} />

          <div className="mt-4 space-x-2">
            <Button onClick={() => setClassCount(classCount)}>
              Re-render w/o Change
            </Button>
            <Button onClick={() => setClassCount(classCount + 1)}>
              Increment Class Counter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Functional Component Example */}
      <Card className="mb-6 max-w-md">
        <CardHeader>
          <CardTitle>Functional Component (React.memo)</CardTitle>
        </CardHeader>
        <CardContent>
          <CounterFunction count={functionCount} />

          <div className="mt-4 space-x-2">
            <Button onClick={() => setFunctionCount(functionCount)}>
              Re-render w/o Change
            </Button>
            <Button onClick={() => setFunctionCount(functionCount + 1)}>
              Increment Functional Counter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Input that doesn't affect counters */}
      <div className="mt-6 max-w-md">
        <input
          type="text"
          className="p-2 border rounded w-full"
          placeholder="Type something (doesn’t affect counters)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">📘 What’s Happening?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            <b>React.PureComponent</b> (Class) skips re-render if props/state
            don’t change.
          </li>
          <li>
            <b>React.memo</b> (Functional) does the same for function components.
          </li>
          <li>
            Now, <b>Class Counter</b> and <b>Functional Counter</b> have separate
            states — incrementing one doesn’t re-render the other.
          </li>
          <li>
            Both still skip unnecessary re-renders when state value hasn’t changed.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PureComponentComparison;

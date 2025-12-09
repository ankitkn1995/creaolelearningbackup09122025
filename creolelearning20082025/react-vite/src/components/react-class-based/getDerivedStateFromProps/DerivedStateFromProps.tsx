import React, { Component } from 'react';
import DerivedStateLifeCycle from './DerivedStateLifeCycle';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

/**
 * Parent component demonstrates passing props to child component
 * and updating state to show getDerivedStateFromProps in action.
 */
const DerivedStateFromProps = () => {
  const [count, setCount] = React.useState(0);
  const [text, setText] = React.useState("");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ Demo: getDerivedStateFromProps</h1>

      {/* Parent Controls */}
      <Card className="mb-6 max-w-md">
        <CardHeader>
          <CardTitle>Parent Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-2">Parent count: {count}</p>
          <div className="space-x-2 mb-4">
            <Button onClick={() => setCount(count)}>Re-render w/o Change</Button>
            <Button onClick={() => setCount(count + 1)}>Increment Count</Button>
          </div>
          <input
            type="text"
            className="p-2 border rounded w-full"
            placeholder="Type something (doesn't affect child)"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Child component */}
      <DerivedStateLifeCycle parentCount={count} />

      {/* Explanation */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">📘 What’s Happening?</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            <b>getDerivedStateFromProps</b> runs before every render (mounting + updating) and
            allows child to update internal state based on parent props.
          </li>
          <li>
            Clicking <b>Increment Count</b> triggers a prop change → child updates derived state.
          </li>
          <li>
            Clicking <b>Re-render w/o Change</b> triggers a re-render without changing derived state.
          </li>
          <li>
            Logs show lifecycle method calls in real time inside the child component.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DerivedStateFromProps
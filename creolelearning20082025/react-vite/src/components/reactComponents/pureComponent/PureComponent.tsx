import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// ✅ PureComponent
class Counter extends React.PureComponent<{ count: number }> {
  render() {
    console.log('Rendering Counter component...');
    return <p className="text-lg font-semibold">Count: {this.props.count}</p>;
  }
}

const PureComponent = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React: PureComponent</h1>

      {/* Demo */}
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Example: PureComponent Optimization</CardTitle>
        </CardHeader>
        <CardContent>
          <Counter count={count} />

          <div className="mt-4 space-x-2">
            <Button onClick={() => setCount(count)}>
              Re-render w/o Change
            </Button>
            <Button onClick={() => setCount(count + 1)}>Increment</Button>
          </div>

          <input
            type="text"
            className="mt-4 p-2 border rounded w-full"
            placeholder="Type something (doesn’t affect Counter)"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </CardContent>
      </Card>
      {/* ✅ Button to navigate to Comparison Component */}
      <div className="mt-6">
        <Button variant="outline" onClick={() => navigate('/component/pure/comparison')}>
          🔄 Compare in Class and Function →
        </Button>
      </div>
      {/* Explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">📘 What is PureComponent?</h2>
        <p className="text-gray-700 mb-2">
          <b>React.PureComponent</b> is like <code>React.Component</code> but
          with a built-in <code>shouldComponentUpdate()</code> that does a
          shallow comparison of props and state. If nothing changes, it skips
          re-rendering.
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Helps optimize performance by avoiding unnecessary re-renders.
          </li>
          <li>
            Works only for <b>class components</b>.
          </li>
          <li>
            In <b>functional components</b>, use <code>React.memo</code>{' '}
            instead.
          </li>
        </ul>
      </div>

      {/* Notes */}
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <h2 className="font-semibold mb-2">⚠️ Important Notes</h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            Does a <b>shallow comparison</b> (not deep compare).
          </li>
          <li>
            If props are objects/arrays and mutate in place, PureComponent may
            not detect changes.
          </li>
          <li>
            Best used with <b>immutable data</b>.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PureComponent;

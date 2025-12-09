import React, { Component } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ConstructorDemoState {
  count: number;
  logs: string[];
}

class ConstructorMethod extends Component<{}, ConstructorDemoState> {
  constructor(props: {}) {
    super(props);

    // Initialize state
    this.state = {
      count: 0,
      logs: ["Constructor: Component created & state initialized"],
    };

    console.log("Constructor called");
  }

  increment = () => {
    this.setState((prev) => ({
      count: prev.count + 1,
      logs: [...prev.logs, "setState: Count incremented"],
    }));
  };

  componentDidMount() {
    this.setState((prev) => ({
      logs: [...prev.logs, "componentDidMount: Component mounted"],
    }));
  }

  render() {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">⚛️ Demo: Constructor</h1>

        {/* Control Card */}
        <Card className="mb-6 max-w-md">
          <CardHeader>
            <CardTitle>Constructor in Action</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              <span className="font-semibold">Current Count:</span>{" "}
              {this.state.count}
            </p>
            <Button onClick={this.increment}>Increment Count</Button>
          </CardContent>
        </Card>

        {/* Logs */}
        <Card className="mb-6 max-w-md">
          <CardHeader className="bg-purple-200">
            <CardTitle className="text-lg font-bold text-gray-800">
              Lifecycle Logs
            </CardTitle>
          </CardHeader>
          <CardContent className="bg-purple-50">
            <div className="bg-white border border-gray-300 rounded p-3 max-h-64 overflow-y-auto">
              <ul className="text-sm text-gray-700 space-y-1">
                {this.state.logs.map((log, index) => (
                  <li key={index} className="p-1 bg-gray-100 rounded">
                    {log}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Explanation */}
        <div className="mt-6 p-4 bg-purple-50 rounded max-w-md">
          <h2 className="font-semibold mb-2">📘 About Constructor</h2>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            <li>
              <code>constructor()</code> is the <b>first method</b> called when a class component is created.
            </li>
            <li>
              It’s used to <b>initialize state</b> and <b>bind methods</b>.
            </li>
            <li>
              Runs only <b>once</b> when the component mounts.
            </li>
            <li>
              Avoid side effects here — use <code>componentDidMount</code> instead.
            </li>
          </ul>
        </div>
      </div>
    );
  }
}

export default ConstructorMethod

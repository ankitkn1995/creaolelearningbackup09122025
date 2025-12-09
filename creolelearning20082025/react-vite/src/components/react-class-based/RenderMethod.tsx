import React, { Component } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RenderDemoState {
  count: number;
  logs: string[];
}

class RenderMethod extends Component<{}, RenderDemoState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
      logs: ["Constructor: Component created"],
    };
  }

  increment = () => {
    this.setState((prev) => ({
      count: prev.count + 1,
      logs: [...prev.logs, "setState: Increment triggered"],
    }));
  };

  render() {
    // Every time render runs, add a log entry
    if (
      this.state.logs[this.state.logs.length - 1] !== "render(): UI re-rendered"
    ) {
      this.state.logs.push("render(): UI re-rendered");
    }

    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">⚛️ Demo: Render Method</h1>

        {/* Control Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Render Method in Action</CardTitle>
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
        <Card className="mb-6">
          <CardHeader className="bg-orange-200">
            <CardTitle className="text-lg font-bold text-gray-800">
              Render Logs
            </CardTitle>
          </CardHeader>
          <CardContent className="bg-orange-50">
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
        <div className="mt-6 p-4 bg-orange-50 rounded">
          <h2 className="font-semibold mb-2">📘 About render()</h2>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            <li>
              <code>render()</code> is called <b>after constructor</b> and then
              again on <b>every state or prop change</b>.
            </li>
            <li>
              It must be a <b>pure function</b> – no API calls, no{" "}
              <code>setState</code>, only returns UI.
            </li>
            <li>
              React uses the output of <code>render()</code> to update the DOM.
            </li>
            <li>
              It’s the <b>most frequently called lifecycle method</b>.
            </li>
          </ul>
        </div>
      </div>
    );
  }
}

export default RenderMethod

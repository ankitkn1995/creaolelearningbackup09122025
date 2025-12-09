import React, { Component } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  parentCount: number;
}

interface State {
  derivedCount: number;
  logs: string[];
}

/////////////////////
// ✅ Child Component using getDerivedStateFromProps
/////////////////////
class DerivedStateLifeCycle extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      derivedCount: props.parentCount,
      logs: ["Constructor: Initialize state from props"],
    };
  }

  // Called before every render, on mounting & updating
  static getDerivedStateFromProps(nextProps: Props, prevState: State) {
    const logs = [...prevState.logs];
    logs.push(
      `getDerivedStateFromProps: nextProps.parentCount=${nextProps.parentCount}, prevState.derivedCount=${prevState.derivedCount}`
    );

    if (nextProps.parentCount !== prevState.derivedCount) {
      logs.push("Updating derivedCount to match new props.parentCount");
      return { derivedCount: nextProps.parentCount, logs };
    }
    return { logs }; // just update logs
  }

  componentDidMount() {
    this.setState((prev) => ({
      logs: [...prev.logs, "componentDidMount: Component mounted"],
    }));
  }

  componentDidUpdate(prevProps: Props, prevState: State) {
  if (prevProps.parentCount !== this.props.parentCount) {
    this.setState((prev) => ({
      logs: [...prev.logs, "componentDidUpdate: Component updated"],
    }));
  }
}

  render() {
    return (
      <Card className="w-full mt-4">
        <CardHeader className="bg-green-200">
          <CardTitle className="text-lg font-bold text-gray-800">
            DerivedChild Component
          </CardTitle>
        </CardHeader>
        <CardContent className="bg-green-50">
          <p className="mb-2">
            <span className="font-semibold">Prop parentCount:</span> {this.props.parentCount}
          </p>
          <p className="mb-4">
            <span className="font-semibold text-green-600">Derived state:</span> {this.state.derivedCount}
          </p>

          {/* Logs */}
          <div className="bg-white border border-gray-300 rounded p-3 max-h-64 overflow-y-auto">
            <h4 className="font-semibold mb-2">Lifecycle Logs:</h4>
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
    );
  }
}
export default DerivedStateLifeCycle
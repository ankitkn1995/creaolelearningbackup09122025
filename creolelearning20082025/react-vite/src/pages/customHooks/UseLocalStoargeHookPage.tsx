import React from "react";
import UseLocalStorageComponent from "@/components/hooks/custom/useLocalStorage/components/UseLocalStorageComponent";
import UseLocalStorageRemoveComponent from "@/components/hooks/custom/useLocalStorage/components/UseLocalStorageRemoveComponent";

const UseLocalStorageHookPage = () => {
  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-2">🪝 useLocalStorage Hook Demos</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore how to use a custom <code>useLocalStorage</code> hook — 
          storing, updating, fetching, and removing values in <code>localStorage</code>.
        </p>
      </div>

      {/* Demo Sections */}
      <div className="grid gap-8 max-w-3xl mx-auto">
        {/* Store & Fetch Demo */}
        <div className="p-6 border rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-2">
            Store & Fetch Values
          </h2>
          <p className="text-gray-500 text-sm mb-4">
            Example of storing and fetching values from <code>localStorage</code> 
            using the custom hook.
          </p>
          <UseLocalStorageComponent />
        </div>

        {/* Remove Value Demo */}
        <div className="p-6 border rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-2">
            Remove Value
          </h2>
          <p className="text-gray-500 text-sm mb-4">
            Example showing how to remove an item from <code>localStorage</code> 
            using the custom hook.
          </p>
          <UseLocalStorageRemoveComponent />
        </div>
      </div>
    </div>
  );
};

export default UseLocalStorageHookPage;

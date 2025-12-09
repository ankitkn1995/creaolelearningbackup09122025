import React from "react";
import UseFetchComponent from "@/components/hooks/custom/useFetch/components/UseFetchComponent";
import UseFetchPostsComponent from "@/components/hooks/custom/useFetch/components/UseFetchPostsComponent";
import UseFetchUrlComponent from "@/components/hooks/custom/useFetch/components/UseFetchUrlComponent";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

const UseFetchHookPage = () => {
  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-2">🪝 useFetch Hook Demos</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore different ways to use a custom <code>useFetch</code> hook —
          directly, with services, and by passing URL + options.
        </p>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="useFetch" className="w-full">
        {/* Tab Buttons */}
        <TabsList className="grid grid-cols-3 max-w-xl mx-auto mb-8">
          <TabsTrigger value="useFetch">1️⃣ useFetch</TabsTrigger>
          <TabsTrigger value="useFetchPosts">2️⃣ useFetchPosts</TabsTrigger>
          <TabsTrigger value="useFetchUrl">3️⃣ useFetchUrl</TabsTrigger>
        </TabsList>

        {/* Tab Content */}
        <TabsContent value="useFetch">
          <div className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-2">
              useFetch (Service Function Passed)
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              A generic <code>useFetch</code> hook where we pass a service
              function to handle API calls.
            </p>
            <UseFetchComponent />
          </div>
        </TabsContent>

        <TabsContent value="useFetchPosts">
          <div className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-2">
              useFetchPosts (Service Encapsulated)
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              A specialized <code>useFetchPosts</code> hook that internally calls
              the <code>fetchPosts</code> service.
            </p>
            <UseFetchPostsComponent />
          </div>
        </TabsContent>

        <TabsContent value="useFetchUrl">
          <div className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-2">
              useFetchUrl (Direct URL & Options)
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              A flexible <code>useFetchUrl</code> hook that fetches data from a
              given URL with custom options.
            </p>
            <UseFetchUrlComponent />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UseFetchHookPage;

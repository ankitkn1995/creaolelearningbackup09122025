import React, { useEffect } from "react";
import { preload, preinit } from "react-dom";
import { Button } from "../ui/button";

const AssetLoading = () => {
  // Example: Preload critical assets on mount
  useEffect(() => {
    preload("/styles/theme.css", { as: "style" });
    preload("/fonts/Inter.woff2", { as: "font", crossOrigin: "anonymous" });
    preload("/images/banner.jpg", { as: "image" });
    preinit("/scripts/analytics.js", { as: "script" });

    console.log("✅ Assets preloaded & preinitialized using React 19 APIs");
  }, []);

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-2xl font-bold mb-4">⚛️ React 19: Asset Loading</h1>

      <p className="mb-4 text-gray-700">
        In React, managing the <b>loading experience</b> is crucial. Assets like{" "}
        <b>images, styles, and fonts</b> often load after the view renders,
        causing a flicker known as <b>FOUC (Flash of Unstyled Content)</b>.
      </p>

      {/* Before React 19 */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 19:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Developers wrote <b>custom code</b> to detect when assets finished
            loading.
          </li>
          <li>
            Preventing FOUC was <b>complex and cumbersome</b>.
          </li>
          <li>
            Assets were often loaded <b>after rendering</b>, delaying styled
            views.
          </li>
        </ul>
      </div>

      {/* After React 19 */}
      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 19:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Assets <b>load in the background</b> while users explore the page.
          </li>
          <li>
            <b>Lifecycle Suspense</b> ensures content only displays when ready —
            no flickering.
          </li>
          <li>
            Styles, fonts, and scripts <b>integrate seamlessly</b> with React’s
            concurrent rendering.
          </li>
        </ul>
      </div>

      {/* New APIs */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">🆕 New Resource Loading APIs:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>preload(href, options)</code> → start fetching assets early
            (CSS, fonts, images, scripts).
          </li>
          <li>
            <code>preinit(href, options)</code> → pre-initialize scripts before
            they block rendering.
          </li>
          <li>
            Assets <b>load asynchronously</b>, improving speed and responsiveness.
          </li>
        </ul>
      </div>

      {/* Demo */}
      <div className="mt-6">
        <Button
          onClick={() =>
            preload("/images/banner.jpg", { as: "image" })
          }
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Preload Banner Image
        </Button>
        <p className="text-gray-500 mt-2">
          Click to preload the banner image before it’s rendered.
        </p>
      </div>

      {/* Conclusion */}
      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h2 className="font-semibold mb-2">🚀 Conclusion:</h2>
        <p className="text-gray-700">
          React 19’s <b>asset loading improvements</b> eliminate FOUC, speed up
          rendering, and optimize performance. By combining{" "}
          <b>Lifecycle Suspense</b> with <b>preload</b> and <b>preinit</b>,
          developers can deliver <b>fast, responsive, and seamless</b>{" "}
          applications.
        </p>
      </div>
    </div>
  );
};

export default AssetLoading

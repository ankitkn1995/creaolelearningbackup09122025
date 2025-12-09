import React, { useSyncExternalStore } from 'react';
const subscribe = (callback: () => void)=>{
    window.addEventListener("resize",callback)
    return ()=>window.removeEventListener("resize",callback)
}
const getSnapshot=()=>window.innerWidth
const UseSyncExternalStore = () => {
  const width = useSyncExternalStore(subscribe,getSnapshot)
  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React Hook: useSyncExternalStore (Introduced in React 18)
      </h1>

      <p className="mb-4 text-gray-700">
        <code>useSyncExternalStore</code> is a hook to safely subscribe to
        external stores (like <b>Redux</b>, <b>Zustand</b>, or even{" "}
        <b>window APIs</b>). It ensures consistent snapshots between{" "}
        <b>server rendering</b> and <b>client hydration</b>, and prevents{" "}
        <b>tearing</b> during rendering.
      </p>

      {/* Demo */}
      <div className="mb-6 p-4 bg-gray-50 rounded">
       <p className="text-lg font-semibold">📏 Window width: {width}px</p>
      </div>

      {/* Problems it solves */}
      <div className="mt-6 p-4 bg-red-50 rounded">
        <h2 className="font-semibold mb-2">🚫 Before React 18/19:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Subscribing to things like <code>window.innerWidth</code> or a
            global store could cause <b>inconsistent states</b>.
          </li>
          <li>
            Hard to keep <b>server</b> and <b>client</b> in sync.
          </li>
          <li>
            Developers had to use <code>useEffect</code> + manual subscription
            logic.
          </li>
        </ul>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded">
        <h2 className="font-semibold mb-2">✅ After React 18/19:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            <code>useSyncExternalStore</code> provides a{" "}
            <b>standard, safe way</b> to subscribe to stores.
          </li>
          <li>Guarantees correct snapshots and seamless hydration.</li>
          <li>Prevents tearing during concurrent rendering.</li>
          <li>
            Works with <b>Redux</b>, <b>Zustand</b>, and any external store.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UseSyncExternalStore;

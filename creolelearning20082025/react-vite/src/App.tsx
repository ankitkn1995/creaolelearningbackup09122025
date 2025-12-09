import './App.css';
import { Route, Routes } from 'react-router';
import Home from './pages/Home';
import React18Page from './pages/react18/React18Page';
import React19Page from './pages/react19/React19Page';
import ReactHookPage from './pages/reactHooks/ReactHookPage';
import StartTransition from './components/react18/StartTransition';
import Layout from './components/Layout';
import ConcurrentRendering from './components/react18/ConcurrentRendering';
import UseDeferredValue from './components/react18/UseDeferredValue';
import AutomaticBatching from './components/react18/AutomaticBatching';
import SuspenseForDataFetching from './components/react18/SuspenseForDataFetching';
import UseHookFeature from './components/react19/UseHookFeature';
import UseActionStateFeature from './components/react19/UseActionStateFeature';
import FormSubmissionImprovement from './components/react19/FormSubmissionImprovement';
import AssetLoading from './components/react19/AssetsLoading';
import SuspenseComponentImprovement from './components/react19/SuspenseComponentImprovement';
import UseSyncExternalStore from './components/hooks/UseSyncExternalStore';
import UseInsertionEffect from './components/hooks/UseInsertionEffect';
import UseTransition from './components/hooks/UseTransition';
import UseId from './components/hooks/UseId';
import UseDebugValue from './components/hooks/UseDebugValue';
import UseImperativeHandle from './components/hooks/UseImperativeHandle';
import ReactComponentsPage from './pages/ReactComponentsPage';
import ReactLifecyclePage from './pages/ReactLifecyclePage';
import ReactCustomComponentPage from './pages/ReactCustomComponentPage';
import ControlledComponent from './components/reactComponents/ControlledComponent';
import UncontrolledComponent from './components/reactComponents/UnControlledComponent';
import HigherOrderComponent from './components/reactComponents/HigherOrderComponent';
import PureComponent from './components/reactComponents/pureComponent/PureComponent';
import PureComponentComparison from './components/reactComponents/pureComponent/PureComponentComparison';
import DerivedStateFromProps from './components/react-class-based/getDerivedStateFromProps/DerivedStateFromProps';
import RenderMethod from './components/react-class-based/RenderMethod';
import ConstructorMethod from './components/react-class-based/getDerivedStateFromProps/ConstructorMethod';
import CustomHookPage from './pages/customHooks/CustomHookPage';
import UseFetchHookPage from './pages/customHooks/UseFetchHookPage';
import UseLocalStorageHookPage from './pages/customHooks/UseLocalStoargeHookPage';
import UseToggleHookPage from './pages/customHooks/UseToggleHookPag';
import AccordionPage from './pages/customComponent/AccordionPage';
import TooltipPage from './pages/customComponent/TooltipPage';
import ReactHookForm from './components/react-hook-form/ReactHookForm';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/react18" element={<React18Page />} />
        <Route path="/react19" element={<React19Page />} />
        <Route path="/hooks" element={<ReactHookPage />} />
        <Route path="/react-hook-form" element={<ReactHookForm />} />
        <Route path="/component" element={<ReactComponentsPage />} />

        <Route path="/react-life-cycle" element={<ReactLifecyclePage />} />
        <Route
          path="/custom-component"
          element={<ReactCustomComponentPage />}
        />
        <Route path="/custom-hooks" element={<CustomHookPage />} />
        {/* <Route path="usefetch" element={<UseFetchHookPage />} />
        </Route> */}
        {/* React 18 feature routes */}
        <Route path="/react18/start-transition" element={<StartTransition />} />
        <Route path="/react18/concurrent" element={<ConcurrentRendering />} />
        <Route path="/react18/use-deferred" element={<UseDeferredValue />} />
        <Route path="/react18/batching" element={<AutomaticBatching />} />

        <Route path="/react18/suspense" element={<SuspenseForDataFetching />} />
        {/* React 19 feature routes */}
        <Route path="/react19/use" element={<UseHookFeature />} />
        <Route path="/react19/actions" element={<UseActionStateFeature />} />
        <Route path="/react19/forms" element={<FormSubmissionImprovement />} />
        <Route path="/react19/assets" element={<AssetLoading />} />

        <Route
          path="/react19/suspense"
          element={<SuspenseComponentImprovement />}
        />

        <Route path="hooks">
          <Route
            path="use-state"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-effect"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-context"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-reducer"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-memo"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-callback"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-ref"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route
            path="use-imperative-handle"
            element={<UseImperativeHandle />}
          />
          <Route
            path="use-layout-effect"
            element={<div className="p-6">❌ Feature not implemented yet.</div>}
          />
          <Route path="use-debug-value" element={<UseDebugValue />} />
          <Route path="use-id" element={<UseId />} />
          <Route path="use-transition" element={<UseTransition />} />
          <Route path="use-deferred-value" element={<UseDeferredValue />} />
          <Route
            path="use-sync-external-store"
            element={<UseSyncExternalStore />}
          />
          <Route path="use-insertion-effect" element={<UseInsertionEffect />} />
        </Route>
        <Route path="custom-hooks">
          <Route path="usefetch" element={<UseFetchHookPage />} />
          <Route
            path="use-local-storage"
            element={<UseLocalStorageHookPage />}
          />
          <Route path="use-toggle" element={<UseToggleHookPage />} />
        </Route>
        <Route path="component">
          <Route path="controlled" element={<ControlledComponent />} />
          <Route path="uncontrolled" element={<UncontrolledComponent />} />
          <Route path="hoc" element={<HigherOrderComponent />} />
          <Route path="pure" element={<PureComponent />} />
          <Route path="pure/comparison" element={<PureComponentComparison />} />
        </Route>
        <Route path="lifecycle">
          <Route path="constructor" element={<ConstructorMethod />} />
          <Route
            path="getderivedstatefromprops"
            element={<DerivedStateFromProps />}
          />
          <Route path="render" element={<RenderMethod />} />
        </Route>
        <Route path="custom-components">
          <Route path="accordion" element={<AccordionPage />} />
          <Route path="tooltip" element={<TooltipPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

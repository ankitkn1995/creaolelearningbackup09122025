import logo from './logo.svg';
import './App.css';
import useCurrentWindowSize from './customHooks/useCurrentWindowSize';
import useRenderCount from './customHooks/useRenderCount';
import DebounceSearcgWithLoadash from './components/debounceSearch/DebounceSearcgWithLoadash';
import { Route, Routes } from 'react-router-dom';
import TodoListing from './components/dmmyApi/crud/todos/TodoListing';
function App() {
  // const { width, height } = useCurrentWindowSize();
  // console.log('width', width);

  // console.log('height', height);
  // const renderCount = useRenderCount();
  return (
    <div className="App">
      {/* {renderCount} */}
      <DebounceSearcgWithLoadash />
      <Routes>
        <Route path="/" element={TodoListing}/>
      </Routes>
    </div>
  );
}

export default App;

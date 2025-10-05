import "./App.css";
import FabricCanvas from "./FabricCanvas";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Fabric.js Canvas</h1>
      </header>

      <main className="app-main">
        <FabricCanvas width={800} height={600} />
      </main>
    </div>
  );
}

export default App;

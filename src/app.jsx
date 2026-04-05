import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <div className="flex gap-4 p-4 bg-gray-200 justify-center">
        <Link to="/" className="font-bold">Translator</Link>
        <Link to="/random" className="font-bold">Random Generator</Link>
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Translator />} />
        <Route path="/random" element={<RandomString />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
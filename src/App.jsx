import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import PlaceholderPage from "./Pages/PlaceholderPage";
import Sidebar from "./Pages/Sidebar";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen flex-col bg-slate-950 text-slate-100 md:flex-row">
        <Sidebar />
        <div className="min-w-0 flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generator" element={<Home />} />
            <Route
              path="/scanner"
              element={<PlaceholderPage title="QR Scanner" />}
            />
            <Route
              path="/preferences"
              element={<PlaceholderPage title="Preferences" />}
            />
            <Route
              path="/appearance"
              element={<PlaceholderPage title="Appearance" />}
            />
            <Route
              path="/settings"
              element={<PlaceholderPage title="Settings" />}
            />
            <Route
              path="/information"
              element={<PlaceholderPage title="Information" />}
            />
            <Route
              path="/about"
              element={<PlaceholderPage title="About Us" />}
            />
            <Route
              path="/feedback"
              element={<PlaceholderPage title="Feedback" />}
            />
            <Route
              path="*"
              element={<PlaceholderPage title="Page not found" />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

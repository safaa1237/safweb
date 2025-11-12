import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "../src/styles/main.scss";
import Sidebar from "./components/Sidebar";
import Landing from "./pages/Landing";
import ThemeToggle from "./components/ThemeToggle";
import Cv from "./pages/Cv";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const storeTheme = localStorage.getItem("theme");
    if (storeTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <div className=" App flex min-h-screen">
      <Router>
        <div className="w-64">
          <Sidebar />
        </div>

        <div>
          <div className="flex-1 overflow-y-auto">
            <ThemeToggle />
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/cv" element={<Cv />} />
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;

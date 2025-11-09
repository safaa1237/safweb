import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "../src/styles/main.scss";
import Sidebar from "./components/Sidebar";
import Landing from "./pages/Landing";
import ThemeToggle from "./components/ThemeToggle";
import Cv from "./pages/Cv";
import { useEffect } from "react";
import { useAppSelector } from "./store/hooks";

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
        <Router>
            <div className="App">
                <Sidebar />
                <ThemeToggle />
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/cv" element={<Cv />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;

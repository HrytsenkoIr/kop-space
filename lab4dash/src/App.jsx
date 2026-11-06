import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import LaunchPage from "./pages/LaunchPage";
import "./App.css";

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/launch/:id" element={<LaunchPage />} />
            </Route>
        </Routes>
    );
}

export default App;
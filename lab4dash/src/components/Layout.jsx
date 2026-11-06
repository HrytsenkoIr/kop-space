import { useContext } from "react";
import { Link, Outlet } from "react-router";
import { ThemeContext } from "../context/ThemeContext";
import Toggle from "./Toggle";

function Layout() {
    const { isDark } = useContext(ThemeContext);

    return (
        <div className={isDark ? "dashboard dark" : "dashboard"}>
            <header>
                <Link to="/">
                    <h1>Space Launches Dashboard</h1>
                </Link>
                <Toggle />
            </header>

            <Outlet />
        </div>
    );
}

export default Layout;
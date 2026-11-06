import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Toggle() {
    const { isDark, toggleTheme } = useContext(ThemeContext);

    return (
        <button onClick={toggleTheme}>
            {isDark ? "Light mode" : "Dark mode"}
        </button>
    );
}

export default Toggle;
function Toggle({ isDark, onToggle }) {
    return (
        <button onClick={onToggle}>
            {isDark ? "Light mode" : "Dark mode"}
        </button>
    );
}

export default Toggle;
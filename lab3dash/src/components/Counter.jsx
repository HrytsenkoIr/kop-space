import { useState } from "react";

function Counter({ label }) {
    const [count, setCount] = useState(0);

    return (
        <div className="card">
            <p>{label}</p>
            <h2>{count}</h2>
            <button onClick={() => setCount(count - 1)}>−</button>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

export default Counter;
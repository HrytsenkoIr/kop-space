import { useState } from "react";

function FilteredList({ items }) {
    const [category, setCategory] = useState("all");

    const categories = ["all", ...new Set(items.map((item) => item.agency))];
    const visible =
        category === "all"
            ? items
            : items.filter((item) => item.agency === category);

    return (
        <div className="card">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                    <option key={c} value={c}>
                        {c}
                    </option>
                ))}
            </select>

            <ul>
                {visible.map((item) => (
                    <li key={item.id}>
                        {item.name} — {item.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default FilteredList;
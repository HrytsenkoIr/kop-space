
import { useState } from "react";
import { useNavigate } from "react-router";

const columns = [
    { key: "name", label: "Mission", sortable: true },
    { key: "agency", label: "Agency", sortable: true },
    { key: "rocket", label: "Rocket", sortable: false },
    { key: "status", label: "Status", sortable: false },
    { key: "net", label: "Date", sortable: true },
];

function LaunchTable({ items }) {
    const navigate = useNavigate();
    const [sortKey, setSortKey] = useState("net");
    const [direction, setDirection] = useState("asc");

    const sorted = [...items].sort((a, b) => {
        const x = a[sortKey] ?? "";
        const y = b[sortKey] ?? "";
        const result = x > y ? 1 : x < y ? -1 : 0;
        return direction === "asc" ? result : -result;
    });

    const handleSort = (key) => {
        if (key === sortKey) {
            setDirection(direction === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setDirection("asc");
        }
    };

    return (
        <table>
            <thead>
            <tr>
                {columns.map((col) => (
                    <th
                        key={col.key}
                        onClick={col.sortable ? () => handleSort(col.key) : undefined}
                        className={col.sortable ? "sortable" : ""}
                    >
                        {col.label}
                        {col.key === sortKey && (direction === "asc" ? " ^" : " v")}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {sorted.map((item) => (
                <tr
                    key={item.id}
                    className="clickable"
                    onClick={() => navigate(`/launch/${item.id}`)}
                >
                    <td>{item.name}</td>
                    <td>{item.agency}</td>
                    <td>{item.rocket}</td>
                    <td>{item.status}</td>
                    <td>{new Date(item.net).toLocaleDateString()}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export default LaunchTable;
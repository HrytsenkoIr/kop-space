import { useState } from "react";
import { useForm } from "react-hook-form";
import KpiCard from "./components/KpiCard";
import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import FilteredList from "./components/FilteredList";
import LaunchTable from "./components/LaunchTable";
import FiltersForm from "./components/FiltersForm";
import { useLaunches } from "./hooks/useLaunches";
import "./App.css";

const defaultFilters = { search: "", period: "upcoming", limit: "20" };

function App() {
    const [isDark, setIsDark] = useState(false);

    const { control, watch, reset } = useForm({ defaultValues: defaultFilters });
    const filters = watch();

    const { launches, loading, error } = useLaunches(filters);

    const now = new Date();
    const next = launches
        .filter((l) => new Date(l.net) > now)
        .sort((a, b) => new Date(a.net) - new Date(b.net))[0];

    const kpis = [
        {
            id: 1,
            title: "Next launch",
            value: next ? new Date(next.net).toLocaleDateString() : "—",
        },
        {
            id: 2,
            title: "Launches this year",
            value: launches.filter((l) => new Date(l.net).getFullYear() === now.getFullYear()).length,
        },
        {
            id: 3,
            title: "Agencies",
            value: new Set(launches.map((l) => l.agency)).size,
        },
    ];

    const hasData = !loading && !error && launches.length > 0;

    return (
        <div className={isDark ? "dashboard dark" : "dashboard"}>
            <header>
                <h1>Space Launches Dashboard</h1>
                <Toggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
            </header>

            <FiltersForm control={control} onReset={() => reset()} />

            {loading && <p>Loading...</p>}
            {error && <p className="down">Error: {error}</p>}
            {!loading && !error && launches.length === 0 && <p>No data</p>}

            {hasData && (
                <>
                    <section className="row">
                        {kpis.map((kpi) => (
                            <KpiCard key={kpi.id} title={kpi.title} value={kpi.value} />
                        ))}
                    </section>

                    <section className="card table-card">
                        <LaunchTable items={launches} />
                    </section>

                    <section className="row">
                        <Counter label="Launches tracked" />
                        <FilteredList items={launches} />
                    </section>
                </>
            )}
        </div>
    );
}

export default App;
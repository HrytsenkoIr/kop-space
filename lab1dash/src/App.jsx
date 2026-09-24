import { useState } from "react";
import KpiCard from "./components/KpiCard";
import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import FilteredList from "./components/FilteredList";
import { kpis, launches } from "./data/fakefly";
import "./App.css";

function App() {
    const [isDark, setIsDark] = useState(false);

    return (
        <div className={isDark ? "dashboard dark" : "dashboard"}>
            <header>
                <h1>Space Launches Dashboard</h1>
                <Toggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
            </header>

            <section className="row">
                {kpis.map((kpi) => (
                    <KpiCard
                        key={kpi.id}
                        title={kpi.title}
                        value={kpi.value}
                        change={kpi.change}
                    />
                ))}
            </section>

            <section className="row">
                <Counter label="Launches tracked" />
                <FilteredList items={launches} />
            </section>
        </div>
    );
}

export default App;
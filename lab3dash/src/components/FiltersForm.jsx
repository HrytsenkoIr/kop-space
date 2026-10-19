import { Controller } from "react-hook-form";

const periods = ["upcoming", "previous"];
const limits = [5, 10, 20];

function FiltersForm({ control, onReset }) {
    return (
        <form className="card filters" onSubmit={(e) => e.preventDefault()}>
            <Controller
                name="search"
                control={control}
                render={({ field }) => (
                    <input {...field} placeholder="Search by mission" />
                )}
            />

            <Controller
                name="period"
                control={control}
                render={({ field }) => (
                    <select {...field}>
                        {periods.map((p) => (
                            <option key={p} value={p}>
                                {p}
                            </option>
                        ))}
                    </select>
                )}
            />

            <Controller
                name="limit"
                control={control}
                render={({ field }) => (
                    <select {...field}>
                        {limits.map((l) => (
                            <option key={l} value={l}>
                                Show {l}
                            </option>
                        ))}
                    </select>
                )}
            />

            <button type="button" onClick={onReset}>
                Скинути фільтри
            </button>
        </form>
    );
}

export default FiltersForm;
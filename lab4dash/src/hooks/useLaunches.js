import { useDebounce } from "./useDebounce";
import { useFetch } from "./useFetch";

const BASE_URL = "https://ll.thespacedevs.com/2.2.0/launch";

export function useLaunches({ search, period, limit }) {
    const debouncedSearch = useDebounce(search, 400);

    const params = new URLSearchParams({ limit });
    if (debouncedSearch) params.set("search", debouncedSearch);

    const { data, loading, error } = useFetch(`${BASE_URL}/${period}/?${params}`);

    const launches = data
        ? data.results.map((l) => ({
            id: l.id,
            name: l.name,
            agency: l.launch_service_provider?.name ?? "Unknown",
            rocket: l.rocket?.configuration?.name ?? "—",
            status: l.status?.name ?? "—",
            net: l.net,
        }))
        : [];

    return { launches, loading, error };
}
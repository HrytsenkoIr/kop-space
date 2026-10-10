import { useState, useEffect } from "react";

const URL = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=20";

export function useLaunches() {
    const [launches, setLaunches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        fetch(URL)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((json) => {
                if (ignore) return;
                setLaunches(
                    json.results.map((l) => ({
                        id: l.id,
                        name: l.name,
                        agency: l.launch_service_provider?.name ?? "Unknown",
                        rocket: l.rocket?.configuration?.name ?? "—",
                        status: l.status?.name ?? "—",
                        net: l.net,
                    }))
                );
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, []);

    return { launches, loading, error };
}
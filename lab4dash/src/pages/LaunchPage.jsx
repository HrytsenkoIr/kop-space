import { Link, useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";

const BASE_URL = "https://ll.thespacedevs.com/2.2.0/launch";

function LaunchPage() {
    const { id } = useParams();
    const { data: launch, loading, error } = useFetch(`${BASE_URL}/${id}/`);

    return (
        <div className="card">
            <Link to="/">Back</Link>

            {loading && <p>Loading...</p>}
            {error && <p className="down">Launch not found or failed to load ({error})</p>}

            {launch && !error && (
                <>
                    <h2>{launch.name}</h2>
                    <p>Status: {launch.status?.name ?? "—"}</p>
                    <p>Agency: {launch.launch_service_provider?.name ?? "—"}</p>
                    <p>Rocket: {launch.rocket?.configuration?.full_name ?? "—"}</p>
                    <p>Date: {new Date(launch.net).toLocaleString()}</p>
                    <p>Pad: {launch.pad?.name ?? "—"}</p>
                    <p>Location: {launch.pad?.location?.name ?? "—"}</p>
                    <p>Orbit: {launch.mission?.orbit?.name ?? "—"}</p>
                    <p>{launch.mission?.description ?? "No description"}</p>
                </>
            )}
        </div>
    );
}

export default LaunchPage;
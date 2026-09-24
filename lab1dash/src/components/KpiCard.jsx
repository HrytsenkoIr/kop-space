function KpiCard({ title, value, change }) {
    return (
        <div className="card">
            <p>{title}</p>
            <h2>{value}</h2>
            {change && <span>{change}</span>}
        </div>
    );
}

export default KpiCard;
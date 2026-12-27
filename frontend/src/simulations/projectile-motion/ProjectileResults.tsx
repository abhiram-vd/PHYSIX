type ProjectileResultsProps = {
    maxHeight: number | null;
    flightTime: number | null;
    range: number | null;
};

function ProjectileResults({
    maxHeight,
    flightTime,
    range
}: ProjectileResultsProps) {
    return (
        <section className="results-panel">
            <h2>Simulation Results</h2>

            <div className="results-grid">
                <div className="result-card">
                    <p>Maximum Height</p>
                    <span>
                        {maxHeight !== null ? `${maxHeight.toFixed(2)} m` : "—"}
                    </span>
                </div>

                <div className="result-card">
                    <p>Flight Time</p>
                    <span>
                        {flightTime !== null ? `${flightTime.toFixed(2)} s` : "—"}
                    </span>
                </div>

                <div className="result-card">
                    <p>Horizontal Range</p>
                    <span>
                        {range !== null ? `${range.toFixed(2)} m` : "—"}
                    </span>
                </div>
            </div>
        </section>
    );
}

export default ProjectileResults;
type ProjectileControlsProps = {
    velocity: string;
    angle: string;
    initialHeight: string;
    finalHeight: string;

    onVelocityChange: (value: string) => void;
    onAngleChange: (value: string) => void;
    onInitialHeightChange: (value: string) => void;
    onFinalHeightChange: (value: string) => void;

    onCalculate: () => void;
};

function ProjectileControls({
    velocity,
    angle,
    initialHeight,
    finalHeight,
    onVelocityChange,
    onAngleChange,
    onInitialHeightChange,
    onFinalHeightChange,
    onCalculate
}: ProjectileControlsProps) {
    return (
        <section className="controls-panel">
            <h2>Initial Conditions</h2>

            <div className="input-group">
                <label htmlFor="velocity">Initial Velocity (m/s)</label>
                <input
                    id="velocity"
                    type="number"
                    value={velocity}
                    onChange={(e) => onVelocityChange(e.target.value)}
                />
            </div>

            <div className="input-group">
                <label htmlFor="angle">Launch Angle (°)</label>
                <input
                    id="angle"
                    type="number"
                    value={angle}
                    onChange={(e) => onAngleChange(e.target.value)}
                />
            </div>

            <div className="input-group">
                <label htmlFor="initialHeight">Initial Height (m)</label>
                <input
                    id="initialHeight"
                    type="number"
                    value={initialHeight}
                    onChange={(e) => onInitialHeightChange(e.target.value)}
                />
            </div>

            <div className="input-group">
                <label htmlFor="finalHeight">Final Height (m)</label>
                <input
                    id="finalHeight"
                    type="number"
                    value={finalHeight}
                    onChange={(e) => onFinalHeightChange(e.target.value)}
                />
            </div>

            <button type="button" onClick={onCalculate}>
                Run Simulation
            </button>
        </section>
    );
}

export default ProjectileControls;
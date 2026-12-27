
import { useState } from "react";

import {
    calculateMaxHeight,
    calculateFlightTime,
    calculateRange
} from "../../physics/projectileMotion";

import ProjectileScene from "./ProjectileScene";
import ProjectileControls from "./ProjectileControls";
import ProjectileResults from "./ProjectileResults";

import "./ProjectileMotion.css";

type ProjectileResultsData = {
    maxHeight: number;
    flightTime: number;
    range: number;
};

type SimulationConfig = {
    velocity: number;
    angle: number;
    initialHeight: number;
    finalHeight: number;
};

function ProjectileMotionPage() {
    // Editable input values
    const [velocity, setVelocity] = useState("");
    const [angle, setAngle] = useState("");
    const [initialHeight, setInitialHeight] = useState("0");
    const [finalHeight, setFinalHeight] = useState("0");

    // Results from the most recent successful run
    const [results, setResults] =
        useState<ProjectileResultsData | null>(null);

    // Values captured for the active simulation
    const [simulationConfig, setSimulationConfig] =
        useState<SimulationConfig | null>(null);

    // Changes every time a new simulation starts
    const [runId, setRunId] = useState(0);

    const [error, setError] = useState("");

    const [showControls, setShowControls] = useState(true);
    const [showResults, setShowResults] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);

    function handleCalculate() {
        setError("");

        if (
            velocity.trim() === "" ||
            angle.trim() === "" ||
            initialHeight.trim() === "" ||
            finalHeight.trim() === ""
        ) {
            setError("Please fill in all fields.");
            return;
        }

        const newConfig: SimulationConfig = {
            velocity: Number(velocity),
            angle: Number(angle),
            initialHeight: Number(initialHeight),
            finalHeight: Number(finalHeight)
        };

        try {
            const newResults = {
                maxHeight: calculateMaxHeight(
                    newConfig.velocity,
                    newConfig.angle,
                    newConfig.initialHeight
                ),

                flightTime: calculateFlightTime(
                    newConfig.velocity,
                    newConfig.angle,
                    newConfig.initialHeight,
                    newConfig.finalHeight
                ),

                range: calculateRange(
                    newConfig.velocity,
                    newConfig.angle,
                    newConfig.initialHeight,
                    newConfig.finalHeight
                )
            };

            // Only update the simulation after all calculations succeed.
            setSimulationConfig(newConfig);
            setResults(newResults);

            // Trigger a complete restart.
            setRunId(previousId => previousId + 1);
            setIsPlaying(true);

            // Automatically hide both panels.
            setShowControls(false);
            setShowResults(false);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Invalid inputs."
            );
        }
    }

    return (
        <main className="projectile-workspace">
            <ProjectileScene
                velocity={simulationConfig?.velocity ?? 0}
                angle={simulationConfig?.angle ?? 0}
                initialHeight={simulationConfig?.initialHeight ?? 0}
                finalHeight={simulationConfig?.finalHeight ?? 0}
                isPlaying={isPlaying}
                runId={runId}
            />

            <div className="workspace-toolbar">
                <button
                    type="button"
                    onClick={() => setShowControls(!showControls)}
                >
                    {showControls ? "Hide Controls" : "Show Controls"}
                </button>

                <button
                    type="button"
                    onClick={() => setShowResults(!showResults)}
                >
                    {showResults ? "Hide Results" : "Show Results"}
                </button>
            </div>

            {showControls && (
                <ProjectileControls
                    velocity={velocity}
                    angle={angle}
                    initialHeight={initialHeight}
                    finalHeight={finalHeight}
                    onVelocityChange={setVelocity}
                    onAngleChange={setAngle}
                    onInitialHeightChange={setInitialHeight}
                    onFinalHeightChange={setFinalHeight}
                    onCalculate={handleCalculate}
                />
            )}

            {showResults && (
                <ProjectileResults
                    maxHeight={results?.maxHeight ?? null}
                    flightTime={results?.flightTime ?? null}
                    range={results?.range ?? null}
                />
            )}

            {error && (
                <p className="workspace-error">{error}</p>
            )}
        </main>
    );
}

export default ProjectileMotionPage;

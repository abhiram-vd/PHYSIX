
import { useEffect, useRef } from "react";
import { Application, Graphics, Text, Container } from "pixi.js";

import {
    calculatePosition,
    calculateRange,
    calculateFlightTime
} from "../../physics/projectileMotion";

type ProjectileSceneProps = {
    velocity: number;
    angle: number;
    initialHeight: number;
    finalHeight: number;
    isPlaying: boolean;
    runId: number;
};

type SimulationConfig = {
    velocity: number;
    angle: number;
    initialHeight: number;
    finalHeight: number;
};

type Position = {
    x: number;
    y: number;
};

function ProjectileScene({
    velocity,
    angle,
    initialHeight,
    finalHeight,
    isPlaying,
    runId
}: ProjectileSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const inputsRef = useRef({
        velocity,
        angle,
        initialHeight,
        finalHeight,
        isPlaying,
        runId
    });

    const drawSceneRef = useRef<(() => void) | null>(null);
    const restartSimulationRef = useRef<(() => void) | null>(null);

    // Keep the latest React props available to PixiJS.
    inputsRef.current = {
        velocity,
        angle,
        initialHeight,
        finalHeight,
        isPlaying,
        runId
    };

    useEffect(() => {
        let app: Application | null = null;
        let initialized = false;
        let cancelled = false;
        let resizeObserver: ResizeObserver | null = null;

        let simulationTime = 0;
        let previousTimestamp = 0;
        let activeRunId = 0;
        let flightTime = 0;
        let isFinished = false;

        let simulationConfig: SimulationConfig | null = null;

        let currentPosition: Position | null = null;
        let trajectoryPoints: Position[] = [];

        let launchX = 0;
        let launchY = 0;
        let groundY = 0;
        let gridSpacing = 50;

        async function initialize() {
            const container = containerRef.current;

            if (!container) return;

            const pixiApp = new Application();
            app = pixiApp;

            try {
                await pixiApp.init({
                    width: container.clientWidth,
                    height: container.clientHeight,
                    backgroundColor: 0x0d1117,
                    antialias: true
                });

                initialized = true;

                if (cancelled) {
                    pixiApp.destroy();
                    return;
                }

                container.appendChild(pixiApp.canvas);

                // Persistent graphics layers
                const environment = new Container();
                const trajectory = new Graphics();
                const projectile = new Graphics();

                pixiApp.stage.addChild(environment);
                pixiApp.stage.addChild(trajectory);
                pixiApp.stage.addChild(projectile);

                // Convert physical height into screen coordinates.
                // The launch point remains visually anchored even if
                // the initial height is negative.
                function getScreenY(y: number): number {
                    if (simulationConfig) {
                        return (
                            launchY -
                            (y - simulationConfig.initialHeight) * gridSpacing
                        );
                    }

                    return groundY - y * gridSpacing;
                }

                // Redraw the complete trajectory from stored positions.
                function drawTrajectory() {
                    trajectory.clear();

                    if (trajectoryPoints.length < 2) {
                        return;
                    }

                    const firstPoint = trajectoryPoints[0];

                    trajectory.moveTo(
                        launchX + firstPoint.x * gridSpacing,
                        getScreenY(firstPoint.y)
                    );

                    for (let i = 1; i < trajectoryPoints.length; i++) {
                        const point = trajectoryPoints[i];

                        trajectory.lineTo(
                            launchX + point.x * gridSpacing,
                            getScreenY(point.y)
                        );
                    }

                    trajectory.stroke({
                        color: 0x60a5fa,
                        width: 3
                    });
                }

                // Draw the projectile at its current physical position.
                function drawProjectile() {
                    projectile.clear();

                    const position = currentPosition ?? {
                        x: 0,
                        y: simulationConfig?.initialHeight ?? 0
                    };

                    const screenX =
                        launchX + position.x * gridSpacing;

                    const screenY = getScreenY(position.y);

                    projectile
                        .circle(screenX, screenY, 7)
                        .fill({ color: 0xf59e0b });
                }

                function drawScene() {
                    const config = inputsRef.current;

                    environment.removeChildren();

                    const sceneWidth = pixiApp.renderer.width;
                    const sceneHeight = pixiApp.renderer.height;

                    gridSpacing = 50;

                    const metersPerGrid = 1;

                    groundY =
                        Math.floor(
                            (sceneHeight * 0.88) / gridSpacing
                        ) * gridSpacing + gridSpacing;

                    const originX = gridSpacing;

                    const visualInitialHeight =
                        Math.max(0, config.initialHeight);

                    // Grid
                    const grid = new Graphics();

                    for (
                        let x = 0;
                        x <= sceneWidth;
                        x += gridSpacing
                    ) {
                        grid
                            .moveTo(x, 0)
                            .lineTo(x, sceneHeight)
                            .stroke({
                                color: 0x252c38,
                                width: 1
                            });
                    }

                    for (
                        let y = 0;
                        y <= sceneHeight;
                        y += gridSpacing
                    ) {
                        grid
                            .moveTo(0, y)
                            .lineTo(sceneWidth, y)
                            .stroke({
                                color: 0x252c38,
                                width: 1
                            });
                    }

                    // Coordinate axes
                    grid
                        .moveTo(originX, 0)
                        .lineTo(originX, groundY)
                        .stroke({
                            color: 0x94a3b8,
                            width: 2
                        });

                    grid
                        .moveTo(originX, groundY)
                        .lineTo(sceneWidth, groundY)
                        .stroke({
                            color: 0x94a3b8,
                            width: 2
                        });

                    environment.addChild(grid);

                    const platformWidth = gridSpacing;

                    // Launch platform
                    if (visualInitialHeight > 0) {
                        const launchPlatform = new Graphics();

                        launchPlatform
                            .rect(
                                originX,
                                groundY -
                                    visualInitialHeight * gridSpacing,
                                platformWidth,
                                visualInitialHeight * gridSpacing
                            )
                            .fill({ color: 0x475569 });

                        environment.addChild(launchPlatform);
                    }

                    // Landing platform
                    try {
                        const range = calculateRange(
                            config.velocity,
                            config.angle,
                            config.initialHeight,
                            config.finalHeight
                        );

                        if (config.finalHeight > 0) {
                            const landingPlatform = new Graphics();

                            landingPlatform
                                .rect(
                                    originX + range * gridSpacing,
                                    groundY -
                                        config.finalHeight * gridSpacing,
                                    platformWidth,
                                    config.finalHeight * gridSpacing
                                )
                                .fill({ color: 0x475569 });

                            environment.addChild(landingPlatform);
                        }
                    } catch {
                        // Do not draw an unreachable landing platform.
                    }

                    // Launcher
                    const launcher = new Graphics();

                    launchX = originX;
                    launchY =
                        groundY -
                        visualInitialHeight * gridSpacing;

                    launcher
                        .circle(launchX, launchY, 8)
                        .fill({ color: 0x94a3b8 });

                    const visualAngle = Math.min(
                        90,
                        Math.max(0, config.angle)
                    );

                    const angleRadians =
                        visualAngle * Math.PI / 180;

                    const barrelLength = 35;

                    const barrelEndX =
                        launchX +
                        barrelLength * Math.cos(angleRadians);

                    const barrelEndY =
                        launchY -
                        barrelLength * Math.sin(angleRadians);

                    launcher
                        .moveTo(launchX, launchY)
                        .lineTo(barrelEndX, barrelEndY)
                        .stroke({
                            color: 0x60a5fa,
                            width: 8
                        });

                    environment.addChild(launcher);

                    // X-axis labels
                    for (
                        let x = originX;
                        x < sceneWidth;
                        x += gridSpacing
                    ) {
                        const value =
                            ((x - originX) / gridSpacing) *
                            metersPerGrid;

                        const label = new Text({
                            text: value.toString(),
                            style: {
                                fontSize: 12,
                                fill: 0x94a3b8
                            }
                        });

                        label.position.set(x + 4, groundY + 8);
                        environment.addChild(label);
                    }

                    // Y-axis labels
                    for (
                        let y = groundY - gridSpacing;
                        y >= 0;
                        y -= gridSpacing
                    ) {
                        const value =
                            ((groundY - y) / gridSpacing) *
                            metersPerGrid;

                        const label = new Text({
                            text: value.toString(),
                            style: {
                                fontSize: 12,
                                fill: 0x94a3b8
                            }
                        });

                        label.position.set(8, y - 8);
                        environment.addChild(label);
                    }

                    // Preserve the existing simulation when resizing.
                    drawTrajectory();
                    drawProjectile();
                }

                function renderSimulationFrame() {
                    if (!simulationConfig) return;

                    currentPosition = calculatePosition(
                        simulationConfig.velocity,
                        simulationConfig.angle,
                        simulationTime,
                        simulationConfig.initialHeight
                    );

                    // Store the physical position, not screen coordinates.
                    trajectoryPoints.push({
                        x: currentPosition.x,
                        y: currentPosition.y
                    });

                    drawTrajectory();
                    drawProjectile();
                }

                function restartSimulation() {
                    const config = inputsRef.current;

                    const newConfig: SimulationConfig = {
                        velocity: config.velocity,
                        angle: config.angle,
                        initialHeight: config.initialHeight,
                        finalHeight: config.finalHeight
                    };

                    try {
                        const newFlightTime = calculateFlightTime(
                            newConfig.velocity,
                            newConfig.angle,
                            newConfig.initialHeight,
                            newConfig.finalHeight
                        );

                        // Capture the new configuration.
                        simulationConfig = newConfig;
                        flightTime = newFlightTime;

                        // Reset all animation state together.
                        simulationTime = 0;
                        previousTimestamp = 0;
                        activeRunId = config.runId;
                        isFinished = false;

                        // Clear the previous trajectory.
                        trajectoryPoints = [];

                        // Reset the projectile to its launch position.
                        currentPosition = {
                            x: 0,
                            y: newConfig.initialHeight
                        };

                        trajectoryPoints.push({
                            x: 0,
                            y: newConfig.initialHeight
                        });

                        drawScene();
                        drawTrajectory();
                        drawProjectile();

                        // Handle a simulation with zero flight time.
                        if (flightTime === 0) {
                            isFinished = true;
                        }

                    } catch (error) {
                        console.error(
                            "Could not restart simulation:",
                            error
                        );
                    }
                }

                // Initial scene
                drawScene();

                drawSceneRef.current = drawScene;
                restartSimulationRef.current = restartSimulation;

                // Handle a run submitted before PixiJS finished initializing.
                if (inputsRef.current.runId > 0) {
                    restartSimulation();
                }

                // Simulation ticker
                pixiApp.ticker.add(() => {
                    const config = inputsRef.current;

                    // Backup restart detection.
                    if (
                        config.runId > 0 &&
                        config.runId !== activeRunId
                    ) {
                        restartSimulation();
                        return;
                    }

                    if (
                        !config.isPlaying ||
                        !simulationConfig ||
                        isFinished
                    ) {
                        previousTimestamp = 0;
                        return;
                    }

                    const currentTimestamp = performance.now();

                    if (previousTimestamp === 0) {
                        previousTimestamp = currentTimestamp;
                        return;
                    }

                    const deltaTime =
                        (currentTimestamp - previousTimestamp) / 1000;

                    previousTimestamp = currentTimestamp;

                    simulationTime = Math.min(
                        simulationTime + deltaTime,
                        flightTime
                    );

                    renderSimulationFrame();

                    // Stop at the specified final height.
                    if (simulationTime >= flightTime) {
                        isFinished = true;
                        previousTimestamp = 0;
                    }
                });

                // Resize handling
                resizeObserver = new ResizeObserver(() => {
                    pixiApp.renderer.resize(
                        container.clientWidth,
                        container.clientHeight
                    );

                    drawScene();
                });

                resizeObserver.observe(container);

            } catch (error) {
                console.error(
                    "PixiJS initialization failed:",
                    error
                );
            }
        }

        initialize();

        return () => {
            cancelled = true;

            resizeObserver?.disconnect();

            drawSceneRef.current = null;
            restartSimulationRef.current = null;

            if (app && initialized) {
                app.destroy();
                app = null;
            }
        };
    }, []);

    // A new run resets the environment and animation together.
    useEffect(() => {
        if (runId === 0) return;

        drawSceneRef.current?.();
        restartSimulationRef.current?.();
    }, [runId]);

    return (
        <div
            ref={containerRef}
            className="simulation-scene"
        />
    );
}

export default ProjectileScene;
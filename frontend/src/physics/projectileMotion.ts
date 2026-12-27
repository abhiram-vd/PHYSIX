
const EARTH_GRAVITY = 9.81;

// Helper functions
export function degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
}

export function checkValidTime(time: number): void {
    if (!Number.isFinite(time)) {
        throw new Error("Time must be a finite number.");
    }

    if (time < 0) {
        throw new Error("Time cannot be negative.");
    }
}

export function checkValidVelocity(velocity: number): void {
    if (!Number.isFinite(velocity)) {
        throw new Error("Velocity must be a finite number.");
    }

    if (velocity < 0) {
        throw new Error("Velocity cannot be negative.");
    }
}

export function checkValidLaunchAngle(angle: number): void {
    if (!Number.isFinite(angle)) {
        throw new Error("Angle must be a finite number.");
    }

    if (angle < 0 || angle > 90) {
        throw new Error("Angle outside of accepted range (0°-90°).");
    }
}

export function checkValidHeight(height: number): void {
    if (!Number.isFinite(height)) {
        throw new Error("Height must be a finite number.");
    }
}

export function validateProjectileInputs(
    velocity: number,
    angle: number,
    time?: number
): void {
    checkValidVelocity(velocity);
    checkValidLaunchAngle(angle);

    if (time !== undefined) {
        checkValidTime(time);
    }
}

// Calculate velocity components.
// Explicitly handle 0° and 90° to avoid floating-point errors.
function calculateVelocityComponents(
    velocity: number,
    angle: number
) {
    if (angle === 0) {
        return {
            horizontal: velocity,
            vertical: 0
        };
    }

    if (angle === 90) {
        return {
            horizontal: 0,
            vertical: velocity
        };
    }

    const radians = degreesToRadians(angle);

    return {
        horizontal: velocity * Math.cos(radians),
        vertical: velocity * Math.sin(radians)
    };
}

// Basic functions
export function calculateXPos(
    velocity: number,
    angle: number,
    time: number
): number {
    validateProjectileInputs(velocity, angle, time);

    const components = calculateVelocityComponents(velocity, angle);

    return components.horizontal * time;
}

export function calculateYPos(
    velocity: number,
    angle: number,
    time: number,
    initialHeight = 0
): number {
    validateProjectileInputs(velocity, angle, time);
    checkValidHeight(initialHeight);

    const components = calculateVelocityComponents(velocity, angle);

    return (
        initialHeight +
        components.vertical * time -
        0.5 * EARTH_GRAVITY * time ** 2
    );
}

export function calculatePosition(
    velocity: number,
    angle: number,
    time: number,
    initialHeight = 0
) {
    return {
        x: calculateXPos(velocity, angle, time),
        y: calculateYPos(velocity, angle, time, initialHeight)
    };
}

// Additional functions
export function calculateMaxHeight(
    velocity: number,
    angle: number,
    initialHeight = 0
): number {
    validateProjectileInputs(velocity, angle);
    checkValidHeight(initialHeight);

    const components = calculateVelocityComponents(velocity, angle);

    return (
        initialHeight +
        components.vertical ** 2 / (2 * EARTH_GRAVITY)
    );
}

export function calculateFlightTime(
    velocity: number,
    angle: number,
    initialHeight = 0,
    finalHeight = 0
): number {
    validateProjectileInputs(velocity, angle);
    checkValidHeight(initialHeight);
    checkValidHeight(finalHeight);

    const components = calculateVelocityComponents(velocity, angle);
    const verticalVelocity = components.vertical;

    const discriminant =
        verticalVelocity ** 2 +
        2 * EARTH_GRAVITY * (initialHeight - finalHeight);

    // Account for extremely small floating-point errors.
    const tolerance =
        Number.EPSILON *
        Math.max(
            1,
            verticalVelocity ** 2,
            Math.abs(2 * EARTH_GRAVITY * (initialHeight - finalHeight))
        ) *
        16;

    if (discriminant < -tolerance) {
        throw new Error("The projectile cannot reach the specified height.");
    }

    const flightTime =
        (verticalVelocity + Math.sqrt(Math.max(0, discriminant))) /
        EARTH_GRAVITY;

    return flightTime;
}

export function calculateRange(
    velocity: number,
    angle: number,
    initialHeight = 0,
    finalHeight = 0
): number {
    const flightTime = calculateFlightTime(
        velocity,
        angle,
        initialHeight,
        finalHeight
    );

    return calculateXPos(velocity, angle, flightTime);
}

const EARTH_GRAVITY = 9.81; // acceleration due to gravity on earth in m/s^2

// helper functions
export function degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
}

export function checkValidTime(time: number): void {
    if(!Number.isFinite(time)){
        throw new Error("Time must be a finite number.");
    }
    if(time < 0) {
        throw new Error("Time cannot be negative.");
    }
}

export function checkValidVelocity(velocity: number): void {
    if(!Number.isFinite(velocity)){
        throw new Error("Velocity must be a finite number.");
    }
    if(velocity < 0) {
        throw new Error("Velocity cannot be negative.");
    }
}

export function checkValidLaunchAngle(angle: number): void {
    if(!Number.isFinite(angle)){
        throw new Error("Angle must be a finite number.");
    }
    if(angle < 0 || angle > 90) {
        throw new Error("Angle outside of accepted range (0°-90°).");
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

// basic functions
export function calculateXPos(velocity: number, angle: number, time: number): number {
    validateProjectileInputs(velocity, angle, time);
    angle = degreesToRadians(angle);
    return velocity * Math.cos(angle) * time;
}

export function calculateYPos(velocity: number, angle: number, time: number): number {
    validateProjectileInputs(velocity, angle, time);
    angle = degreesToRadians(angle);
    return velocity * Math.sin(angle) * time - 0.5 * EARTH_GRAVITY * time * time;
}

export function calculatePosition(velocity: number, angle: number, time: number): {x: number, y: number} {
    const x = calculateXPos(velocity, angle, time);
    const y = calculateYPos(velocity, angle, time);
    return {x, y};
}

// additional functions
export function calculateMaxHeight(velocity: number, angle: number): number {
    validateProjectileInputs(velocity, angle);
    angle = degreesToRadians(angle);
    return (velocity * velocity * Math.sin(angle) * Math.sin(angle)) / (2 * EARTH_GRAVITY);
}

export function calculateFlightTime(velocity: number, angle: number): number {
    validateProjectileInputs(velocity, angle);
    angle = degreesToRadians(angle);
    return 2 * velocity * Math.sin(angle) / EARTH_GRAVITY;
}

export function calculateRange(velocity: number, angle: number): number {
    validateProjectileInputs(velocity, angle);
    angle = degreesToRadians(angle);
    return velocity * velocity * Math.sin(2 * angle) / EARTH_GRAVITY;
}
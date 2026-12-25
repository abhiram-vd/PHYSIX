const EARTH_GRAVITY = 9.81; // acceleration due to gravity on earth in m/s^2

export function degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
}

export function checkValidTime(time: number): void {
    if(time < 0)
        throw new Error("Time cannot be negative.");
}

export function calculateXPos(velocity: number, angle: number, time: number): number {
    angle = degreesToRadians(angle);
    checkValidTime(time);
    return velocity * Math.cos(angle) * time;
}

export function calculateYPos(velocity: number, angle: number, time: number): number {
    angle = degreesToRadians(angle);
    checkValidTime(time);
    return velocity * Math.sin(angle) * time - 0.5 * EARTH_GRAVITY * time * time;
}

export function calculatePosition(velocity: number, angle: number, time: number): {x: number, y: number} {
    const x = calculateXPos(velocity, angle, time);
    const y = calculateYPos(velocity, angle, time);
    return {x, y};
}
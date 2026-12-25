import {calculateXPos, calculateYPos, calculatePosition, degreesToRadians, checkValidTime} from "../src/physics/projectileMotion";

import {describe, it, expect} from "vitest";

describe("Projectile Motion", () => {

    it("should calculate horizontal position", () => {
        const result = calculateXPos(20, 45, 0);
        expect(result).toBeCloseTo(0);
    });

    it("should calculate vertical position", () => {
        const result = calculateYPos(20, 45, 0);
        expect(result).toBeCloseTo(0);
    });

    it("should calculate horizontal and vertical position", () => {
        const result = calculatePosition(20, 45, 1);
        expect(result.x).toBeCloseTo(14.14, 2);
        expect(result.y).toBeCloseTo(9.24, 2);
    });

    it("should convert angle in degrees to radians", () => {
        const result = degreesToRadians(180);
        expect(result).toBeCloseTo(Math.PI);
    });

    it("should reject negative time", () => {
        expect(() => calculateXPos(20, 45, -1)).toThrow();
        expect(() => calculateYPos(20, 45, -1)).toThrow();
        expect(() => calculatePosition(20, 45, -1)).toThrow();
    });
});
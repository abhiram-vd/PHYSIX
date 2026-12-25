import {calculateXPos,
        calculateYPos, 
        calculatePosition, 
        degreesToRadians, 
        calculateMaxHeight, 
        calculateFlightTime, 
        calculateRange} 
from "../src/physics/projectileMotion";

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

    it("should reject negative velocity", () => {
        expect(() => calculateXPos(-20, 45, 1)).toThrow();
        expect(() => calculateYPos(-20, 45, 1)).toThrow();
        expect(() => calculatePosition(-20, 45, 1)).toThrow();
    });

    it("should reject launch angle outside accepted range", () => {
        expect(() => calculateXPos(20, 180, 1)).toThrow();
        expect(() => calculateYPos(20, -10, 1)).toThrow();
        expect(() => calculatePosition(20, 90.1, 1)).toThrow();
    });

    it("should reject non-finite time", () => {
        expect(() => calculateXPos(20, 45, NaN)).toThrow();
        expect(() => calculateXPos(20, 45, Infinity)).toThrow();
        expect(() => calculateXPos(20, 45, -Infinity)).toThrow();
    });

    it("should reject non-finite velocity", () => {
        expect(() => calculateXPos(NaN, 45, 1)).toThrow();
        expect(() => calculateXPos(Infinity, 45, 1)).toThrow();
        expect(() => calculateXPos(-Infinity, 45, 1)).toThrow();
    });

    it("should reject non-finite launch angle", () => {
        expect(() => calculateXPos(20, NaN, 1)).toThrow();
        expect(() => calculateXPos(20, Infinity, 1)).toThrow();
        expect(() => calculateXPos(20, -Infinity, 1)).toThrow();
    });

    it("should calculate max height of projectile", () => {
        const result = calculateMaxHeight(20, 45);
        expect(result).toBeCloseTo(10.19, 2);
    });

    it("should calculate total flight time of projectile", () => {
        const result = calculateFlightTime(20, 45);
        expect(result).toBeCloseTo(2.88, 2);
    });

    it("should calculate horizontal range of projectile", () => {
        const result = calculateRange(20, 45);
        expect(result).toBeCloseTo(40.77, 2);
    });
});
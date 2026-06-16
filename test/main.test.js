import {test, expect, it, describe} from "vitest";
import { isValidPassword, gradeCalculator } from "../src/main.js";

//it is another just like thwe word test
// describe use para pagsamasamahin

describe("isValidPassword", () => {
    it("if length is greater or equal to 8, return true", () => {
    const password = "Password123";
    const result = isValidPassword(password);
    expect(result).toBe(true);
});

it("if the length of input is less than 8, return false", () => {
    const password = "pass";
    const result = isValidPassword(password);
    expect(result).toBe(false);
}); 

it("if the input is empty, return false", () => {
    const password = "";
    const result = isValidPassword(password);
    expect(result).toBe(false);
});

it("if the input contains at least one uppercase letter, return true", () => {
    const password = "Password123";
    const result = isValidPassword(password);
    expect(result).toBe(true);
});

it("if the input does not contain any uppercase letter, return false", () => {
    const password = "password123";
    const result = isValidPassword(password);
    expect(result).toBe(false);
});
})


describe("grades calculator", () => {
    it("if the input is empty, return INC", () => {
        const prelim = 0;
        const midterm = 56;
        const final = 12;
        const lab =12;
        const result = gradeCalculator(prelim, midterm, final, lab);
        expect(result).toBe("Null");
    });

    it("if the input is greater or equal to 94, return 1.25", () => {
        const prelim = 15;
        const midterm = 10;
        const final = 50;
        const lab = 20;
        const result = gradeCalculator(prelim, midterm, final, lab);
        expect(result).toBe(1.25);
    });

    it("if the input is negative, return failure", () => {
        const prelim = -15;
        const midterm = 10;
        const final = 50;
        const lab = 20;
        const result = gradeCalculator(prelim, midterm, final, lab);
        expect(result).toBe("Error");
    })

    it("if the result is a total of greater than one hundred, return overloaded", () => {
        const prelim = 100;
        const midterm = 10;
        const final = 50;
        const lab = 20;
        const result = gradeCalculator(prelim, midterm, final, lab);
        expect(result).toBe("Overloaded");
    })
})
// If the length of the input is greater than or equal to 8, return true
// if the length of the input is less tha 8, return false
// if no input, return false 
// if the input contains uppercase letters, return true
// if the input does not have the uppercase letters, return false

import {expect, test, it, describe } from 'vitest';
import { isValidPassword, gradeCalculator } from "../src/main.js";


export function isValidPassword(password) {
    if (password === "") {
        return false;
    }

    if (password.length <= 8) {
        return false;
    }

    if (!/[A-Z]/.test(password)) {
        return false;
    }

    if (password.length > 8){
        return true
    }

    if (/[A-Z]/.test(password)) {
        return true;
    }
}


export function gradeCalculator(prelim, midterm, final, lab) {
    const grades = [prelim, midterm, final, lab];

   for (const grade of grades) {
    if (typeof grade !== "number") {
        return "INC";
    }

    if (!Number.isFinite(grade)) {
        return "INC";
    }

    if (grade == 0) {
        return "Null";
    }

    if (grade < 0) {
        return "Error";
    }
}

    const total = prelim + midterm + final + lab;

    if (total > 100) {
        return "Overloaded";
    }

    if (total >= 97) return 1.00;
    if (total >= 94) return 1.25;
    if (total >= 91) return 1.50;
    if (total >= 88) return 1.75;
    if (total >= 85) return 2.00;
    if (total >= 82) return 2.25;
    if (total >= 79) return 2.50;
    if (total >= 76) return 2.75;
    if (total >= 75) return 3.00;

    return 5.00;
}
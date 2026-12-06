/**
 * An LMS stores assignment scores:
 */
const scores = [92, 68, 84, 73, 95, 61, 88];
/**
 * The LMS needs to perform different analyses:
 * 1. Determine whether each student passed. Passing grade is 70.
 * 2. Convert each score into a grade.
 * | Score | Grade |
 * | ----- | ----- |
 * | ≥ 90  | A     |
 * | ≥ 80  | B     |
 * | ≥ 70  | C     |
 * | < 70  | D     |
 * 
 * 3. Calculate a score after adding 5 bonus points.
 * 4. Determine whether the score is considered excellent. 
 * Score with more than 90 will be "Excellent", otherwise "Reguler".
 * 
 * 
 * Instead of creating four separate loops, create a reusable function that receives a callback responsible for transforming a score.
 */


function processScores(
    scores: number[],
    callback: (score: number) => string | number | boolean
): (string | number | boolean)[] {
    return scores.map(score => callback(score));
}

function checkPassed(score: number): boolean {
    return score >= 70;
}

function convertGrade(score: number): string {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    return "D";
}

function addBonus(score: number): number {
    return score + 5;
}

function checkExcellent(score: number): string {
    return score > 90 ? "Excellent" : "Reguler";
}

console.log("Passed:", processScores(scores, checkPassed));
console.log("Grades:", processScores(scores, convertGrade));
console.log("Bonus Scores:", processScores(scores, addBonus));
console.log("Performance:", processScores(scores, checkExcellent));

/**
 * An online learning platform stores course completion information.
 * The academy director wants a dashboard containing:
 * Completion Statistics:
 * - Total enrollments
 * - Completed enrollments
 * - Incomplete enrollments
 * - Completion percentage
 * 
 * Academic Statistics:
 * - Highest score
 * - Lowest score
 * - Average score
 * - Students with passing scores (≥ 75)
 * 
 * Course Statistics:
 * - Number of students enrolled in each course
 * - Average score for each course
 * 
 * Learning Statistics:
 * - Total learning hours
 * - Average learning duration
 * 
 * Student Tasks:
 * You must design your own program architecture.
 * Requirements
 * Your solution must contain:
 * - At least 10 non-void functions
 * - At least 2 void functions
 * - No duplicated calculations
 * - Each function must have one responsibility
 * - Every printed value must come from another function
 * - Use meaningful function names and parameters
 * Reuse existing functions whenever possible
 */


const enrollments = [
    {
        student: "Alya",
        course: "TypeScript",
        completed: true,
        score: 91,
        duration: 38
    },
    {
        student: "Budi",
        course: "TypeScript",
        completed: false,
        score: 45,
        duration: 12
    },
    {
        student: "Citra",
        course: "Database",
        completed: true,
        score: 87,
        duration: 42
    },
    {
        student: "Dimas",
        course: "Backend",
        completed: true,
        score: 96,
        duration: 40
    },
    {
        student: "Eka",
        course: "Database",
        completed: false,
        score: 60,
        duration: 18
    },
    {
        student: "Fajar",
        course: "Backend",
        completed: true,
        score: 82,
        duration: 35
    },
    {
        student: "Gita",
        course: "TypeScript",
        completed: true,
        score: 88,
        duration: 36
    },
    {
        student: "Hana",
        course: "Backend",
        completed: false,
        score: 70,
        duration: 20
    }
];

function getTotalEnrollments(data: typeof enrollments): number {
    return data.length;
}

function getCompletedEnrollments(data: typeof enrollments): number {
    return data.filter(item => item.completed).length;
}

function getIncompleteEnrollments(data: typeof enrollments): number {
    return data.filter(item => !item.completed).length;
}

function getCompletionPercentage(data: typeof enrollments): number {
    return (getCompletedEnrollments(data) / getTotalEnrollments(data)) * 100;
}

function getHighestScore(data: typeof enrollments): number {
    return Math.max(...data.map(item => item.score));
}

function getLowestScore(data: typeof enrollments): number {
    return Math.min(...data.map(item => item.score));
}

function getAverageScore(data: typeof enrollments): number {
    const total = data.reduce((sum, item) => sum + item.score, 0);
    return total / getTotalEnrollments(data);
}

function getPassingStudents(data: typeof enrollments): string[] {
    return data.filter(item => item.score >= 75).map(item => item.student);
}

function getCourseEnrollmentCount(data: typeof enrollments, course: string): number {
    return data.filter(item => item.course === course).length;
}

function getCourseAverageScore(data: typeof enrollments, course: string): number {
    const courseData = data.filter(item => item.course === course);
    const total = courseData.reduce((sum, item) => sum + item.score, 0);
    return total / courseData.length;
}

function getTotalLearningHours(data: typeof enrollments): number {
    return data.reduce((total, item) => total + item.duration, 0);
}

function getAverageLearningDuration(data: typeof enrollments): number {
    return getTotalLearningHours(data) / getTotalEnrollments(data);
}

function printCompletionStatistics(data: typeof enrollments): void {
    console.log("=== COMPLETION STATISTICS ===");
    console.log("Total Enrollments:", getTotalEnrollments(data));
    console.log("Completed Enrollments:", getCompletedEnrollments(data));
    console.log("Incomplete Enrollments:", getIncompleteEnrollments(data));
    console.log("Completion Percentage:", getCompletionPercentage(data).toFixed(2) + "%");
}

function printAcademicStatistics(data: typeof enrollments): void {
    console.log("\n=== ACADEMIC STATISTICS ===");
    console.log("Highest Score:", getHighestScore(data));
    console.log("Lowest Score:", getLowestScore(data));
    console.log("Average Score:", getAverageScore(data).toFixed(2));
    console.log("Passing Students:", getPassingStudents(data).join(", "));
}

function printCourseStatistics(data: typeof enrollments): void {
    console.log("\n=== COURSE STATISTICS ===");
    console.log("TypeScript Enrollments:", getCourseEnrollmentCount(data, "TypeScript"));
    console.log("TypeScript Average Score:", getCourseAverageScore(data, "TypeScript").toFixed(2));
    console.log("Database Enrollments:", getCourseEnrollmentCount(data, "Database"));
    console.log("Database Average Score:", getCourseAverageScore(data, "Database").toFixed(2));
    console.log("Backend Enrollments:", getCourseEnrollmentCount(data, "Backend"));
    console.log("Backend Average Score:", getCourseAverageScore(data, "Backend").toFixed(2));
}

function printLearningStatistics(data: typeof enrollments): void {
    console.log("\n=== LEARNING STATISTICS ===");
    console.log("Total Learning Hours:", getTotalLearningHours(data));
    console.log("Average Learning Duration:", getAverageLearningDuration(data).toFixed(2), "hours");
}

function printDashboard(data: typeof enrollments): void {
    console.log("===== ACADEMY DASHBOARD =====");
    printCompletionStatistics(data);
    printAcademicStatistics(data);
    printCourseStatistics(data);
    printLearningStatistics(data);
}

printDashboard(enrollments);

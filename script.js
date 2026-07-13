const students = [
    {
        name: "Hafsa",
        city: "Lahore",
        scores: [85, 90, 88]
    },
    {
        name: "Malaika",
        city: "Karachi",
        scores: [95, 92, 98]
    },
    {
        name: "Rida",
        city: "Islamabad",
        scores: [70, 75, 72]
    },
    {
        name: "Emaan",
        city: "Rawalpindi",
        scores: [88, 84, 90]
    }
];

const studentResults = students.map(student => {
    const average = student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;

    let grade;

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    return {
        ...student, average, grade
    };
});

console.log("===== Class Summary =====\n");

// Print each student's summary
studentResults.forEach(student => {
    console.log(
        `${student.name} (${student.city}) - Average: ${student.average.toFixed(1)}, Grade: ${student.grade}`);});


// Honor roll students (average >= 85)
const honorRoll = studentResults.filter(student => student.average >= 85);

console.log(`\nHonor Roll Students: ${honorRoll.length}`);

// Overall class average
const classAverage =
    studentResults.reduce((sum, student) => sum + student.average, 0) / studentResults.length;


    console.log(`Overall Class Average: ${classAverage.toFixed(1)}`);

// Top student
const topStudent = studentResults.reduce((top, student) =>
  student.average > top.average ? student : top
);

console.log(`Top Student: ${topStudent.name}`);
let firstName = "     sara";
let lastName = "ahmed";
let course = "JavaScript Basics";

let quizOne = 80;
let quizTwo = 95;
let quizThree = 88;

let cleanFirstName = firstName.trim();
let capitalizedFirstName =
  cleanFirstName[0].toUpperCase() + cleanFirstName.slice(1);

 let fullName = capitalizedFirstName + " " + lastName;
 let totalScore = quizOne + quizTwo + quizThree;
let averageScore = totalScore / 3;
let roundedAverage = Math.round(averageScore);
let highestScore = Math.max(quizOne, quizTwo, quizThree);
let lowestScore = Math.min(quizOne, quizTwo, quizThree);
let passingAverage = 60;

let passedAverageCheck = roundedAverage >= passingAverage;
let allScoresAreValid =
  quizOne <= 100 && quizTwo <= 100 && quizThree <= 100;

let today = new Date();

let year = today.getFullYear();
let month = today.getMonth() + 1;
let date = today.getDate();

let reportDate = `${date}/${month}/${year}`;

let report = `
Student: ${fullName}
Course: ${course}

Scores: ${quizOne}, ${quizTwo}, ${quizThree}
Total Score: ${totalScore}
Average Score: ${roundedAverage}

Highest Score: ${highestScore}
Lowest Score: ${lowestScore}

Passed Average Check: ${passedAverageCheck}
All Scores Are Valid: ${allScoresAreValid}
Report Date: ${reportDate}
`;
console.log(report)



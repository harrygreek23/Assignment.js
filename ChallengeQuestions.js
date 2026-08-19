
//Number Classification
// const num=120;
// // Positive, Negative or Zero
// if (num > 0) {
//     console.log("Positive");
// } else if (num < 0) {
//     console.log("Negative");
// } else {
//     console.log("Zero");
// }

// // Even or Odd
// if (num % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

// // Greater than, Less than or Equal to 100
// if (num > 100) {
//     console.log("Greater than 100");
// } else if (num < 100) {
//     console.log("Less than 100");
//     } else {
//     console.log("Equal to 100");
// }


//Student Result System
const studentName ="Rahul";
const rollNumber = 101;
const mathMarks  =85;
const scienceMarks =78;
const englishMarks =92;

let Grade;
let Result;

const totalMarks= scienceMarks+englishMarks+mathMarks;
const percentage = (totalMarks / 300) * 100;
if (percentage < 0 || percentage > 100) {
    Invalidpercentage;
}  else if (percentage >= 90) {
    Grade= "A";
} else if (percentage >= 80) {
    Grade= "B";
} else if (percentage >= 70) {
    Grade= "C";
} else if (percentage >= 60) {
   Grade= "D";
} else if (percentage >= 40) {
    Grade= "E";
} else{
    Grade="F";
}
if(scienceMarks >= 40 && englishMarks  >=40 && mathMarks >=40){
      Result="Pass";
}else{
     Result="Fail";
}


console.log("Name=",studentName);
console.log("Roll No=",rollNumber);
console.log("Math=",mathMarks);
console.log("Science=",scienceMarks);
console.log("English=",englishMarks);
console.log("Total Marks=",totalMarks);
console.log("Percentage=",percentage+"%");
console.log("Grade=",Grade);
console.log("Result=",Result);
// Question 1

let marks = 72;
let attendence = 80;
if (marks >= 40 && attendence >= 75) {
    console.log("Eligible for Final Exam");
} else {
    console.log("Not Eligible");
}

//Question 2

let day = "Sunday";
if (day === "Saturday" || day === "Sunday") {
    console.log("Holiday! Enjoy");
} else {
    console.log("Working Day");
}

//Question 3

let cgpa = 8.8;
let familyIncome = 250000;
if (cgpa >= 8.5 && familyIncome <= 300000){
    console.log("100% Scholarship");
} else if (cgpa >= 8.0){
    console.log("50% Scholarship");
} else {
    console.log("No Scholarship");
}

//Question 4

let age = 19;
age >= 18? console.log("adult") : console.log("not adult");


//Question5 
let num = 55;
if (num >= 50 && num <= 100) {
    console.log("In Range");
} else {
    console.log("Out of Range");
}

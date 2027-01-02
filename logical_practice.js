//let a = 2;
//let b = 5;

//console.log("a = ", a, " & b = ", b);
//Unary operator

let a = 2; 
let b = 5;

console.log("a = ", a, " & b = ", b);
a = a 
console.log("a = ", a);
a++;
console.log("a = ", a);
a = a + 3;
console.log("a = ", a);
a++;
console.log("a = ",a);
 
b = 3 + 4 - b;
console.log("b = ", b);
b--;
console.log("b = ", b);
 e = a + b - a;
 console.log("e = ", e);
 console.log("e++ = ", e++);
console.log("e = ", e);
 console.log("--e = ", --e);

 //Assignment operator
 //let y = 3;

 //let r = 4;
 //r += 7;
// console.log("r = ", r);
 //console.log("3 == 4", r == y); // false 

 //console.log("4 == 4", r == r);//true
 //let g = 4;
 //let u = 6;
// console.log("6 > 4", u > g); // true 
//console.log("4 === 6", g === u); // false 
//console.log(" 4 != 6", g != u);
 //console.log("4 !== 6", g !== u);
//console.log("4 >= 6", g >= u);
//console.log("4 <= 6", g <= u);

//Logical operator 
//let t = 4;
//let k = 9;

//let cond1 = t != 4;
//let cond2 = k == t;
//console.log("cond1 || cond2 = ", cond1 || cond2);
//console.log("cond1 && cond2 = ", cond1 && cond2);

//console.log("!(4>9) = ", !( t === k));

// Conditional Statements
let age = 13;
 
if (age >= 18) { 
    console.log("you cannot vote");
}

if ( age <= 15) { 
    console.log("you should vote");
}

//alert("hello!"); // one time popup
 
//let name = prompt("hello!");
//console.log("name");

//let num = prompt("enter a number");
 
//if (num % 5 === 0){ 

   // console.log(num,"is a multiple of 5");
//} else {
   // console.log(num,"is NOT a multiple of 5");
// }


let score = 86.8;
let grade;

if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 70 && score <= 89) {
    grade = "B";
} else if (score >= 60 && score <= 69) {
    grade = "C";
} else if (score >= 50 && score <= 59) {
    grade = "D";
} else if (score >= 0 &&  score<= 49) {
    grade = "F";
}
console.log("score >= 70 && score <= 89, grade: ", grade);


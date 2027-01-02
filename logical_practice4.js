function welcomeUser(city) {
  console.log(`welcome to $[pune]`);
}
welcomeUser("pune");


function num(a, b) {
   return a * b ;
}
const mulNum = (a, b) =>{
   return (a * b);
}
console.log(mulNum(5,7));


const calculateBill = (Price, quantity) =>{
   return (Price * quantity);
}
let total = calculateBill(230, 4);

console.log(total);


function double(n) {
   return (n * 2);
}
console.log(double(789));

function minusTen(u) {
   return (u - 3);
}
console.log(minusTen(786));

function getArea(lenght, breadth) {
   return (lenght * breadth);
}
console.log(getArea(6,7));


function toSeconds(minutes) {
   return (minutes * 8);
}
console.log(toSeconds(7));

function checkResult(marks) {
   return (marks >= 33 ? "pass" : "fail")
 }
 console.log(checkResult(78));

function checkResults(mark) {
   if (mark >=33) {
      return "pass";
   } else {
      return "fail";
   }
}

console.log(checkResults(23));


function getMax(a, b) {
   if (a > b ) {
      return a;
   } else {
      return b;
   }
} console.log(getMax(2,5));


function totalSum(n) {
   for(let i = 0; i <= n; i++);
   return n;
}
console.log(totalSum(5));


function sumList(arr) {
   let sum = 0;
   for(let val of arr) {
      sum += val;
   }
   return sum;
}
console.log(sumList([10, 20, 30]));


function square(n) {
   return n * n;
}
const getSquare = (n) => {
   return n * n;
}
console.log(getSquare(6));


function num(a, b) {
   return a + b;
}
const numAdd = (a, b) => {
   return a + b;
}
console.log(numAdd(4 + 7));

function nums(a, b) {
   return n / 2;
}
const numsHalf = (a, b) => {
   return n / 2;
}
console.log(8 / 2);


function name(ram, shyam, riya) {
   return ram + " " + shyam ;
}
const fullName = (ram, shyam, riya) => {
   return ram + " " + shyam ;
};
console.log(fullName("ram", "shyam"));


function minutes(hours) {
   return hours * 60;
}
const toMinutes = (hours) => {
   return hours * 60;
}
console.log(toMinutes(89));


function vote(age) {
  return age >= 18 ? "Eligible" : "Not Eligible"
}
const canVote = (age) => {
   return age >= 18 ? "Eligible" : "Not Eligible" ;
}
console.log(canVote(45));



function divisibility(num) {
   return num % 5 === 0 ;
}
const ofDivisibility = (num) => {
   return num % 5 === 0 ;
}
console.log(ofDivisibility(567890));



function length(str) {
   return str.length;
}
const getLength = (str) => {
   return str.length;
}
console.log(getLength("greemaRuhil"));


function numb(n) {
   return numb % 2 === 0;
}
const countEven = (n) => {
   return numb % 2 === 0;
}
console.log(countEven(67));

function num(y) {
   for (let val of y){
      console.log("val = ", val);
   }
   return num % 2 === 0;
}
const evenCount = (y) => {
   return num % 2 === 0 ;
}
console.log(evenCount(56, 78, 97));

function even(arr) {
   return arr ;
}
const countEvens = (arr) => {
   let count = 0;
   for (let val of arr) {
      if (val % 2 === 0) {
         count++ ;
      }
   }
   return count;
};
console.log(countEvens([79, 80, 654,80]));

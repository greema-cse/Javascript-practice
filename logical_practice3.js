//Question 1
let age = 20;
let voterid = true;
if (age >= 18 && voterid === true) {
    console.log("Can vote");
} else {
    console.log("Cannot vote");
} 

//Question 2 
let role = "full stack developer";
role = role.toUpperCase();
console.log("role = ", role);

//Question 3
let fruits = ["Apple", "Mango", "Banana", "Orange", "Litchi"];
console.log(fruits);
console.log(fruits[4]);
console.log(fruits.length);

//Question 4
let fruit = ["Apple", "Mango", "Banana", "Litchi"];
fruit[1] = "Banana";
fruit[2] = "Litchi";
fruit[0] = "grapes";
console.log(fruit);

//Question 4 
let colors = ["Yellow", "Red", "Blue", "Green"];
for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
} 

//Question 5 
let marks = [85, 77, 98, 78, 67, 24, 90];
let sum = 0;
for(val of marks) {
    sum += val;
}
let avg = sum / marks.length;
console.log(`avg marks of the class = ${avg}`);


//Question 6 
let prices = [250, 654, 786, 987, 896, 54, 30];
let i = 0;
for(let val of prices) {
let offer = prices[i] / 10;
prices[i] = prices[i] - offer;
console.log(`value after the offer = ${prices[i]}`);
i++;
}

//Question 7 total sum
let cart = [199, 450, 120, 899,350];
let y = 0;
for (let val of cart) {
    y += val;
}
   console.log(y);


//Question 8 max. value print
let numbers = [12, 45, 7, 95, 34, 88];
let max = numbers[0];
for(let val of numbers) {
    if(val > max) {
        max = val;
        }
} 
console.log(max);


//Question 9 minimum value
let number = [450, 890, 5764, 6785, 234, 12000];
let min = number[4];
for(let val of number) {
    if(val > min) {
        min = val;
    }
}
console.log(val);

//Question 10 count even no.
let nums = [10, 15, 23, 67, 46, 89, 78, 34, 12, 23456];
let evenCount = 0;
for(let val of nums) {
    if(val % 2 === 0){
        evenCount++ ;
    }
}
console.log(evenCount);

//Question 11 500 se mehnge item print kre
let bills = [200, 750, 120, 546, 670, 870];
let x = 0;
for(let val of bills) {
    if(val > 500) {
    console.log(val);
    }
}

//Question 12
let arr = [2, 4, 6, 8];
let fourTime = [];
for(let val of arr) {
    fourTime.push(val * 4);
}
console.log(fourTime);

//Question 13 
let skills = ["HTML", "CSS", "JAVASCRIPT", "GIT"];
console.log(skills.includes("JAVASCRIPT"));
console.log(skills.includes("python"));

//Question 14
let todolist = ["Wake up", "Coding", "College"];
todolist.push("Github upload");
console.log(todolist);

//Question 15 
let days = ["Mon", "tues", "wed", "thurs", "fri", "sat", "sun"];

console.log(days.slice(5, 7));

//Question 16
let numberss = [10, 20, 30, 40, 50];
numberss.splice(0, 4, 23, 56, 66, 76);
console.log("numberss = ", numberss);

//Question 17
let frontened = ["HTML", "CSS", "C++", "PYTHON"];
let backened = ["Node", "Express"];
let name = ["Greema", "Manshi"];
let fullStack = frontened.concat(name,backened);
console.log(fullStack);

//Question 18 
let ary = [1, 3, 2, 6, 7, 8, 4];
for(let i = ary.length - 1; i >= 0; i--) {
   console.log(ary[i]);
}
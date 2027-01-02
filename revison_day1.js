// chapter 1 to 4 all main topic syntax question rivision 
 
let myName = "Greema";
let myBranch = "BtechCSE";
console.log(myName);
console.log(myBranch);

let birthYear = 2007;
let currentYear = 2027;
let age = currentYear - birthYear ;
console.log(age);

let bookPrice = 250;
let penPrice = 20;
let totalBill = bookPrice + penPrice;
console.log(totalBill);


//Arithmetic operators
let a = 5;
let b = 2; 
console.log("a + b = ", a + b);
console.log("a * b = ", a * b);
console.log("a % b = " , a % b);


// if statement 
let mode = "dark";
let color;
if(mode === "dark") {
    color = "black";
}
if(mode === "light") {
    color = "white";
}
console.log(color);


// if-else statment 
let num = 10;
if (num % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
} 
console.log(num)

// else-if statement 
let modee = "dark";
let colour;
if(modee === "dark") {
    colour = "black";
} else if (modee === "pink") {
    colour = "pink";
} else {
    colour = "white";
}
console.log(colour);

// ternary operator

let agee = 56;
let result = agee >= 18 ? "adult" : "not adult" ;
console.log(result);

//alert 
alert("hello!");

//prompt

let name = prompt("hello!");
console.log(name);

//for loop 
let sum = 0;
for(let i = 1; i <= 5; i++) {
    sum = sum + i ;
}
console.log("sum = ", sum);

//while loop 
let i = 0;
while(i <= 10) {
    console.log("i = ", i);
    i++ ;
}

//do while loop

let x = 20;
do {
    console.log("apnaCollege");
    i++ ;
} while (i <= 10);

//for-of loop 

let str = "apnaCollege";
for(let i of str) {
    console.log("i = ", i);
}

//FOR-IN LOOP
 
let student = {
    name: "Naman",
    age: 34,
    cgpa: 7.8,
    isPass: true,
};
for(let i in student) {
    console.log(i);
}

//create string
let obj = {
    item: "pen",
    price: "10",
};
console.log("the cost of", obj.item, "is", obj.price,"rupees");

//template string
let obbj = {
    item: "pen",
    price: 10,
};
let output = `the cost of ${obj.item} is ${obj.price}rupees`;
console.log(output);

//str.toUpperCase
let strr = "apnaCollege";
strr = strr.toUpperCase();
console.log(str);
 
//str.slice
let stre = "hello";
console.log(stre.slice(0,3));

// str.concat

let rt = "apna";
let rty = "college";
let res = rt.concat(rty);
console.log(res);

//str.replace
let xyz = "hello";
console.log(xyz.replace("h", "y"));

//create array & index 
let marks = [34, 67, 78, 89];
console.log(marks);
console.log(marks.lenght);
console.log(marks[3]);


//for loop in array 
let mark = [2, 4, 7, 8, 9];
for(let i = 0; i < mark.length; i++) {
    console.log(marks[i]);
}

// for loop in array
let numMarks = [10, 89, 67, 95];
let sums = 0;
for(let val of marks){
    sum += val;
}
console.log(sums);

// push() & pop()
let foodItems = ["redbull", "chips", "litchi"];
foodItems.push("burger", "apple", "tomato");
console.log(foodItems);
let deletedItem = foodItems.pop();
console.log(foodItems);
console.log("deleted", deletedItem);
console.log(foodItems.toString());

//concat()
let  heroes = ["antman", "thor", "john"];
let dcHeroes = ["jerry" , "batman", "superman"];
let heros = heroes.concat(dcHeroes);
console.log(heros);

// unshift()
let marveHeroes = ["thor", "john", "johny"];
marveHeroes.unshift("jerry");
console.log(marveHeroes);

//shift()
let planet = ["sun", "moon", "mercury"];
let val = planet.shift();
console.log("deleted",val);

//slice()
let fruits = ["litchi", "apple", "banana"];
console.log(fruits);
console.log(fruits.slice(1,2));

//splice()
let array = [1, 2, 3, 4, 5];
array.splice(3, 678, 9875);
console.log("array = ", array);

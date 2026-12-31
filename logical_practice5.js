// for each loop in arrays 
let cities =  ["Delhi", "pune", "mumbai"];
cities.forEach((val) => {
    console.log("I want to visit " +  val);
});


let nums = [2, 4, 6, 7, 8];
nums.forEach((val) => {
    console.log(val * 5);
});

let colors = ["red", "blue", "black"];
colors.forEach((val) => {
    console.log(val);
});


let num = [10, 20, 30, 40];
num.forEach((val) => {
    console.log(val * 5 + 5)
});

let friends = ["riya", "usha", "bheem"];
friends.forEach((val) => {
    console.log("Hello " +  val);
});


let prices = [11, 22, 33, 44, 55];
prices.forEach((val) => {
    if(val % 2 === 0) {
        console.log(val + " is Even ");
    } else {
        console.log(val + " is notEven ");
    }
});


// map 

let numss = [10, 45, 89];
let newNumss = numss.map((val) => {
    return val * 5;
});
console.log(newNumss);

let arr = [3, 7, 8, 2];
let newArr = arr.map((val) => {
    return val * val;
});
console.log(newArr);

let price = [100, 200, 600];
let newPrice = price.map((val) => {
    val += val ; 
    return val;
});
console.log(newPrice);

let city = ["rohad", "dehkora", "sampla"];
let newCity = city.map((val) => {
    return " I want to visit " + val.toUpperCase();
});
console.log(newCity);


let boys = ["ram", "syam", "aman"];
let nameBoys = boys.map((val) => {
    return " Mr. " + val.toUpperCase();
});
console.log(nameBoys);


let fruits = ["apple", "litchi"];
let nameFruits = fruits.map((val) => {
    return val.length ;
});
console.log(nameFruits);


// filter question 
let marks = [45, 78, 98, 32, 135, 13, 11];
let newMarks = marks.filter((val) => {
    return val > 15;
});
console.log(newMarks);

let nun = [34, 87, 90, 654, 80];
let newNun = nun.filter((val) => {
    return val % 2 === 0;
});
console.log(newNun);


let ages = [45, 87, 13, 23, 41];
let newAges = ages.filter((val) => {
    return val >= 18;
});
console.log(newAges);


let words = ["elephant" , "ant", "dog", "toxine"];
let newWords = words.filter((val) => {
    return val.length > 4 ;
});
console.log(newWords);

let prize = [657, 876, 340, 120];
let newPrize = prize.filter((val) => {
    return val > 500;
});
console.log(newPrize);


// reduce
let arv = [10, 20, 30, 40];
const output = arv.reduce((prev, curr) => {
    return prev + curr;
});
console.log(output);

let  arrr = [2, 3, 4];
const out = arrr.reduce((prev, curr) => {
    return prev * curr;
});
console.log(out);

let gr = [45, 88, 12, 67, 95];
let ruhil = gr.reduce((prev, curr) => {
    return prev > curr ? prev : curr;
});
console.log(ruhil);

let ar = [12, 45, 78, 9, 67];
let ruhi = ar.reduce((prev, curr) => {
    return prev < curr ? prev : curr ;
});
console.log(ruhi);


//filter + reduce 

let xyz = [25, 65, 80, 30, 90];
let yur = xyz.filter((val) => {
    return val >= 33 ;
});
console.log(yur);
let yui = yur.reduce((prev, curr) => {
    return prev + curr;
});
console.log(yui);

// filter + reduce + map

let cart = [340, 789, 567, 456, 800];
let carts = cart.filter((val) => {
    return val >= 500;
});
console.log(carts);
let newCart = carts.map((val) => {
    return val - val * 0.10 ;
});
console.log(newCart);
let nwCart = newCart.reduce((prev, curr) => {
    return prev + curr;
});
console.log(nwCart);
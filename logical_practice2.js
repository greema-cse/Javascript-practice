let i = -6;
while(i <= 7) {
    console.log("apna college");
    i++ ;
}

let str ="apnaCollege";

for (let i of str) {
    console.log ("i = ", i);
}


//Question 1 print even number 1 to 100;

for(let i = 0; i <= 100; i++) {
   if (i % 2 === 0) {
    console.log("i = ", i);
   }
}

// Question 2 prnt 10 to 1 num
 let a = 10;
 while (a >= 0) {
    console.log("a = ", a);
    a--;
 }
 


//Question 3 

let gameNum = 25;
let userNum = 20;
while(userNum !== gameNum){
    userNum++;
}
 console.log("Congratulations! You guessed the right number");
        
//Question 4 

//let fullName = "Greema";
//fullName = fullName.toLocaleUpperCase();
// console.log("fullName = ", fullName, fullName.length);


//Question 5 enter your fullname without spaces in input ( start username with @ 
// followed by theirfull name and ending with the fullname lenght
 let fullName = prompt ("greema");
 let username = "@" + fullName + fullName.length
 console.log(username);
 

let s = "javascript";
 let size = 0;
for (let val of s ) {
    console.log("val = ". val);
    size++ ;
} 
console.log("string size = ", size);


// Question 6 table of 5 

for (let i = 1; i <= 10; i++) {
    console.log(5 * i);
}

// Question 7 1 to 20 odd numbers 


for (let i = 0; i <=20; i++) {
    if (i % 2 !== 0)
        console.log("i = ", i);
}

//Question 8 sum of 1 to 10 numbers 

let sum = 0;
let n = 10;
for(let i = 0; i <= n; i++) {
    sum = sum + i;
}
console.log("sum = ", sum);


//Question 9 string replace and trim 

let msg = " Hello World ";
console.log(msg.trim());


let ty = "hello";
console.log(ty.slice(1,4));

let ms = "  Hello World  ";
console.log(ms.trim());
console.log(ms.trim().replace("World", "greema"));


//Question 10 1 se 30 tak sirf 3 se divide hone wale no.
 
for (let y = 1; y <= 30; y++) {
    if(y % 3 === 0)
        console.log("y = ", y);
}

//Question 11 uppercase se lowercase me change krna 

let email = "GREEMA-CSE@GMAIL.COM";
email = email.toLowerCase(); 
console.log(email);
 
//Question 12 

let word = "Java Script";
console.log(word.slice(4,8));
console.log(word.replace("Java" , "ruhil"));


//Question // 13

let city = "Haryana";
let count = 0;
for(let ch of city) {
    console.log("ch = ", ch);
    count++;
}

//Question 14
  
let nootbookPrice = 120;
let quantity = 4;
 totalPrice = 120 * 4;
console.log("totalPrice = ", totalPrice);


//Question 15

let couponCode = "NEW50";
if(couponCode === "SAVE20" || couponCode === "NEW50") {
    console.log("Coupon Applied");
} else {
    console.log("Invaild Coupon");
}

//Question 15 in while loop we print 5 to 1 counting 

let m = 5;
while(m >= 1) {
    console.log("m = ", m);
    m--;
} 


//Question 16 

let city2 = "Gohana";
let state = "Haryana";
console.log(`I live in ${city2}, ${state}`);
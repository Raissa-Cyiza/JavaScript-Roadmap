let age = 18;
if(age>=18) {
    console.log("you can vote");
} else {
    console.log("you cannot vote");
}    



let flourweight = 500;
let sugarweight = 200;

let totalweight = flourweight + sugarweight;
let remainder = totalweight / 3;
let grams = remainder % 3;

console.log(totalweight + "grams");
console.log(remainder + "grams");
console.log(grams + "grams");


let initialBalance = 1000;

initialBalance += 500; // deposit
initialBalance -=200;
initialBalance *=2;

console.log("Initial balance after deposit: " + initialBalance);



let cartTotal = 50;
let isPremiumMember = false;
let hasDiscountCode = true;
let isFraudulent = false;

if(cartTotal > 100 || isPremiumMember==true) {
    console.log("you are eligible for free shipping");
} else {
    console.log("you are fraudulent");
}    








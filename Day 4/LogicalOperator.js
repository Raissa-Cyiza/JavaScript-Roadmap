let a = 5;
let b = 10;
let password = "123456789874er";
let number = 2;
let age = 111;



//greater than >
if (a>b) {
    console.log("a is greater than b");
} else {
    console.log("a is not greater than b");
}    


// less than <
if (a<b) {
    console.log("a is less  than b");
} else {
    console.log("a is not less than b");
}    


// greater than or less than >=
if (password.length >= 6) {
    console.log("password is strong");
} else {
    console.log("password is not strong");
}
   

// less than or equal to <=

// equal to ==
if (number == 2) {
    console.log("number is equal to 2");
} else {
    console.log("number is not equal to 2");
}    


//loose equality ===
if (age === 18) {
    console.log("age is equal to 18");
}else {
    console.log("c is not equal to d");
}    

// and operator&& 
// on the and perator both conditions should be true for the whole condition to be true
/*if (age >=18 && password.length >=6) {
    console.log("you can vote and your password is strong");
} else {
    console.log("you cannot vote or your password is not strong");
}    */


// or operator ||
if( age>=18 || password.length >=6) {
    console.log("you can vote or your password is strong");
} else {
    console.log("you cannot vote and your password is not strong");
}    


if( age>=18 && password.length >=5) {
    console.log("you can vote and ypur password is strong");
} else {
    console.log("you cannot vote and your password is not strong");
}    

let e = 5;
let f=10;
console.log(e);


// =, +=, -=, *=, /=, %=  operators
e += f; // e = e + f
//e -= f;






// not operator
if(!age <=18) {
    console.log("you can vote");
} else {
    console.log("you cannot vote");
}        









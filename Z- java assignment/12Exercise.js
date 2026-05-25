// Check if your age is 18 or older
let age = 22;
let membershipPaid = true;
if(age >= 18) {
    console.log("you are 18 or older");
} else {
    console.log("you are not 18 or older");
}


// Check if membership is paid
if(membershipPaid == true) {
    console.log("membership is paid");
} else {
    console.log("membership is not paid");
}


// Check if the user can access the gym
if(age >= 18 && membershipPaid == true) {
    console.log(" you can acess the gym");
} else {
    console.log("you cannot access the gym");
}

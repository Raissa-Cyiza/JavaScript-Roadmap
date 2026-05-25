//Check if the balance is enough for withdrawal.
let balance = 50000;
let withdrawAmount = 10000;

if(balance >= withdrawAmount) {
console.log("withdrawal successful");
} else {
    console.log("insufficient balance");
}    

// Check if the balance is exactly 0.

if(balance === 0) {
    console.log("your balnce is zero");
} else {
    console.log("your blance is not zero");
}    



// check if he withdrawal amount is NOT greater than the balance.
if(!(withdrawAmount > balance)) {
    console.log("withdrawal amount is not greater than balance");
}



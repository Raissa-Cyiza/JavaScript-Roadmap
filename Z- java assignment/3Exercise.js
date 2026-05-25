// Check if the order amount is greater than 20000
let orderAmount = 25000;
let isPremiumUser = false;
if(orderAmount > 20000) {
    console.log("orderAmount is greater than 20000");
} else {
    console.log("orderAmount is less than 20000");
}    


// Check if the customer is premium
if(isPremiumUser == true) {
    console.log("customer is premium");
} else {
    console.log("customer is not premium");
}    

// Check if free delivery applies.
if(orderAmount > 20000 && isPremiumUser == true) {
    console.log("free delivery applies");
} else { 
    console.log("free delivery does not apply");
}    



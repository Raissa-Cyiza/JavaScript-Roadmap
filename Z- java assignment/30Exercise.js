let hoursParked = 7;
let paymentCompleted = false;


// Check if parking exceeded 5 hours
if (hoursParked > 5) {
    console.log("Parking exceeded 5 hours");
} else {
    console.log("Parking is within limit");
} 


// Check if payment is completed
if (paymentCompleted === true) {
    console.log("Payment completed");
} else {
    console.log("Payment not completed");
} 

// Check if the penalty applies
if (hoursParked > 5 && paymentCompleted === false) {
    console.log("Penalty applies");
} else {
    console.log("No penalty");
}
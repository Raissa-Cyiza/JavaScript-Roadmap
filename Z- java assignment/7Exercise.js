// Check if enough seats exist
let availableSeats = 20;
let requestedSeats = 5;
if(availableSeats >= requestedSeats) {
    console.log("enough seats exist");
} else {
    console.log("not eough seats exist");
}    


// Check if the bus is full
if(availableSeats == 0) {
    console.log("the bus is full");
} else {
    console.log("the bus is not full");
}    


// Check if requested seats are NOT more than available seats
if(!(requestedSeats > availableSeats)) {
    console.log("Requested seats are not more than available seats");
} else {
    console.log("requested seats are more than available seats");
}    


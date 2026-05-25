let passportValid = true;
let ticketPaid = true;

// Check if the passport is valid
if(passportValid == true)  {
    console.log("Passport is valid");
} else {
    console.log("Passport is not valid");
} 

// Check if the ticket is paid
if(ticketPaid == true) {
    console.log("Ticket is paid");
} else {
    console.log("Ticket is not paid");
} 


// Check if the passenger can board 
if(passportValid == true && ticketPaid == true) {
    console.log("Passenger can board");
} else {
    console.log("Passenger cannot board");
}


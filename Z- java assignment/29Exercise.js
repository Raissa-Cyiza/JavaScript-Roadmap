let donationAmount = 15000;
let isVerified = true;


// Check if the donation is above 10000
if(donationAmount > 10000) {
    console.log("large donation");
} else {
    console.log("small donation");
} 


// Check if the user is verified
if(isVerified == true) {
    console.log("user is verified");
} else {
    console.log("user is not verified");
} 


// Check if donation qualifies for recognition
if(donationAmount > 10000 && isVerified == true) {
    console.log("donation qualifies for recognition");
} else {
    console.log("donation does not qualify for recognition");
} 



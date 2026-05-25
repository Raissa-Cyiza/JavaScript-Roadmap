let paymentMade = true;
let coursePrice = 75000;

//Check if payment was made
if(paymentMade == true) {
    console.log("payment was made");
} else {
    console.log("payment was not made");
}


// Check if the course price is above 50000
if(coursePrice > 50000) {
    console.log("course price is above 50000");
} else {
    console.log("course price is 50000 or below");
} 


// Check if students can access the course 
if(paymentMade == true && coursePrice > 50000) {
    console.log("students can access the course");
} else {
    console.log("students cannot access the course");
} 

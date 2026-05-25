// Check if the subscription is active

let subscriptionActive = true;
let internetConnected = true; 

if(subscriptionActive == true) {
    console.log("subscription is active");
} else {
    console.log("subscription is inactive");
} 


// Check if the internet exists
if(internetConnected == true) {
    console.log("internet exists");
} else {
    console.log("internet does not exist"); 
}


// Check if streaming can start
if(subscriptionActive == true && internetConnected == true) {
    console.log("streaming can start");
} else {
    console.log("streaming cannot start");
} 


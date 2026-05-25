let temperature = 8;
let isRaining = true;

// Check if the temperature is below 10
if(temperature < 10) {
    console.log("temperature is below 10");
} else {
    console.log("temperature is 10 or above");
}


// Check if it is raining
if(isRaining == true) {
    console.log("it is raining");
} else {
    console.log("it is not raining");
} 

// Check if a cold weather alert should be shown 
if(temperature < 10 && isRaining == true) {
    console.log("show cold weather alert");
} else {
    console.log("do not show cold weather alert");
} 


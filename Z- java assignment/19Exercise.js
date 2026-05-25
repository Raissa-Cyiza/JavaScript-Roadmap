let fuelAvailable = 100;
let fuelNeeded = 40;

// Check if enough fuel exists 
if(fuelAvailable >= fuelNeeded) {
    console.log("enough fuel");
} else {
    console.log("not enough fuel");
} 

// Check if fuel is empty
if(fuelAvailable === 0) {
    console.log("fuel is empty");
} else {
    console.log("fuel is not empty");
} 

// Check if fuel needed is NOT greater than available fuel
if(!(fuelNeeded > fuelAvailable)) {
    console.log("fuel needed is not greater than available fuel");
} else {
    console.log("fuel needed is greater than available fuel");
}


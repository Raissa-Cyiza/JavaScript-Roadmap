let tablesAvailable = 4;
let customers = 2;

// Check if tables are available
if(tablesAvailable > 0) {
    console.log("tables are available");
} else {
    console.log("no tables available");
} 


// Check if the restaurant is full
if(tablesAvailable == 0) {
    console.log("the restaurant is full");
} else {
    console.log("the restaurant is not full");
} 


// Check if reservation can proceed
if(customers <= tablesAvailable) {
    console.log("reservation can proceed");
} else {
    console.log("reservation cannot proceed");
} 


let doorLocked = true;
let alarmOn = true;

// Check if the door is locked 
if(doorLocked == true) {
    console.log("door is locked");
} else {
    console.log("door is unlocked");
}


// Check if the alarm is active
if(alarmOn == true) {
    console.log("alarm is active");
} else {
    console.log("alarm is inactive");
} 


// Check if the house is secure 
if(doorLocked == true && alarmOn == true) {
    console.log("house is secure");
} else {
    console.log("house is not secure");
} 


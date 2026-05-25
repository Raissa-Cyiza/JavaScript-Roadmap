let age = 15;
let parentPermission = true;

// Check if your age is 18 or older 
if(age >= 18) {
    console.log("you are 18 or older");
} else {
    console.log("you are not 18 or older");
} 

//  Check if parental permission exists
if(parentPermission == true) {
    console.log("parental permission is granted");
} else {
    console.log("parental permission is not granted");
} 


// Check if access should be granted
if(age >= 18 || parentPermission == true) {
    console.log("access is granted");
} else {
    console.log("access is denied");
} 




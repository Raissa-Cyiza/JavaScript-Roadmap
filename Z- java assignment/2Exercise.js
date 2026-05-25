// Check if marks are 70 or higher.
let marks = 75;
let  hasCertificate = true;
if(marks >= 70) {
    console.log("higher marks");
} else {
    console.log("lower marks");
}    

// Check if the student has a certificate
if(hasCertificate == true) {
    console.log("student has a certificate");
} else {
    console.log("student does not have a certificate");
}    

// Check if the student qualifies using marks OR certificate
if(marks >=70 || hasCertificate == true) {
    console.log("student qualifies");
} else {
    console.log("student does not qualify");
}    

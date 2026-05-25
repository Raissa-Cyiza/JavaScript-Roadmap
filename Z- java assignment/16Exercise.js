let completedLessons = 15;
let quizPassed = true;

// Check if completed lessons are above 10
if(completedLessons > 10) {
    console.log("completed lessons are above 10");
} else {
    console.log("completed lessons are 10 or below");
} 
 

// Check if the quiz is passed
if(quizPassed == true) {
    console.log("quiz is passed");
} else {
    console.log("quiz is not passed");
} 


// Check if a certificate should be awarded
if(completedLessons > 10 && quizPassed == true) {
    console.log("certificate is awarded");
} else {
    console.log("certificate is not awarded");
}

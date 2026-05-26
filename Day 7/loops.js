// for loop (initialization,condition,increment) continue

for (let i = 0; i < 5; i++) {
    if (i === 2) {
        continue;
    }
    console.log(i);
}

// while loop

let pin = true;

while (pin !== true) {
    console.log("incorrect pin");
    break;
}
console.log("you entered the correct pin");


// while loop
//while (true) {
    //console.log("hello world");
//}

let pin1 =123456;
while (pin1 !== 123456) {
    console.log("please enter the correct pin");
}
console.log(" correct pin");

let roll = 0
while (roll !== 6) {
    roll = Math.floor(Math.random() * 6) + 1;
    console.log("you rolled a " + roll);
}




// do while loop

let i = 0;
do {
    console.log("i is" + i);
    i++;
} while (i < 3);


// rooling a dice using do while loop

let roll2 = 0;
do {
    roll2 = Math.floor(Math.random() * 6) + 1;
    console.log("you rolled a " + roll2);
} while (roll2 !== 6);
console.log("you rolled a 6, you win!");



// these are example of infinite loop

let w = 1;

while (w <= 5) {
    console.log(w);
    break;
}

const arr =[ "banana", "apple", "orange", "grape", "kiwi"];
for (let x =0; x < arr.length; x++) {
    console.log(arr[x]);
}



let arr2 = [1, 2, 3, 4, 5, 6, 7, 80, 39, 90, 81, 12, 14, 16, 35, 66, 17, 18, 19, 20, 21, 22, 23, 24, 25]
// even numbers

for (let i = 0; i < arr2.length; i++) {
    if (arr2[i] % 2 === 0) {
        console.log(arr2[i]);
    }
} 

// odd numbers
for (let i = 0; i < arr2.length; i++) {
    if (arr2[i] % 2 !== 0) {
        console.log(arr2[i]);
    }
}

// numbers divisible by 3
for (let i =0; i < arr2.length; i++) {
    if (arr2[i] % 3 === 0) {
        console.log(arr2[i]);
    }
}


//multiply all numbers by 2 
for (let i = 0; i < arr2.length; i++) {
    console.log(arr2[i] * 2); 


}  

// find largest number in array
let largest = arr2[0];
for (let i = 1; i < arr2.length; i++) {
    if (arr2[i] > largest) {
        largest = arr2[i];
    } 
} 
console.log("largest number is " + largest);  


// find smallest number in array 
let smallest = arr2[0];
for (let i = 0; i < arr2.length; i++) {
    if (arr2[i] < smallest) {
        smallest = arr2[i];
    }
}
console.log("smallest number is " + smallest);  



// guessing game number between 1 and 10

    let randomNumber = 5;
let guessNumber = 0; 
while (guessNumber !== randomNumber) {
    console.log("guess a number between 1 and 10");
    guess = Math.floor(Math.random() * 10) + 1;
    console.log("you guessed " + guess); 
}
console.log("congratulations you guessed the correct number " + randomNumber); 

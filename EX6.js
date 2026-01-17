// “If condition is true, use this; otherwise, use that.”

// condition ? valueIfTrue : valueIfFalse


// Leap Year Calculator. Create a variable for a year and determine if it's a leap year using conditional statements. A year is a leap year if:

// It's divisible by 4 AND
// If it's divisible by 100, then it must also be divisible by 400



// if (year % 4 == 0 || (year % 100 !== 0 && year % 400 == 0)) {

//     console.log("leap year");


// } else {
//     console.log("not leap year")
// }







// year % 400 == 0 && year % 100 == 0 && year % 4 == 0 ? console.log("leap year") : console.log("not leap year")


// if (year % 4 == 0) {

//     if (year % 100 == 0 && year % 400 == 0) {
//         console.log("leap year");
//     } else {
//         console.log("not leap year");
//     }

// } else {
//     console.log("not leap year end");
// }

let year = 2023;

if (year % 400 == 0) {
    console.log("leap year");
} else {
    if (year % 100 == 0) {
        console.log("not leap year");
    } else {
        if (year % 4 == 0) {
            console.log("leap year");
        } else {
            console.log("not leap year");
        }
    }
}

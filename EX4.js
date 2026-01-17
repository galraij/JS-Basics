// Username must be at least 5 characters
// Password must be at least 8 characters
// User must be 13 or older
// Display specific error messages for each failed condition or success message if all pass

let usernameLength = 5;
let passwordLength = 8;
let userAge = 13;

if (usernameLength < 5) {
    console.log("Username is too short")
} else if (passwordLength >= 8 && userAge >= 13) {
    console.log("All is correct")
}

if (passwordLength < 8) {
    console.log("Password is too short")
} else if (usernameLength >= 5 && userAge >= 13) {
    console.log("All is correct")
}

if (userAge < 13) {
    console.log("You are too young")
} else if (usernameLength >= 5 && passwordLength >= 8) {
    console.log("All is correct")
}
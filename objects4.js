// You're going to console log these four options conditionally, based on the values you selected for hasOven and works:

// hasOven: true and works: true
// Geraldine's radish expired 1 day ago. Weird, considering her fridge works. Luckily, she has an oven to cook the radish in.
// hasOven: false and works: true
// Geraldine's radish expired 1 day ago. Weird, considering her fridge works. Too bad she doesn't have an oven to cook the radish in.
// hasOven: true and works: false
// Geraldine's radish expired 1 day ago. Probably because her fridge doesn't work. Luckily, she has an oven to cook the radish in. And she'll have to pay 250 to fix the fridge.
// hasOven: false and works: false
// Geraldine's radish expired 1 day ago. Probably because her fridge doesn't work. Too bad she doesn't have an oven to cook the radish in. And she'll have to pay 250 to fix the fridge.
// Note that the expired 1 day ago should be calculated based off the date variable and expiryDate property.

// Also, she'll have to pay 250 to fix the fridge should be calculated based off the price property in fridge - it should be half the price.

// Make sure to only use information from the variables you've been given.

// Do not write out "radish". Instead, use kitchen.fridge.items...

// Hint: Use helper variables to make your life easier. For instance:

// const hasOven = kitchen.hasOven
// //...

// if(hasOven){
//   //...//this will be cleaner than doing: //if(kitchen.hasOven){...




const date = 3

const kitchen = {
    owner: "Geraldine",
    hasOven: false,
    fridge: {
        price: 500,
        works: false,
        items: [
            { name: "cheese", expiryDate: 7 },
            { name: "radish", expiryDate: 2 },
            { name: "bread", expiryDate: 1 }
        ]
    }
}

const hasOven = kitchen.hasOven
const works = kitchen.fridge.works

const cheeseEx = (date - kitchen.fridge.items[0].expiryDate);
const radishEx = (date - kitchen.fridge.items[1].expiryDate);
const breadEx = (date - kitchen.fridge.items[2].expiryDate);
const payFix = (kitchen.fridge.price / 2)

if (cheeseEx > 0) {
    if (hasOven == true && works == true) {
        console.log("Geraldine's cheese expired " + cheeseEx + " days ago. Weird, considering her fridge works. Luckily, she has an oven to cook the cheese in.")
    } else if (hasOven == false && works == true) {
        console.log("Geraldine's cheese expired " + cheeseEx + " days ago. Weird, considering her fridge works. Too bad she doesn't have an oven to cook the cheese in.")
    } else if (hasOven == true && works == false) {
        console.log("Geraldine's cheese expired " + cheeseEx + " days ago. Probably because her fridge doesn't work. Luckily, she has an oven to cook the cheese in. And she'll have to pay " + payFix + " to fix the fridge.")
    } else if (hasOven == false && works == false) {
        console.log("Geraldine's cheese expired " + cheeseEx + " days ago. Probably because her fridge doesn't work. Too bad she doesn't have an oven to cook the cheese in. And she'll have to pay " + payFix + " to fix the fridge.")
    }


}

if (radishEx > 0) {
    if (hasOven == true && works == true) {
        console.log("Geraldine's radish expired " + radishEx + " days ago. Weird, considering her fridge works. Luckily, she has an oven to cook the radish in.")
    } else if (hasOven == false && works == true) {
        console.log("Geraldine's radish expired " + radishEx + " days ago. Weird, considering her fridge works. Too bad she doesn't have an oven to cook the radish in.")
    } else if (hasOven == true && works == false) {
        console.log("Geraldine's radish expired " + radishEx + " days ago. Probably because her fridge doesn't work. Luckily, she has an oven to cook the radish in. And she'll have to pay " + payFix + " to fix the fridge.")
    } else if (hasOven == false && works == false) {
        console.log("Geraldine's radish expired " + radishEx + " days ago. Probably because her fridge doesn't work. Too bad she doesn't have an oven to cook the radish in. And she'll have to pay " + payFix + " to fix the fridge.")
    }


}

if (breadEx > 0) {
    if (hasOven == true && works == true) {
        console.log("Geraldine's bread expired " + breadEx + " days ago. Weird, considering her fridge works. Luckily, she has an oven to cook the bread in.")
    } else if (hasOven == false && works == true) {
        console.log("Geraldine's bread expired " + breadEx + " days ago. Weird, considering her fridge works. Too bad she doesn't have an oven to cook the bread in.")
    } else if (hasOven == true && works == false) {
        console.log("Geraldine's bread expired " + breadEx + " days ago. Probably because her fridge doesn't work. Luckily, she has an oven to cook the bread in. And she'll have to pay " + payFix + " to fix the fridge.")
    } else if (hasOven == false && works == false) {
        console.log("Geraldine's bread expired " + breadEx + " days ago. Probably because her fridge doesn't work. Too bad she doesn't have an oven to cook the bread in. And she'll have to pay " + payFix + " to fix the fridge.")
    }


}
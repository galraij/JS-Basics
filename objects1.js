// Create two 'people' objects, p1 and p2. Each should have the following properties:

// name
// age
// city
// Write some code with the following logic:

// If the people are the same age
// If the people live in the same city
// Print "Jill wanted to date Robert"
// If they're not in the same city
// Print "Jill wanted to date Robert, but couldn't"
// Note that the only data should be in the objects - in your if conditions, make sure to use the objects' properties (keys).

let p1 = {
    name: "Gal",
    age: 40,
    city: "Dimona"
}

let p2 = {
    name: "Sivan",
    age: 40,
    city: "Dimona"
}

if (p1.age == p2.age && p1.city == p2.city) {
    console.log(p1.name + " wanted to date " + p2.name);
} else {
    console.log(p1.name + " wanted to date " + p2.name + " but couldn't.")
}
// Write a loop that populates (adds to) the people array with objects, that have a name and age, like this:

// {name: "Ashley", age: 23}

// Ultimately, when you console log people, it should look like this:

//   {name: "Ashley", age: 23},
//   {name: "Donovan", age: 47},
//   {name: "Lucas", age: 18}


const names = ["Ashley", "Donovan", "Lucas"]
const ages = [23, 47, 18]
const people = []



for (let i = 0; i < names.length;) {

    people.push({ name: names[i], age: ages[i] });
    i++
}

console.log(people)

i = 0

for (let person of people) {
    console.log(people[i].name + " is " + people[i].age + " years old")
    i++
}
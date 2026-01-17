// If sunny and temp > 24°C: "Go to the beach"
// If sunny and temp 15-24°C: "Go for a walk"
// If sunny and temp < 15°C: "Stay inside and read"
// If rainy: "Watch a movie indoors"
// If cloudy and temp > 21°C: "Go hiking"
// If cloudy and temp <= 21°C: "Visit a museum"


let temp = 22;
let weather = "cloudy";

if (weather == "sunny") {
    if (temp > 24) {
        console.log("Go to the beach")
    } else if (temp < 24 && temp > 15) {
        console.log("Go for a walk")
    } else if (temp < 15) {
        console.log("Stay inside and read")
    }
}

if (weather == "rainy") {
    console.log("Watch a movie indoors")
}

if (weather == "cloudy") {
    if (temp > 21) {
        console.log("Go hiking")
    } else if (temp <= 21) {
        console.log("Visit a museum")
    }
}
//VIP customers: 20% discount always
//Premium customers: 15% on weekends, 10% on weekdays
//Regular customers: 10% if purchase > $100, 5% if purchase > $50, 0% otherwise
//Weekends are represented by day 6 (Saturday) or 0 (Sunday)


let customerType = "regular";
let purchaseAmount = 49;
let dayOfWeek = 5; // 0 = Sunday, 1 = Monday, etc.

if (customerType == "vip") {
    console.log("Your discount is: " + (purchaseAmount * 0.2))
} else if (customerType === "premium" && dayOfWeek >= 6) {
    console.log("Your discount is: " + (purchaseAmount * 0.15))
} else if (customerType === "premium" && dayOfWeek <= 6) {
    console.log("Your discount is: " + (purchaseAmount * 0.1))
} else if (customerType === "regular" && purchaseAmount > 100) {
    console.log("Your discount is: " + (purchaseAmount * 0.1))
} else if (customerType === "regular" && purchaseAmount > 50) {
    console.log("Your discount is: " + (purchaseAmount * 0.05))
} else if (customerType === "regular" && purchaseAmount <= 50) {
    console.log("No Discount")
}

// A: 90-100
// B: 80-89
// C: 70-79
// D: 60-69
// F: Below 60




let score = 96;

if (score < 60) {
    console.log("F")
} else if (score >= 60 && score <= 69) {
    console.log("D")
} else if (score >= 70 && score <= 79) {
    console.log("C")
} else if (score >= 80 && score <= 89) {
    console.log("B")
} else if (score >= 90 && score <= 100) {
    console.log("A")
}
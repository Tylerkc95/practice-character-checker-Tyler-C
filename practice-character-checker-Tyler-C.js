const info = require('readline-sync')
let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
console.log(alphabet)
let answer = info.questionInt("Please enter an index number corresponding to the letter of your choice: ")
console.log("You chose the letter " + alphabet[answer] + ".")
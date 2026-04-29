console.log("Hello World!");

const choices = ["Rock", "Paper", "Scissors"];
let random = Math.floor(Math.random() * choices.length);

function getComputerChoice() {
    return choices[random];
}

function getHumanChoice() {
    
}
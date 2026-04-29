console.log("Hello World!");

const choices = ["Rock", "Paper", "Scissors"];

function getComputerChoice() {
    let random = Math.floor(Math.random() * choices.length);
    return choices[random].toLowerCase();
}


function getHumanChoice() {
    let humanInput = prompt("Enter your choice", "Rock");
    return humanInput.trim().toLowerCase();
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        console.log("Human chose:", humanChoice);
        console.log("Computer chose:", computerChoice);

        if(humanChoice === computerChoice) {
            console.log("This round is tie");
        } else if((humanChoice === "rock" && computerChoice === "scissors") || 
            (humanChoice === "scissors" && computerChoice === "paper") || 
            (humanChoice === "paper" && computerChoice === "rock")) {
            console.log("Yay! You won this round");
            humanScore++
        } else{
            console.log("Oh! Computer has won this round, try again.");
            computerScore++
        } 

        console.log(`Your score is: ${humanScore}.`);
        console.log(`Computer score is: ${computerScore}.`)

    }

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

   if(humanScore > computerScore) {
        console.log("Congratulations! You have won this series.")
   } else if (humanScore < computerScore){
    console.log("Oh, you lost! Computer has won this series");
   } else {
    console.log("Wow! This series is a tie! ");
   }
}


playGame();
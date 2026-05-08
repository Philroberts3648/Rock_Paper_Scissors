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

const btn1 = document.createElement("button");
const btn2 = document.createElement("button");
const btn3 = document.createElement("button");
const results = document.createElement("div");
const playerScore = document.createElement("div");
const computerScores = document.createElement("div");
const winner = document.createElement("div");

btn1.textContent = choices[0];
btn2.textContent = choices[1];
btn3.textContent = choices[2];





function playGame() {
    let humanScore = 0; 
    let computerScore = 0;

    btn1.addEventListener("click", () => {
        playRound(choices[0].toLowerCase(), getComputerChoice());
    });
    btn2.addEventListener("click", () => {
        playRound(choices[1].toLowerCase(), getComputerChoice());
    });
    btn3.addEventListener("click", () => {
        playRound(choices[2].toLowerCase(), getComputerChoice());
    });

    document.body.append(btn1, btn2, btn3, results, playerScore, computerScores, winner);
    

    function playRound(humanChoice, computerChoice) {
        console.log("Human chose:", humanChoice);
        console.log("Computer chose:", computerChoice);

        if(humanChoice === computerChoice) {
            results.textContent = "This round is a tie";
        } else if((humanChoice === "rock" && computerChoice === "scissors") || 
            (humanChoice === "scissors" && computerChoice === "paper") || 
            (humanChoice === "paper" && computerChoice === "rock")) {
            results.textContent = "Yay! You won this round";
            humanScore++
        } else{
            results.textContent ="Oh! Computer has won this round, try again.";
            computerScore++
        } 

        playerScore.textContent = `Your score is: ${humanScore}.`;
        computerScores.textContent = `Computer score is: ${computerScore}.`;

        if(humanScore === 5) {
            winner.textContent = "Congratulations! You have won this series.";
            humanScore = 0;
            computerScore = 0;
            results.textContent = ''
        } else if (computerScore === 5){
            winner.textContent = "Oh, you lost! Computer has won this series";
            humanScore = 0;
            computerScore = 0;
            results.textContent = ''
        } 
    }

}


playGame();
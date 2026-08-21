console.log('hello world');
const choices = ['Rock', 'Paper', 'Scissors'];
playGame();

function playGame(){
    let score = 0;
    for(let i = 0; i<5; i ++){
        round = playRound();

        if (round ==='Win'){
            score ++;
        }
        else if(round === 'Tie'){
            console.log("Ties Don't Count");
            i--;
        }

        if(score >=3){
            console.log("You've Won");
            return;
        }
        console.log(score +'/' +(i+1));
    }
    console.log('Wow, got beat by fake rng')

}


function playRound(){
player = getPlayerChoice();
console.log('You chose ' + player);
computer = getComputerChoice();
console.log('The computer chose ' + computer);
winner = decide(player,computer);
console.log(winner);
return winner;
}


function getComputerChoice() {
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    return computerChoice;
}

function getPlayerChoice() {
    let choice = null;
    do {
        let choice = prompt("Pick one, Rock, Paper, or Scissors");
        if (choices.includes(choice)) {
            return choice;
        };
    }
    while (choice === null)
}



function decide(player, computer) {
    if (player === computer) {
        return 'Tie';
    }
    if (player === 'Rock') {
        if (computer === 'Scissors') {
            return 'Win';
        }
        if (computer === 'Paper') {
            return 'Loss';
        }
    }
    if (player === 'Scissors') {
        if (computer === 'Paper') {
            return 'Win';
        }
        if (computer === 'Rock') {
            return 'Loss';
        }
    }
    if (player === 'Paper') {
        if (computer === 'Rock') {
            return 'Win';
        }
        if (computer === 'Scissors') {
            return 'Loss';
        }
    }
}
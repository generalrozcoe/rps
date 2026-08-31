console.log('hello world');
const choices = ['Rock', 'Paper', 'Scissors'];
const container = document.querySelector("#results");

let paper = document.querySelector('#Paper');
let rock = document.querySelector('#Rock')
let scissors = document.querySelector('#Scissors')
let roundPlayed = false;
const playerChoice = document.createElement('p');
const computerChoice = document.createElement('p');
const winner = document.createElement('p');
const score = document.createElement('p');
const newGame = document.createElement('p');
container.appendChild(score);
let rounds = 0;
let wins = 0;
let gameOver = false;
score.textContent= rounds + '/' + wins;

rock.addEventListener('click', function(event) {
playRound('Rock')

});
paper.addEventListener('click', function(event) {
playRound('Paper')

});
scissors.addEventListener('click', function(event) {
playRound('Scissors')

});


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


function playRound(player){
    if (gameOver){
        rounds = 0;
        wins = 0;
        container.removeChild(newGame);
        gameOver = false;
    }
if (roundPlayed){
container.removeChild(playerChoice);
container.removeChild(computerChoice);
container.removeChild(winner);
};
playerChoice.textContent = 'You chose ' + player;
container.appendChild(playerChoice);

computer = getComputerChoice();

computerChoice.textContent = 'The computer chose ' + computer;
container.appendChild(computerChoice);
let decision = decide(player,computer);
winner.textContent = 'You ' + decision;
container.appendChild(winner);
if (decision === 'Win'){
    wins +=1;
}
rounds += 1;
score.textContent= wins + '/' + rounds;

container.removeChild(score);
container.appendChild(score);
roundPlayed = true;

if(rounds ===5){
    if(wins <3){
        newGame.textContent = "You lost to a robot"
    }
    else{
        newGame.textContent ='You Win'
    }
    container.appendChild(newGame);
    gameOver = true;
}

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
            return 'Lose';
        }
    }
    if (player === 'Scissors') {
        if (computer === 'Paper') {
            return 'Win';
        }
        if (computer === 'Rock') {
            return 'Lose';
        }
    }
    if (player === 'Paper') {
        if (computer === 'Rock') {
            return 'Win';
        }
        if (computer === 'Scissors') {
            return 'Lose';
        }
    }
}
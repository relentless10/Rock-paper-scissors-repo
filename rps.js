function getcomputerChoice() {
  let randomnum= Math.floor(Math.random() * 3)
  if (randomnum === 0) {
   return "rock";
  } 
   else if (randomnum === 1) {
     return "paper"
     ;}
  else {
   return "scissors"
  ;}
}

//console.log( "computer choose: " + getComputerChoice())

function gethumanChoice() {
  let player = prompt("chose one : Rock, Paper, Scissors ")
   player = player.toLowerCase();
   
   if (player === "rock") {
   return "rock";
  }  else if (player === "paper") {
     return "paper"
     ;}
  else {
   return "scissors"
  ;}
}
//console.log( "player choose: " + getplayerChoice())



function playround(humanChoice , computerChoice ) {
  humanChoice = humanChoice.toLowerCase();
  if (humanChoice === computerChoice ){
    return "it is a tie";
  } else if ( ( humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && homputerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")
   ){
    return "You win!" + humanChoice + " beat " +computerChoice;} else {
    return "You lose " + computerChoice + " beat " + humanChoice;}
}

const humanSelection = gethumanChoice();
const computerSelection = getcomputerChoice();

function playgame() {
let humanscore = 0
let computerscore = 0


for (let i = 0;i< 5; i++) {
 const humanSelection = 
 gethumanChoice();
 const computerSelection = 
 getcomputerChoice();
 const results = playround( humanSelection, computerSelection);
   console.log(results);
  
  if (results.toLowerCase().startsWith("youwin")) { humanscore++;
  } else if (results.startsWith("you lose")){ computerscore++;
  }

}

console.log("finalScores:");
console.log("you:" + humanscore);
console.log("computer:"+ computerscore);
if ( humanscore > computerscore){
  console.log("you won the game!");
} else if (computerscore > humanscore) {
  console.log("you lost the game!");
} else {
  console.log("it is a tie!")
}
}

playgame()
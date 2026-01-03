
const rockbtn = document.querySelector("#rock");
const paperbtn = document.querySelector("#paper");
const scissorsbtn = document.querySelector("#scissors");
let resultsdiv = document.querySelector("#results");
const computerscorediv = document.querySelector("#computerscore");
const playerscorediv = document.querySelector("#playerscore");
const resetbtn= document.querySelector("#reset");

let playerscore = 0
let computerscore = 0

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

function gethumanChoice(player) {
 /* player = ,player.toLowerCase();*/
 
   if (player === "rock" || player === "paper" || player === "scissors"){
     return player;
   } else {
     return "invalid choice! enter rock, paper or scissors";
     
   }
}
  



function playround(humanChoice , computerChoice ) {
  humanChoice = humanChoice.toLowerCase();
  if (!humanChoice) {
    resultsdiv.textContent = "no valid player choice ";
  }
  if (humanChoice === computerChoice ){
    resultsdiv.textContent = "it is a tie";
  } else if ( ( humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")
   ){
     playerscore++;
     playerscorediv.textContent = playerscore; 
    resultsdiv.textContent= "You win!" + humanChoice + " beat " +computerChoice;  } else {
      computerscore++;
      computerscorediv.textContent= computerscore;
    resultsdiv.textContent  = "You lose " + computerChoice + " beat " + humanChoice;}
    
    if (playerscore === 5){
      resultsdiv.textContent = "you won the game";
      rockbtn.disabled = true; paperbtn.disabled = true;
      scissorsbtn.disabled = true;
    } else if (computerscore === 5) {
      resultsdiv.textContent =  "computer won the game";
      rockbtn.disabled = true; paperbtn.disabled = true;
      scissorsbtn.disabled = true;
    }
}

resetbtn.addEventListener("click", function () {
  playerscore = 0
  computerscore = 0
  rockbtn.disabled = false;
  paperbtn.disabled = false;
  scissorsbtn.disabled = false;
  
  playerscorediv.textContent = playerscore;
  computerscorediv.textContent = computerscore;
})


const humanSelection = gethumanChoice();
const computerSelection = getcomputerChoice();


//i still kept the commented code down here for study purposes!

/*function playgame() {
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

}*/

/*console.log("finalScores:");
console.log("you:" + humanscore);
console.log("computer:"+ computerscore);
if ( humanscore > computerscore){
  console.log("you won the game!");
} else if (computerscore > humanscore) {
  console.log("you lost the game!");
} else {
  console.log("it is a tie!")
}*/



rockbtn.addEventListener("click", function (){
  console.log(playround("rock", getcomputerChoice()));
});

paperbtn.addEventListener("click", function () {
  console.log(playround("paper",getcomputerChoice()));
});

scissorsbtn.addEventListener("click", function () {
 console.log(playround("scissors",getcomputerChoice()));
});


//playgame()



let score = JSON.parse(localStorage.getItem("score")) || {
  Wins: 0,
  Losses: 0,
  Ties: 0,
};

/*if(!score){
    score={
      Wins:0,
      Losses:0,
      Ties:0
    }
  }*/

updateScore();

document.querySelector(".js-rock-button").addEventListener("click", () => {
  playGame("rock");
});
document.querySelector(".js-paper-button").addEventListener("click", () => {
  playGame("paper");
});
document.querySelector(".js-scissors-button").addEventListener("click", () => {
  playGame("scissor");
});

document.body.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    playGame("rock");
  } else if (event.key === "p") {
    playGame("paper");
  } else if (event.key === "s") {
    playGame("scissor");
  }
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = "";
  if (playerMove === "scissor") {
    if (computerMove === "rock") {
      result = "You lose.";
    } else if (computerMove === "paper") {
      result = "You win.";
    } else if (computerMove === "scissor") {
      result = "Tie.";
    }
  } else if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "You win.";
    } else if (computerMove === "paper") {
      result = "Tie.";
    } else if (computerMove === "scissor") {
      result = "You lose.";
    }
  } else if (playerMove === "rock") {
    if (computerMove === "rock") {
      result = "Tie.";
    } else if (computerMove === "paper") {
      result = "You lose.";
    } else if (computerMove === "scissor") {
      result = "You win.";
    }
  }
  if (result === "You win.") {
    score.Wins += 1;
  } else if (result === "You lose.") {
    score.Losses += 1;
  } else if (result === "Tie.") {
    score.Ties += 1;
  }
  localStorage.setItem("score", JSON.stringify(score));
  document.querySelector(".js-result").innerHTML = result;
  document.querySelector(".js-moves").innerHTML =
    `You <img class="emoji" src="thumbnails/${playerMove}-emoji.png"> 
  <img class="emoji" src="thumbnails/${computerMove}-emoji.png"> 
  Computer`;
  updateScore();

}

function pickComputerMove() {
  let computerMove = "";
  const randomNumber = Math.random();
  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else {
    computerMove = "scissor";
  }
  return computerMove;
}

function resetScore() {
  score.Wins = 0;
  score.Losses = 0;
  score.Ties = 0;
  localStorage.removeItem("score");
  updateScore();
}

function updateScore() {
  document.querySelector(".js-score").innerText =
    `Wins: ${score.Wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`;
}

let isAutoplaying = false;
let intervalId;

function autoPlay() {
  if (isAutoplaying) {
    document.querySelector(".autoplay-button").innerHTML = "Auto Play";
    clearInterval(intervalId);
    isAutoplaying = false;
  } else {
    document.querySelector(".autoplay-button").innerHTML = "Stop Play";
    intervalId = setInterval(() => {
      let playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
  }
  isAutoplaying = true;
}

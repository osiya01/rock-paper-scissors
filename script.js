let computerImg = document.querySelector(".computer img");
let playerImg = document.querySelector(".player img");
let computerPoints = document.querySelector(".computerPoints");
let playerPoints = document.querySelector(".playerPoints");
let message = document.querySelector(".message");
let btns = document.querySelectorAll(".options button");

let moves = ["STONE", "PAPER", "SCISSORS"];

btns.forEach((btn) => {
  btn.onclick = () => {
    let playerChoice = btn.innerHTML;
    let random = Math.floor(Math.random() * moves.length);
    let compChoice = moves[random];

    playerImg.src = playerChoice + "Player.png";
    computerImg.src = compChoice + "Computer.png";

    let p = +playerPoints.innerHTML;
    let c = +computerPoints.innerHTML;

    if (playerChoice == compChoice) {
      message.innerHTML = "DRAW";
    } else if (
      (playerChoice == "STONE" && compChoice == "SCISSORS") ||
      (playerChoice == "PAPER" && compChoice == "STONE") ||
      (playerChoice == "SCISSORS" && compChoice == "PAPER")
    ) {
      message.innerHTML = "YOU WIN";
      playerPoints.innerHTML = p + 1;
    } else {
      message.innerHTML = "COMPUTER WINS";
      computerPoints.innerHTML = c + 1;
    }
  };
});

let restartBtn = document.querySelector(".restart button");

restartBtn.onclick = () => {
  playerPoints.innerHTML = 0;
  computerPoints.innerHTML = 0;

  message.innerHTML = "CHOOSE AN OPTION";

  playerImg.src = "stonePlayer.png";
  computerImg.src = "stoneComputer.png";
};

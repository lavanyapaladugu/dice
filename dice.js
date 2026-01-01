function rollDice(){
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    document.getElementById("dice").textContent = randomNumber;
}
let scores = [0, 0];
let currentPlayer = 0;

function rollDice(){
    let dice = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").textContent = dice;

    scores[currentPlayer] += dice;
    document.getElementById("score-" + currentPlayer).textContent = scores[currentPlayer];

    switchPlayer();
}

function switchPlayer(){
    document.getElementById("player-" + currentPlayer).classList.remove("active");

    currentPlayer = currentPlayer === 0 ? 1 : 0;

    document.getElementById("player-" + currentPlayer).classList.add("active");
    document.getElementById("turn").textContent = currentPlayer === 0 ? "Player 1" : "Player 2";
}

function resetGame(){
    scores = [0, 0];
    currentPlayer = 0;

    document.getElementById("score-0").textContent = 0;
    document.getElementById("score-1").textContent = 0;
    document.getElementById("dice").textContent = 1;
    document.getElementById("turn").textContent = "Player 1";

    document.getElementById("player-0").classList.add("active");
    document.getElementById("player-1").classList.remove("active");
}

// 🎲 Player 1 Dice Roll
var randomNumber1 = Math.floor(Math.random() * 6) + 1;

// 🖼️ Player 1 Image Path
var randomDiceImage1 = "images/dice" + randomNumber1 + ".png";

// 📌 Set Player 1 Image
document.querySelectorAll("img")[0].setAttribute("src", randomDiceImage1);


// 🎲 Player 2 Dice Roll
var randomNumber2 = Math.floor(Math.random() * 6) + 1;

// 🖼️ Player 2 Image Path
var randomDiceImage2 = "images/dice" + randomNumber2 + ".png";

// 📌 Set Player 2 Image
document.querySelectorAll("img")[1].setAttribute("src", randomDiceImage2);


// 🏆 Decide Winner
if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
}

else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
}

else {
    document.querySelector("h1").innerHTML = "🤝 Draw!";
}

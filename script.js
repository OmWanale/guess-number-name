let userInput = document.getElementById("userInput");
let gameResult = document.getElementById("gameResult");
let randomNumber = Math.ceil(Math.random() * 100 );
let tried = document.getElementById("tried");

console.log("Connection Successful");
console.log("Random Number: " + randomNumber);


let count=0;

function checkGuess() {
    count++;
    let guessedNumber = parseInt(userInput.value);
    console.log(guessedNumber);
    
    if(guessedNumber>randomNumber) {
        gameResult.textContent = "Too High! Try Again";
        gameResult.style.backgroundColor = '#1e217c';
    }
    else if(guessedNumber<randomNumber) {
        gameResult.textContent = "Too Low! Try Again";
        gameResult.style.backgroundColor = '#1e217c';
    }
    else if(randomNumber===guessedNumber) {
        gameResult.textContent = "Congratulations! You got it right.";
        gameResult.style.backgroundColor = 'Green';
        tried.textContent = "You Guessed in " + count + " trials";
        console.log("Number of trials: " + count);
        console.log("Congratulations! You got it right.");
    }
    else{
        gameResult.textContent = "Provide a valid User Input.";
        gameResult.style.backgroundColor='red';
    }
}
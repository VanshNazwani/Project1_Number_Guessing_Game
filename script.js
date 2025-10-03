let randomNumber = Math.floor(Math.random() * 100) + 1;

const submit = document.querySelector('#subt');
const userinput = document.querySelector('#guessField');
const guessslot = document.querySelector('.guesses');
const remaining  = document.querySelector('.lastResult');
const loworHI = document.querySelector('.lowOrHi');
const resultParas = document.querySelector('.resultParas');

let prevGuess = [];
let numGuess = 1;
let maxGuesses = 10;
let playGame = true;

// Event Listener for Submit
submit.addEventListener('click', function(e) {
    e.preventDefault();
    if (!playGame) return;
    const guess = parseInt(userinput.value);
    validateGuess(guess);
});

// Validate User Input
function validateGuess(guess){
    if (isNaN(guess) || guess < 1 || guess > 100) {
        alert('Please enter a valid number between 1 and 100');
        return;
    }

    prevGuess.push(guess);
    displayGuess(guess);

    if (guess === randomNumber) {
        displayMessage('🎉 You guessed it right!');
        endGame();
    } else if (numGuess >= maxGuesses) {
        displayMessage(`💀 Game Over! The number was ${randomNumber}`);
        endGame();
    } else {
        displayMessage(guess < randomNumber ? '⬆️ Too LOW' : '⬇️ Too HIGH');
    }

    numGuess++;
    remaining.textContent = maxGuesses - numGuess + 1;
}

// Display Previous Guesses
function displayGuess(guess){
    userinput.value = '';
    guessslot.textContent = prevGuess.join(', ');
}

// Display Feedback Message
function displayMessage(message){
    loworHI.textContent = message;
}

// End Game and Show New Game Button
function endGame(){
    userinput.disabled = true;
    playGame = false;

    const newGameBtn = document.createElement('button');
    newGameBtn.id = 'newGameButton';
    newGameBtn.textContent = 'Start New Game';
    resultParas.appendChild(newGameBtn);

    newGameBtn.addEventListener('click', function(){
        resetGame();
        newGameBtn.remove();
    });
}

// Reset Game
function resetGame(){
    randomNumber = Math.floor(Math.random() * 100) + 1;
    prevGuess = [];
    numGuess = 1;
    guessslot.textContent = '';
    remaining.textContent = maxGuesses;
    userinput.disabled = false;
    userinput.value = '';
    loworHI.textContent = '';
    playGame = true;
}

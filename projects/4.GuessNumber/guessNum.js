
// generate a random number
let randomNo = Math.floor(Math.random()*100) + 1;
console.log(randomNo);

let resultPlace = document.querySelector('.result');


let previousArray = [];
let previousPlace = document.querySelector('#resultPrevious');

let totalGuess = 10;
let guessPlace = document.querySelector('#resultRemaining');

let gameover = false;

document.querySelector('#inputForm').addEventListener('submit', (e) => {
    e.preventDefault();

    if(gameover){
         resultPlace.innerHTML = `Game Over`;
         return;
    }

    if(totalGuess > 0){
        let userGuess = Number(document.querySelector('#no').value);

        // checking 
        if(checkValidity(userGuess)){
            previousArray.push(userGuess);
            totalGuess--;

            displayResults(resultSHOW(userGuess), previousArray, totalGuess);

        }
    }
});

// functions

function checkValidity(guess){
    if(!Number.isInteger(guess)){
        resultPlace.innerHTML = "Please enter a valid number";
        return false;
    }
    else if(guess < 1 || guess > 100){
        resultPlace.innerHTML = "Please enter a number between 1 and 100 only";
        return false;
    }

    return true;
}

function resultSHOW(guess){

    if(totalGuess === 0 && guess !== randomNo){
            gameoverFunc();
            return `Game Over! The number was ${randomNo}`;
                
    }

    if(guess > randomNo){
        return "Wrong Guess!! Go Lower👇";
    }
    else if(guess < randomNo){
        return "Wrong Guess!! Go Higher👆";
    }
    else if(guess === randomNo){
        gameoverFunc();
        return `CONGO!!<br>You guessed it correctly!!`;
    }

   
}

function gameoverFunc(){
    gameover = true;
    document.querySelector('#no').disabled = true;
    document.querySelector('#submitButton').disabled = true;
}

function displayResults(resultString, prevArr, remainChance){

    resultPlace.innerHTML = resultString;
    previousPlace.innerHTML = `${prevArr}`
    guessPlace.innerHTML = `${remainChance}`

}


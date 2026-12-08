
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
        if(userGuess < 1 || userGuess > 100 ){
            resultPlace.innerHTML = "Please enter a number between 1 and 100 only";
        }
        else if(!Number.isInteger(userGuess)){
            resultPlace.innerHTML = "Please enter a valid number";
        }
        else{

            previousArray.push(userGuess);

            if(userGuess > randomNo){
                resultPlace.innerHTML = `Wrong guess! Go Lower👇`;
            }
            else if(userGuess < randomNo){
                resultPlace.innerHTML = `Wrong guess! Go Higher👆`;
            }
            else{
                resultPlace.innerHTML = `CONGO!!<br>You guessed it correctly!!`;
                gameover = true;
                document.querySelector('#no').disabled = true;
                document.querySelector('#submitButton').disabled = true;
            }

            previousPlace.innerHTML = `${previousArray}`;
            console.log(previousArray);
            totalGuess--;
            guessPlace.innerHTML = `${totalGuess}`;

            if(totalGuess === 0 && userGuess !== randomNo){
                resultPlace.innerHTML = `Game Over! The number was ${randomNo}`;
                gameover = true;
                document.querySelector('#no').disabled = true;
                document.querySelector('#submitButton').disabled = true;
            }

        }
    }
    else{
        resultPlace.innerHTML = `You are out of chances!! The random Number was ${randomNo}`

    }
   
    

});
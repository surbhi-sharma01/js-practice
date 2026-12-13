// setInterval()

let clearIt = setInterval(function() {
    console.log("hola!")
}, 1000 );

clearInterval(clearIt);

// setTimeout

let clean = setTimeout(function(){
    console.log("nile")
}, 2000);

clearTimeout(clean);

// give referenvce of a function

function greet(name){
    console.log("hola! " + name);
}

setTimeout( greet , 1000, "Tabitha");


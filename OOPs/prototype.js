// prototypes

let obj = {
    name:"j"
}

console.log(obj.toString()); // prototype property

// add prototype to a function

function func(name){
    this.name = name;
}

func.prototype.printMe = function(){
    console.log(this.name);
}

let a = new func('larina');
a.printMe();

// add prototype to all objects

Object.prototype.surbhi = function(){
    console.log('hey im objects prototype!!');
}

// obj 
let ob = {
    a : "poui"
}

let ar = [2,5,6];

ob.surbhi();
ar.surbhi();

// add prototype to all array

Array.prototype.sur = function(){
    console.log('hey im array prototype!!');
}

ar.sur();
// ob.sur(); will not work


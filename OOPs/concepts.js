// Object literal

 let obj1 = {
    name: 'tiger',
    age: 9
 }

 // this keyword

 console.log(this); // global object

 const obj = {
    nem: "nil",
    getN: function(){
        console.log(this.nem);
    }
 }

 obj.getN();

// new keyword & constructor function

function user(name,age){
    this.name = name;
    this.age = age;
}

let user1 = new user('n',2);
let user2 = new user('l',5);

console.log(user1);
console.log(user2);



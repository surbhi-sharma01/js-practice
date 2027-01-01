// protoype INHERITANCE

let obj1 = {
    name: 'dove'
}

let obj2 = {
    age: 78
}
// old syntax

obj2.__proto__ = obj1;

console.log(obj2.name);

// new syntax

Object.setPrototypeOf(obj2,obj1);

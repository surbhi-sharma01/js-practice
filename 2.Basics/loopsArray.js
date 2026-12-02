// for of 

let arr = ["kim-jae-hee", "kim-tae-ung", "philip", "sato hideo", "hanako", "knom-mik"];

for(const a of arr){
    console.log(a);
}

// for Each 

arr.forEach( (item) => {
    console.log(item);
});

arr.forEach( (item,index,array) => {
    console.log(item,index,array);
});

// for in -> objects

let obj = {
    1 : 'a',
    2 : 'b'
};

for(let key in obj){
    console.log(key , obj[key]);
}

// filter 

let g = [1,2,3,4,5,6];
let h = g.filter( (num) => {
    return num > 4;
});
console.log(h);

// map
let i = g.map((a) => a+2);
console.log(i);

//reduce 
const nums = [1,2,3];
const total = nums.reduce( (acc,current) => {
    console.log(acc);
    return acc + current
}, 0);

console.log(total)

// add event listener
// event propogation -> Bubble and capture

let parent = document.querySelector('.parent');
let child = document.querySelector('.child');

// 1. bubble propgation

parent.addEventListener('click', (e) => {
    console.log(`I'm Parent`);
}, false);

child.addEventListener('click',(e) => {
    console.log(`I'm Child`);
}, false);

// move from child to parent


// 2. capture propogation

parent.addEventListener('click', (e)=>{
    console.log('parent');
}, true);


child.addEventListener('click',(e) => {
    console.log(`I'm Child`);
}, true);

// move from parent to child

// 3. to stop propogation


parent.addEventListener('click', (e) => {
    console.log(`I'm Parent`);
}, false);

child.addEventListener('click',(e) => {
    console.log(`I'm Child`);

    e.stopPropagation();
    
}, false);



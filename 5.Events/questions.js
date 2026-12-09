
// q1 -> show timestamp when the event occurred

document.querySelector('.timestampButton').addEventListener('click', (e) => {

    document.querySelector('#timestamp').innerHTML = e.timeStamp + "ms";

});

// q2 -> create circles dynamically whenever user click element

let box = document.querySelector('.Display-circles')
box.addEventListener('click', (e) => {

    let circle = document.createElement('div');

    circle.style.height = "30px";
    circle.style.width = "25px";
    circle.style.borderRadius = "50%";
    circle.style.backgroundColor = "#FFFF00";
    circle.style.position = "absolute";

    circle.style.left = e.clientX + "px";
    circle.style.top = e.clientY + "px";

    document.body.appendChild(circle);

});

// q3 -> display which element was clicked -> ANS. e.target.tagName
// q4 -> remove an element -> ANS. e.target.remove();


// event prevent default  -> e.preventDefault


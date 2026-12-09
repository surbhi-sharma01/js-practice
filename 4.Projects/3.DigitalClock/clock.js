

const display_time = document.querySelector('.display-time');



setInterval(function(){
    let d = new Date();
    display_time.innerHTML = d.toLocaleTimeString();
}, 1000);


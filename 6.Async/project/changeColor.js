// GENERATE A RANDOM COLOUR 
// let rand = '#' + Math.floor(Math.random()*16777215).toString(16);

   let a;

   function changeColor(){
        let h = '0123456789ABCDEF';
        let color = '#'

        for(let i=0; i<6; i++){
            color += h[Math.floor(Math.random()*16)];
        }

        return color;
   }

   let variable =  function(){

    if(!a){
        a = setInterval(function(){

            // let rand = '#' + Math.floor(Math.random()*16777215).toString(16);
            document.body.style.backgroundColor = changeColor();

        }, 1000);
    }
   }




    document.querySelector('#start').addEventListener('click' , function(){
        variable();
    })

    document.querySelector('#stop').addEventListener("click", function(){

        clearInterval(a);

        a = null;
    });
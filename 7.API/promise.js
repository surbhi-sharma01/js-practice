// create a promise

const promise = new Promise( function(resolve,reject) {

    // asynchronous operations

    setTimeout( () => {
        let success = false;

        if(success){
            resolve("THE OPERATION IS SUCCESSFUL");
        }
        else{
            reject("The operation failed");
        }
    }, 3000);
});


// consume a promise -> .then , .catch , .finally

promise
  .then(function(result){

    console.log(result);

  })
  .catch(function(err) {

    console.log(err);

  })
  .finally( function(){
    console.log("the promise is handled gracefully");
  })

// then chaining 

const promise2 = new Promise( function( resolve, reject ){

    setTimeout(()=>{
        resolve("done")
    }, 1000);

});

promise2 
    .then(function(result){
        console.log(result);
        return result + "second then";
    })
    .then(function(string){
        console.log(string);
        return string + " third then";
    })
    .then( function(str){
        console.log(str);
    })



    // async and await

    const promise3 = new Promise( (resolve,reject) =>  {
        setTimeout(()=>{

            let success = false;

            if(success){
                resolve("success");
            }
            else{
                reject('failed');
            }

        }, 4000);
    })

    async function promiseResult(){

        try{
             let result = await promise3;
            // console.log(result);
        }
        catch(err){
            console.log(err);
        }


    }

    promiseResult();


    // fetch 

    fetch('https://jsonplaceholder.typicode.com/posts/1')
     .then(function(result){
        return result.json();
     })
     .then(function(data){
        // console.log(data)
     })
     .catch(function(err){
        // console.log(err);
     })
     .finally(function(){
        console.log("finally box");
     })


     async function getData(){

        try{
            let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
            // console.log(response);
            let data = await response.json();
            // console.log(data);
        }
        catch(err){
            console.log(err);
        }
     }

     getData();

     // using post method 


     fetch('https://jsonplaceholder.typicode.com/posts',{

        method : 'POST',
        headers : {
            'Content-type' : 'application/json'
        },
        body : JSON.stringify({
            name : 'billo',
            age : 60,
            email : "billo9@gmail.com"
        })
     })
     .then((response) => {
        return response.json();
     })
     .then((str) => {
        console.log(str);
     })
     .catch((err) => {
        console.log(err);
     })


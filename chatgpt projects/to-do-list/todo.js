
let tasks = JSON.parse(localStorage.getItem('items')) || [];

renderTasks();

let total = tasks.reduce((max,item) => {
  return Math.max(max,item.id);
}, 0);


document.querySelector('#task-button')
  .addEventListener('click', (e)=>{

    e.preventDefault();

    let Taskvalue = document.querySelector('#userTask').value;

    addTasks(Taskvalue);

    updatePage();

  })

  // THE CLEAR BTN IS CLICKED

   document.querySelector('.last')
      .addEventListener('click', (e) => {

        if(e.target.classList.contains('clearBtn')){
           clearList();
        }

      })



document.querySelector('.task-list')
   .addEventListener('click', (e) => {

    // delete button clicked 
    if(e.target.classList.contains('delete-button')){

        e.target.parentElement.remove();
        deleteTask(e.target.parentElement.id);
        updatePage();
        
    }

    // marked btn is clicked
    if(e.target.classList.contains('mark-btn')){
      e.target.parentElement.style.textDecoration = 'line-through';

      deleteTask(e.target.parentElement.id);
      updatePage();
     }
   })




  function addTasks(task){

    total++;

    let obj = {
      id : total,
      text : task
    };

    tasks.push(obj);

    updateStorage(tasks);

    displayTasks(obj);


  }


  function deleteTask(id){

        id = Number(id);
        tasks = tasks.filter((item) => item.id !== id);

        updateStorage(tasks);

        console.log(tasks);
  }



  function updatePage(){

    document.querySelector('.last').innerHTML =
      `Pending tasks ${tasks.length} <button class="clearBtn">Clear</button>`;    

  }
 
  function clearList(){

     document.querySelector('.task-list').innerHTML = '';
      tasks.length = 0;
      updatePage();
      updateStorage(tasks);

  }

  function updateStorage(tasks){

    localStorage.setItem('items',JSON.stringify(tasks));

  }


  // RENDER TASKS function for showing after reload

  function renderTasks(){

    document.querySelector('.task-list').innerHTML = '';

    tasks.forEach((item) => {
      displayTasks(item);
    })
    
    updatePage();


  }


  function displayTasks(item){

      // create delete button
    let dltBtn = document.createElement('button');
    dltBtn.className = 'delete-button';
    dltBtn.appendChild(document.createTextNode('❌'));

   // create the mark button
    let mark = document.createElement('button');
    mark.className = 'mark-btn';
    mark.appendChild( document.createTextNode('✅') );



    // create element 
    let list = document.createElement('li');
    let content = document.createElement('span');
    content.appendChild( document.createTextNode(item.text));
    content.className = 'content';
    
    list.id = item.id;
    list.appendChild(content);
    list.appendChild(dltBtn);
    list.appendChild(mark);
   

    document.querySelector('.task-list').appendChild(list);
  
  }
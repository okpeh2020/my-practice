const todoEl= document.querySelector('.todo')
const inputText= document.querySelector('.input-text')
const formEL= document.querySelector('form')
const delEL= document.querySelector('.del')
const todoUL= document.querySelector('.in-container')
const Alltodo=getTodos()
updateAlltodo()

const timeEl=document.querySelector('input[type="time"]')

formEL.addEventListener('submit',function(event){
    event.preventDefault()
    // to add todos
    AddTodo()
})

function AddTodo(){
    const todoText=inputText.value.trim()
    const timeInput=timeEl.value
    const id =Date.now()
    
    const todoObj={ id,todoText,timeInput}
    if(todoText.length){
        Alltodo.push(todoObj)
        updateAlltodo();
        saveTodos()
        inputText.value='';
        timeEl.value='';
    }
   
}


// to update the array
function updateAlltodo(todo){
    todoUL.innerHTML='';
    Alltodo.forEach(function(todo, todoIndex){
       todoItem=createTodoItem(todo,todoIndex)
       todoUL.append(todoItem)
    })


}

// to create li
function createTodoItem(todo , todoIndex){
    const todoId="text-"+todoIndex
    const TodoLI=document.createElement("li");
    TodoLI.innerHTML=`
    <li class="list-item">
                    <input type="checkbox" name="" id="${todoId}">
                    <label for="${todoId}" class="list-text"><p>${todo.todoText}<span style="color: red; position: absolute; right: 15%;">${todo.timeInput}</span></p></label>
                    <button class="del">X</button>
                </li>
    `;
    TodoLI.style.listStyle='none';

    const del=TodoLI.querySelector('.del')
    del.addEventListener('click', function() {
    Alltodo.splice(todoIndex, 1);
    updateAlltodo();
    saveTodos()
});

    return TodoLI
}

//  to save in local storage
function saveTodos(){
    const todoJson= JSON.stringify(Alltodo)
    localStorage.setItem("todos",todoJson)
}

// get todos from localstorage

function getTodos(){
    
    const todos= localStorage.getItem("todos" || []);
    const t=JSON.parse(todos);
    return t
}











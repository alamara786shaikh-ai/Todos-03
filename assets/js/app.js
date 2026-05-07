const cl = console.log;

const todoList = document.getElementById('todoList');
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');

let EDIT_ID = null;


let todoArr = [ 
    { todoId:'asdf123-123AS-21asd3', todoItem:'CSS' },
    { todoId:'sdfg-123AS-21asd3', todoItem:'JS and ES6' },
    { todoId:'zasasd23-123AS-21asd3', todoItem:'FLEX' },
];


function onRemove(ele){
    let REMOVE_ID = ele.closest('li').id;

    let index = todoArr.findIndex(todo => todo.todoId === REMOVE_ID);
    let removedTodo = todoArr[index];

    Swal.fire({
        title: `Are you sure?`,
        text: `Do you want to remove "${removedTodo.todoItem}" ?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'No'
    }).then((result) => {

        if(result.isConfirmed){

            todoArr.splice(index,1);

            ele.closest('li').remove();

            Swal.fire({
                title: 'Deleted!',
                text: `"${removedTodo.todoItem}" has been removed.`,
                icon: 'success',
                timer: 2000
            });
        }

    });
}


function onEdit(ele){
    EDIT_ID = ele.closest('li').id;

    let obj = todoArr.find(todo => todo.todoId === EDIT_ID);

    todoItemControl.value = obj.todoItem;

    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');
}

function temmplating(arr){
    let result = '';
    arr.forEach(obj => {
        result += `
        <li class="list-item" id="${obj.todoId}">
            <strong>${obj.todoItem}</strong>
            <div>
                <i class="fa-solid fa-pen-to-square text-primary mr-3"
                   role="button" onclick="onEdit(this)"></i>
                <i class="fa-solid fa-trash text-danger"
                   role="button" onclick="onRemove(this)"></i>
            </div>
        </li>`;
    });

    todoList.innerHTML = result;
}

temmplating(todoArr);


function onTodoSubmit(e){
    e.preventDefault();

    let value = todoItemControl.value.trim();

    if(!value){
        return Swal.fire({
            title: "Please enter todo item!",
            icon: "warning"
        });
    }

    let newTodo = {
        todoItem: value,
        todoId: Date.now().toString()
    };

    todoArr.push(newTodo);

    let li = document.createElement('li');
    li.className = 'list-item';
    li.id = newTodo.todoId;

    li.innerHTML = `
        <strong>${newTodo.todoItem}</strong>
        <div>
            <i class="fa-solid fa-pen-to-square text-primary mr-3"
               role="button" onclick="onEdit(this)"></i>
            <i class="fa-solid fa-trash text-danger"
               role="button" onclick="onRemove(this)"></i>
        </div>`;

    todoList.append(li);

    todoForm.reset();

    Swal.fire({
        title: `Todo "${value}" added successfully!`,
        timer: 2000,
        icon: 'success'
    });
}


function onTodoUpdate(){
    let value = todoItemControl.value.trim();

    if(!value){
        return Swal.fire({
            title: "Please enter todo item!",
            icon: "warning"
        });
    }

    let index = todoArr.findIndex(todo => todo.todoId === EDIT_ID);

    todoArr[index].todoItem = value;

    let li = document.getElementById(EDIT_ID);
    li.querySelector('strong').innerText = value;

    todoForm.reset();
    addTodoBtn.classList.remove('d-none');
    updateTodoBtn.classList.add('d-none');

    Swal.fire({
        title: "Todo updated successfully!",
        timer: 2000,
        icon: 'success'
    });
}


todoForm.addEventListener('submit', onTodoSubmit);
updateTodoBtn.addEventListener('click', onTodoUpdate);
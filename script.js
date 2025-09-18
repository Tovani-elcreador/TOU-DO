const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        const taskItem = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = taskText;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className =`task-checkbox`;
        checkbox.addEventListener('change',function () {
            span.classList.toggle('completed', this.checked);
        });
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click',deleteTask);
        taskItem.appendChild(checkbox);
        taskItem.appendChild(span);
        taskItem.appendChild(deleteBtn);
        taskList.appendChild(taskItem);
        taskInput.value = '';
    }

}
addTaskBtn.addEventListener(`click`,addTask);

function deleteTask(){
    this.parentElement.remove();
}
taskInput.addEventListener(`keypress`,function(e){
  if (e.key ==`Enter`){
   addTask();
  }
});
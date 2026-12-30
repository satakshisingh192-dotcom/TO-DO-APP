const search = document.querySelector('.search');
const enterBut = document.querySelector('.enter-button');

const container = document.querySelector('.para-container');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let checkBoxStatus = JSON.parse(localStorage.getItem('checkBoxStatus')) || [];
const editedTask = localStorage.getItem("taskToEdit");
if (editedTask) {
  const oldTask = localStorage.getItem("oldTaskEdit");
  tasks = tasks.map(task => task === oldTask ? editedTask : task);
}



localStorage.setItem('tasks', JSON.stringify(tasks));
localStorage.setItem('checkBoxStatus', JSON.stringify(checkBoxStatus));
localStorage.removeItem("taskToEdit");
localStorage.removeItem("oldTaskEdit");



function showTask(text, index) {


  const div = document.createElement('div');
  div.classList.add('div');

  const taskDate = document.createElement('small');
  taskDate.classList.add('date');

  const taskDates = JSON.parse(localStorage.getItem('taskDates')) || [];
  if (!taskDates[index]) {
    taskDates[index] = new Date().toLocaleString();
    localStorage.setItem('taskDates', JSON.stringify(taskDates));
  }

  taskDate.textContent = taskDates[index] || '';
  taskDate.classList.add('task-date');
  const checkBox = document.createElement('input');
  checkBox.type = 'checkbox';
  checkBox.classList.add('checkbox');

  const para = document.createElement('p');
  para.classList.add('task-text')
  para.textContent = text;
  const editBut = document.createElement('button');
  const editIcon = document.createElement('img')

  editIcon.src = 'img/edit-icon.webp';
  editBut.classList.add('edit-button')

  editIcon.classList.add('edit-icon');
  editBut.appendChild(editIcon);

  const deleteBut = document.createElement('button');
  const deleteIcon = document.createElement('img');
  deleteIcon.src = 'img/delete-icon.png';
  deleteBut.appendChild(deleteIcon);
  deleteIcon.classList.add('delete-icon');
  deleteBut.classList.add('delete-button')
  deleteBut.addEventListener('click', async () => {


    const isconfirm = confirm(`Are you sure you want to delete this ${text}?`);
    if (isconfirm) {

      localStorage.setItem('tasks', JSON.stringify(tasks.filter((t) => t !== text)));
      div.remove();

    };
    checkEmptyMessage();




  });
  editBut.addEventListener('click', () => {
    localStorage.setItem("oldTaskEdit", text);
    localStorage.setItem("taskToEdit", text);
    window.location.href = "Edit.html";
  });
  checkBox.checked = checkBoxStatus[index] || false;
  checkBox.addEventListener('change', () => {
    checkBoxStatus[index] = checkBox.checked;
    localStorage.setItem('checkBoxStatus', JSON.stringify(checkBoxStatus));
    if (checkBox.checked) {
      let taskDates = JSON.parse(localStorage.getItem('taskDates')) || [];
      taskDates[index] = new Date().toLocaleString();
      localStorage.setItem('taskDates', JSON.stringify(taskDates));
      let completdTask = JSON.parse(localStorage.getItem("completedTask")) || [];
      completdTask.push(text);
      localStorage.setItem("completedTask", JSON.stringify(completdTask));
      tasks.splice(index, 1);
      checkBoxStatus.splice(index, 1);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      localStorage.setItem('checkBoxStatus', JSON.stringify(checkBoxStatus));


    }
    location.reload();

  });
  buttonGroup = document.createElement('div');
  buttonGroup.style.display = 'flex';
  buttonGroup.style.gap = '12px';
  buttonGroup.appendChild(editBut);
  buttonGroup.appendChild(deleteBut);

  div.appendChild(checkBox);
  div.appendChild(para);
  div.appendChild(taskDate);
  div.appendChild(editBut);
  div.appendChild(deleteBut);
  div.appendChild(buttonGroup);
  container.appendChild(div);
  search.value = '';

}
enterBut.addEventListener('click', async () => {
  task = search.value;


  if (task === "") {
    return
  }
  tasks.push(task);
  let taskDates = JSON.parse(localStorage.getItem('taskDates')) || [];
  taskDates.push(new Date().toLocaleString());
  localStorage.setItem('taskDates', JSON.stringify(taskDates));
  localStorage.setItem('tasks', JSON.stringify(tasks));
  showTask(task, tasks.length - 1);
  checkEmptyMessage();



});
search.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {

    task = search.value;



    if (task === "") {
      return
    }
    tasks.push(task);
    let taskDates = JSON.parse(localStorage.getItem('taskDates')) || [];
    taskDates.push(new Date().toLocaleString());
    localStorage.setItem('taskDates', JSON.stringify(taskDates));
    localStorage.setItem('tasks', JSON.stringify(tasks));
    showTask(task, tasks.length - 1);

    search.value = '';
    checkEmptyMessage();
  }
})


tasks.forEach((task, index) => {
  if (!checkBoxStatus[index]) {
    showTask(task, index);
  }
});
function checkEmptyMessage() {
  const emptyMessage = document.getElementById('empty-message');
  const taskContiner = document.querySelector('.para-container');

  if (!taskContiner || taskContiner.children.length <= 2) {
    emptyMessage.style.display = 'block';
  } else {
    emptyMessage.style.display = 'none';
  }
}

checkEmptyMessage();
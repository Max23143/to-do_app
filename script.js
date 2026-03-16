const addTaskBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const removeBtn = document.getElementById("clearBtn");

addTaskBtn.addEventListener("click", addTask);
removeBtn.addEventListener("click", clearTasks);


function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

      const li = document.createElement("li");

  const deleteBtn = document.createElement("button");

  li.textContent = taskText + " ";

  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
}

taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function clearTasks() {
    taskList.innerHTML = "";
}

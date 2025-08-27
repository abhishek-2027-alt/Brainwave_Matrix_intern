let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clock = document.getElementById("clock");

// Live clock
function updateClock() {
  const now = new Date();
  clock.innerText = now.toLocaleString();
}
setInterval(updateClock, 1000);
updateClock();

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const info = document.createElement("div");
    info.className = "task-info";
    info.textContent = `${task.text} - ${task.date} ${task.time}`;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "deleteBtn";
    delBtn.onclick = function() {
      tasks.splice(index, 1);
      saveTasks();
    };

    li.appendChild(info);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Add task
addBtn.onclick = function() {
  const text = taskInput.value.trim();
  const date = taskDate.value;
  const time = taskTime.value;

  if (text && date && time) {
    tasks.push({ text, date, time });
    saveTasks();
    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
  } else {
    alert("Please fill all fields.");
  }
};

// Initial render
renderTasks();

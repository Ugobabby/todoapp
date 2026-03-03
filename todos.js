const form = document.querySelector("#forms");
const input = document.querySelector("#inputs");
const list = document.querySelector("#task-list");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render all tasks using forEach
tasks.forEach(addTaskList);

// Save tasks
function saveTask() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Submit event
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (input.value === "") {
    alert("Please add an item!!");
    return;
  }

  // Store task as plain string
  tasks.push(input.value);
  saveTask();
  addTaskList(input.value);
  input.value = "";
});

// Add new item
function addTaskList(taskName) {
  // create container div
  const container1 = document.createElement("div");
  container1.classList.add("task-container");

  // create li for task text
  const li = document.createElement("li");
  li.textContent = taskName;

  // Toggle checked class when clicking the li
  li.addEventListener("click", function () {
    li.classList.toggle("checked");
    saveTask(); 
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "X";

  delBtn.addEventListener("click", function () {
    tasks = tasks.filter((task) => task !== taskName); // remove from array
    container1.remove();
    saveTask();
  });


  // append li and button to container
  container1.appendChild(li)
  container1.appendChild(delBtn)
  
  // append container to the ul
  list.appendChild(container1)
}
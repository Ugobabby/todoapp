
// const form = document.querySelector("#form");
// const input = document.querySelector("#input");
// const list = document.querySelector("#task-list");


// let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// tasks.forEach(addTaskList);

// function saveTask() {
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// // Submit event
// form.addEventListener("submit", function (e){
//   e.preventDefault();

//   if (input.value === ""){
//     alert("Please add an item!!");
//     return;
//   }

//   tasks.push(input.value);
//   saveTask();
//   addTaskList(input.value);
//   input.value = "";
// })

// // Add new item
// function addTaskList (taskName){
//   const li = document.createElement("li");
//   li.textContent = taskName;

//   li.addEventListener("click", function(){
//     li.classList.toggle("checked")
//     li.style.textDecoration = "line-through";
//   })

//   const delBtn = document.createElement("button");
//   delBtn.textContent = "X";
//   delBtn.style.color = "red";

//   delBtn.addEventListener("click", function(){
//     tasks = tasks.filter((task) => task !== taskName);

//     li.remove();
//     saveTask();
//   })

//   li.appendChild(delBtn);
//   list.appendChild(li);
// }


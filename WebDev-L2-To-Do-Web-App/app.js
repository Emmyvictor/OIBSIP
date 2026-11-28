// SELECT ALL THE ELEMENTS
const taskForm = document.getElementById("taskForm");
// get the task input
const taskInput = document.getElementById("taskInput");
// get the container where task will appear
const taskList = document.getElementById("taskList");
// Get the empty message
const emptyState = document.getElementById("emptyState");
// Get the search Input
const searchInput = document.getElementById("searchInput");
// Get statistics element
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
// Get other buttons
const clearCompleted = document.getElementById("clearCompleted");
const themeBtn = document.getElementById("themeBtn");
// Get the date element
const currentDate = document.getElementById("currentDate");

// Declare an arra to store task
let tasks = [];

// Load task from local Storage (Local storage allows the browser to remmber the task even after refreshing it)
const savedTasks = localStorage.getItem("smartTasks");
// Check if save task exist
if (savedTasks) {
  // Convert the save JSON string back into an array
  tasks = JSON.parse(savedTasks);
}
// Save Task
function saveTasks() {
  // Convert the array into a json
  const tasksJSON = JSON.stringify(tasks);
  // save the task inside the browswer
  localStorage.setItem("smartTasks", tasksJSON);
}
// Display the Task
function displayTask() {
  // Clear the current task List
  taskList.innerHTML = "";

  // get whatever the user type in the search bar
  const searchItem = searchInput.value.toLowerCase();

  // filter task based on the search item
  const filteredTasks = tasks.filter(function (task) {
    return task.text.toLowerCase().includes(searchItem);
  });
  // show empty state if there are no task
  if (filteredTasks.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
  // Loop through every filtered task
  filteredTasks.forEach(function (task) {
    // Create a new div
    const taskItem = document.createElement("div");

    // Add Css class
    taskItem.classList.add("task-item");

    // Check if task is complete if yes add the completed style

    if (task.completed) {
      taskItem.classList.add("completed");
    }
    // Create the complete button

    const completedButton = document.createElement("button");
    completedButton.classList.add("complete-btn");
    completedButton.textContent = task.completed ? "✔️" : "";

    // When button is clicked
    completedButton.addEventListener("click", function () {
      toggleTask(task.id);
    });
    // Create the Task text
    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = task.text;

    // Create the Delete Button
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "x";

    // When Delete button is clicked
    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });
    // Put all element inside the task item
    taskItem.appendChild(completedButton);
    taskItem.appendChild(taskText);
    taskItem.appendChild(deleteButton);
    // add item to the task list
    taskList.appendChild(taskItem);
  });
  // Update the Number
  updateStats();
}

// Add a new task
function addTask() {
  // get the value typed by the user
  const text = taskInput.value.trim();

  // do not add empty list
  if (text === "") {
    alert("Please Enter A Task");
    return;
  }

  // Create a new task object
  const newTask = {
    // Generate a unique ID
    id: Date.now(),
    // Store task task
    text: text,
    // New Tasks are not completed
    completed: false,
  };
  tasks.push(newTask);

  // SaveTask
  saveTasks();
  // Display the updated task
  displayTask();
  // clear the input field
  taskInput.value = "";

  // Put the cursor back into input
  taskInput.focus();
}
// Compelete / Uncomplete Task
function toggleTask(id) {
  // find the task with the matching ID
  const task = tasks.find(function (task) {
    return task.id === id;
  });
  // Code to check if task Exist
  if (task) {
    task.completed = !task.completed;
  }
  // SaveTask
  saveTasks();
  // Display updated List
  displayTask();
}
// Delete Task
function deleteTask(id) {
  tasks.tasks.filter(function (task) {
    return task.id !== id;
  });
  // save the task
  saveTasks();
  // display the updated task
  displayTask();
}

// Updated Statistics
function updateStat() {
  // get the total Number of tasks
  const total = tasks.length;

  // Count the completed task
  const completed = tasks.filter(function (task) {
    return task.completed === true;
  }).length;

  // Calculate the pending task
  const pending = total - completed;
  // Display the Numbers
  totalTasks.textContent = total;
  completedTasks.textContent = completed;
  pendingTasks.textContent = pending;
}
// Search the task
searchInput.addEventListener("input", function () {
  // Display the task
  displayTask();
});

// Add task form event
taskForm.addEventListener("submit", function (event) {
  // Prevent default submission
  event.preventDefault();

  // addtask
  addTask();
});
// clear the completed task
clearCompleted.addEventListener("click", function () {
  // keep only task that are not completed
  tasks = tasks.filter(function (task) {
    return task.completed === false;
  });
  // saveTask
  saveTasks();
  // displayTask
  displayTask();
});
// Display currentDate
function showCurrentDate() {
  // Create a date Object
  const today = new Date();

  // Format the date nicely
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  // convert date into readable text
  currentDate.textContent = today.toLocaleDateString("en-US", options);
}
// run the function
showCurrentDate();

// Working on the darkMode and light Mode
themeBtn.addEventListener("click", function () {
  // Add or remove the dark class
  document.body.classList.toggle("dark");

  // Check if dark mode is active
  const darkMode = document.body.classList.contains("dark");

  // check the icon
  if (darkMode) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
  // remember the theme preferences
  localStorage.setItem("darkMode", darkMode);
});

// Load all Saved themes
const saveTheme = localStorage.getItem("darkMode");
if (saveTheme === "true") {
  document.body.classList("dark");
  themeBtn.textContent = "☀️";
}

// Display Task when page loads
displayTask();

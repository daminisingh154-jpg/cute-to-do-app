let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let completed = 0;

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.style.opacity = "0";
li.style.transform = "translateY(20px)";

setTimeout(() => {
  li.style.opacity = "1";
  li.style.transform = "translateY(0)";
}, 100);

    let span = document.createElement("span");
    span.textContent = `${task.text} (${task.category})`;

    if (task.completed) {
      span.classList.add("completed");
      completed++;
    }

    span.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    let del = document.createElement("button");
    del.textContent = "❌";

    del.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
  });

  updateProgress(completed);
}

function addTask() {
  let text = document.getElementById("taskInput").value.trim();
  let category = document.getElementById("category").value;

  if (text === "") return;

  tasks.push({
    text,
    category,
    completed: false
  });

  saveTasks();
  renderTasks();

  document.getElementById("taskInput").value = "";
}

function updateProgress(done) {
  let total = tasks.length;
  let percent = total ? (done / total) * 100 : 0;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("taskCount").innerText =
    `${done}/${total} tasks completed`;
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

renderTasks();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
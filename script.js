// Load from LocalStorage or start empty

let activities = JSON.parse(localStorage.getItem("activities")) || [];

// DOM elements

const list = document.getElementById("activityList");

const progressText = document.getElementById("progressText");

const progressFill = document.getElementById("progressFill");

const emptyMessage = document.getElementById("emptyMessage");

const addBtn = document.getElementById("addBtn");

// Add Activity

addBtn.addEventListener("click", addActivity);

function addActivity() {

  const input = document.getElementById("activityInput");

  const value = input.value.trim();

  if (value === "") {

    alert("Please enter an activity!");

    return;

  }

  const newActivity = {

    id: Date.now(),

    name: value,

    completed: false

  };

  activities.push(newActivity);

  input.value = "";

  save();

  render();

}

// Toggle Activity

function toggleActivity(id) {

  activities = activities.map(a =>

    a.id === id ? { ...a, completed: !a.completed } : a

  );

  save();

  render();

}

// Delete Activity

function deleteActivity(id) {

  activities = activities.filter(a => a.id !== id);

  save();

  render();

}

// Render UI

function render() {

  list.innerHTML = "";

  if (activities.length === 0) {

    emptyMessage.style.display = "block";

  } else {

    emptyMessage.style.display = "none";

  }

  activities.forEach(activity => {

    const li = document.createElement("li");

    const span = document.createElement("span");

    span.textContent = activity.name;

    if (activity.completed) {

      span.classList.add("completed");

    }

    const actions = document.createElement("div");

    actions.classList.add("actions");

    // Complete button

    const doneBtn = document.createElement("button");

    doneBtn.textContent = "✔";

    doneBtn.onclick = () => toggleActivity(activity.id);

    // Delete button

    const delBtn = document.createElement("button");

    delBtn.textContent = "❌";

    delBtn.onclick = () => deleteActivity(activity.id);

    actions.appendChild(doneBtn);

    actions.appendChild(delBtn);

    li.appendChild(span);

    li.appendChild(actions);

    list.appendChild(li);

  });

  updateProgress();

}

// Update Progress

function updateProgress() {

  const completed = activities.filter(a => a.completed).length;

  const total = activities.length;

  progressText.textContent = `${completed} / ${total} Completed`;

  const percent = total === 0 ? 0 : (completed / total) * 100;

  progressFill.style.width = percent + "%";

  if (completed === total && total > 0) {

    progressText.textContent += " 🎉 All Done!";

  }

}

// Save to LocalStorage

function save() {

  localStorage.setItem("activities", JSON.stringify(activities));

}

// Initial render

render();
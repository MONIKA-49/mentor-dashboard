let tasks = [
  { title: "Mini Project Report", desc: "Prepare report draft and submit", status: "Pending" },
  { title: "Presentation Slides", desc: "Prepare PPT for review", status: "Pending" }
];

let progressUpdates = [];
let feedbackList = [];

// Show Section Function
function showSection(sectionId) {
  let sections = document.querySelectorAll(".section");

  sections.forEach((sec) => {
    sec.classList.add("hidden");
  });

  document.getElementById(sectionId).classList.remove("hidden");

  updateDashboard();
  updateTables();
}

// Upload Progress
function uploadProgress() {
  let progressText = document.getElementById("progressText").value;

  if (progressText === "") {
    document.getElementById("progressMsg").innerText = "Please enter progress update!";
    document.getElementById("progressMsg").style.color = "red";
    return;
  }

  let date = new Date().toLocaleDateString();

  progressUpdates.push({
    text: progressText,
    date: date
  });

  document.getElementById("progressMsg").innerText = "Progress Uploaded Successfully!";
  document.getElementById("progressMsg").style.color = "green";

  document.getElementById("progressText").value = "";

  // Automatically add sample feedback
  feedbackList.push({
    text: "Good work! Keep going 👍",
    date: date
  });

  updateDashboard();
  updateTables();
}

// Update Dashboard Counts
function updateDashboard() {
  document.getElementById("taskCount").innerText = tasks.length;
  document.getElementById("progressCount").innerText = progressUpdates.length;
  document.getElementById("feedbackCount").innerText = feedbackList.length;
}

// Update Tables
function updateTables() {
  // Task Table
  let taskTable = document.getElementById("taskTable");
  taskTable.innerHTML = "";

  tasks.forEach((t) => {
    let row = `<tr>
      <td>${t.title}</td>
      <td>${t.desc}</td>
      <td>${t.status}</td>
    </tr>`;
    taskTable.innerHTML += row;
  });

  // Progress Table
  let progressTable = document.getElementById("progressTable");
  progressTable.innerHTML = "";

  progressUpdates.forEach((p) => {
    let row = `<tr>
      <td>${p.text}</td>
      <td>${p.date}</td>
    </tr>`;
    progressTable.innerHTML += row;
  });

  // Feedback Table
  let feedbackTable = document.getElementById("feedbackTable");
  feedbackTable.innerHTML = "";

  feedbackList.forEach((f) => {
    let row = `<tr>
      <td>${f.text}</td>
      <td>${f.date}</td>
    </tr>`;
    feedbackTable.innerHTML += row;
  });
}

// Logout
function logout() {
  window.location.href = "login.html";
}

// Default open dashboard
showSection("dashboard");

// Sample student list (assigned students)
let students = [
  { name: "Monika S", dept: "EEE" },
  { name: "Arun", dept: "CSE" },
  { name: "Priya", dept: "ECE" }
];

let tasks = [];
let feedbacks = 0;

// Show section function
function showSection(sectionId) {
  let sections = document.querySelectorAll(".section");

  sections.forEach((sec) => {
    sec.classList.add("hidden");
  });

  document.getElementById(sectionId).classList.remove("hidden");

  updateDashboard();
  updateTables();
  updateDropdowns();
}

// Update dashboard cards
function updateDashboard() {
  document.getElementById("studentCount").innerText = students.length;
  document.getElementById("taskCount").innerText = tasks.length;
  document.getElementById("feedbackCount").innerText = feedbacks;
}

// Update student table
function updateTables() {
  let studentTable = document.getElementById("studentTable");
  studentTable.innerHTML = "";

  students.forEach((s) => {
    let row = `<tr>
      <td>${s.name}</td>
      <td>${s.dept}</td>
    </tr>`;
    studentTable.innerHTML += row;
  });

  // Task table
  let taskTable = document.getElementById("taskTable");
  taskTable.innerHTML = "";

  tasks.forEach((t) => {
    let row = `<tr>
      <td>${t.student}</td>
      <td>${t.title}</td>
      <td>${t.desc}</td>
    </tr>`;
    taskTable.innerHTML += row;
  });
}

// Update dropdown lists
function updateDropdowns() {
  let taskSelect = document.getElementById("taskStudentSelect");
  let feedbackSelect = document.getElementById("feedbackStudentSelect");

  taskSelect.innerHTML = "";
  feedbackSelect.innerHTML = "";

  students.forEach((s, index) => {
    let option1 = document.createElement("option");
    option1.value = index;
    option1.text = s.name;
    taskSelect.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = index;
    option2.text = s.name;
    feedbackSelect.appendChild(option2);
  });
}

// Assign Task
function assignTask() {
  let studentIndex = document.getElementById("taskStudentSelect").value;
  let title = document.getElementById("taskTitle").value;
  let desc = document.getElementById("taskDesc").value;

  if (title === "" || desc === "") {
    document.getElementById("taskMsg").innerText = "Please fill all fields!";
    document.getElementById("taskMsg").style.color = "red";
    return;
  }

  tasks.push({
    student: students[studentIndex].name,
    title: title,
    desc: desc
  });

  document.getElementById("taskMsg").innerText = "Task Assigned Successfully!";
  document.getElementById("taskMsg").style.color = "green";

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";

  updateDashboard();
  updateTables();
}

// Give Feedback
function giveFeedback() {
  let feedbackText = document.getElementById("feedbackText").value;

  if (feedbackText === "") {
    document.getElementById("feedbackMsg").innerText = "Please enter feedback!";
    document.getElementById("feedbackMsg").style.color = "red";
    return;
  }

  feedbacks++;

  document.getElementById("feedbackMsg").innerText = "Feedback Submitted Successfully!";
  document.getElementById("feedbackMsg").style.color = "green";

  document.getElementById("feedbackText").value = "";

  updateDashboard();
}

// Logout
function logout() {
  window.location.href = "login.html";
}

// Default open dashboard
showSection("dashboard");

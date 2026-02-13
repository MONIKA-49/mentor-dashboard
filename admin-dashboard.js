let mentors = [];
let students = [];
let assignments = 0;

// Show Section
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

// Add Mentor
function addMentor() {
  let name = document.getElementById("mentorName").value;
  let email = document.getElementById("mentorEmail").value;

  if (name === "" || email === "") {
    document.getElementById("mentorMsg").innerText = "Please fill all fields!";
    document.getElementById("mentorMsg").style.color = "red";
    return;
  }

  mentors.push({ name, email });

  document.getElementById("mentorMsg").innerText = "Mentor Added Successfully!";
  document.getElementById("mentorMsg").style.color = "green";

  document.getElementById("mentorName").value = "";
  document.getElementById("mentorEmail").value = "";

  updateDashboard();
  updateTables();
  updateDropdowns();
}

// Add Student
function addStudent() {
  let name = document.getElementById("studentName").value;
  let dept = document.getElementById("studentDept").value;

  if (name === "" || dept === "") {
    document.getElementById("studentMsg").innerText = "Please fill all fields!";
    document.getElementById("studentMsg").style.color = "red";
    return;
  }

  students.push({ name, dept, mentor: "Not Assigned" });

  document.getElementById("studentMsg").innerText = "Student Added Successfully!";
  document.getElementById("studentMsg").style.color = "green";

  document.getElementById("studentName").value = "";
  document.getElementById("studentDept").value = "";

  updateDashboard();
  updateTables();
  updateDropdowns();
}

// Assign Student to Mentor
function assignStudent() {
  let studentIndex = document.getElementById("studentSelect").value;
  let mentorIndex = document.getElementById("mentorSelect").value;

  if (students.length === 0 || mentors.length === 0) {
    document.getElementById("assignMsg").innerText = "Add mentors and students first!";
    document.getElementById("assignMsg").style.color = "red";
    return;
  }

  students[studentIndex].mentor = mentors[mentorIndex].name;
  assignments++;

  document.getElementById("assignMsg").innerText = "Student Assigned Successfully!";
  document.getElementById("assignMsg").style.color = "green";

  updateDashboard();
  updateTables();
}

// Update Dashboard Cards
function updateDashboard() {
  document.getElementById("mentorCount").innerText = mentors.length;
  document.getElementById("studentCount").innerText = students.length;
  document.getElementById("assignCount").innerText = assignments;
}

// Update Dropdowns
function updateDropdowns() {
  let studentSelect = document.getElementById("studentSelect");
  let mentorSelect = document.getElementById("mentorSelect");

  studentSelect.innerHTML = "";
  mentorSelect.innerHTML = "";

  students.forEach((s, index) => {
    let option = document.createElement("option");
    option.value = index;
    option.text = s.name;
    studentSelect.appendChild(option);
  });

  mentors.forEach((m, index) => {
    let option = document.createElement("option");
    option.value = index;
    option.text = m.name;
    mentorSelect.appendChild(option);
  });
}

// Update Tables
function updateTables() {
  let mentorTable = document.getElementById("mentorTable");
  let studentTable = document.getElementById("studentTable");

  mentorTable.innerHTML = "";
  studentTable.innerHTML = "";

  mentors.forEach((m) => {
    let row = `<tr>
      <td>${m.name}</td>
      <td>${m.email}</td>
    </tr>`;
    mentorTable.innerHTML += row;
  });

  students.forEach((s) => {
    let row = `<tr>
      <td>${s.name}</td>
      <td>${s.dept}</td>
      <td>${s.mentor}</td>
    </tr>`;
    studentTable.innerHTML += row;
  });
}

// Logout
function logout() {
  window.location.href = "login.html";
}

// Default open dashboard
showSection("dashboard");

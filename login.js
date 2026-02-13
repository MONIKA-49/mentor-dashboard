function login() {
  let role = document.getElementById("role").value;

  if (role === "admin") {
    window.location.href = "admin-dashboard.html";
  }
  else if (role === "mentor") {
    window.location.href = "mentor-dashboard.html";
  }
  else if (role === "student") {
    window.location.href = "student-dashboard.html";
  }
}

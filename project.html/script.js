document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const role = document.getElementById("role").value.toLowerCase();
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim();

  // Default login credentials
  const validLogins = {
    admin: { username: "admin", password: "1234", redirect: "admin.html" },
    doctor: { username: "doctor", password: "1234", redirect: "doctor.html" },
    patient: { username: "patient", password: "1234", redirect: "patient.html" },
    pharmacist: { username: "pharmacist", password: "1234", redirect: "pharmacist.html" },
  };

  // Validate login
  if (
    validLogins[role] &&
    username === validLogins[role].username &&
    password === validLogins[role].password
  ) {
    alert(`Welcome ${role.toUpperCase()}! Redirecting to your dashboard...`);
    window.location.href = validLogins[role].redirect;
  } else {
    alert("Invalid username or password. Please try again!");
  }
});

// HTML Elements fetch karna
var x = document.getElementById("login");
var y = document.getElementById("register");
var z = document.getElementById("btn");

// Toggle Switch Functions
function register() {
  x.style.left = "-400px";
  y.style.left = "50px";
  z.style.left = "110px";
}

function login() {
  x.style.left = "50px";
  y.style.left = "450px";
  z.style.left = "0px";
}

// Registration logic with localStorage
y.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value.trim();

  if (password.length < 6) {
    alert("Password kam se kam 6 characters ka hona chahiye!");
    return;
  }

  // User object banayein
  const userData = {
    name: name,
    email: email,
    password: password
  };

  // localStorage mein save karein
  localStorage.setItem(email, JSON.stringify(userData));
  alert("Registration Successful! Ab Log In kar sakte hain.");
  
  // Registration ke baad Login tab par switch karein
  login();
  y.reset();
});

// Login logic with validation
x.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  // localStorage se check karein
  const storedUser = localStorage.getItem(email);

  if (!storedUser) {
    alert("Yeh Email registered nahi hai. Pehle Register karein!");
    return;
  }

  const user = JSON.parse(storedUser);

  if (user.password === password) {
    alert("Welcome " + user.name + "! Login Successful 🎉");
    x.reset();
  } else {
    alert("Incorrect Password! Phir se try karein.");
  }
});
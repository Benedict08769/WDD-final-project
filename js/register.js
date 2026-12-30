const form = document.querySelector("#register-form");
const fullname = document.querySelector("#fullname");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmBox = document.querySelector("#confirm");
const address = document.querySelector("#address");
const agree = document.querySelector("#agree");
const message = document.querySelector("#form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();               
  const errors = [];

  if (!email.value.includes("@")) {
    errors.push("Your email must contain @.");
  }
 
  if (fullname.value.trim() === "") {
    errors.push("Please enter your full name.");
  }


  if (password.value.length < 8){
    errors.push("Your password must be at least 8 characters.");
  }

 
  if (address.value.trim() === "") {
    errors.push("Please enter your address.");
  }

  if (!agree.checked) {
    errors.push("You must agree to the Hornbill Martial Art Academy terms.");
  }

  if (errors.length > 0) {
    message.textContent = errors.join("\n")
    message.className = "error";
  } else {
    message.textContent = "Welcome, " + fullname.value.trim() + "! Your account is created.";
    message.className = "success";
  }
});

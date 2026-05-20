const password = document.getElementById("password");
const li = document.querySelectorAll(".validation-messages li");
const error = document.getElementsByClassName(".error-message");
console.log(error)
password.addEventListener("keyup", (data) => {


  if (password.value === "") {
    li.forEach((item) => {
      item.classList.remove("match");
    });
  } else {
    if (/([\w]){8,}/g.test(password.value)) {
      li[0].classList = "match";
    } else {
      li[0].classList = "";
    
    }
    if (/(.*[\d])/g.test(password.value)) {
      li[1].classList = "match";
    } else {
      li[1].classList = "";
    }
    if (/(.*[A-Z])/g.test(password.value)) {
      li[2].classList = "match";
    } else {
      li[2].classList = "";
    }
    if (/([a-z])/g.test(password.value)) {
      li[3].classList = "match";
    } else {
      li[3].classList = "";
    }
    if (/(.*[!@#$%^&*])/g.test(password.value)) {
      li[4].classList = "match";
    } else {
      li[4].classList = "";
    }
    if (/(\S)/g.test(password.value)) {
      li[5].classList = "match";
    } else {
      li[5].classList = "";
    }
  }
});

let inputName = document.getElementById("inputName");
let signUPEmail = document.getElementById("signUPEmail");
let signUPPassword = document.getElementById("signUPPassword");
let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");
let btnForm = document.getElementById("btnForm");
let emailExist = document.getElementById("emailExist");
let allInputs = document.querySelectorAll("#btnForm input");
let loginForm = document.getElementById("loginForm");
let loginIndexUser = -1;
let userList = [];
if (localStorage.getItem("userList")) {
  userList = JSON.parse(localStorage.getItem("userList"));
}
console.log(userList);
function isNotExist(user) {
  for (let i = 0; i < userList.length; i++) {
    if (userList[i].email == user.email) {
      emailExist.classList.remove("d-none");
      signUPEmail.classList.add("is-invalid");
      signUPEmail.classList.remove("is-valid");
      return false;
    }
  }
  emailExist.classList.add("d-none");
  signUPEmail.classList.remove("is-invalid");
  signUPEmail.classList.add("is-valid");
  return true;
  // console.log("out");
  // return true;
}

btnForm?.addEventListener("submit", function (e) {
  e.preventDefault();

  let user = {
    email: signUPEmail.value,
    password: signUPPassword.value,
    name: inputName.value,
  };
  //   userList.push(user);
  //   isNotExist(user);
  if (
    isNotExist(user) &&
    validateForm(inputName) &&
    validateForm(signUPEmail) &&
    validateForm(signUPPassword)
  ) {
    console.log("ininin");
    userList.push(user);
    localStorage.setItem("userList", JSON.stringify(userList));
    clearInputs();
    window.location.href = "./index.html";
  } else {
    console.log("noooo");
  }
});
function clearInputs() {
  inputName.value = "";
  signUPEmail.value = "";
  signUPPassword.value = "";
  inputName.classList.remove("is-valid");
  signUPEmail.classList.remove("is-valid");
  signUPPassword.classList.remove("is-valid");
}

allInputs.forEach((input) => {
  input.addEventListener("input", function (e) {
    validateForm(this);
  });
});

function validateForm(element) {
  var regex = {
    inputName: /^[A-Z]{0,1}[a-z]{3,8}$/,
    signUPEmail: /^[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+$/,
    signUPPassword:
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
  };
  if (regex[element.id]?.test(element.value)) {
    console.log(element);
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    console.log(element);
    if (element.id == signUPEmail)
      element.nextElementSibling.nextElementSibling.classList.add("d-none");
    else element.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    console.log(element);
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    console.log(element);
    if (element.id == signUPEmail)
      element.nextElementSibling.nextElementSibling.classList.remove("d-none");
    else element.nextElementSibling.classList.remove("d-none");
    return false;
  }
}
// -------------- >>> login <<<-----------------------------
loginForm?.addEventListener("submit", function (e) {
  e.preventDefault();
  if (isExistEmailLogin()) {
    document.getElementById("signin").classList.add("d-none");
    localStorage.setItem("index", loginIndexUser);
    setInterval(() => {
      window.location.href = "./home.html";
    }, 1000);
  } else document.getElementById("signin").classList.remove("d-none");
});

function isExistEmailLogin() {
  for (let i = 0; i < userList.length; i++) {
    if (loginEmail.value === userList[i].email) {
      loginIndexUser = i;
      console.log(i);
      return true;
    }
  }

  return false;
}
function isvalidPasswordLogin() {
  console.log(userList[loginIndexUser].password);
  console.log(loginPassword.value);
  if (loginIndexUser == -1) return false;
  else if (userList[loginIndexUser].password == loginPassword.value) {
    return true;
  } else return false;
}

// ------------>>>>>>> Home <<<<<<<<<-------------------
let header = document.getElementById("header");
if (header) {
  header.innerHTML = "Welcome " + userList[+localStorage.getItem("index")].name;
}

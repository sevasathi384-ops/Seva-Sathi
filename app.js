// ======================================
// FIREBASE IMPORTS
// ======================================

import {

  auth,
  db

}

from "./firebase.js";

import {

  createUserWithEmailAndPassword,

  signInWithEmailAndPassword,

  sendPasswordResetEmail,

  onAuthStateChanged,

  signOut

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {

  doc,
  setDoc,
  getDoc

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// SPLASH SCREEN

window.addEventListener("load", () => {

  setTimeout(() => {

    document.getElementById("splash-screen").style.display = "none";

    document.getElementById("app").classList.remove("hidden");

  }, 2500);

});

// SIDEBAR

const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", () => {

  sidebar.classList.add("active");
  overlay.classList.add("active");

});

overlay.addEventListener("click", () => {

  sidebar.classList.remove("active");
  overlay.classList.remove("active");

});

// THEME SYSTEM

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){

    localStorage.setItem("theme","dark");

    themeToggle.innerHTML = "☀️";

  }else{

    localStorage.setItem("theme","light");

    themeToggle.innerHTML = "🌙";

  }

});

// LOAD SAVED THEME

if(localStorage.getItem("theme") === "dark"){

  document.body.classList.add("dark");

  themeToggle.innerHTML = "☀️";

}
// ======================================
// SCREEN ROUTING SYSTEM
// ======================================

const roleScreen = document.getElementById("role-screen");
const authScreen = document.getElementById("auth-screen");

const roleButtons =
document.querySelectorAll(".select-role-btn");

const backBtn =
document.getElementById("back-btn");

const authTitle =
document.getElementById("auth-title");

// SELECT ROLE

roleButtons.forEach((btn) => {

  btn.addEventListener("click", () => {

    const selectedRole =
    btn.dataset.role;

    // SAVE ROLE TEMPORARILY

    localStorage.setItem(
      "selectedRole",
      selectedRole
    );

    // UPDATE AUTH TITLE

    authTitle.innerHTML =
    selectedRole === "customer"
    ? "Customer Account"
    : "Helper Account";

    // SWITCH SCREENS

    roleScreen.classList.remove(
      "active-screen"
    );

    authScreen.classList.add(
      "active-screen"
    );

  });

});

// BACK BUTTON

backBtn.addEventListener("click", () => {

  authScreen.classList.remove(
    "active-screen"
  );

  roleScreen.classList.add(
    "active-screen"
  );

});
// ======================================
// AUTH TABS
// ======================================

const loginTab =
document.getElementById("login-tab");

const signupTab =
document.getElementById("signup-tab");

const loginForm =
document.getElementById("login-form");

const signupForm =
document.getElementById("signup-form");

// LOGIN TAB

loginTab.addEventListener("click", () => {

  loginTab.classList.add("active-tab");

  signupTab.classList.remove("active-tab");

  loginForm.classList.add("active-form");

  signupForm.classList.remove("active-form");

});

// SIGNUP TAB

signupTab.addEventListener("click", () => {

  signupTab.classList.add("active-tab");

  loginTab.classList.remove("active-tab");

  signupForm.classList.add("active-form");

  loginForm.classList.remove("active-form");

});

// ======================================
// SHOW / HIDE PASSWORD
// ======================================

const togglePasswordButtons =
document.querySelectorAll(".toggle-password");

togglePasswordButtons.forEach((btn) => {

  btn.addEventListener("click", () => {

    const targetId =
    btn.dataset.target;

    const passwordInput =
    document.getElementById(targetId);

    if(passwordInput.type === "password"){

      passwordInput.type = "text";

      btn.innerHTML = "🙈";

    }else{

      passwordInput.type = "password";

      btn.innerHTML = "👁️";

    }

  });

});
// ======================================
// TOAST SYSTEM
// ======================================

const toast =
document.getElementById("toast");

function showToast(message){

  toast.innerHTML = message;

  toast.classList.add("show");

  setTimeout(() => {

    toast.classList.remove("show");

  }, 2500);

}

// ======================================
// VALIDATION HELPERS
// ======================================

function isValidEmail(email){

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  .test(email);

}

// ======================================
// LOGIN VALIDATION
// ======================================

loginForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const email =
  document.getElementById("login-email");

  const password =
  document.getElementById("login-password");

  // RESET ERRORS

  email.classList.remove("input-error");

  password.classList.remove("input-error");

  // EMPTY CHECK

  if(email.value.trim() === ""){

    email.classList.add("input-error");

    showToast("Please enter email");

    return;

  }

  if(password.value.trim() === ""){

    password.classList.add("input-error");

    showToast("Please enter password");

    return;

  }

  // EMAIL CHECK

  if(!isValidEmail(email.value)){

    email.classList.add("input-error");

    showToast("Invalid email format");

    return;

  }

  // PASSWORD CHECK

  if(password.value.length < 6){

    password.classList.add("input-error");

    showToast(
      "Password must be at least 6 characters"
    );

    return;

  }

  // BUTTON LOADING

  const submitBtn =
  loginForm.querySelector(".submit-btn");

  submitBtn.classList.add("loading");

  submitBtn.innerHTML = "Please wait...";

  signInWithEmailAndPassword(

  auth,

  email.value,

  password.value

)

.then(() => {

  submitBtn.classList.remove("loading");

  submitBtn.innerHTML = "Login";

  showToast("Login successful");

})

.catch((error) => {

  submitBtn.classList.remove("loading");

  submitBtn.innerHTML = "Login";

  showToast(error.message);

});
});

// ======================================
// SIGNUP VALIDATION
// ======================================

signupForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const name =
  document.getElementById("signup-name");

  const email =
  document.getElementById("signup-email");

  const password =
  document.getElementById("signup-password");

  // RESET ERRORS

  name.classList.remove("input-error");

  email.classList.remove("input-error");

  password.classList.remove("input-error");

  // NAME CHECK

  if(name.value.trim() === ""){

    name.classList.add("input-error");

    showToast("Please enter full name");

    return;

  }

  // EMAIL CHECK

  if(email.value.trim() === ""){

    email.classList.add("input-error");

    showToast("Please enter email");

    return;

  }

  if(!isValidEmail(email.value)){

    email.classList.add("input-error");

    showToast("Invalid email format");

    return;

  }

  // PASSWORD CHECK

  if(password.value.length < 6){

    password.classList.add("input-error");

    showToast(
      "Password must be at least 6 characters"
    );

    return;

  }

  // BUTTON LOADING

  const submitBtn =
  signupForm.querySelector(".submit-btn");

  submitBtn.classList.add("loading");

  submitBtn.innerHTML = "Creating account...";

  createUserWithEmailAndPassword(

  auth,

  email.value,

  password.value

)

.then(async (userCredential) => {

  const user =
  userCredential.user;

  // GET ROLE

  const selectedRole =
  localStorage.getItem(
    "selectedRole"
  );

  // SAVE USER DATA

  await setDoc(

    doc(db, "users", user.uid),

    {

      uid:user.uid,

      name:name.value,

      email:email.value,

      role:selectedRole,

      createdAt:new Date()

    }

  );

  submitBtn.classList.remove("loading");

  submitBtn.innerHTML =
  "Create Account";

  showToast(
    "Account created successfully"
  );

})

.catch((error) => {

  submitBtn.classList.remove("loading");

  submitBtn.innerHTML =
  "Create Account";

  showToast(error.message);

});
});
// ======================================
// FORGOT PASSWORD
// ======================================

const forgotText =
document.querySelector(".forgot-text");

forgotText.addEventListener("click", () => {

  const email =
  document.getElementById("login-email")
  .value;

  if(email.trim() === ""){

    showToast(
      "Enter your email first"
    );

    return;

  }

  sendPasswordResetEmail(

    auth,
    email

  )

  .then(() => {

    showToast(
      "Password reset email sent"
    );

  })

  .catch((error) => {

    showToast(error.message);

  });

});
// ======================================
// AUTH STATE CHECK
// ======================================

onAuthStateChanged(

  auth,

  async (user) => {

    if(user){

      // GET USER DATA

      const userRef =
      doc(db, "users", user.uid);

      const userSnap =
      await getDoc(userRef);

      if(userSnap.exists()){

        const userData =
        userSnap.data();

        console.log(
          "Logged in user:",
          userData
        );

        showToast(
          `Welcome ${userData.name}`
        );

      }

    }

  }

);
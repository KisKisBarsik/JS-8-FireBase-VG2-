// Database stuff


// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyapsLvBfP5w1UIujyvSG0kmLIKckoON0",
  authDomain: "js8-firebase1.firebaseapp.com",
  databaseURL: "https://js8-firebase1-default-rtdb.firebaseio.com",
  projectId: "js8-firebase1",
  storageBucket: "js8-firebase1.firebasestorage.app",
  messagingSenderId: "925724678121",
  appId: "1:925724678121:web:53485f82813c74eab75d78"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

import { getDatabase, ref, get, set, child, update, remove }
from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const db = getDatabase();


// References for self system
var name = document.getElementById("name")
var email = document.getElementById("email")
var imageUrl = document.getElementById("imageUrl")
var genderBox = document.getElementById("genderBox")
var userId = document.getElementById("userId")

var userIdN2 = document.querySelector(".userIdN2")

var insertBtn = document.getElementById("insert")
var selectBtn = document.getElementById("select")
var updateBtn = document.getElementById("update")
var deleteBtn = document.getElementById("delete")


// Others references
var mainDiv = document.querySelector(".mainDiv")
var additionalInfo = document.querySelector(".additionalInfo")

var nameInfo = document.getElementById("nameInfo")
var emailInfo = document.getElementById("emailInfo")
var imageUrlInfo = document.getElementById("imageUrlInfo")
var genderInfo = document.getElementById("genderInfo")

var lineN4 = document.querySelector(".lineN4")

// Additional buttons
var dataPageBtn = document.getElementById("dataPage")
var fieldsPageBtn = document.getElementById("fieldsPage")


// Insert date function
function insertData() {

  if (name.value === "" && email.value === "" && imageUrl.value === "" && userId.value === "") {

    alert("Fill in all fields and select your gender")

  } else if (name.value === "") {

    alert("Write down your name")
    
  } else if (email.value === "") {

    alert("Write down your email")

  } else if (imageUrl.value === "") {

    alert("Write down a url for your image")

  } else if (genderBox.value === "") {

    alert("Select your gender")

  } else if (userId.value === "") {

    alert("Write down your user id")

  } else {

    set(ref(db, "users/" + userId.value), {
      Name: name.value,
      Email: email.value,
      ImageUrl: imageUrl.value,
      Gender: genderBox.value,
    })

    .then(() => {
      alert("Data stored successfully")
    })

    .catch((error) => {
      alert("Error" + error)
    })

    mainDiv.style.display = "none"
    additionalInfo.style.display = "flex"

    name.value = ""
    email.value = ""
    imageUrl.value = ""
    userId.value = ""

  }

}


// Select data function
function selectData() {
  
  const dbref = ref(db)

  if (userIdN2.value === "") {

    alert("Write down your user id")
    
  } else {

    get(child(dbref, "users/" + userIdN2.value)).then((snapshot) => {

      if (snapshot.exists()) {

        imageUrlInfo.style.display = "flex"

        imageUrlInfo.src = snapshot.val().ImageUrl;

        nameInfo.style.display = "block"
        emailInfo.style.display = "block"
        genderInfo.style.display = "block"

        nameInfo.innerText = `Name:  ${snapshot.val().Name}`;
        emailInfo.innerText = `Email address:  ${snapshot.val().Email}`;
        genderInfo.innerText = `Gender:  ${snapshot.val().Gender}`;

        lineN4.style.display = "block"

      } else {

        alert("No data found")
        name.value = ""
        email.value = ""
        imageUrl.value = ""

      }

    }).catch ((error) => {

      alert("Error" + error)

    })

  }

}


// Update data function
function updateData() {

  if (name.value === "" && email.value === "" && imageUrl.value === "" && userId.value === "") {

    alert("Fill in all fields and select your gender")

  } else if (name.value === "") {

    alert("Write down your name")
    
  } else if (email.value === "") {

    alert("Write down your email")

  } else if (imageUrl.value === "") {

    alert("Write down a url for your image")

  } else if (genderBox.value === "") {

    alert("Select your gender")

  } else if (userId.value === "") {

    alert("Write down your user id")

  } else {

    update(ref(db, "users/" + userId.value), {
      Name: name.value,
      Email: email.value,
      ImageUrl: imageUrl.value,
      Gender: genderBox.value,
    })

    .then(() => {
      alert("Data updated successfully")
    })

    .catch((error) => {
      alert("Error" + error)
    })

    name.value = ""
    email.value = ""
    imageUrl.value = ""
    userId.value = ""

  }
  
}


// Delete data function
function deleteData() {

  if (userIdN2.value === "") {

    alert("Write down your user id")
    
  } else {

    remove(ref(db, "users/" + userIdN2.value))

    .then(() => {
      alert("Data deleted successfully")
    })

    .catch((error) => {
      alert("Error" + error)
    })

    mainDiv.style.display = "flex"
    additionalInfo.style.display = "none"

    imageUrlInfo.style.display = "none"
    nameInfo.style.display = "none"
    emailInfo.style.display = "none"
    genderInfo.style.display = "none"

  }
  
}


// Data Page function
function dataPage() {

  mainDiv.style.display = "none"
  additionalInfo.style.display = "flex"
  
}


// Field Page function
function fieldsPage() {

  mainDiv.style.display = "flex"
  additionalInfo.style.display = "none"

}


// Assign events by btns
insertBtn.addEventListener("click", insertData);

selectBtn.addEventListener("click", selectData);

updateBtn.addEventListener("click", updateData);

deleteBtn.addEventListener("click", deleteData);


dataPageBtn.addEventListener("click", dataPage)
fieldsPageBtn.addEventListener("click", fieldsPage)
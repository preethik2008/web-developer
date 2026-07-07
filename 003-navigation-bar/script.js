// ===============================
// TASK 3 - Responsive Navigation
// script.js
// ===============================

// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close Menu

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Dark Mode

const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("dark")){

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }else{

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});

// Sticky Header

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        header.style.boxShadow="0 10px 25px rgba(111,78,55,.18)";

    }else{

        header.style.boxShadow="0 5px 15px rgba(111,78,55,.12)";

    }

});

// Search Button

const searchBtn=document.querySelector(".search-box button");
const searchInput=document.querySelector(".search-box input");

searchBtn.addEventListener("click",()=>{

    if(searchInput.value.trim()===""){

        alert("Please enter something to search.");

    }else{

        alert("Searching for: "+searchInput.value);

    }

});

// Notification

const bell=document.querySelector(".fa-bell");

bell.addEventListener("click",()=>{

    alert("No new notifications.");

});

// Favourite

const heart=document.querySelector(".fa-heart");

heart.addEventListener("click",()=>{

    heart.classList.toggle("fa-solid");
    heart.classList.toggle("fa-regular");

});

// User Profile

const user=document.querySelector(".fa-user");

user.addEventListener("click",()=>{

    alert("Profile page coming soon.");

});

// Hero Button

document.querySelector(".primary-btn").addEventListener("click",()=>{

    window.scrollTo({

        top:window.innerHeight,

        behavior:"smooth"

    });

});

console.log("Task 3 Loaded Successfully");

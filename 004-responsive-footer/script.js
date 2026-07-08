const menuBtn=document.querySelector(".menu-btn");
const navLinks=document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

});

});

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow="0 10px 25px rgba(111,78,55,.2)";

}else{

header.style.boxShadow="0 5px 15px rgba(111,78,55,.15)";

}

});

const btn=document.querySelector(".primary-btn");

btn.addEventListener("click",()=>{

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

});

const cards=document.querySelectorAll(".feature-card");

const reveal=()=>{

const trigger=window.innerHeight*0.85;

cards.forEach(card=>{

const top=card.getBoundingClientRect().top;

if(top<trigger){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

};

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(40px)";
card.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();

console.log("Task 4 Loaded Successfully");
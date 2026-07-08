const password=document.getElementById("password");
const toggle=document.querySelector(".toggle-password");

toggle.addEventListener("click",()=>{

if(password.type==="password"){

password.type="text";
toggle.classList.remove("fa-eye");
toggle.classList.add("fa-eye-slash");

}else{

password.type="password";
toggle.classList.remove("fa-eye-slash");
toggle.classList.add("fa-eye");

}

});

const form=document.querySelector(".login-form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.querySelector('input[type="email"]').value.trim();
const pass=password.value.trim();

if(email===""||pass===""){

alert("Please fill in all fields.");
return;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

alert("Please enter a valid email address.");
return;

}

if(pass.length<6){

alert("Password must be at least 6 characters.");
return;

}

const btn=form.querySelector('button[type="submit"]');

btn.innerHTML="Logging in...";
btn.disabled=true;

setTimeout(()=>{

alert("Login Successful!");

btn.innerHTML="Login";
btn.disabled=false;

form.reset();

password.type="password";
toggle.classList.remove("fa-eye-slash");
toggle.classList.add("fa-eye");

},1500);

});

document.querySelectorAll(".social button").forEach(button=>{

button.addEventListener("click",()=>{

alert(button.innerText.trim()+" Login Coming Soon!");

});

});

console.log("Task 5 - Login Page Loaded Successfully");
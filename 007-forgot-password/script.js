const form = document.getElementById("forgotForm");
const email = document.getElementById("email");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    if(email.value.trim() === ""){
        message.style.color = "red";
        message.textContent = "Please enter your email.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        message.style.color = "red";
        message.textContent = "Enter a valid email address.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Password reset link sent successfully.";

    form.reset();

});
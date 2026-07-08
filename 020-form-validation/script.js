const form = document.getElementById("validationForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const success = document.getElementById("success");

    const errors = document.querySelectorAll(".error");

    errors.forEach(error => error.textContent = "");
    success.textContent = "";

    let valid = true;

    if(name.value.trim() === ""){
        errors[0].textContent = "Name is required";
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email.value)){
        errors[1].textContent = "Enter a valid email";
        valid = false;
    }

    const phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone.value)){
        errors[2].textContent = "Enter a valid 10-digit phone number";
        valid = false;
    }

    if(password.value.length < 6){
        errors[3].textContent = "Password must be at least 6 characters";
        valid = false;
    }

    if(password.value !== confirmPassword.value){
        errors[4].textContent = "Passwords do not match";
        valid = false;
    }

    if(valid){
        success.textContent = "Registration Successful!";
        form.reset();
    }

});
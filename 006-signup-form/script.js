const form = document.getElementById("signupForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    if(name==="" || email==="" || phone==="" || password==="" || confirmPassword===""){
        message.style.color="red";
        message.textContent="Please fill all fields.";
        return;
    }

    if(password.length < 6){
        message.style.color="red";
        message.textContent="Password must be at least 6 characters.";
        return;
    }

    if(password !== confirmPassword){
        message.style.color="red";
        message.textContent="Passwords do not match.";
        return;
    }

    if(!terms){
        message.style.color="red";
        message.textContent="Accept Terms & Conditions.";
        return;
    }

    message.style.color="green";
    message.textContent="Account created successfully!";

    form.reset();
});
const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const messageBox = document.getElementById("messageBox").value.trim();

    if(firstName==="" || lastName==="" || email==="" || phone==="" || messageBox===""){
        message.style.color="red";
        message.textContent="Please fill in all fields.";
        return;
    }

    message.style.color="green";
    message.textContent="Form submitted successfully!";

    form.reset();

});
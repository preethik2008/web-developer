const form = document.getElementById("contactForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("messageBox").value.trim();

    if(name==="" || email==="" || subject==="" || message===""){
        result.style.color="red";
        result.textContent="Please fill in all fields.";
        return;
    }

    result.style.color="green";
    result.textContent="Your message has been sent successfully!";

    form.reset();

});
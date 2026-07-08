const form = document.getElementById("profileForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    message.style.color = "green";
    message.textContent = "Profile updated successfully!";

});
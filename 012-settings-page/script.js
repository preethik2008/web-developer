const form = document.getElementById("settingsForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    message.style.color = "green";
    message.textContent = "Settings saved successfully!";

});
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Full article coming soon!");
    });
});

console.log("Blog Website Loaded Successfully");
const button = document.getElementById("toggleBtn");

button.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        button.innerHTML = "☀️ Light Mode";
    }else{
        button.innerHTML = "🌙 Enable Dark Mode";
    }

});
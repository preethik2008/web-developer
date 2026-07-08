const form = document.getElementById("checkoutForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;

    if(name==="" || email==="" || phone==="" || address==="" || payment===""){
        message.style.color="red";
        message.textContent="Please fill in all the fields.";
        return;
    }

    message.style.color="green";
    message.textContent="🎉 Order placed successfully!";

    form.reset();

});
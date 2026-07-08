const inputs = document.querySelectorAll(".otp-inputs input");
const button = document.getElementById("verifyBtn");
const message = document.getElementById("message");

inputs.forEach((input,index)=>{

    input.addEventListener("input",()=>{

        input.value=input.value.replace(/[^0-9]/g,'');

        if(input.value && index<inputs.length-1){
            inputs[index+1].focus();
        }

    });

    input.addEventListener("keydown",(e)=>{

        if(e.key==="Backspace" && input.value==="" && index>0){
            inputs[index-1].focus();
        }

    });

});

button.addEventListener("click",()=>{

    let otp="";

    inputs.forEach(input=>{
        otp+=input.value;
    });

    if(otp.length!==6){
        message.style.color="red";
        message.textContent="Please enter all 6 digits.";
        return;
    }

    message.style.color="green";
    message.textContent="OTP Verified Successfully!";
});
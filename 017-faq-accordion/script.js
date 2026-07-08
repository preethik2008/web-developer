const faqs = document.querySelectorAll(".faq");

faqs.forEach(faq => {

    faq.querySelector(".question").addEventListener("click", () => {

        faqs.forEach(item => {

            if(item !== faq){
                item.classList.remove("active");
                item.querySelector("span").textContent = "+";
            }

        });

        faq.classList.toggle("active");

        const icon = faq.querySelector("span");

        if(faq.classList.contains("active")){
            icon.textContent = "−";
        }else{
            icon.textContent = "+";
        }

    });

});
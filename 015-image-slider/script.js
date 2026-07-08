const images = [
    "https://picsum.photos/id/1015/800/500",
    "https://picsum.photos/id/1016/800/500",
    "https://picsum.photos/id/1025/800/500",
    "https://picsum.photos/id/1035/800/500"
];

let current = 0;

const slide = document.getElementById("slide");
const dots = document.querySelectorAll(".dot");

function updateSlider(){

    slide.src = images[current];

    dots.forEach(dot => dot.classList.remove("active"));

    dots[current].classList.add("active");

}

function nextSlide(){

    current++;

    if(current >= images.length){
        current = 0;
    }

    updateSlider();

}

function prevSlide(){

    current--;

    if(current < 0){
        current = images.length - 1;
    }

    updateSlider();

}

function showSlide(index){

    current = index;

    updateSlider();

}

setInterval(nextSlide,3000);
const slider = document.getElementById("slider");
const sections = document.querySelectorAll(".products-section");

let currentIndex = 0;
const totalSlides = slider.children.length;

function updateDisplay() {

    slider.style.transform = `translateX(-${currentIndex * 100}vw)`;

    sections.forEach(section => section.style.display = "none");

    sections[currentIndex].style.display = "block";
}

function moveRight() {
    if (currentIndex < totalSlides - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    updateDisplay();
}

function moveLeft() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = totalSlides - 1;
    }
    updateDisplay();
}

updateDisplay();   // show first section when page loads